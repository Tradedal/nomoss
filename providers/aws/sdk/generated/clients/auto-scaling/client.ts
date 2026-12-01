import { AwsClient } from "@nomoss/aws";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import * as Schemas from "./schemas.js";

export const autoScalingService: AwsServiceDefinition = {
  service: "com.amazonaws.autoscaling#AutoScaling_2011_01_01",
  version: "2011-01-01",
  protocol: "awsQuery",
  signingName: "autoscaling",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://autoscaling.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://autoscaling.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://autoscaling.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://autoscaling.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://autoscaling.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://autoscaling.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://autoscaling-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://autoscaling.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://autoscaling-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://autoscaling-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://autoscaling-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://autoscaling-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://autoscaling-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://autoscaling.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://autoscaling.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://autoscaling.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://autoscaling.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://autoscaling.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://autoscaling.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://autoscaling-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://autoscaling-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://autoscaling-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://autoscaling-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://autoscaling-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://autoscaling-fips.{region}.api.amazonwebservices.eu",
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
  xmlNamespace: "http://autoscaling.amazonaws.com/doc/2011-01-01/",
};

const autoScalingErrors = {
  ResourceContentionFault: {
    name: "ResourceContentionFault",
    code: "ResourceContention",
    retryable: null,
    schema: Schemas.ResourceContentionFault,
  },
  ServiceLinkedRoleFailure: {
    name: "ServiceLinkedRoleFailure",
    code: "ServiceLinkedRoleFailure",
    retryable: null,
    schema: Schemas.ServiceLinkedRoleFailure,
  },
  InstanceRefreshInProgressFault: {
    name: "InstanceRefreshInProgressFault",
    code: "InstanceRefreshInProgress",
    retryable: null,
    schema: Schemas.InstanceRefreshInProgressFault,
  },
  AlreadyExistsFault: {
    name: "AlreadyExistsFault",
    code: "AlreadyExists",
    retryable: null,
    schema: Schemas.AlreadyExistsFault,
  },
  LimitExceededFault: {
    name: "LimitExceededFault",
    code: "LimitExceeded",
    retryable: null,
    schema: Schemas.LimitExceededFault,
  },
  ActiveInstanceRefreshNotFoundFault: {
    name: "ActiveInstanceRefreshNotFoundFault",
    code: "ActiveInstanceRefreshNotFound",
    retryable: null,
    schema: Schemas.ActiveInstanceRefreshNotFoundFault,
  },
  ResourceInUseFault: {
    name: "ResourceInUseFault",
    code: "ResourceInUse",
    retryable: null,
    schema: Schemas.ResourceInUseFault,
  },
  ScalingActivityInProgressFault: {
    name: "ScalingActivityInProgressFault",
    code: "ScalingActivityInProgress",
    retryable: null,
    schema: Schemas.ScalingActivityInProgressFault,
  },
  InvalidNextToken: {
    name: "InvalidNextToken",
    code: "InvalidNextToken",
    retryable: null,
    schema: Schemas.InvalidNextToken,
  },
  IdempotentCallInProgressFault: {
    name: "IdempotentCallInProgressFault",
    code: "IdempotentCallInProgress",
    retryable: null,
    schema: Schemas.IdempotentCallInProgressFault,
  },
  IdempotentParameterMismatchError: {
    name: "IdempotentParameterMismatchError",
    code: "IdempotentParameterMismatch",
    retryable: null,
    schema: Schemas.IdempotentParameterMismatchError,
  },
  IrreversibleInstanceRefreshFault: {
    name: "IrreversibleInstanceRefreshFault",
    code: "IrreversibleInstanceRefresh",
    retryable: null,
    schema: Schemas.IrreversibleInstanceRefreshFault,
  },
};

