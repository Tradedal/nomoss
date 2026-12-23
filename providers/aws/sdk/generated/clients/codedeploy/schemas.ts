// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isInt,
  isMaxCodePoints,
  isMaxLength,
  isMinLength,
  isPattern,
  isPropertyNames,
  Literal,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u")),
);

export const InstanceLimitExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: optionalKey(Schema_String),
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
    Struct({
      deploymentId: Schema_String,
      instanceIds: Schema_Array(Schema_String),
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
    Struct({
      deploymentId: Schema_String,
      targetIds: Schema_Array(Schema_String),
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
  Struct({
    deploymentIds: Schema_Array(Schema_String),
  }),
);

export type BatchGetDeploymentsInput = typeof BatchGetDeploymentsInput.Type;

export const BatchGetOnPremisesInstancesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      instanceNames: Schema_Array(Schema_String),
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
  Struct({
    applicationId: optionalKey(Schema_String),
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
  Struct({
    deploymentId: optionalKey(Schema_String),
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
    Struct({
      deploymentConfigId: optionalKey(Schema_String),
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
    Struct({
      deploymentGroupId: optionalKey(Schema_String),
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
    Struct({
      tokenName: optionalKey(Schema_String),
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
    Struct({
      externalId: optionalKey(Schema_String),
    }),
  );

export type DeleteResourcesByExternalIdInput =
  typeof DeleteResourcesByExternalIdInput.Type;

export const DeregisterOnPremisesInstanceInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      instanceName: Schema_String,
    }),
  );

export type DeregisterOnPremisesInstanceInput =
  typeof DeregisterOnPremisesInstanceInput.Type;

export const GetDeploymentInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deploymentId: Schema_String,
  }),
);

export type GetDeploymentInput = typeof GetDeploymentInput.Type;

export const GetDeploymentInstanceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deploymentId: Schema_String,
    instanceId: Schema_String,
  }),
);

export type GetDeploymentInstanceInput = typeof GetDeploymentInstanceInput.Type;

export const GetDeploymentTargetInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deploymentId: Schema_String,
    targetId: Schema_String,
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
  Struct({
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListApplicationsInput = typeof ListApplicationsInput.Type;

export const ListDeploymentConfigsInput = ListApplicationsInput;

export type ListDeploymentConfigsInput = typeof ListDeploymentConfigsInput.Type;

export const ListDeploymentInstancesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      instancesList: optionalKey(Schema_Array(Schema_String)),
      nextToken: optionalKey(Schema_String),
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
    Struct({
      targetIds: optionalKey(Schema_Array(Schema_String)),
      nextToken: optionalKey(Schema_String),
    }),
);

export type ListDeploymentTargetsOutput =
  typeof ListDeploymentTargetsOutput.Type;

export const ListDeploymentsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deployments: optionalKey(Schema_Array(Schema_String)),
    nextToken: optionalKey(Schema_String),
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
    Struct({
      tokenNameList: optionalKey(Schema_Array(Schema_String)),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type ListGitHubAccountTokenNamesOutput =
  typeof ListGitHubAccountTokenNamesOutput.Type;

export const ListOnPremisesInstancesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      instanceNames: optionalKey(Schema_Array(Schema_String)),
      nextToken: optionalKey(Schema_String),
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
    Struct({
      lifecycleEventHookExecutionId: optionalKey(Schema_String),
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
    Struct({
      instanceName: Schema_String,
      iamSessionArn: optionalKey(Schema_String),
      iamUserArn: optionalKey(Schema_String),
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
  Struct({
    deploymentId: Schema_String,
    autoRollbackEnabled: optionalKey(Schema_Boolean),
  }),
);

export type StopDeploymentInput = typeof StopDeploymentInput.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(Schema_String),
    Value: optionalKey(Schema_String),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ApplicationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern.annotate({ identifier: "ApplicationName" }),
  ),
);

export type ApplicationName = typeof ApplicationName.Type;

export const DeploymentGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern.annotate({ identifier: "DeploymentGroupName" }),
  ),
);

export type DeploymentGroupName = typeof DeploymentGroupName.Type;

export const DeploymentWaitType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("READY_WAIT"), Literal("TERMINATION_WAIT")]).annotate({
    identifier: "DeploymentWaitType",
  }),
);

export type DeploymentWaitType = typeof DeploymentWaitType.Type;

export const ComputePlatform = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Server"), Literal("Lambda"), Literal("ECS")]).annotate({
    identifier: "ComputePlatform",
  }),
);

export type ComputePlatform = typeof ComputePlatform.Type;

export const DeploymentConfigName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern.annotate({ identifier: "DeploymentConfigName" }),
  ),
);

export type DeploymentConfigName = typeof DeploymentConfigName.Type;

export const FileExistsBehavior = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DISALLOW"),
    Literal("OVERWRITE"),
    Literal("RETAIN"),
  ]).annotate({ identifier: "FileExistsBehavior" }),
);

export type FileExistsBehavior = typeof FileExistsBehavior.Type;

export const DeploymentMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("STANDARD"), Literal("RESTART")]).annotate({
    identifier: "DeploymentMode",
  }),
);

export type DeploymentMode = typeof DeploymentMode.Type;

export const DeploymentPriority = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NORMAL"), Literal("EXPEDITED")]).annotate({
    identifier: "DeploymentPriority",
  }),
);

export type DeploymentPriority = typeof DeploymentPriority.Type;

export const OutdatedInstancesStrategy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("UPDATE"), Literal("IGNORE")]).annotate({
    identifier: "OutdatedInstancesStrategy",
  }),
);

export type OutdatedInstancesStrategy = typeof OutdatedInstancesStrategy.Type;

export const ECSService = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceName: optionalKey(Schema_String),
    clusterName: optionalKey(Schema_String),
  }).annotate({ identifier: "ECSService" }),
);

export type ECSService = typeof ECSService.Type;

export const AutoScalingGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(Schema_String),
    hook: optionalKey(Schema_String),
    terminationHook: optionalKey(Schema_String),
  }).annotate({ identifier: "AutoScalingGroup" }),
);

export type AutoScalingGroup = typeof AutoScalingGroup.Type;

export const ApplicationRevisionSortBy = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("registerTime"),
    Literal("firstUsedTime"),
    Literal("lastUsedTime"),
  ]).annotate({ identifier: "ApplicationRevisionSortBy" }),
);

export type ApplicationRevisionSortBy = typeof ApplicationRevisionSortBy.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ascending"), Literal("descending")]).annotate({
    identifier: "SortOrder",
  }),
);

export type SortOrder = typeof SortOrder.Type;

export const ListStateFilterAction = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("include"), Literal("exclude"), Literal("ignore")]).annotate({
    identifier: "ListStateFilterAction",
  }),
);

export type ListStateFilterAction = typeof ListStateFilterAction.Type;