/** The makeAutoScalingClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAutoScalingClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(autoScalingService);
  const bindOperationPages = aws.bindOperationPages(autoScalingService);
  const queryOperation = aws.queryCodec.operation(autoScalingService.version);
  const attachInstancesOperation = queryOperation({
    name: "AttachInstances",
    input: Schemas.AttachInstancesQuery,
    output: Fx.Schema.Void,
    errors: [
      autoScalingErrors.ResourceContentionFault,
      autoScalingErrors.ServiceLinkedRoleFailure,
    ],
  } as const);
  const attachLoadBalancerTargetGroupsOperation = queryOperation({
    name: "AttachLoadBalancerTargetGroups",
    input: Schemas.AttachLoadBalancerTargetGroupsType,
    output: Schemas.AttachLoadBalancerTargetGroupsResultType,
    errors: [
      autoScalingErrors.InstanceRefreshInProgressFault,
      autoScalingErrors.ResourceContentionFault,
      autoScalingErrors.ServiceLinkedRoleFailure,
    ],
  } as const);
  const attachLoadBalancersOperation = queryOperation({
    name: "AttachLoadBalancers",
    input: Schemas.AttachLoadBalancersType,
    output: Schemas.AttachLoadBalancersResultType,
    errors: [
      autoScalingErrors.InstanceRefreshInProgressFault,
      autoScalingErrors.ResourceContentionFault,
      autoScalingErrors.ServiceLinkedRoleFailure,
    ],
  } as const);
  const attachTrafficSourcesOperation = queryOperation({
    name: "AttachTrafficSources",
    input: Schemas.AttachTrafficSourcesType,
    output: Schemas.AttachTrafficSourcesResultType,
    errors: [
      autoScalingErrors.InstanceRefreshInProgressFault,
      autoScalingErrors.ResourceContentionFault,
      autoScalingErrors.ServiceLinkedRoleFailure,
    ],
  } as const);
  const batchDeleteScheduledActionOperation = queryOperation({
    name: "BatchDeleteScheduledAction",
    input: Schemas.BatchDeleteScheduledActionType,
    output: Schemas.BatchDeleteScheduledActionAnswer,
    errors: [autoScalingErrors.ResourceContentionFault],
  } as const);
  const batchPutScheduledUpdateGroupActionOperation = queryOperation({
    name: "BatchPutScheduledUpdateGroupAction",
    input: Schemas.BatchPutScheduledUpdateGroupActionType,
    output: Schemas.BatchPutScheduledUpdateGroupActionAnswer,
    errors: [
      autoScalingErrors.AlreadyExistsFault,
      autoScalingErrors.LimitExceededFault,
      autoScalingErrors.ResourceContentionFault,
    ],
  } as const);
  const cancelInstanceRefreshOperation = queryOperation({
    name: "CancelInstanceRefresh",
    input: Schemas.CancelInstanceRefreshType,
    output: Schemas.CancelInstanceRefreshAnswer,
    errors: [
      autoScalingErrors.ActiveInstanceRefreshNotFoundFault,
      autoScalingErrors.LimitExceededFault,
      autoScalingErrors.ResourceContentionFault,
    ],
  } as const);
  const completeLifecycleActionOperation = queryOperation({
    name: "CompleteLifecycleAction",
    input: Schemas.CompleteLifecycleActionType,
    output: Schemas.CompleteLifecycleActionAnswer,
    errors: [autoScalingErrors.ResourceContentionFault],
  } as const);
  const createAutoScalingGroupOperation = queryOperation({
    name: "CreateAutoScalingGroup",
    input: Schemas.CreateAutoScalingGroupType,
    output: Fx.Schema.Void,
    errors: [
      autoScalingErrors.AlreadyExistsFault,
      autoScalingErrors.LimitExceededFault,
      autoScalingErrors.ResourceContentionFault,
      autoScalingErrors.ServiceLinkedRoleFailure,
    ],
  } as const);
  const createLaunchConfigurationOperation = queryOperation({
    name: "CreateLaunchConfiguration",
    input: Schemas.CreateLaunchConfigurationType,
    output: Fx.Schema.Void,
    errors: [
      autoScalingErrors.AlreadyExistsFault,
      autoScalingErrors.LimitExceededFault,
      autoScalingErrors.ResourceContentionFault,
    ],
  } as const);
  const createOrUpdateTagsOperation = queryOperation({
    name: "CreateOrUpdateTags",
    input: Schemas.CreateOrUpdateTagsType,
    output: Fx.Schema.Void,
    errors: [
      autoScalingErrors.AlreadyExistsFault,
      autoScalingErrors.LimitExceededFault,
      autoScalingErrors.ResourceContentionFault,
      autoScalingErrors.ResourceInUseFault,
    ],
  } as const);
  const deleteAutoScalingGroupOperation = queryOperation({
    name: "DeleteAutoScalingGroup",
    input: Schemas.DeleteAutoScalingGroupType,
    output: Fx.Schema.Void,
    errors: [
      autoScalingErrors.ResourceContentionFault,
      autoScalingErrors.ResourceInUseFault,
      autoScalingErrors.ScalingActivityInProgressFault,
    ],
  } as const);
  const deleteLaunchConfigurationOperation = queryOperation({
    name: "DeleteLaunchConfiguration",
    input: Schemas.LaunchConfigurationNameType,
    output: Fx.Schema.Void,
    errors: [
      autoScalingErrors.ResourceContentionFault,
      autoScalingErrors.ResourceInUseFault,
    ],
  } as const);
  const deleteLifecycleHookOperation = queryOperation({
    name: "DeleteLifecycleHook",
    input: Schemas.DeleteLifecycleHookType,
    output: Schemas.DeleteLifecycleHookAnswer,
    errors: [autoScalingErrors.ResourceContentionFault],
  } as const);
  const deleteNotificationConfigurationOperation = queryOperation({
    name: "DeleteNotificationConfiguration",
    input: Schemas.DeleteNotificationConfigurationType,
    output: Fx.Schema.Void,
    errors: [autoScalingErrors.ResourceContentionFault],
  } as const);
  const deletePolicyOperation = queryOperation({
    name: "DeletePolicy",
    input: Schemas.DeletePolicyType,
    output: Fx.Schema.Void,
    errors: [
      autoScalingErrors.ResourceContentionFault,
      autoScalingErrors.ServiceLinkedRoleFailure,
    ],
  } as const);
  const deleteScheduledActionOperation = queryOperation({
    name: "DeleteScheduledAction",
    input: Schemas.DeleteScheduledActionType,
    output: Fx.Schema.Void,
    errors: [autoScalingErrors.ResourceContentionFault],
  } as const);
  const deleteTagsOperation = queryOperation({
    name: "DeleteTags",
    input: Schemas.DeleteTagsType,
    output: Fx.Schema.Void,
    errors: [
      autoScalingErrors.ResourceContentionFault,
      autoScalingErrors.ResourceInUseFault,
    ],
  } as const);
  const deleteWarmPoolOperation = queryOperation({
    name: "DeleteWarmPool",
    input: Schemas.DeleteWarmPoolType,
    output: Schemas.DeleteWarmPoolAnswer,
    errors: [
      autoScalingErrors.LimitExceededFault,
      autoScalingErrors.ResourceContentionFault,
      autoScalingErrors.ResourceInUseFault,
      autoScalingErrors.ScalingActivityInProgressFault,
    ],
  } as const);
  const describeAccountLimitsOperation = queryOperation({
    name: "DescribeAccountLimits",
    input: Schemas.Unit,
    output: Schemas.DescribeAccountLimitsAnswer,
    errors: [autoScalingErrors.ResourceContentionFault],
  } as const);
  const describeAccountSettingsOperation = queryOperation({
    name: "DescribeAccountSettings",
    input: Schemas.DescribeAccountSettingsType,
    output: Schemas.DescribeAccountSettingsAnswer,
    errors: [autoScalingErrors.InvalidNextToken],
  } as const);
  const describeAdjustmentTypesOperation = queryOperation({
    name: "DescribeAdjustmentTypes",
    input: Schemas.Unit,
    output: Schemas.DescribeAdjustmentTypesAnswer,
    errors: [autoScalingErrors.ResourceContentionFault],
  } as const);
  const describeAutoScalingGroupsOperation = queryOperation({
    name: "DescribeAutoScalingGroups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.AutoScalingGroupNamesType,
    output: Schemas.AutoScalingGroupsType,
    errors: [
      autoScalingErrors.InvalidNextToken,
      autoScalingErrors.ResourceContentionFault,
    ],
  } as const);
  const describeAutoScalingInstancesOperation = queryOperation({
    name: "DescribeAutoScalingInstances",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeAutoScalingInstancesType,
    output: Schemas.AutoScalingInstancesType,
    errors: [
      autoScalingErrors.InvalidNextToken,
      autoScalingErrors.ResourceContentionFault,
    ],
  } as const);
  const describeAutoScalingNotificationTypesOperation = queryOperation({
    name: "DescribeAutoScalingNotificationTypes",
    input: Schemas.Unit,
    output: Schemas.DescribeAutoScalingNotificationTypesAnswer,
    errors: [autoScalingErrors.ResourceContentionFault],
  } as const);
  const describeInstanceRefreshesOperation = queryOperation({
    name: "DescribeInstanceRefreshes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeInstanceRefreshesType,
    output: Schemas.DescribeInstanceRefreshesAnswer,
    errors: [
      autoScalingErrors.InvalidNextToken,
      autoScalingErrors.ResourceContentionFault,
    ],
  } as const);
  const describeLaunchConfigurationsOperation = queryOperation({
    name: "DescribeLaunchConfigurations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.LaunchConfigurationNamesType,
    output: Schemas.LaunchConfigurationsType,
    errors: [
      autoScalingErrors.InvalidNextToken,
      autoScalingErrors.ResourceContentionFault,
    ],
  } as const);
  const describeLifecycleHookTypesOperation = queryOperation({
    name: "DescribeLifecycleHookTypes",
    input: Schemas.Unit,
    output: Schemas.DescribeLifecycleHookTypesAnswer,
    errors: [autoScalingErrors.ResourceContentionFault],
  } as const);
  const describeLifecycleHooksOperation = queryOperation({
    name: "DescribeLifecycleHooks",
    input: Schemas.DescribeLifecycleHooksType,
    output: Schemas.DescribeLifecycleHooksAnswer,
    errors: [autoScalingErrors.ResourceContentionFault],
  } as const);
  const describeLoadBalancerTargetGroupsOperation = queryOperation({
    name: "DescribeLoadBalancerTargetGroups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeLoadBalancerTargetGroupsRequest,
    output: Schemas.DescribeLoadBalancerTargetGroupsResponse,
    errors: [
      autoScalingErrors.InvalidNextToken,
      autoScalingErrors.ResourceContentionFault,
    ],
  } as const);
  const describeLoadBalancersOperation = queryOperation({
    name: "DescribeLoadBalancers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeLoadBalancersRequest,
    output: Schemas.DescribeLoadBalancersResponse,
    errors: [
      autoScalingErrors.InvalidNextToken,
      autoScalingErrors.ResourceContentionFault,
    ],
  } as const);
  const describeMetricCollectionTypesOperation = queryOperation({
    name: "DescribeMetricCollectionTypes",
    input: Schemas.Unit,
    output: Schemas.DescribeMetricCollectionTypesAnswer,
    errors: [autoScalingErrors.ResourceContentionFault],
  } as const);
  const describeNotificationConfigurationsOperation = queryOperation({
    name: "DescribeNotificationConfigurations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeNotificationConfigurationsType,
    output: Schemas.DescribeNotificationConfigurationsAnswer,
    errors: [
      autoScalingErrors.InvalidNextToken,
      autoScalingErrors.ResourceContentionFault,
    ],
  } as const);
  const describePoliciesOperation = queryOperation({
    name: "DescribePolicies",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribePoliciesType,
    output: Schemas.PoliciesType,
    errors: [
      autoScalingErrors.InvalidNextToken,
      autoScalingErrors.ResourceContentionFault,
      autoScalingErrors.ServiceLinkedRoleFailure,
    ],
  } as const);
  const describeScalingActivitiesOperation = queryOperation({
    name: "DescribeScalingActivities",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeScalingActivitiesType,
    output: Schemas.ActivitiesType,
    errors: [
      autoScalingErrors.InvalidNextToken,
      autoScalingErrors.ResourceContentionFault,
    ],
  } as const);
  const describeScalingProcessTypesOperation = queryOperation({
    name: "DescribeScalingProcessTypes",
    input: Schemas.Unit,
    output: Schemas.ProcessesType,
    errors: [autoScalingErrors.ResourceContentionFault],
  } as const);
  const describeScheduledActionsOperation = queryOperation({
    name: "DescribeScheduledActions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeScheduledActionsType,
    output: Schemas.ScheduledActionsType,
    errors: [
      autoScalingErrors.InvalidNextToken,
      autoScalingErrors.ResourceContentionFault,
    ],
  } as const);
  const describeTagsOperation = queryOperation({
    name: "DescribeTags",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeTagsType,
    output: Schemas.TagsType,
    errors: [
      autoScalingErrors.InvalidNextToken,
      autoScalingErrors.ResourceContentionFault,
    ],
  } as const);
  const describeTerminationPolicyTypesOperation = queryOperation({
    name: "DescribeTerminationPolicyTypes",
    input: Schemas.Unit,
    output: Schemas.DescribeTerminationPolicyTypesAnswer,
    errors: [autoScalingErrors.ResourceContentionFault],
  } as const);
  const describeTrafficSourcesOperation = queryOperation({
    name: "DescribeTrafficSources",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeTrafficSourcesRequest,
    output: Schemas.DescribeTrafficSourcesResponse,
    errors: [
      autoScalingErrors.InvalidNextToken,
      autoScalingErrors.ResourceContentionFault,
    ],
  } as const);
  const describeWarmPoolOperation = queryOperation({
    name: "DescribeWarmPool",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeWarmPoolType,
    output: Schemas.DescribeWarmPoolAnswer,
    errors: [
      autoScalingErrors.InvalidNextToken,
      autoScalingErrors.LimitExceededFault,
      autoScalingErrors.ResourceContentionFault,
    ],
  } as const);
  const detachInstancesOperation = queryOperation({
    name: "DetachInstances",
    input: Schemas.DetachInstancesQuery,
    output: Schemas.DetachInstancesAnswer,
    errors: [autoScalingErrors.ResourceContentionFault],
  } as const);
  const detachLoadBalancerTargetGroupsOperation = queryOperation({
    name: "DetachLoadBalancerTargetGroups",
    input: Schemas.DetachLoadBalancerTargetGroupsType,
    output: Schemas.DetachLoadBalancerTargetGroupsResultType,
    errors: [autoScalingErrors.ResourceContentionFault],
  } as const);
  const detachLoadBalancersOperation = queryOperation({
    name: "DetachLoadBalancers",
    input: Schemas.DetachLoadBalancersType,
    output: Schemas.DetachLoadBalancersResultType,
    errors: [autoScalingErrors.ResourceContentionFault],
  } as const);
  const detachTrafficSourcesOperation = queryOperation({
    name: "DetachTrafficSources",
    input: Schemas.DetachTrafficSourcesType,
    output: Schemas.DetachTrafficSourcesResultType,
    errors: [autoScalingErrors.ResourceContentionFault],
  } as const);
  const disableMetricsCollectionOperation = queryOperation({
    name: "DisableMetricsCollection",
    input: Schemas.DisableMetricsCollectionQuery,
    output: Fx.Schema.Void,
    errors: [autoScalingErrors.ResourceContentionFault],
  } as const);
  const enableMetricsCollectionOperation = queryOperation({
    name: "EnableMetricsCollection",
    input: Schemas.EnableMetricsCollectionQuery,
    output: Fx.Schema.Void,
    errors: [autoScalingErrors.ResourceContentionFault],
  } as const);
  const enterStandbyOperation = queryOperation({
    name: "EnterStandby",
    input: Schemas.EnterStandbyQuery,
    output: Schemas.EnterStandbyAnswer,
    errors: [autoScalingErrors.ResourceContentionFault],
  } as const);
  const executePolicyOperation = queryOperation({
    name: "ExecutePolicy",
    input: Schemas.ExecutePolicyType,
    output: Fx.Schema.Void,
    errors: [
      autoScalingErrors.ResourceContentionFault,
      autoScalingErrors.ScalingActivityInProgressFault,
    ],
  } as const);
  const exitStandbyOperation = queryOperation({
    name: "ExitStandby",
    input: Schemas.ExitStandbyQuery,
    output: Schemas.ExitStandbyAnswer,
    errors: [autoScalingErrors.ResourceContentionFault],
  } as const);
  const getPredictiveScalingForecastOperation = queryOperation({
    name: "GetPredictiveScalingForecast",
    input: Schemas.GetPredictiveScalingForecastType,
    output: Schemas.GetPredictiveScalingForecastAnswer,
    errors: [autoScalingErrors.ResourceContentionFault],
  } as const);
  const launchInstancesOperation = queryOperation({
    name: "LaunchInstances",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.LaunchInstancesRequest,
    output: Schemas.LaunchInstancesResult,
    errors: [
      autoScalingErrors.IdempotentCallInProgressFault,
      autoScalingErrors.IdempotentParameterMismatchError,
      autoScalingErrors.ResourceContentionFault,
    ],
  } as const);
  const putAccountSettingOperation = queryOperation({
    name: "PutAccountSetting",
    input: Schemas.PutAccountSettingType,
    output: Schemas.PutAccountSettingAnswer,
    errors: [],
  } as const);
  const putLifecycleHookOperation = queryOperation({
    name: "PutLifecycleHook",
    input: Schemas.PutLifecycleHookType,
    output: Schemas.PutLifecycleHookAnswer,
    errors: [
      autoScalingErrors.LimitExceededFault,
      autoScalingErrors.ResourceContentionFault,
    ],
  } as const);
  const putNotificationConfigurationOperation = queryOperation({
    name: "PutNotificationConfiguration",
    input: Schemas.PutNotificationConfigurationType,
    output: Fx.Schema.Void,
    errors: [
      autoScalingErrors.LimitExceededFault,
      autoScalingErrors.ResourceContentionFault,
      autoScalingErrors.ServiceLinkedRoleFailure,
    ],
  } as const);
  const putScalingPolicyOperation = queryOperation({
    name: "PutScalingPolicy",
    input: Schemas.PutScalingPolicyType,
    output: Schemas.PolicyARNType,
    errors: [
      autoScalingErrors.LimitExceededFault,
      autoScalingErrors.ResourceContentionFault,
      autoScalingErrors.ServiceLinkedRoleFailure,
    ],
  } as const);
  const putScheduledUpdateGroupActionOperation = queryOperation({
    name: "PutScheduledUpdateGroupAction",
    input: Schemas.PutScheduledUpdateGroupActionType,
    output: Fx.Schema.Void,
    errors: [
      autoScalingErrors.AlreadyExistsFault,
      autoScalingErrors.LimitExceededFault,
      autoScalingErrors.ResourceContentionFault,
    ],
  } as const);
  const putWarmPoolOperation = queryOperation({
    name: "PutWarmPool",
    input: Schemas.PutWarmPoolType,
    output: Schemas.PutWarmPoolAnswer,
    errors: [
      autoScalingErrors.InstanceRefreshInProgressFault,
      autoScalingErrors.LimitExceededFault,
      autoScalingErrors.ResourceContentionFault,
    ],
  } as const);
  const recordLifecycleActionHeartbeatOperation = queryOperation({
    name: "RecordLifecycleActionHeartbeat",
    input: Schemas.RecordLifecycleActionHeartbeatType,
    output: Schemas.RecordLifecycleActionHeartbeatAnswer,
    errors: [autoScalingErrors.ResourceContentionFault],
  } as const);
  const resumeProcessesOperation = queryOperation({
    name: "ResumeProcesses",
    input: Schemas.ScalingProcessQuery,
    output: Fx.Schema.Void,
    errors: [
      autoScalingErrors.ResourceContentionFault,
      autoScalingErrors.ResourceInUseFault,
    ],
  } as const);
  const rollbackInstanceRefreshOperation = queryOperation({
    name: "RollbackInstanceRefresh",
    input: Schemas.RollbackInstanceRefreshType,
    output: Schemas.RollbackInstanceRefreshAnswer,
    errors: [
      autoScalingErrors.ActiveInstanceRefreshNotFoundFault,
      autoScalingErrors.IrreversibleInstanceRefreshFault,
      autoScalingErrors.LimitExceededFault,
      autoScalingErrors.ResourceContentionFault,
    ],
  } as const);
  const setDesiredCapacityOperation = queryOperation({
    name: "SetDesiredCapacity",
    input: Schemas.SetDesiredCapacityType,
    output: Fx.Schema.Void,
    errors: [
      autoScalingErrors.ResourceContentionFault,
      autoScalingErrors.ScalingActivityInProgressFault,
    ],
  } as const);
  const setInstanceHealthOperation = queryOperation({
    name: "SetInstanceHealth",
    input: Schemas.SetInstanceHealthQuery,
    output: Fx.Schema.Void,
    errors: [autoScalingErrors.ResourceContentionFault],
  } as const);
  const setInstanceProtectionOperation = queryOperation({
    name: "SetInstanceProtection",
    input: Schemas.SetInstanceProtectionQuery,
    output: Schemas.SetInstanceProtectionAnswer,
    errors: [
      autoScalingErrors.LimitExceededFault,
      autoScalingErrors.ResourceContentionFault,
    ],
  } as const);
  const startInstanceRefreshOperation = queryOperation({
    name: "StartInstanceRefresh",
    input: Schemas.StartInstanceRefreshType,
    output: Schemas.StartInstanceRefreshAnswer,
    errors: [
      autoScalingErrors.InstanceRefreshInProgressFault,
      autoScalingErrors.LimitExceededFault,
      autoScalingErrors.ResourceContentionFault,
    ],
  } as const);
  const suspendProcessesOperation = queryOperation({
    name: "SuspendProcesses",
    input: Schemas.ScalingProcessQuery,
    output: Fx.Schema.Void,
    errors: [
      autoScalingErrors.ResourceContentionFault,
      autoScalingErrors.ResourceInUseFault,
    ],
  } as const);
  const terminateInstanceInAutoScalingGroupOperation = queryOperation({
    name: "TerminateInstanceInAutoScalingGroup",
    input: Schemas.TerminateInstanceInAutoScalingGroupType,
    output: Schemas.ActivityType,
    errors: [
      autoScalingErrors.ResourceContentionFault,
      autoScalingErrors.ScalingActivityInProgressFault,
    ],
  } as const);
  const updateAutoScalingGroupOperation = queryOperation({
    name: "UpdateAutoScalingGroup",
    input: Schemas.UpdateAutoScalingGroupType,
    output: Fx.Schema.Void,
    errors: [
      autoScalingErrors.ResourceContentionFault,
      autoScalingErrors.ScalingActivityInProgressFault,
      autoScalingErrors.ServiceLinkedRoleFailure,
    ],
  } as const);
  return {
    /** Attaches one or more EC2 instances to the specified Auto Scaling group. Success means AWS accepted the request. */
    attachInstances: bindOperation(attachInstancesOperation),
    /** This API operation is superseded by AttachTrafficSources, which can attach multiple traffic sources types. We recommend using AttachTrafficSources to simplify how you manage traffic sources. However, we continue to support AttachLoadBalancerTargetGroups. You can use both the original AttachLoadBalancerTargetGroups API operation and AttachTrafficSources on the same Auto Scaling group. */
    attachLoadBalancerTargetGroups: bindOperation(
      attachLoadBalancerTargetGroupsOperation,
    ),
    /** This API operation is superseded by AttachTrafficSources, which can attach multiple traffic sources types. We recommend using AttachTrafficSources to simplify how you manage traffic sources. However, we continue to support AttachLoadBalancers. You can use both the original AttachLoadBalancers API operation and AttachTrafficSources on the same Auto Scaling group. */
    attachLoadBalancers: bindOperation(attachLoadBalancersOperation),
    /** Attaches one or more traffic sources to the specified Auto Scaling group. */
    attachTrafficSources: bindOperation(attachTrafficSourcesOperation),
    /** Deletes one or more scheduled actions for the specified Auto Scaling group. */
    batchDeleteScheduledAction: bindOperation(
      batchDeleteScheduledActionOperation,
    ),
    /** Creates or updates one or more scheduled scaling actions for an Auto Scaling group. */
    batchPutScheduledUpdateGroupAction: bindOperation(
      batchPutScheduledUpdateGroupActionOperation,
    ),
    /** Cancels an instance refresh or rollback that is in progress. If an instance refresh or rollback is not in progress, an ActiveInstanceRefreshNotFound error occurs. */
    cancelInstanceRefresh: bindOperation(cancelInstanceRefreshOperation),
    /** Completes the lifecycle action for the specified token or instance with the specified result. */
    completeLifecycleAction: bindOperation(completeLifecycleActionOperation),
    /** We strongly recommend using a launch template when calling this operation to ensure full functionality for Amazon EC2 Auto Scaling and Amazon EC2. Success means AWS accepted the request. */
    createAutoScalingGroup: bindOperation(createAutoScalingGroupOperation),
    /** Creates a launch configuration. Success means AWS accepted the request. */
    createLaunchConfiguration: bindOperation(
      createLaunchConfigurationOperation,
    ),
    /** Creates or updates tags for the specified Auto Scaling group. Success means AWS accepted the request. */
    createOrUpdateTags: bindOperation(createOrUpdateTagsOperation),
    /** Deletes the specified Auto Scaling group. Success means AWS accepted the request. */
    deleteAutoScalingGroup: bindOperation(deleteAutoScalingGroupOperation),
    /** Deletes the specified launch configuration. Success means AWS accepted the request. */
    deleteLaunchConfiguration: bindOperation(
      deleteLaunchConfigurationOperation,
    ),
    /** Deletes the specified lifecycle hook. */
    deleteLifecycleHook: bindOperation(deleteLifecycleHookOperation),
    /** Deletes the specified notification. Success means AWS accepted the request. */
    deleteNotificationConfiguration: bindOperation(
      deleteNotificationConfigurationOperation,
    ),
    /** Deletes the specified scaling policy. Success means AWS accepted the request. */
    deletePolicy: bindOperation(deletePolicyOperation),
    /** Deletes the specified scheduled action. Success means AWS accepted the request. */
    deleteScheduledAction: bindOperation(deleteScheduledActionOperation),
    /** Deletes the specified tags. Success means AWS accepted the request. */
    deleteTags: bindOperation(deleteTagsOperation),
    /** Deletes the warm pool for the specified Auto Scaling group. */
    deleteWarmPool: bindOperation(deleteWarmPoolOperation),
    /** Describes the current Amazon EC2 Auto Scaling resource quotas for your account. */
    describeAccountLimits: bindOperation(describeAccountLimitsOperation),
    /** Describes the current Amazon EC2 Auto Scaling account settings for your account. Account settings are a framework that allows you to enable or disable features for your account. The framework also gives you visibility into features that will be enforced by a given date, providing a time window to prepare for backwards-incompatible changes. */
    describeAccountSettings: bindOperation(describeAccountSettingsOperation),
    /** Describes the available adjustment types for step scaling and simple scaling policies. */
    describeAdjustmentTypes: bindOperation(describeAdjustmentTypesOperation),
    /** Gets information about the Auto Scaling groups in the account and Region. This call returns one page. Use describeAutoScalingGroupsPages to read subsequent pages. */
    describeAutoScalingGroups: bindOperation(
      describeAutoScalingGroupsOperation,
    ),
    /** Gets information about the Auto Scaling instances in the account and Region. This call returns one page. Use describeAutoScalingInstancesPages to read subsequent pages. */
    describeAutoScalingInstances: bindOperation(
      describeAutoScalingInstancesOperation,
    ),
    /** Describes the notification types that are supported by Amazon EC2 Auto Scaling. */
    describeAutoScalingNotificationTypes: bindOperation(
      describeAutoScalingNotificationTypesOperation,
    ),
    /** Gets information about the instance refreshes for the specified Auto Scaling group from the previous six weeks. This call returns one page. Use describeInstanceRefreshesPages to read subsequent pages. */
    describeInstanceRefreshes: bindOperation(
      describeInstanceRefreshesOperation,
    ),
    /** Gets information about the launch configurations in the account and Region. This call returns one page. Use describeLaunchConfigurationsPages to read subsequent pages. */
    describeLaunchConfigurations: bindOperation(
      describeLaunchConfigurationsOperation,
    ),
    /** Describes the available types of lifecycle hooks. */
    describeLifecycleHookTypes: bindOperation(
      describeLifecycleHookTypesOperation,
    ),
    /** Gets information about the lifecycle hooks for the specified Auto Scaling group. */
    describeLifecycleHooks: bindOperation(describeLifecycleHooksOperation),
    /** This API operation is superseded by DescribeTrafficSources, which can describe multiple traffic sources types. We recommend using DetachTrafficSources to simplify how you manage traffic sources. However, we continue to support DescribeLoadBalancerTargetGroups. You can use both the original DescribeLoadBalancerTargetGroups API operation and DescribeTrafficSources on the same Auto Scaling group. This call returns one page. Use describeLoadBalancerTargetGroupsPages to read subsequent pages. */
    describeLoadBalancerTargetGroups: bindOperation(
      describeLoadBalancerTargetGroupsOperation,
    ),
    /** This API operation is superseded by DescribeTrafficSources, which can describe multiple traffic sources types. We recommend using DescribeTrafficSources to simplify how you manage traffic sources. However, we continue to support DescribeLoadBalancers. You can use both the original DescribeLoadBalancers API operation and DescribeTrafficSources on the same Auto Scaling group. This call returns one page. Use describeLoadBalancersPages to read subsequent pages. */
    describeLoadBalancers: bindOperation(describeLoadBalancersOperation),
    /** Describes the available CloudWatch metrics for Amazon EC2 Auto Scaling. */
    describeMetricCollectionTypes: bindOperation(
      describeMetricCollectionTypesOperation,
    ),
    /** Gets information about the Amazon SNS notifications that are configured for one or more Auto Scaling groups. This call returns one page. Use describeNotificationConfigurationsPages to read subsequent pages. */
    describeNotificationConfigurations: bindOperation(
      describeNotificationConfigurationsOperation,
    ),
    /** Gets information about the scaling policies in the account and Region. This call returns one page. Use describePoliciesPages to read subsequent pages. */
    describePolicies: bindOperation(describePoliciesOperation),
    /** Gets information about the scaling activities in the account and Region. This call returns one page. Use describeScalingActivitiesPages to read subsequent pages. */
    describeScalingActivities: bindOperation(
      describeScalingActivitiesOperation,
    ),
    /** Describes the scaling process types for use with the ResumeProcesses and SuspendProcesses APIs. */
    describeScalingProcessTypes: bindOperation(
      describeScalingProcessTypesOperation,
    ),
    /** Gets information about the scheduled actions that haven't run or that have not reached their end time. This call returns one page. Use describeScheduledActionsPages to read subsequent pages. */
    describeScheduledActions: bindOperation(describeScheduledActionsOperation),
    /** Describes the specified tags. This call returns one page. Use describeTagsPages to read subsequent pages. */
    describeTags: bindOperation(describeTagsOperation),
    /** Describes the termination policies supported by Amazon EC2 Auto Scaling. */
    describeTerminationPolicyTypes: bindOperation(
      describeTerminationPolicyTypesOperation,
    ),
    /** Gets information about the traffic sources for the specified Auto Scaling group. This call returns one page. Use describeTrafficSourcesPages to read subsequent pages. */
    describeTrafficSources: bindOperation(describeTrafficSourcesOperation),
    /** Gets information about a warm pool and its instances. This call returns one page. Use describeWarmPoolPages to read subsequent pages. */
    describeWarmPool: bindOperation(describeWarmPoolOperation),
    /** Removes one or more instances from the specified Auto Scaling group. */
    detachInstances: bindOperation(detachInstancesOperation),
    /** This API operation is superseded by DetachTrafficSources, which can detach multiple traffic sources types. We recommend using DetachTrafficSources to simplify how you manage traffic sources. However, we continue to support DetachLoadBalancerTargetGroups. You can use both the original DetachLoadBalancerTargetGroups API operation and DetachTrafficSources on the same Auto Scaling group. */
    detachLoadBalancerTargetGroups: bindOperation(
      detachLoadBalancerTargetGroupsOperation,
    ),
    /** This API operation is superseded by DetachTrafficSources, which can detach multiple traffic sources types. We recommend using DetachTrafficSources to simplify how you manage traffic sources. However, we continue to support DetachLoadBalancers. You can use both the original DetachLoadBalancers API operation and DetachTrafficSources on the same Auto Scaling group. */
    detachLoadBalancers: bindOperation(detachLoadBalancersOperation),
    /** Detaches one or more traffic sources from the specified Auto Scaling group. */
    detachTrafficSources: bindOperation(detachTrafficSourcesOperation),
    /** Disables group metrics collection for the specified Auto Scaling group. Success means AWS accepted the request. */
    disableMetricsCollection: bindOperation(disableMetricsCollectionOperation),
    /** Enables group metrics collection for the specified Auto Scaling group. Success means AWS accepted the request. */
    enableMetricsCollection: bindOperation(enableMetricsCollectionOperation),
    /** Moves the specified instances into the standby state. */
    enterStandby: bindOperation(enterStandbyOperation),
    /** Executes the specified policy. This can be useful for testing the design of your scaling policy. Success means AWS accepted the request. */
    executePolicy: bindOperation(executePolicyOperation),
    /** Moves the specified instances out of the standby state. */
    exitStandby: bindOperation(exitStandbyOperation),
    /** Retrieves the forecast data for a predictive scaling policy. */
    getPredictiveScalingForecast: bindOperation(
      getPredictiveScalingForecastOperation,
    ),
    /** Launches a specified number of instances in an Auto Scaling group. Returns instance IDs and other details if launch is successful or error details if launch is unsuccessful. */
    launchInstances: bindOperation(launchInstancesOperation),
    /** Modifies an account setting for your account. You can use this operation to opt in or opt out of features provided through account settings when permitted. Account settings give you control over features that might have backwards-incompatible changes. When Amazon EC2 Auto Scaling introduces such changes, account settings allow you to test and adopt new features. Some account settings are enforced after a specified date. This means that after the enforcement date, you can no longer modify the setting. */
    putAccountSetting: bindOperation(putAccountSettingOperation),
    /** Creates or updates a lifecycle hook for the specified Auto Scaling group. */
    putLifecycleHook: bindOperation(putLifecycleHookOperation),
    /** Configures an Auto Scaling group to send notifications when specified events take place. Subscribers to the specified topic can have messages delivered to an endpoint such as a web server or an email address. Success means AWS accepted the request. */
    putNotificationConfiguration: bindOperation(
      putNotificationConfigurationOperation,
    ),
    /** Creates or updates a scaling policy for an Auto Scaling group. Scaling policies are used to scale an Auto Scaling group based on configurable metrics. If no policies are defined, the dynamic scaling and predictive scaling features are not used. */
    putScalingPolicy: bindOperation(putScalingPolicyOperation),
    /** Creates or updates a scheduled scaling action for an Auto Scaling group. Success means AWS accepted the request. */
    putScheduledUpdateGroupAction: bindOperation(
      putScheduledUpdateGroupActionOperation,
    ),
    /** Creates or updates a warm pool for the specified Auto Scaling group. A warm pool is a pool of pre-initialized EC2 instances that sits alongside the Auto Scaling group. Whenever your application needs to scale out, the Auto Scaling group can draw on the warm pool to meet its new desired capacity. */
    putWarmPool: bindOperation(putWarmPoolOperation),
    /** Records a heartbeat for the lifecycle action associated with the specified token or instance. This extends the timeout by the length of time defined using the PutLifecycleHook API call. */
    recordLifecycleActionHeartbeat: bindOperation(
      recordLifecycleActionHeartbeatOperation,
    ),
    /** Resumes the specified suspended auto scaling processes, or all suspended process, for the specified Auto Scaling group. Success means AWS accepted the request. */
    resumeProcesses: bindOperation(resumeProcessesOperation),
    /** Cancels an instance refresh that is in progress and rolls back any changes that it made. Amazon EC2 Auto Scaling replaces any instances that were replaced during the instance refresh. This restores your Auto Scaling group to the configuration that it was using before the start of the instance refresh. */
    rollbackInstanceRefresh: bindOperation(rollbackInstanceRefreshOperation),
    /** Sets the size of the specified Auto Scaling group. Success means AWS accepted the request. */
    setDesiredCapacity: bindOperation(setDesiredCapacityOperation),
    /** Sets the health status of the specified instance. Success means AWS accepted the request. */
    setInstanceHealth: bindOperation(setInstanceHealthOperation),
    /** Updates the instance protection settings of the specified instances. This operation cannot be called on instances in a warm pool. */
    setInstanceProtection: bindOperation(setInstanceProtectionOperation),
    /** Starts an instance refresh. */
    startInstanceRefresh: bindOperation(startInstanceRefreshOperation),
    /** Suspends the specified auto scaling processes, or all processes, for the specified Auto Scaling group. Success means AWS accepted the request. */
    suspendProcesses: bindOperation(suspendProcessesOperation),
    /** Terminates the specified instance and optionally adjusts the desired group size. This operation cannot be called on instances in a warm pool. */
    terminateInstanceInAutoScalingGroup: bindOperation(
      terminateInstanceInAutoScalingGroupOperation,
    ),
    /** We strongly recommend that all Auto Scaling groups use launch templates to ensure full functionality for Amazon EC2 Auto Scaling and Amazon EC2. Success means AWS accepted the request. */
    updateAutoScalingGroup: bindOperation(updateAutoScalingGroupOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAutoScalingGroupsPages: bindOperationPages(
      describeAutoScalingGroupsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAutoScalingInstancesPages: bindOperationPages(
      describeAutoScalingInstancesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInstanceRefreshesPages: bindOperationPages(
      describeInstanceRefreshesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeLaunchConfigurationsPages: bindOperationPages(
      describeLaunchConfigurationsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeLoadBalancerTargetGroupsPages: bindOperationPages(
      describeLoadBalancerTargetGroupsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeLoadBalancersPages: bindOperationPages(
      describeLoadBalancersOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeNotificationConfigurationsPages: bindOperationPages(
      describeNotificationConfigurationsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describePoliciesPages: bindOperationPages(describePoliciesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeScalingActivitiesPages: bindOperationPages(
      describeScalingActivitiesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeScheduledActionsPages: bindOperationPages(
      describeScheduledActionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeTagsPages: bindOperationPages(describeTagsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeTrafficSourcesPages: bindOperationPages(
      describeTrafficSourcesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeWarmPoolPages: bindOperationPages(describeWarmPoolOperation),
  };
});