export const InstanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Pending"),
    Literal("InProgress"),
    Literal("Succeeded"),
    Literal("Failed"),
    Literal("Skipped"),
    Literal("Unknown"),
    Literal("Ready"),
  ]).annotate({ identifier: "InstanceStatus" }),
);

export type InstanceStatus = typeof InstanceStatus.Type;

export const InstanceType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Blue"), Literal("Green")]).annotate({
    identifier: "InstanceType",
  }),
);

export type InstanceType = typeof InstanceType.Type;

export const TargetFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(Schema_String)).check(
    isPropertyNames(
      Union([Literal("TargetStatus"), Literal("ServerInstanceLabel")]),
    ).annotate({
      identifier: "TargetFilters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TargetFilters = typeof TargetFilters.Type;

export const DeploymentStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Created"),
    Literal("Queued"),
    Literal("InProgress"),
    Literal("Baking"),
    Literal("Succeeded"),
    Literal("Failed"),
    Literal("Stopped"),
    Literal("Ready"),
  ]).annotate({ identifier: "DeploymentStatus" }),
);

export type DeploymentStatus = typeof DeploymentStatus.Type;

export const TimeRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    start: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    end: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TimeRange" }),
);

export type TimeRange = typeof TimeRange.Type;

export const RegistrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Registered"), Literal("Deregistered")]).annotate({
    identifier: "RegistrationStatus",
  }),
);

export type RegistrationStatus = typeof RegistrationStatus.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1011).annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Arn.Type;

export const LifecycleEventStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Pending"),
    Literal("InProgress"),
    Literal("Succeeded"),
    Literal("Failed"),
    Literal("Skipped"),
    Literal("Unknown"),
  ]).annotate({ identifier: "LifecycleEventStatus" }),
);

export type LifecycleEventStatus = typeof LifecycleEventStatus.Type;

export const StopStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Pending"), Literal("Succeeded")]).annotate({
    identifier: "StopStatus",
  }),
);

export type StopStatus = typeof StopStatus.Type;

export const RevisionLocationType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("S3"),
    Literal("GitHub"),
    Literal("String"),
    Literal("AppSpecContent"),
  ]).annotate({ identifier: "RevisionLocationType" }),
);

export type RevisionLocationType = typeof RevisionLocationType.Type;

export const GitHubLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    repository: optionalKey(Schema_String),
    commitId: optionalKey(Schema_String),
  }).annotate({ identifier: "GitHubLocation" }),
);

export type GitHubLocation = typeof GitHubLocation.Type;

export const RawString = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    content: optionalKey(Schema_String),
    sha256: optionalKey(Schema_String),
  }).annotate({ identifier: "RawString" }),
);

export type RawString = typeof RawString.Type;

export const AppSpecContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    content: optionalKey(Schema_String),
    sha256: optionalKey(Schema_String),
  }).annotate({ identifier: "AppSpecContent" }),
);

export type AppSpecContent = typeof AppSpecContent.Type;

export const DeploymentTargetType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("InstanceTarget"),
    Literal("LambdaTarget"),
    Literal("ECSTarget"),
    Literal("CloudFormationTarget"),
  ]).annotate({ identifier: "DeploymentTargetType" }),
);

export type DeploymentTargetType = typeof DeploymentTargetType.Type;

export const DeploymentOverview = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Pending: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    InProgress: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    Succeeded: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    Failed: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    Skipped: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    Ready: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
  }).annotate({ identifier: "DeploymentOverview" }),
);

export type DeploymentOverview = typeof DeploymentOverview.Type;

export const DeploymentCreator = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("user"),
    Literal("autoscaling"),
    Literal("codeDeployRollback"),
    Literal("CodeDeploy"),
    Literal("CodeDeployAutoUpdate"),
    Literal("CloudFormation"),
    Literal("CloudFormationRollback"),
    Literal("autoscalingTermination"),
  ]).annotate({ identifier: "DeploymentCreator" }),
);

export type DeploymentCreator = typeof DeploymentCreator.Type;

export const RollbackInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    rollbackDeploymentId: optionalKey(Schema_String),
    rollbackTriggeringDeploymentId: optionalKey(Schema_String),
    rollbackMessage: optionalKey(Schema_String),
  }).annotate({ identifier: "RollbackInfo" }),
);

export type RollbackInfo = typeof RollbackInfo.Type;

export const RelatedDeployments = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    autoUpdateOutdatedInstancesRootDeploymentId: optionalKey(Schema_String),
    autoUpdateOutdatedInstancesDeploymentIds: optionalKey(
      Schema_Array(Schema_String),
    ),
  }).annotate({ identifier: "RelatedDeployments" }),
);

export type RelatedDeployments = typeof RelatedDeployments.Type;

export const AutoRollbackEvent = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DEPLOYMENT_FAILURE"),
    Literal("DEPLOYMENT_STOP_ON_ALARM"),
    Literal("DEPLOYMENT_STOP_ON_REQUEST"),
  ]).annotate({ identifier: "AutoRollbackEvent" }),
);

export type AutoRollbackEvent = typeof AutoRollbackEvent.Type;

export const Alarm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(Schema_String),
  }).annotate({ identifier: "Alarm" }),
);

export type Alarm = typeof Alarm.Type;

export const AutoScalingGroupProcess = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Terminate"),
    Literal("AZRebalance"),
    Literal("InstanceRefresh"),
    Literal("ScheduledActions"),
  ]).annotate({ identifier: "AutoScalingGroupProcess" }),
);

export type AutoScalingGroupProcess = typeof AutoScalingGroupProcess.Type;

export const MinimumHealthyHostsType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("HOST_COUNT"), Literal("FLEET_PERCENT")]).annotate({
    identifier: "MinimumHealthyHostsType",
  }),
);

export type MinimumHealthyHostsType = typeof MinimumHealthyHostsType.Type;

export const TrafficRoutingType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TimeBasedCanary"),
    Literal("TimeBasedLinear"),
    Literal("AllAtOnce"),
  ]).annotate({ identifier: "TrafficRoutingType" }),
);

export type TrafficRoutingType = typeof TrafficRoutingType.Type;

export const TimeBasedCanary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    canaryPercentage: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    canaryInterval: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
  }).annotate({ identifier: "TimeBasedCanary" }),
);

export type TimeBasedCanary = typeof TimeBasedCanary.Type;

export const TimeBasedLinear = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    linearPercentage: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    linearInterval: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
  }).annotate({ identifier: "TimeBasedLinear" }),
);

export type TimeBasedLinear = typeof TimeBasedLinear.Type;

export const EC2TagFilterType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("KEY_ONLY"),
    Literal("VALUE_ONLY"),
    Literal("KEY_AND_VALUE"),
  ]).annotate({ identifier: "EC2TagFilterType" }),
);

export type EC2TagFilterType = typeof EC2TagFilterType.Type;

export const TagFilterType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("KEY_ONLY"),
    Literal("VALUE_ONLY"),
    Literal("KEY_AND_VALUE"),
  ]).annotate({ identifier: "TagFilterType" }),
);

export type TagFilterType = typeof TagFilterType.Type;

export const TriggerEventType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DeploymentStart"),
    Literal("DeploymentSuccess"),
    Literal("DeploymentFailure"),
    Literal("DeploymentStop"),
    Literal("DeploymentRollback"),
    Literal("DeploymentReady"),
    Literal("InstanceStart"),
    Literal("InstanceSuccess"),
    Literal("InstanceFailure"),
    Literal("InstanceReady"),
  ]).annotate({ identifier: "TriggerEventType" }),
);

export type TriggerEventType = typeof TriggerEventType.Type;

export const DeploymentType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("IN_PLACE"), Literal("BLUE_GREEN")]).annotate({
    identifier: "DeploymentType",
  }),
);

export type DeploymentType = typeof DeploymentType.Type;

export const DeploymentOption = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("WITH_TRAFFIC_CONTROL"),
    Literal("WITHOUT_TRAFFIC_CONTROL"),
  ]).annotate({ identifier: "DeploymentOption" }),
);

export type DeploymentOption = typeof DeploymentOption.Type;

export const ELBInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(Schema_String),
  }).annotate({ identifier: "ELBInfo" }),
);

export type ELBInfo = typeof ELBInfo.Type;

export const TargetGroupInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(Schema_String),
  }).annotate({ identifier: "TargetGroupInfo" }),
);

export type TargetGroupInfo = typeof TargetGroupInfo.Type;

export const DeploymentQueueStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "DeploymentQueueStatus",
  }),
);

export type DeploymentQueueStatus = typeof DeploymentQueueStatus.Type;

export const BundleType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("tar"),
    Literal("tgz"),
    Literal("zip"),
    Literal("YAML"),
    Literal("JSON"),
  ]).annotate({ identifier: "BundleType" }),
);

export type BundleType = typeof BundleType.Type;

export const TargetStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Pending"),
    Literal("InProgress"),
    Literal("Succeeded"),
    Literal("Failed"),
    Literal("Skipped"),
    Literal("Unknown"),
    Literal("Ready"),
  ]).annotate({ identifier: "TargetStatus" }),
);

export type TargetStatus = typeof TargetStatus.Type;

export const TargetLabel = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Blue"), Literal("Green")]).annotate({
    identifier: "TargetLabel",
  }),
);

export type TargetLabel = typeof TargetLabel.Type;

export const LambdaFunctionInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    functionName: optionalKey(Schema_String),
    functionAlias: optionalKey(Schema_String),
    currentVersion: optionalKey(Schema_String),
    targetVersion: optionalKey(Schema_String),
    targetVersionWeight: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "LambdaFunctionInfo" }),
);

export type LambdaFunctionInfo = typeof LambdaFunctionInfo.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AGENT_ISSUE"),
    Literal("ALARM_ACTIVE"),
    Literal("APPLICATION_MISSING"),
    Literal("AUTOSCALING_VALIDATION_ERROR"),
    Literal("AUTO_SCALING_CONFIGURATION"),
    Literal("AUTO_SCALING_IAM_ROLE_PERMISSIONS"),
    Literal("CODEDEPLOY_RESOURCE_CANNOT_BE_FOUND"),
    Literal("CUSTOMER_APPLICATION_UNHEALTHY"),
    Literal("DEPLOYMENT_GROUP_MISSING"),
    Literal("ECS_UPDATE_ERROR"),
    Literal("ELASTIC_LOAD_BALANCING_INVALID"),
    Literal("ELB_INVALID_INSTANCE"),
    Literal("HEALTH_CONSTRAINTS"),
    Literal("HEALTH_CONSTRAINTS_INVALID"),
    Literal("HOOK_EXECUTION_FAILURE"),
    Literal("IAM_ROLE_MISSING"),
    Literal("IAM_ROLE_PERMISSIONS"),
    Literal("INTERNAL_ERROR"),
    Literal("INVALID_ECS_SERVICE"),
    Literal("INVALID_LAMBDA_CONFIGURATION"),
    Literal("INVALID_LAMBDA_FUNCTION"),
    Literal("INVALID_REVISION"),
    Literal("MANUAL_STOP"),
    Literal("MISSING_BLUE_GREEN_DEPLOYMENT_CONFIGURATION"),
    Literal("MISSING_ELB_INFORMATION"),
    Literal("MISSING_GITHUB_TOKEN"),
    Literal("NO_EC2_SUBSCRIPTION"),
    Literal("NO_INSTANCES"),
    Literal("OVER_MAX_INSTANCES"),
    Literal("RESOURCE_LIMIT_EXCEEDED"),
    Literal("REVISION_MISSING"),
    Literal("THROTTLED"),
    Literal("TIMEOUT"),
    Literal("CLOUDFORMATION_STACK_FAILURE"),
    Literal("DEPLOYMENT_PREEMPTED"),
  ]).annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode = typeof ErrorCode.Type;

export const DeploymentWaitReason = /* @__PURE__ */ initializeSchema(() =>
  Literal("TARGET_BUSY").annotate({ identifier: "DeploymentWaitReason" }),
);

export type DeploymentWaitReason = typeof DeploymentWaitReason.Type;

export const MinimumHealthyHostsPerZoneType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("HOST_COUNT"), Literal("FLEET_PERCENT")]).annotate({
      identifier: "MinimumHealthyHostsPerZoneType",
    }),
);

export type MinimumHealthyHostsPerZoneType =
  typeof MinimumHealthyHostsPerZoneType.Type;

export const InstanceAction = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("TERMINATE"), Literal("KEEP_ALIVE")]).annotate({
    identifier: "InstanceAction",
  }),
);

export type InstanceAction = typeof InstanceAction.Type;

export const DeploymentReadyAction = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CONTINUE_DEPLOYMENT"), Literal("STOP_DEPLOYMENT")]).annotate({
    identifier: "DeploymentReadyAction",
  }),
);

export type DeploymentReadyAction = typeof DeploymentReadyAction.Type;

export const GreenFleetProvisioningAction = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("DISCOVER_EXISTING"),
      Literal("COPY_AUTO_SCALING_GROUP"),
    ]).annotate({ identifier: "GreenFleetProvisioningAction" }),
);

export type GreenFleetProvisioningAction =
  typeof GreenFleetProvisioningAction.Type;

export const TrafficRoute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    listenerArns: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "TrafficRoute" }),
);

export type TrafficRoute = typeof TrafficRoute.Type;

export const LifecycleErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Success"),
    Literal("ScriptMissing"),
    Literal("ScriptNotExecutable"),
    Literal("ScriptTimedOut"),
    Literal("ScriptFailed"),
    Literal("UnknownError"),
  ]).annotate({ identifier: "LifecycleErrorCode" }),
);

export type LifecycleErrorCode = typeof LifecycleErrorCode.Type;

export const AddTagsToOnPremisesInstancesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: Schema_Array(Tag),
      instanceNames: Schema_Array(Schema_String),
    }),
  );

export type AddTagsToOnPremisesInstancesInput =
  typeof AddTagsToOnPremisesInstancesInput.Type;

export const ListTagsForResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tags: optionalKey(Schema_Array(Tag)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutput.Type;

export const RemoveTagsFromOnPremisesInstancesInput =
  AddTagsToOnPremisesInstancesInput;

export type RemoveTagsFromOnPremisesInstancesInput =
  typeof RemoveTagsFromOnPremisesInstancesInput.Type;

export const InstanceInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instanceName: optionalKey(Schema_String),
    iamSessionArn: optionalKey(Schema_String),
    iamUserArn: optionalKey(Schema_String),
    instanceArn: optionalKey(Schema_String),
    registerTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    deregisterTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    tags: optionalKey(Schema_Array(Tag)),
  }).annotate({ identifier: "InstanceInfo" }),
);

export type InstanceInfo = typeof InstanceInfo.Type;

export const BatchGetApplicationsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationNames: Schema_Array(ApplicationName),
  }),
);

export type BatchGetApplicationsInput = typeof BatchGetApplicationsInput.Type;

export const DeleteApplicationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationName: ApplicationName,
  }),
);

export type DeleteApplicationInput = typeof DeleteApplicationInput.Type;

export const GetApplicationInput = DeleteApplicationInput;

export type GetApplicationInput = typeof GetApplicationInput.Type;

export const ListApplicationsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applications: optionalKey(Schema_Array(ApplicationName)),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListApplicationsOutput = typeof ListApplicationsOutput.Type;

export const ListDeploymentGroupsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationName: ApplicationName,
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListDeploymentGroupsInput = typeof ListDeploymentGroupsInput.Type;

export const UpdateApplicationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationName: optionalKey(ApplicationName),
    newApplicationName: optionalKey(ApplicationName),
  }),
);

export type UpdateApplicationInput = typeof UpdateApplicationInput.Type;

export const BatchGetDeploymentGroupsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      applicationName: ApplicationName,
      deploymentGroupNames: Schema_Array(DeploymentGroupName),
    }),
);

export type BatchGetDeploymentGroupsInput =
  typeof BatchGetDeploymentGroupsInput.Type;

export const DeleteDeploymentGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationName: ApplicationName,
    deploymentGroupName: DeploymentGroupName,
  }),
);

export type DeleteDeploymentGroupInput = typeof DeleteDeploymentGroupInput.Type;

export const GetDeploymentGroupInput = DeleteDeploymentGroupInput;

export type GetDeploymentGroupInput = typeof GetDeploymentGroupInput.Type;

export const ListDeploymentGroupsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationName: optionalKey(ApplicationName),
    deploymentGroups: optionalKey(Schema_Array(DeploymentGroupName)),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListDeploymentGroupsOutput = typeof ListDeploymentGroupsOutput.Type;

export const GenericRevisionInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    description: optionalKey(Schema_String),
    deploymentGroups: optionalKey(Schema_Array(DeploymentGroupName)),
    firstUsedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUsedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    registerTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "GenericRevisionInfo" }),
);

export type GenericRevisionInfo = typeof GenericRevisionInfo.Type;

export const ContinueDeploymentInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deploymentId: optionalKey(Schema_String),
    deploymentWaitType: optionalKey(DeploymentWaitType),
  }),
);

export type ContinueDeploymentInput = typeof ContinueDeploymentInput.Type;

export const CreateApplicationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationName: ApplicationName,
    computePlatform: optionalKey(ComputePlatform),
    tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateApplicationInput = typeof CreateApplicationInput.Type;

export const ApplicationInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationId: optionalKey(Schema_String),
    applicationName: optionalKey(ApplicationName),
    createTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    linkedToGitHub: optionalKey(Schema_Boolean.annotate({ default: false })),
    gitHubAccountName: optionalKey(Schema_String),
    computePlatform: optionalKey(ComputePlatform),
  }).annotate({ identifier: "ApplicationInfo" }),
);

export type ApplicationInfo = typeof ApplicationInfo.Type;

export const DeleteDeploymentConfigInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      deploymentConfigName: DeploymentConfigName,
    }),
);

export type DeleteDeploymentConfigInput =
  typeof DeleteDeploymentConfigInput.Type;

export const GetDeploymentConfigInput = DeleteDeploymentConfigInput;

export type GetDeploymentConfigInput = typeof GetDeploymentConfigInput.Type;

export const ListDeploymentConfigsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      deploymentConfigsList: optionalKey(Schema_Array(DeploymentConfigName)),
      nextToken: optionalKey(Schema_String),
    }),
);

export type ListDeploymentConfigsOutput =
  typeof ListDeploymentConfigsOutput.Type;

export const DeleteDeploymentGroupOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      hooksNotCleanedUp: optionalKey(Schema_Array(AutoScalingGroup)),
    }),
);

export type DeleteDeploymentGroupOutput =
  typeof DeleteDeploymentGroupOutput.Type;

export const UpdateDeploymentGroupOutput = DeleteDeploymentGroupOutput;

export type UpdateDeploymentGroupOutput =
  typeof UpdateDeploymentGroupOutput.Type;

export const ListApplicationRevisionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      applicationName: ApplicationName,
      sortBy: optionalKey(ApplicationRevisionSortBy),
      sortOrder: optionalKey(SortOrder),
      s3Bucket: optionalKey(Schema_String),
      s3KeyPrefix: optionalKey(Schema_String),
      deployed: optionalKey(ListStateFilterAction),
      nextToken: optionalKey(Schema_String),
    }),
);

export type ListApplicationRevisionsInput =
  typeof ListApplicationRevisionsInput.Type;

export const ListDeploymentInstancesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      deploymentId: Schema_String,
      nextToken: optionalKey(Schema_String),
      instanceStatusFilter: optionalKey(Schema_Array(InstanceStatus)),
      instanceTypeFilter: optionalKey(Schema_Array(InstanceType)),
    }),
);

export type ListDeploymentInstancesInput =
  typeof ListDeploymentInstancesInput.Type;

export const ListDeploymentTargetsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deploymentId: Schema_String,
    nextToken: optionalKey(Schema_String),
    targetFilters: optionalKey(TargetFilters),
  }),
);

export type ListDeploymentTargetsInput = typeof ListDeploymentTargetsInput.Type;

export const LastDeploymentInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deploymentId: optionalKey(Schema_String),
    status: optionalKey(DeploymentStatus),
    endTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    createTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "LastDeploymentInfo" }),
);

export type LastDeploymentInfo = typeof LastDeploymentInfo.Type;

export const ListDeploymentsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationName: optionalKey(ApplicationName),
    deploymentGroupName: optionalKey(DeploymentGroupName),
    externalId: optionalKey(Schema_String),
    includeOnlyStatuses: optionalKey(Schema_Array(DeploymentStatus)),
    createTimeRange: optionalKey(TimeRange),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListDeploymentsInput = typeof ListDeploymentsInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Arn,
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Arn,
    Tags: Schema_Array(Tag),
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Arn,
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const PutLifecycleEventHookExecutionStatusInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      deploymentId: optionalKey(Schema_String),
      lifecycleEventHookExecutionId: optionalKey(Schema_String),
      status: optionalKey(LifecycleEventStatus),
    }),
  );

export type PutLifecycleEventHookExecutionStatusInput =
  typeof PutLifecycleEventHookExecutionStatusInput.Type;

export const StopDeploymentOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(StopStatus),
    statusMessage: optionalKey(Schema_String),
  }),
);

export type StopDeploymentOutput = typeof StopDeploymentOutput.Type;

export const AutoRollbackConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: optionalKey(Schema_Boolean.annotate({ default: false })),
    events: optionalKey(Schema_Array(AutoRollbackEvent)),
  }).annotate({ identifier: "AutoRollbackConfiguration" }),
);

export type AutoRollbackConfiguration = typeof AutoRollbackConfiguration.Type;

export const AlarmConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: optionalKey(Schema_Boolean.annotate({ default: false })),
    ignorePollAlarmFailure: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    alarms: optionalKey(Schema_Array(Alarm)),
  }).annotate({ identifier: "AlarmConfiguration" }),
);

export type AlarmConfiguration = typeof AlarmConfiguration.Type;

export const EC2DeploymentOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    autoScalingGroupProcessesToSuspend: optionalKey(
      Schema_Array(AutoScalingGroupProcess).check(
        isMinLength(0),
        isMaxLength(4),
      ),
    ),
  }).annotate({ identifier: "EC2DeploymentOptions" }),
);

export type EC2DeploymentOptions = typeof EC2DeploymentOptions.Type;

export const MinimumHealthyHosts = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(MinimumHealthyHostsType),
    value: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
  }).annotate({ identifier: "MinimumHealthyHosts" }),
);

export type MinimumHealthyHosts = typeof MinimumHealthyHosts.Type;

export const TrafficRoutingConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(TrafficRoutingType),
    timeBasedCanary: optionalKey(TimeBasedCanary),
    timeBasedLinear: optionalKey(TimeBasedLinear),
  }).annotate({ identifier: "TrafficRoutingConfig" }),
);

export type TrafficRoutingConfig = typeof TrafficRoutingConfig.Type;

export const EC2TagFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(Schema_String),
    Value: optionalKey(Schema_String),
    Type: optionalKey(EC2TagFilterType),
  }).annotate({ identifier: "EC2TagFilter" }),
);

export type EC2TagFilter = typeof EC2TagFilter.Type;

export const TagFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(Schema_String),
    Value: optionalKey(Schema_String),
    Type: optionalKey(TagFilterType),
  }).annotate({ identifier: "TagFilter" }),
);

export type TagFilter = typeof TagFilter.Type;

export const TriggerConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    triggerName: optionalKey(Schema_String),
    triggerTargetArn: optionalKey(Schema_String),
    triggerEvents: optionalKey(Schema_Array(TriggerEventType)),
  }).annotate({ identifier: "TriggerConfig" }),
);

export type TriggerConfig = typeof TriggerConfig.Type;

export const DeploymentStyle = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deploymentType: optionalKey(DeploymentType),
    deploymentOption: optionalKey(DeploymentOption),
  }).annotate({ identifier: "DeploymentStyle" }),
);

export type DeploymentStyle = typeof DeploymentStyle.Type;

export const DeploymentQueue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(DeploymentQueueStatus),
  }).annotate({ identifier: "DeploymentQueue" }),
);

export type DeploymentQueue = typeof DeploymentQueue.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucket: optionalKey(Schema_String),
    key: optionalKey(Schema_String),
    bundleType: optionalKey(BundleType),
    version: optionalKey(Schema_String),
    eTag: optionalKey(Schema_String),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = typeof S3Location.Type;

export const ECSTaskSet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifer: optionalKey(Schema_String),
    desiredCount: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    pendingCount: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    runningCount: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    status: optionalKey(Schema_String),
    trafficWeight: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    targetGroup: optionalKey(TargetGroupInfo),
    taskSetLabel: optionalKey(TargetLabel),
  }).annotate({ identifier: "ECSTaskSet" }),
);

export type ECSTaskSet = typeof ECSTaskSet.Type;

export const ErrorInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: optionalKey(ErrorCode),
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "ErrorInformation" }),
);

export type ErrorInformation = typeof ErrorInformation.Type;

export const DeploymentWaitInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reason: DeploymentWaitReason,
    waitingBehindDeploymentId: optionalKey(Schema_String),
  }).annotate({ identifier: "DeploymentWaitInfo" }),
);

export type DeploymentWaitInfo = typeof DeploymentWaitInfo.Type;

export const MinimumHealthyHostsPerZone = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(MinimumHealthyHostsPerZoneType),
    value: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
  }).annotate({ identifier: "MinimumHealthyHostsPerZone" }),
);

export type MinimumHealthyHostsPerZone = typeof MinimumHealthyHostsPerZone.Type;

export const BlueInstanceTerminationOption = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      action: optionalKey(InstanceAction),
      terminationWaitTimeInMinutes: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
    }).annotate({ identifier: "BlueInstanceTerminationOption" }),
);

export type BlueInstanceTerminationOption =
  typeof BlueInstanceTerminationOption.Type;

export const DeploymentReadyOption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionOnTimeout: optionalKey(DeploymentReadyAction),
    waitTimeInMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
  }).annotate({ identifier: "DeploymentReadyOption" }),
);

export type DeploymentReadyOption = typeof DeploymentReadyOption.Type;

export const GreenFleetProvisioningOption = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      action: optionalKey(GreenFleetProvisioningAction),
    }).annotate({ identifier: "GreenFleetProvisioningOption" }),
);

export type GreenFleetProvisioningOption =
  typeof GreenFleetProvisioningOption.Type;

export const TargetGroupPairInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetGroups: optionalKey(Schema_Array(TargetGroupInfo)),
    prodTrafficRoute: optionalKey(TrafficRoute),
    testTrafficRoute: optionalKey(TrafficRoute),
  }).annotate({ identifier: "TargetGroupPairInfo" }),
);

export type TargetGroupPairInfo = typeof TargetGroupPairInfo.Type;

export const Diagnostics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    errorCode: optionalKey(LifecycleErrorCode),
    scriptName: optionalKey(Schema_String),
    message: optionalKey(Schema_String),
    logTail: optionalKey(Schema_String),
  }).annotate({ identifier: "Diagnostics" }),
);

export type Diagnostics = typeof Diagnostics.Type;

export const BatchGetOnPremisesInstancesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      instanceInfos: optionalKey(Schema_Array(InstanceInfo)),
    }),
  );

export type BatchGetOnPremisesInstancesOutput =
  typeof BatchGetOnPremisesInstancesOutput.Type;

export const GetOnPremisesInstanceOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      instanceInfo: optionalKey(InstanceInfo),
    }),
);

export type GetOnPremisesInstanceOutput =
  typeof GetOnPremisesInstanceOutput.Type;

export const BatchGetApplicationsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationsInfo: optionalKey(Schema_Array(ApplicationInfo)),
  }),
);

export type BatchGetApplicationsOutput = typeof BatchGetApplicationsOutput.Type;

export const GetApplicationOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    application: optionalKey(ApplicationInfo),
  }),
);

export type GetApplicationOutput = typeof GetApplicationOutput.Type;

export const EC2TagSet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ec2TagSetList: optionalKey(Schema_Array(Schema_Array(EC2TagFilter))),
  }).annotate({ identifier: "EC2TagSet" }),
);

export type EC2TagSet = typeof EC2TagSet.Type;

export const ListOnPremisesInstancesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registrationStatus: optionalKey(RegistrationStatus),
      tagFilters: optionalKey(Schema_Array(TagFilter)),
      nextToken: optionalKey(Schema_String),
    }),
);

export type ListOnPremisesInstancesInput =
  typeof ListOnPremisesInstancesInput.Type;

export const OnPremisesTagSet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    onPremisesTagSetList: optionalKey(Schema_Array(Schema_Array(TagFilter))),
  }).annotate({ identifier: "OnPremisesTagSet" }),
);

export type OnPremisesTagSet = typeof OnPremisesTagSet.Type;

export const RevisionLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    revisionType: optionalKey(RevisionLocationType),
    s3Location: optionalKey(S3Location),
    gitHubLocation: optionalKey(GitHubLocation),
    string: optionalKey(RawString),
    appSpecContent: optionalKey(AppSpecContent),
  }).annotate({ identifier: "RevisionLocation" }),
);

export type RevisionLocation = typeof RevisionLocation.Type;

export const ZonalConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    firstZoneMonitorDurationInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    monitorDurationInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    minimumHealthyHostsPerZone: optionalKey(MinimumHealthyHostsPerZone),
  }).annotate({ identifier: "ZonalConfig" }),
);

export type ZonalConfig = typeof ZonalConfig.Type;

export const BlueGreenDeploymentConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      terminateBlueInstancesOnDeploymentSuccess: optionalKey(
        BlueInstanceTerminationOption,
      ),
      deploymentReadyOption: optionalKey(DeploymentReadyOption),
      greenFleetProvisioningOption: optionalKey(GreenFleetProvisioningOption),
    }).annotate({ identifier: "BlueGreenDeploymentConfiguration" }),
  );

export type BlueGreenDeploymentConfiguration =
  typeof BlueGreenDeploymentConfiguration.Type;

export const LoadBalancerInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    elbInfoList: optionalKey(Schema_Array(ELBInfo)),
    targetGroupInfoList: optionalKey(Schema_Array(TargetGroupInfo)),
    targetGroupPairInfoList: optionalKey(Schema_Array(TargetGroupPairInfo)),
  }).annotate({ identifier: "LoadBalancerInfo" }),
);

export type LoadBalancerInfo = typeof LoadBalancerInfo.Type;

export const LifecycleEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lifecycleEventName: optionalKey(Schema_String),
    diagnostics: optionalKey(Diagnostics),
    startTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    status: optionalKey(LifecycleEventStatus),
  }).annotate({ identifier: "LifecycleEvent" }),
);

export type LifecycleEvent = typeof LifecycleEvent.Type;

export const TargetInstances = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tagFilters: optionalKey(Schema_Array(EC2TagFilter)),
    autoScalingGroups: optionalKey(Schema_Array(Schema_String)),
    ec2TagSet: optionalKey(EC2TagSet),
  }).annotate({ identifier: "TargetInstances" }),
);

export type TargetInstances = typeof TargetInstances.Type;

export const BatchGetApplicationRevisionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      applicationName: ApplicationName,
      revisions: Schema_Array(RevisionLocation),
    }),
  );

export type BatchGetApplicationRevisionsInput =
  typeof BatchGetApplicationRevisionsInput.Type;

export const GetApplicationRevisionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      applicationName: ApplicationName,
      revision: RevisionLocation,
    }),
);

export type GetApplicationRevisionInput =
  typeof GetApplicationRevisionInput.Type;

export const GetApplicationRevisionOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      applicationName: optionalKey(ApplicationName),
      revision: optionalKey(RevisionLocation),
      revisionInfo: optionalKey(GenericRevisionInfo),
    }),
);

export type GetApplicationRevisionOutput =
  typeof GetApplicationRevisionOutput.Type;

export const ListApplicationRevisionsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      revisions: optionalKey(Schema_Array(RevisionLocation)),
      nextToken: optionalKey(Schema_String),
    }),
);

export type ListApplicationRevisionsOutput =
  typeof ListApplicationRevisionsOutput.Type;

export const RegisterApplicationRevisionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      applicationName: ApplicationName,
      description: optionalKey(Schema_String),
      revision: RevisionLocation,
    }),
  );

export type RegisterApplicationRevisionInput =
  typeof RegisterApplicationRevisionInput.Type;

export const RevisionInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    revisionLocation: optionalKey(RevisionLocation),
    genericRevisionInfo: optionalKey(GenericRevisionInfo),
  }).annotate({ identifier: "RevisionInfo" }),
);

export type RevisionInfo = typeof RevisionInfo.Type;

export const CreateDeploymentConfigInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      deploymentConfigName: DeploymentConfigName,
      minimumHealthyHosts: optionalKey(MinimumHealthyHosts),
      trafficRoutingConfig: optionalKey(TrafficRoutingConfig),
      computePlatform: optionalKey(ComputePlatform),
      zonalConfig: optionalKey(ZonalConfig),
    }),
);

export type CreateDeploymentConfigInput =
  typeof CreateDeploymentConfigInput.Type;

export const DeploymentConfigInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deploymentConfigId: optionalKey(Schema_String),
    deploymentConfigName: optionalKey(DeploymentConfigName),
    minimumHealthyHosts: optionalKey(MinimumHealthyHosts),
    createTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    computePlatform: optionalKey(ComputePlatform),
    trafficRoutingConfig: optionalKey(TrafficRoutingConfig),
    zonalConfig: optionalKey(ZonalConfig),
  }).annotate({ identifier: "DeploymentConfigInfo" }),
);

export type DeploymentConfigInfo = typeof DeploymentConfigInfo.Type;

export const CreateDeploymentGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationName: ApplicationName,
    deploymentGroupName: DeploymentGroupName,
    deploymentConfigName: optionalKey(DeploymentConfigName),
    ec2TagFilters: optionalKey(Schema_Array(EC2TagFilter)),
    onPremisesInstanceTagFilters: optionalKey(Schema_Array(TagFilter)),
    autoScalingGroups: optionalKey(Schema_Array(Schema_String)),
    serviceRoleArn: Schema_String,
    triggerConfigurations: optionalKey(Schema_Array(TriggerConfig)),
    alarmConfiguration: optionalKey(AlarmConfiguration),
    autoRollbackConfiguration: optionalKey(AutoRollbackConfiguration),
    outdatedInstancesStrategy: optionalKey(OutdatedInstancesStrategy),
    deploymentStyle: optionalKey(DeploymentStyle),
    blueGreenDeploymentConfiguration: optionalKey(
      BlueGreenDeploymentConfiguration,
    ),
    loadBalancerInfo: optionalKey(LoadBalancerInfo),
    ec2TagSet: optionalKey(EC2TagSet),
    ecsServices: optionalKey(Schema_Array(ECSService)),
    onPremisesTagSet: optionalKey(OnPremisesTagSet),
    tags: optionalKey(Schema_Array(Tag)),
    ec2DeploymentOptions: optionalKey(EC2DeploymentOptions),
    deploymentQueue: optionalKey(DeploymentQueue),
    terminationHookEnabled: optionalKey(Schema_Boolean),
  }),
);

export type CreateDeploymentGroupInput = typeof CreateDeploymentGroupInput.Type;

export const UpdateDeploymentGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationName: ApplicationName,
    currentDeploymentGroupName: DeploymentGroupName,
    newDeploymentGroupName: optionalKey(DeploymentGroupName),
    deploymentConfigName: optionalKey(DeploymentConfigName),
    ec2TagFilters: optionalKey(Schema_Array(EC2TagFilter)),
    onPremisesInstanceTagFilters: optionalKey(Schema_Array(TagFilter)),
    autoScalingGroups: optionalKey(Schema_Array(Schema_String)),
    serviceRoleArn: optionalKey(Schema_String),
    triggerConfigurations: optionalKey(Schema_Array(TriggerConfig)),
    alarmConfiguration: optionalKey(AlarmConfiguration),
    autoRollbackConfiguration: optionalKey(AutoRollbackConfiguration),
    outdatedInstancesStrategy: optionalKey(OutdatedInstancesStrategy),
    deploymentStyle: optionalKey(DeploymentStyle),
    blueGreenDeploymentConfiguration: optionalKey(
      BlueGreenDeploymentConfiguration,
    ),
    loadBalancerInfo: optionalKey(LoadBalancerInfo),
    ec2TagSet: optionalKey(EC2TagSet),
    ecsServices: optionalKey(Schema_Array(ECSService)),
    onPremisesTagSet: optionalKey(OnPremisesTagSet),
    ec2DeploymentOptions: optionalKey(EC2DeploymentOptions),
    deploymentQueue: optionalKey(DeploymentQueue),
    terminationHookEnabled: optionalKey(Schema_Boolean),
  }),
);

export type UpdateDeploymentGroupInput = typeof UpdateDeploymentGroupInput.Type;

export const DeploymentGroupInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationName: optionalKey(ApplicationName),
    deploymentGroupId: optionalKey(Schema_String),
    deploymentGroupName: optionalKey(DeploymentGroupName),
    deploymentConfigName: optionalKey(DeploymentConfigName),
    ec2TagFilters: optionalKey(Schema_Array(EC2TagFilter)),
    onPremisesInstanceTagFilters: optionalKey(Schema_Array(TagFilter)),
    autoScalingGroups: optionalKey(Schema_Array(AutoScalingGroup)),
    serviceRoleArn: optionalKey(Schema_String),
    targetRevision: optionalKey(RevisionLocation),
    triggerConfigurations: optionalKey(Schema_Array(TriggerConfig)),
    alarmConfiguration: optionalKey(AlarmConfiguration),
    autoRollbackConfiguration: optionalKey(AutoRollbackConfiguration),
    deploymentStyle: optionalKey(DeploymentStyle),
    outdatedInstancesStrategy: optionalKey(OutdatedInstancesStrategy),
    blueGreenDeploymentConfiguration: optionalKey(
      BlueGreenDeploymentConfiguration,
    ),
    loadBalancerInfo: optionalKey(LoadBalancerInfo),
    lastSuccessfulDeployment: optionalKey(LastDeploymentInfo),
    lastAttemptedDeployment: optionalKey(LastDeploymentInfo),
    ec2TagSet: optionalKey(EC2TagSet),
    onPremisesTagSet: optionalKey(OnPremisesTagSet),
    computePlatform: optionalKey(ComputePlatform),
    ecsServices: optionalKey(Schema_Array(ECSService)),
    ec2DeploymentOptions: optionalKey(EC2DeploymentOptions),
    deploymentQueue: optionalKey(DeploymentQueue),
    terminationHookEnabled: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "DeploymentGroupInfo" }),
);

export type DeploymentGroupInfo = typeof DeploymentGroupInfo.Type;

export const InstanceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deploymentId: optionalKey(Schema_String),
    instanceId: optionalKey(Schema_String),
    status: optionalKey(InstanceStatus),
    lastUpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lifecycleEvents: optionalKey(Schema_Array(LifecycleEvent)),
    instanceType: optionalKey(InstanceType),
  }).annotate({ identifier: "InstanceSummary" }),
);

export type InstanceSummary = typeof InstanceSummary.Type;

export const InstanceTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deploymentId: optionalKey(Schema_String),
    targetId: optionalKey(Schema_String),
    targetArn: optionalKey(Schema_String),
    status: optionalKey(TargetStatus),
    lastUpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lifecycleEvents: optionalKey(Schema_Array(LifecycleEvent)),
    instanceLabel: optionalKey(TargetLabel),
  }).annotate({ identifier: "InstanceTarget" }),
);

export type InstanceTarget = typeof InstanceTarget.Type;

export const LambdaTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deploymentId: optionalKey(Schema_String),
    targetId: optionalKey(Schema_String),
    targetArn: optionalKey(Schema_String),
    status: optionalKey(TargetStatus),
    lastUpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lifecycleEvents: optionalKey(Schema_Array(LifecycleEvent)),
    lambdaFunctionInfo: optionalKey(LambdaFunctionInfo),
  }).annotate({ identifier: "LambdaTarget" }),
);

export type LambdaTarget = typeof LambdaTarget.Type;

export const ECSTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deploymentId: optionalKey(Schema_String),
    targetId: optionalKey(Schema_String),
    targetArn: optionalKey(Schema_String),
    lastUpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lifecycleEvents: optionalKey(Schema_Array(LifecycleEvent)),
    status: optionalKey(TargetStatus),
    taskSetsInfo: optionalKey(Schema_Array(ECSTaskSet)),
  }).annotate({ identifier: "ECSTarget" }),
);

export type ECSTarget = typeof ECSTarget.Type;

export const CloudFormationTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deploymentId: optionalKey(Schema_String),
    targetId: optionalKey(Schema_String),
    lastUpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lifecycleEvents: optionalKey(Schema_Array(LifecycleEvent)),
    status: optionalKey(TargetStatus),
    resourceType: optionalKey(Schema_String),
    targetVersionWeight: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "CloudFormationTarget" }),
);

export type CloudFormationTarget = typeof CloudFormationTarget.Type;

export const CreateDeploymentInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationName: ApplicationName,
    deploymentGroupName: optionalKey(DeploymentGroupName),
    revision: optionalKey(RevisionLocation),
    deploymentConfigName: optionalKey(DeploymentConfigName),
    description: optionalKey(Schema_String),
    ignoreApplicationStopFailures: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    targetInstances: optionalKey(TargetInstances),
    autoRollbackConfiguration: optionalKey(AutoRollbackConfiguration),
    updateOutdatedInstancesOnly: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    fileExistsBehavior: optionalKey(FileExistsBehavior),
    deploymentMode: optionalKey(DeploymentMode),
    overrideAlarmConfiguration: optionalKey(AlarmConfiguration),
    ec2DeploymentOptions: optionalKey(EC2DeploymentOptions),
    priority: optionalKey(DeploymentPriority),
  }),
);

export type CreateDeploymentInput = typeof CreateDeploymentInput.Type;

export const DeploymentInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationName: optionalKey(ApplicationName),
    deploymentGroupName: optionalKey(DeploymentGroupName),
    deploymentConfigName: optionalKey(DeploymentConfigName),
    deploymentId: optionalKey(Schema_String),
    previousRevision: optionalKey(RevisionLocation),
    revision: optionalKey(RevisionLocation),
    status: optionalKey(DeploymentStatus),
    errorInformation: optionalKey(ErrorInformation),
    createTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    startTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    completeTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    deploymentOverview: optionalKey(DeploymentOverview),
    description: optionalKey(Schema_String),
    creator: optionalKey(DeploymentCreator),
    ignoreApplicationStopFailures: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    autoRollbackConfiguration: optionalKey(AutoRollbackConfiguration),
    updateOutdatedInstancesOnly: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    rollbackInfo: optionalKey(RollbackInfo),
    deploymentStyle: optionalKey(DeploymentStyle),
    targetInstances: optionalKey(TargetInstances),
    instanceTerminationWaitTimeStarted: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    blueGreenDeploymentConfiguration: optionalKey(
      BlueGreenDeploymentConfiguration,
    ),
    loadBalancerInfo: optionalKey(LoadBalancerInfo),
    additionalDeploymentStatusInfo: optionalKey(Schema_String),
    fileExistsBehavior: optionalKey(FileExistsBehavior),
    deploymentMode: optionalKey(DeploymentMode),
    deploymentStatusMessages: optionalKey(Schema_Array(Schema_String)),
    computePlatform: optionalKey(ComputePlatform),
    externalId: optionalKey(Schema_String),
    relatedDeployments: optionalKey(RelatedDeployments),
    overrideAlarmConfiguration: optionalKey(AlarmConfiguration),
    ec2DeploymentOptions: optionalKey(EC2DeploymentOptions),
    waitInfo: optionalKey(DeploymentWaitInfo),
    priority: optionalKey(DeploymentPriority),
  }).annotate({ identifier: "DeploymentInfo" }),
);

export type DeploymentInfo = typeof DeploymentInfo.Type;

export const BatchGetApplicationRevisionsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      applicationName: optionalKey(ApplicationName),
      errorMessage: optionalKey(Schema_String),
      revisions: optionalKey(Schema_Array(RevisionInfo)),
    }),
  );

export type BatchGetApplicationRevisionsOutput =
  typeof BatchGetApplicationRevisionsOutput.Type;

export const GetDeploymentConfigOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deploymentConfigInfo: optionalKey(DeploymentConfigInfo),
  }),
);

export type GetDeploymentConfigOutput = typeof GetDeploymentConfigOutput.Type;

export const BatchGetDeploymentGroupsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      deploymentGroupsInfo: optionalKey(Schema_Array(DeploymentGroupInfo)),
      errorMessage: optionalKey(Schema_String),
    }),
);

export type BatchGetDeploymentGroupsOutput =
  typeof BatchGetDeploymentGroupsOutput.Type;

export const GetDeploymentGroupOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deploymentGroupInfo: optionalKey(DeploymentGroupInfo),
  }),
);

export type GetDeploymentGroupOutput = typeof GetDeploymentGroupOutput.Type;

export const BatchGetDeploymentInstancesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      instancesSummary: optionalKey(Schema_Array(InstanceSummary)),
      errorMessage: optionalKey(Schema_String),
    }),
  );

export type BatchGetDeploymentInstancesOutput =
  typeof BatchGetDeploymentInstancesOutput.Type;

export const GetDeploymentInstanceOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      instanceSummary: optionalKey(InstanceSummary),
    }),
);

export type GetDeploymentInstanceOutput =
  typeof GetDeploymentInstanceOutput.Type;

export const DeploymentTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deploymentTargetType: optionalKey(DeploymentTargetType),
    instanceTarget: optionalKey(InstanceTarget),
    lambdaTarget: optionalKey(LambdaTarget),
    ecsTarget: optionalKey(ECSTarget),
    cloudFormationTarget: optionalKey(CloudFormationTarget),
  }).annotate({ identifier: "DeploymentTarget" }),
);

export type DeploymentTarget = typeof DeploymentTarget.Type;

export const BatchGetDeploymentsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deploymentsInfo: optionalKey(Schema_Array(DeploymentInfo)),
  }),
);

export type BatchGetDeploymentsOutput = typeof BatchGetDeploymentsOutput.Type;

export const GetDeploymentOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deploymentInfo: optionalKey(DeploymentInfo),
  }),
);

export type GetDeploymentOutput = typeof GetDeploymentOutput.Type;

export const BatchGetDeploymentTargetsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      deploymentTargets: optionalKey(Schema_Array(DeploymentTarget)),
    }),
);

export type BatchGetDeploymentTargetsOutput =
  typeof BatchGetDeploymentTargetsOutput.Type;

export const GetDeploymentTargetOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deploymentTarget: optionalKey(DeploymentTarget),
  }),
);

export type GetDeploymentTargetOutput = typeof GetDeploymentTargetOutput.Type;
