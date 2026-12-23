// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  isUnique,
  Json,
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
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\.\\*\\-]+$", "u")),
);

export const AssociateGatewayWithClusterRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      gateway: Schema_String,
      cluster: Schema_String,
    }),
  );

export type AssociateGatewayWithClusterRequest =
  typeof AssociateGatewayWithClusterRequest.Type;

export const ClientException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }),
);

export type ClientException = typeof ClientException.Type;

export const ClusterNotFoundException = ClientException;

export type ClusterNotFoundException = typeof ClusterNotFoundException.Type;

export const GatewayNotFoundException = ClientException;

export type GatewayNotFoundException = typeof GatewayNotFoundException.Type;

export const InvalidParameterException = ClientException;

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const UnsupportedFeatureException = ClientException;

export type UnsupportedFeatureException =
  typeof UnsupportedFeatureException.Type;

export const AccessDeniedException = ClientException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ServerException = ClientException;

export type ServerException = typeof ServerException.Type;

export const ContinueServiceDeploymentResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceDeploymentArn: optionalKey(Schema_String),
    }),
  );

export type ContinueServiceDeploymentResponse =
  typeof ContinueServiceDeploymentResponse.Type;

export const ServiceDeploymentNotFoundException = ClientException;

export type ServiceDeploymentNotFoundException =
  typeof ServiceDeploymentNotFoundException.Type;

export const LimitExceededException = ClientException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const UpdateInProgressException = ClientException;

export type UpdateInProgressException = typeof UpdateInProgressException.Type;

export const NamespaceNotFoundException = ClientException;

export type NamespaceNotFoundException = typeof NamespaceNotFoundException.Type;

export const PlatformUnknownException = ClientException;

export type PlatformUnknownException = typeof PlatformUnknownException.Type;

export const PlatformTaskDefinitionIncompatibilityException = ClientException;

export type PlatformTaskDefinitionIncompatibilityException =
  typeof PlatformTaskDefinitionIncompatibilityException.Type;

export const ServiceNotActiveException = ClientException;

export type ServiceNotActiveException = typeof ServiceNotActiveException.Type;

export const ServiceNotFoundException = ClientException;

export type ServiceNotFoundException = typeof ServiceNotFoundException.Type;

export const TargetNotFoundException = ClientException;

export type TargetNotFoundException = typeof TargetNotFoundException.Type;

export const DeleteCapacityProviderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      capacityProvider: Schema_String,
      cluster: optionalKey(Schema_String),
    }),
);

export type DeleteCapacityProviderRequest =
  typeof DeleteCapacityProviderRequest.Type;

export const DeleteClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cluster: Schema_String,
  }),
);

export type DeleteClusterRequest = typeof DeleteClusterRequest.Type;

export const ClusterContainsCapacityProviderException = ClientException;

export type ClusterContainsCapacityProviderException =
  typeof ClusterContainsCapacityProviderException.Type;

export const ClusterContainsContainerInstancesException = ClientException;

export type ClusterContainsContainerInstancesException =
  typeof ClusterContainsContainerInstancesException.Type;

export const ClusterContainsServicesException = ClientException;

export type ClusterContainsServicesException =
  typeof ClusterContainsServicesException.Type;

export const ClusterContainsTasksException = ClientException;

export type ClusterContainsTasksException =
  typeof ClusterContainsTasksException.Type;

export const DeleteDaemonRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    daemonArn: Schema_String,
  }),
);

export type DeleteDaemonRequest = typeof DeleteDaemonRequest.Type;

export const DaemonNotActiveException = ClientException;

export type DaemonNotActiveException = typeof DaemonNotActiveException.Type;

export const DaemonNotFoundException = ClientException;

export type DaemonNotFoundException = typeof DaemonNotFoundException.Type;

export const DeleteDaemonTaskDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      daemonTaskDefinition: Schema_String,
    }),
  );

export type DeleteDaemonTaskDefinitionRequest =
  typeof DeleteDaemonTaskDefinitionRequest.Type;

export const DeleteDaemonTaskDefinitionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      daemonTaskDefinitionArn: optionalKey(Schema_String),
    }),
  );

export type DeleteDaemonTaskDefinitionResponse =
  typeof DeleteDaemonTaskDefinitionResponse.Type;

export const DeleteExpressGatewayServiceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceArn: Schema_String,
    }),
  );

export type DeleteExpressGatewayServiceRequest =
  typeof DeleteExpressGatewayServiceRequest.Type;

export const DeleteGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gateway: Schema_String,
  }),
);

export type DeleteGatewayRequest = typeof DeleteGatewayRequest.Type;

export const DeleteServiceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cluster: optionalKey(Schema_String),
    service: Schema_String,
    force: optionalKey(Schema_Boolean),
  }),
);

export type DeleteServiceRequest = typeof DeleteServiceRequest.Type;

export const DeleteTaskDefinitionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      taskDefinitions: Schema_Array(Schema_String),
    }),
);

export type DeleteTaskDefinitionsRequest =
  typeof DeleteTaskDefinitionsRequest.Type;

export const DeleteTaskSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cluster: Schema_String,
    service: Schema_String,
    taskSet: Schema_String,
    force: optionalKey(Schema_Boolean),
  }),
);

export type DeleteTaskSetRequest = typeof DeleteTaskSetRequest.Type;

export const TaskSetNotFoundException = ClientException;

export type TaskSetNotFoundException = typeof TaskSetNotFoundException.Type;

export const DeregisterContainerInstanceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cluster: optionalKey(Schema_String),
      containerInstance: Schema_String,
      force: optionalKey(Schema_Boolean),
    }),
  );

export type DeregisterContainerInstanceRequest =
  typeof DeregisterContainerInstanceRequest.Type;

export const DeregisterTaskDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      taskDefinition: Schema_String,
    }),
);

export type DeregisterTaskDefinitionRequest =
  typeof DeregisterTaskDefinitionRequest.Type;

export const DescribeDaemonRequest = DeleteDaemonRequest;

export type DescribeDaemonRequest = typeof DescribeDaemonRequest.Type;

export const DescribeDaemonDeploymentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      daemonDeploymentArns: Schema_Array(Schema_String),
    }),
  );

export type DescribeDaemonDeploymentsRequest =
  typeof DescribeDaemonDeploymentsRequest.Type;

export const DescribeDaemonRevisionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      daemonRevisionArns: Schema_Array(Schema_String),
    }),
);

export type DescribeDaemonRevisionsRequest =
  typeof DescribeDaemonRevisionsRequest.Type;

export const DescribeDaemonTaskDefinitionRequest =
  DeleteDaemonTaskDefinitionRequest;

export type DescribeDaemonTaskDefinitionRequest =
  typeof DescribeDaemonTaskDefinitionRequest.Type;

export const ResourceNotFoundException = ClientException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const DescribeGatewayRequest = DeleteGatewayRequest;

export type DescribeGatewayRequest = typeof DescribeGatewayRequest.Type;

export const DescribeGatewayResourcesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      gateway: Schema_String,
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      nextToken: optionalKey(Schema_String),
    }),
);

export type DescribeGatewayResourcesRequest =
  typeof DescribeGatewayResourcesRequest.Type;

export const DescribeGatewayRouteRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      gatewayRouteArn: Schema_String,
    }),
);

export type DescribeGatewayRouteRequest =
  typeof DescribeGatewayRouteRequest.Type;

export const DescribeServiceDeploymentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceDeploymentArns: Schema_Array(Schema_String),
    }),
  );

export type DescribeServiceDeploymentsRequest =
  typeof DescribeServiceDeploymentsRequest.Type;

export const DescribeServiceRevisionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceRevisionArns: Schema_Array(Schema_String),
    }),
);

export type DescribeServiceRevisionsRequest =
  typeof DescribeServiceRevisionsRequest.Type;

export const DisassociateGatewayFromClusterRequest =
  AssociateGatewayWithClusterRequest;

export type DisassociateGatewayFromClusterRequest =
  typeof DisassociateGatewayFromClusterRequest.Type;

export const DiscoverPollEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      containerInstance: optionalKey(Schema_String),
      cluster: optionalKey(Schema_String),
    }),
);

export type DiscoverPollEndpointRequest =
  typeof DiscoverPollEndpointRequest.Type;

export const DiscoverPollEndpointResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      endpoint: optionalKey(Schema_String),
      telemetryEndpoint: optionalKey(Schema_String),
      serviceConnectEndpoint: optionalKey(Schema_String),
    }),
);

export type DiscoverPollEndpointResponse =
  typeof DiscoverPollEndpointResponse.Type;

export const ExecuteCommandRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cluster: optionalKey(Schema_String),
    container: optionalKey(Schema_String),
    command: Schema_String,
    interactive: Schema_Boolean.annotate({ default: false }),
    task: Schema_String,
  }),
);

export type ExecuteCommandRequest = typeof ExecuteCommandRequest.Type;

export const TargetNotConnectedException = ClientException;

export type TargetNotConnectedException =
  typeof TargetNotConnectedException.Type;

export const GetTaskProtectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cluster: Schema_String,
    tasks: optionalKey(Schema_Array(Schema_String)),
  }),
);

export type GetTaskProtectionRequest = typeof GetTaskProtectionRequest.Type;

export const ListClustersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(Schema_String),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }),
);

export type ListClustersRequest = typeof ListClustersRequest.Type;

export const ListClustersResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterArns: optionalKey(Schema_Array(Schema_String)),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListClustersResponse = typeof ListClustersResponse.Type;

export const ListContainerInstancesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      containerInstanceArns: optionalKey(Schema_Array(Schema_String)),
      nextToken: optionalKey(Schema_String),
    }),
);

export type ListContainerInstancesResponse =
  typeof ListContainerInstancesResponse.Type;

export const ListDaemonsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterArn: optionalKey(Schema_String),
    capacityProviderArns: optionalKey(Schema_Array(Schema_String)),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListDaemonsRequest = typeof ListDaemonsRequest.Type;

export const ListServicesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceArns: optionalKey(Schema_Array(Schema_String)),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListServicesResponse = typeof ListServicesResponse.Type;

export const ListServicesByNamespaceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      namespace: Schema_String,
      nextToken: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }),
);

export type ListServicesByNamespaceRequest =
  typeof ListServicesByNamespaceRequest.Type;

export const ListServicesByNamespaceResponse = ListServicesResponse;

export type ListServicesByNamespaceResponse =
  typeof ListServicesByNamespaceResponse.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListTaskDefinitionFamiliesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      families: optionalKey(Schema_Array(Schema_String)),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type ListTaskDefinitionFamiliesResponse =
  typeof ListTaskDefinitionFamiliesResponse.Type;

export const ListTaskDefinitionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      taskDefinitionArns: optionalKey(Schema_Array(Schema_String)),
      nextToken: optionalKey(Schema_String),
    }),
);

export type ListTaskDefinitionsResponse =
  typeof ListTaskDefinitionsResponse.Type;

export const ListTasksResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    taskArns: optionalKey(Schema_Array(Schema_String)),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListTasksResponse = typeof ListTasksResponse.Type;

export const AttributeLimitExceededException = ClientException;

export type AttributeLimitExceededException =
  typeof AttributeLimitExceededException.Type;

export const ResourceInUseException = ClientException;

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const RegisterDaemonTaskDefinitionResponse =
  DeleteDaemonTaskDefinitionResponse;

export type RegisterDaemonTaskDefinitionResponse =
  typeof RegisterDaemonTaskDefinitionResponse.Type;

export const BlockedException = ClientException;

export type BlockedException = typeof BlockedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceIds: optionalKey(Schema_Array(Schema_String)),
    message: optionalKey(Schema_String),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const StopServiceDeploymentResponse = ContinueServiceDeploymentResponse;

export type StopServiceDeploymentResponse =
  typeof StopServiceDeploymentResponse.Type;

export const StopTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cluster: optionalKey(Schema_String),
    task: Schema_String,
    reason: optionalKey(Schema_String),
  }),
);

export type StopTaskRequest = typeof StopTaskRequest.Type;

export const SubmitAttachmentStateChangesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      acknowledgment: optionalKey(Schema_String),
    }),
  );

export type SubmitAttachmentStateChangesResponse =
  typeof SubmitAttachmentStateChangesResponse.Type;

export const SubmitContainerStateChangeResponse =
  SubmitAttachmentStateChangesResponse;

export type SubmitContainerStateChangeResponse =
  typeof SubmitContainerStateChangeResponse.Type;

export const SubmitTaskStateChangeResponse =
  SubmitAttachmentStateChangesResponse;

export type SubmitTaskStateChangeResponse =
  typeof SubmitTaskStateChangeResponse.Type;

export const UpdateContainerAgentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      cluster: optionalKey(Schema_String),
      containerInstance: Schema_String,
    }),
);

export type UpdateContainerAgentRequest =
  typeof UpdateContainerAgentRequest.Type;

export const MissingVersionException = ClientException;

export type MissingVersionException = typeof MissingVersionException.Type;

export const NoUpdateAvailableException = ClientException;

export type NoUpdateAvailableException = typeof NoUpdateAvailableException.Type;

export const UpdateServicePrimaryTaskSetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cluster: Schema_String,
      service: Schema_String,
      primaryTaskSet: Schema_String,
    }),
  );

export type UpdateServicePrimaryTaskSetRequest =
  typeof UpdateServicePrimaryTaskSetRequest.Type;

export const UpdateTaskProtectionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      cluster: Schema_String,
      tasks: Schema_Array(Schema_String),
      protectionEnabled: Schema_Boolean.annotate({ default: false }),
      expiresInMinutes: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }),
);

export type UpdateTaskProtectionRequest =
  typeof UpdateTaskProtectionRequest.Type;

export const GatewayClusterAssociationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("ACTIVE"),
      Literal("DISASSOCIATING"),
      Literal("INACTIVE"),
    ]).annotate({ identifier: "GatewayClusterAssociationStatus" }),
);

export type GatewayClusterAssociationStatus =
  typeof GatewayClusterAssociationStatus.Type;

export const DeploymentLifecycleHookAction = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("ROLLBACK"), Literal("CONTINUE")]).annotate({
      identifier: "DeploymentLifecycleHookAction",
    }),
);

export type DeploymentLifecycleHookAction =
  typeof DeploymentLifecycleHookAction.Type;

export const CapacityProviderStrategyItem = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      capacityProvider: Schema_String,
      weight: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      base: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    }).annotate({ identifier: "CapacityProviderStrategyItem" }),
);

export type CapacityProviderStrategyItem =
  typeof CapacityProviderStrategyItem.Type;

export const ClusterServiceConnectDefaultsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      namespace: Schema_String,
    }).annotate({ identifier: "ClusterServiceConnectDefaultsRequest" }),
  );

export type ClusterServiceConnectDefaultsRequest =
  typeof ClusterServiceConnectDefaultsRequest.Type;

export const DaemonPropagateTags = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DAEMON"), Literal("NONE")]).annotate({
    identifier: "DaemonPropagateTags",
  }),
);

export type DaemonPropagateTags = typeof DaemonPropagateTags.Type;

export const DaemonStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE"), Literal("DELETE_IN_PROGRESS")]).annotate({
    identifier: "DaemonStatus",
  }),
);

export type DaemonStatus = typeof DaemonStatus.Type;

export const ExpressGatewayServiceNetworkConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      securityGroups: optionalKey(Schema_Array(Schema_String)),
      subnets: optionalKey(Schema_Array(Schema_String)),
    }).annotate({ identifier: "ExpressGatewayServiceNetworkConfiguration" }),
  );

export type ExpressGatewayServiceNetworkConfiguration =
  typeof ExpressGatewayServiceNetworkConfiguration.Type;

export const ExpressCpuArchitecture = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("X86_64"), Literal("ARM64")]).annotate({
    identifier: "ExpressCpuArchitecture",
  }),
);

export type ExpressCpuArchitecture = typeof ExpressCpuArchitecture.Type;

export const PropagateGatewayTags = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NONE"), Literal("GATEWAY")]).annotate({
    identifier: "PropagateGatewayTags",
  }),
);

export type PropagateGatewayTags = typeof PropagateGatewayTags.Type;

export const GatewayStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACTIVE"),
    Literal("UPDATE_IN_PROGRESS"),
    Literal("UPDATE_COMPLETE"),
    Literal("UPDATE_FAILED"),
    Literal("DELETED"),
  ]).annotate({ identifier: "GatewayStatus" }),
);

export type GatewayStatus = typeof GatewayStatus.Type;

export const AvailabilityZoneRebalancing = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
      identifier: "AvailabilityZoneRebalancing",
    }),
);

export type AvailabilityZoneRebalancing =
  typeof AvailabilityZoneRebalancing.Type;

export const ServiceRegistry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryArn: optionalKey(Schema_String),
    port: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    containerName: optionalKey(Schema_String),
    containerPort: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "ServiceRegistry" }),
);

export type ServiceRegistry = typeof ServiceRegistry.Type;

export const LaunchType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EC2"),
    Literal("FARGATE"),
    Literal("EXTERNAL"),
    Literal("MANAGED_INSTANCES"),
  ]).annotate({ identifier: "LaunchType" }),
);

export type LaunchType = typeof LaunchType.Type;

export const SchedulingStrategy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("REPLICA"), Literal("DAEMON")]).annotate({
    identifier: "SchedulingStrategy",
  }),
);

export type SchedulingStrategy = typeof SchedulingStrategy.Type;

export const PropagateTags = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TASK_DEFINITION"),
    Literal("SERVICE"),
    Literal("NONE"),
  ]).annotate({ identifier: "PropagateTags" }),
);

export type PropagateTags = typeof PropagateTags.Type;

export const SettingName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("serviceLongArnFormat"),
    Literal("taskLongArnFormat"),
    Literal("containerInstanceLongArnFormat"),
    Literal("awsvpcTrunking"),
    Literal("containerInsights"),
    Literal("fargateFIPSMode"),
    Literal("tagResourceAuthorization"),
    Literal("fargateTaskRetirementWaitPeriod"),
    Literal("guardDutyActivate"),
    Literal("defaultLogDriverMode"),
    Literal("fargateEventWindows"),
  ]).annotate({ identifier: "SettingName" }),
);

export type SettingName = typeof SettingName.Type;

export const Failure = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(Schema_String),
    reason: optionalKey(Schema_String),
    detail: optionalKey(Schema_String),
  }).annotate({ identifier: "Failure" }),
);

export type Failure = typeof Failure.Type;

export const CapacityProviderField = /* @__PURE__ */ initializeSchema(() =>
  Literal("TAGS").annotate({ identifier: "CapacityProviderField" }),
);

export type CapacityProviderField = typeof CapacityProviderField.Type;

export const ClusterField = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ATTACHMENTS"),
    Literal("CONFIGURATIONS"),
    Literal("SETTINGS"),
    Literal("STATISTICS"),
    Literal("TAGS"),
  ]).annotate({ identifier: "ClusterField" }),
);

export type ClusterField = typeof ClusterField.Type;

export const ContainerInstanceField = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("TAGS"), Literal("CONTAINER_INSTANCE_HEALTH")]).annotate({
    identifier: "ContainerInstanceField",
  }),
);

export type ContainerInstanceField = typeof ContainerInstanceField.Type;

export const ExpressGatewayServiceInclude = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("TAGS").annotate({ identifier: "ExpressGatewayServiceInclude" }),
);

export type ExpressGatewayServiceInclude =
  typeof ExpressGatewayServiceInclude.Type;

export const ServiceField = /* @__PURE__ */ initializeSchema(() =>
  Literal("TAGS").annotate({ identifier: "ServiceField" }),
);

export type ServiceField = typeof ServiceField.Type;

export const TaskDefinitionField = /* @__PURE__ */ initializeSchema(() =>
  Literal("TAGS").annotate({ identifier: "TaskDefinitionField" }),
);

export type TaskDefinitionField = typeof TaskDefinitionField.Type;

export const TaskSetField = /* @__PURE__ */ initializeSchema(() =>
  Literal("TAGS").annotate({ identifier: "TaskSetField" }),
);

export type TaskSetField = typeof TaskSetField.Type;

export const TaskField = /* @__PURE__ */ initializeSchema(() =>
  Literal("TAGS").annotate({ identifier: "TaskField" }),
);

export type TaskField = typeof TaskField.Type;

export const Session = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sessionId: optionalKey(Schema_String),
    streamUrl: optionalKey(Schema_String),
    tokenValue: optionalKey(Schema_String.annotate({ format: "password" })),
  }).annotate({ identifier: "Session" }),
);

export type Session = typeof Session.Type;

export const ProtectedTask = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    taskArn: optionalKey(Schema_String),
    protectionEnabled: optionalKey(Schema_Boolean.annotate({ default: false })),
    expirationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ProtectedTask" }),
);

export type ProtectedTask = typeof ProtectedTask.Type;

export const TargetType = /* @__PURE__ */ initializeSchema(() =>
  Literal("container-instance").annotate({ identifier: "TargetType" }),
);

export type TargetType = typeof TargetType.Type;

export const ContainerInstanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACTIVE"),
    Literal("DRAINING"),
    Literal("REGISTERING"),
    Literal("DEREGISTERING"),
    Literal("REGISTRATION_FAILED"),
  ]).annotate({ identifier: "ContainerInstanceStatus" }),
);

export type ContainerInstanceStatus = typeof ContainerInstanceStatus.Type;

export const DaemonDeploymentStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("SUCCESSFUL"),
    Literal("STOPPED"),
    Literal("STOP_REQUESTED"),
    Literal("IN_PROGRESS"),
    Literal("ROLLBACK_IN_PROGRESS"),
    Literal("ROLLBACK_SUCCESSFUL"),
    Literal("ROLLBACK_FAILED"),
  ]).annotate({ identifier: "DaemonDeploymentStatus" }),
);

export type DaemonDeploymentStatus = typeof DaemonDeploymentStatus.Type;

export const CreatedAt = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    before: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    after: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "CreatedAt" }),
);

export type CreatedAt = typeof CreatedAt.Type;

export const DaemonTaskDefinitionRevisionFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("LAST_REGISTERED").annotate({
      identifier: "DaemonTaskDefinitionRevisionFilter",
    }),
  );

export type DaemonTaskDefinitionRevisionFilter =
  typeof DaemonTaskDefinitionRevisionFilter.Type;

export const DaemonTaskDefinitionStatusFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("ACTIVE"),
      Literal("DELETE_IN_PROGRESS"),
      Literal("ALL"),
    ]).annotate({ identifier: "DaemonTaskDefinitionStatusFilter" }),
  );

export type DaemonTaskDefinitionStatusFilter =
  typeof DaemonTaskDefinitionStatusFilter.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ASC"), Literal("DESC")]).annotate({
    identifier: "SortOrder",
  }),
);

export type SortOrder = typeof SortOrder.Type;

export const GatewayRouteStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACTIVE"),
    Literal("CREATE_IN_PROGRESS"),
    Literal("CREATE_FAILED"),
    Literal("UPDATE_IN_PROGRESS"),
    Literal("UPDATE_FAILED"),
    Literal("DELETE_IN_PROGRESS"),
    Literal("DELETE_FAILED"),
  ]).annotate({ identifier: "GatewayRouteStatus" }),
);

export type GatewayRouteStatus = typeof GatewayRouteStatus.Type;

export const ServiceDeploymentStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("SUCCESSFUL"),
    Literal("STOPPED"),
    Literal("STOP_REQUESTED"),
    Literal("IN_PROGRESS"),
    Literal("ROLLBACK_REQUESTED"),
    Literal("ROLLBACK_IN_PROGRESS"),
    Literal("ROLLBACK_SUCCESSFUL"),
    Literal("ROLLBACK_FAILED"),
  ]).annotate({ identifier: "ServiceDeploymentStatus" }),
);

export type ServiceDeploymentStatus = typeof ServiceDeploymentStatus.Type;

export const ResourceManagementType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CUSTOMER"), Literal("ECS")]).annotate({
    identifier: "ResourceManagementType",
  }),
);

export type ResourceManagementType = typeof ResourceManagementType.Type;

export const TaskDefinitionFamilyStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE"), Literal("INACTIVE"), Literal("ALL")]).annotate({
    identifier: "TaskDefinitionFamilyStatus",
  }),
);

export type TaskDefinitionFamilyStatus = typeof TaskDefinitionFamilyStatus.Type;

export const TaskDefinitionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACTIVE"),
    Literal("INACTIVE"),
    Literal("DELETE_IN_PROGRESS"),
  ]).annotate({ identifier: "TaskDefinitionStatus" }),
);

export type TaskDefinitionStatus = typeof TaskDefinitionStatus.Type;

export const DesiredStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("RUNNING"), Literal("PENDING"), Literal("STOPPED")]).annotate({
    identifier: "DesiredStatus",
  }),
);

export type DesiredStatus = typeof DesiredStatus.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(Schema_String),
    type: optionalKey(Schema_String),
    doubleValue: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    longValue: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    integerValue: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    stringSetValue: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

export const VersionInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentVersion: optionalKey(Schema_String),
    agentHash: optionalKey(Schema_String),
    dockerVersion: optionalKey(Schema_String),
  }).annotate({ identifier: "VersionInfo" }),
);

export type VersionInfo = typeof VersionInfo.Type;

export const DaemonPidMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("none"), Literal("shared")]).annotate({
    identifier: "DaemonPidMode",
  }),
);

export type DaemonPidMode = typeof DaemonPidMode.Type;

export const DaemonIpcMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("none"), Literal("shared")]).annotate({
    identifier: "DaemonIpcMode",
  }),
);

export type DaemonIpcMode = typeof DaemonIpcMode.Type;

export const NetworkMode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("bridge"),
    Literal("host"),
    Literal("awsvpc"),
    Literal("none"),
  ]).annotate({ identifier: "NetworkMode" }),
);

export type NetworkMode = typeof NetworkMode.Type;

export const Compatibility = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EC2"),
    Literal("FARGATE"),
    Literal("EXTERNAL"),
    Literal("MANAGED_INSTANCES"),
  ]).annotate({ identifier: "Compatibility" }),
);

export type Compatibility = typeof Compatibility.Type;

export const PidMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("host"), Literal("task")]).annotate({ identifier: "PidMode" }),
);

export type PidMode = typeof PidMode.Type;

export const IpcMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("host"), Literal("task"), Literal("none")]).annotate({
    identifier: "IpcMode",
  }),
);

export type IpcMode = typeof IpcMode.Type;

export const InferenceAccelerator = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deviceName: Schema_String,
    deviceType: Schema_String,
  }).annotate({ identifier: "InferenceAccelerator" }),
);

export type InferenceAccelerator = typeof InferenceAccelerator.Type;

export const EphemeralStorage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sizeInGiB: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      isInt(),
    ),
  }).annotate({ identifier: "EphemeralStorage" }),
);

export type EphemeralStorage = typeof EphemeralStorage.Type;

export const StopServiceDeploymentStopType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("ABORT"), Literal("ROLLBACK")]).annotate({
      identifier: "StopServiceDeploymentStopType",
    }),
);

export type StopServiceDeploymentStopType =
  typeof StopServiceDeploymentStopType.Type;

export const AttachmentStateChange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attachmentArn: Schema_String,
    status: Schema_String,
  }).annotate({ identifier: "AttachmentStateChange" }),
);

export type AttachmentStateChange = typeof AttachmentStateChange.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const ManagedTerminationProtection = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
      identifier: "ManagedTerminationProtection",
    }),
);

export type ManagedTerminationProtection =
  typeof ManagedTerminationProtection.Type;

export const ManagedDraining = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "ManagedDraining",
  }),
);

export type ManagedDraining = typeof ManagedDraining.Type;

export const PropagateMITags = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CAPACITY_PROVIDER"), Literal("NONE")]).annotate({
    identifier: "PropagateMITags",
  }),
);

export type PropagateMITags = typeof PropagateMITags.Type;

export const InfrastructureOptimization = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scaleInAfter: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "InfrastructureOptimization" }),
);

export type InfrastructureOptimization = typeof InfrastructureOptimization.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const CapacityProviderStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PROVISIONING"),
    Literal("ACTIVE"),
    Literal("DEPROVISIONING"),
    Literal("INACTIVE"),
  ]).annotate({ identifier: "CapacityProviderStatus" }),
);

export type CapacityProviderStatus = typeof CapacityProviderStatus.Type;

export const CapacityProviderUpdateStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("CREATE_IN_PROGRESS"),
      Literal("CREATE_COMPLETE"),
      Literal("CREATE_FAILED"),
      Literal("DELETE_IN_PROGRESS"),
      Literal("DELETE_COMPLETE"),
      Literal("DELETE_FAILED"),
      Literal("UPDATE_IN_PROGRESS"),
      Literal("UPDATE_COMPLETE"),
      Literal("UPDATE_FAILED"),
    ]).annotate({ identifier: "CapacityProviderUpdateStatus" }),
);

export type CapacityProviderUpdateStatus =
  typeof CapacityProviderUpdateStatus.Type;

export const CapacityProviderType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EC2_AUTOSCALING"),
    Literal("MANAGED_INSTANCES"),
    Literal("FARGATE"),
    Literal("FARGATE_SPOT"),
  ]).annotate({ identifier: "CapacityProviderType" }),
);

export type CapacityProviderType = typeof CapacityProviderType.Type;

export const ClusterSettingName = /* @__PURE__ */ initializeSchema(() =>
  Literal("containerInsights").annotate({ identifier: "ClusterSettingName" }),
);

export type ClusterSettingName = typeof ClusterSettingName.Type;

export const ManagedStorageConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      kmsKeyId: optionalKey(Schema_String),
      fargateEphemeralStorageKmsKeyId: optionalKey(Schema_String),
    }).annotate({ identifier: "ManagedStorageConfiguration" }),
);

export type ManagedStorageConfiguration =
  typeof ManagedStorageConfiguration.Type;

export const KeyValuePair = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(Schema_String),
    value: optionalKey(Schema_String),
  }).annotate({ identifier: "KeyValuePair" }),
);

export type KeyValuePair = typeof KeyValuePair.Type;

export const ClusterServiceConnectDefaults = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      namespace: optionalKey(Schema_String),
    }).annotate({ identifier: "ClusterServiceConnectDefaults" }),
);

export type ClusterServiceConnectDefaults =
  typeof ClusterServiceConnectDefaults.Type;

export const DaemonAlarmConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    alarmNames: optionalKey(Schema_Array(Schema_String)),
    enable: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "DaemonAlarmConfiguration" }),
);

export type DaemonAlarmConfiguration = typeof DaemonAlarmConfiguration.Type;

export const ExpressGatewayServiceAwsLogsConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      logGroup: Schema_String,
      logStreamPrefix: Schema_String,
    }).annotate({ identifier: "ExpressGatewayServiceAwsLogsConfiguration" }),
  );

export type ExpressGatewayServiceAwsLogsConfiguration =
  typeof ExpressGatewayServiceAwsLogsConfiguration.Type;

export const ExpressGatewayRepositoryCredentials =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      credentialsParameter: optionalKey(Schema_String),
    }).annotate({ identifier: "ExpressGatewayRepositoryCredentials" }),
  );

export type ExpressGatewayRepositoryCredentials =
  typeof ExpressGatewayRepositoryCredentials.Type;

export const Secret = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    valueFrom: Schema_String,
  }).annotate({ identifier: "Secret" }),
);

export type Secret = typeof Secret.Type;

export const ExpressGatewayServiceScalingMetric =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("AVERAGE_CPU"),
      Literal("AVERAGE_MEMORY"),
      Literal("REQUEST_COUNT_PER_TARGET"),
    ]).annotate({ identifier: "ExpressGatewayServiceScalingMetric" }),
  );

export type ExpressGatewayServiceScalingMetric =
  typeof ExpressGatewayServiceScalingMetric.Type;

export const AdvancedConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    alternateTargetGroupArn: optionalKey(Schema_String),
    productionListenerRule: optionalKey(Schema_String),
    testListenerRule: optionalKey(Schema_String),
    roleArn: optionalKey(Schema_String),
  }).annotate({ identifier: "AdvancedConfiguration" }),
);

export type AdvancedConfiguration = typeof AdvancedConfiguration.Type;

export const DeploymentAlarms = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    alarmNames: Schema_Array(Schema_String),
    rollback: Schema_Boolean.annotate({ default: false }),
    enable: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "DeploymentAlarms" }),
);

export type DeploymentAlarms = typeof DeploymentAlarms.Type;

export const DeploymentStrategy = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ROLLING"),
    Literal("BLUE_GREEN"),
    Literal("LINEAR"),
    Literal("CANARY"),
  ]).annotate({ identifier: "DeploymentStrategy" }),
);

export type DeploymentStrategy = typeof DeploymentStrategy.Type;

export const LinearConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    stepPercent: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    stepBakeTimeInMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "LinearConfiguration" }),
);

export type LinearConfiguration = typeof LinearConfiguration.Type;

export const CanaryConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    canaryPercent: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    canaryBakeTimeInMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "CanaryConfiguration" }),
);

export type CanaryConfiguration = typeof CanaryConfiguration.Type;

export const PlacementConstraintType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("distinctInstance"), Literal("memberOf")]).annotate({
    identifier: "PlacementConstraintType",
  }),
);

export type PlacementConstraintType = typeof PlacementConstraintType.Type;

export const PlacementStrategyType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("random"), Literal("spread"), Literal("binpack")]).annotate({
    identifier: "PlacementStrategyType",
  }),
);

export type PlacementStrategyType = typeof PlacementStrategyType.Type;

export const DeploymentControllerType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ECS"), Literal("CODE_DEPLOY"), Literal("EXTERNAL")]).annotate(
    { identifier: "DeploymentControllerType" },
  ),
);

export type DeploymentControllerType = typeof DeploymentControllerType.Type;

export const VpcLatticeAdvancedConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      alternateTargetGroupArn: optionalKey(Schema_String),
      productionListenerRule: optionalKey(Schema_String),
      testListenerRule: optionalKey(Schema_String),
    }).annotate({ identifier: "VpcLatticeAdvancedConfiguration" }),
);

export type VpcLatticeAdvancedConfiguration =
  typeof VpcLatticeAdvancedConfiguration.Type;

export const GatewayConnectorDeregistrationDelay =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      timeoutSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(3600).annotate({
            expected: "a value less than or equal to 3600",
          }),
        ),
      ),
    }).annotate({ identifier: "GatewayConnectorDeregistrationDelay" }),
  );

export type GatewayConnectorDeregistrationDelay =
  typeof GatewayConnectorDeregistrationDelay.Type;

export const ServiceEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(Schema_String),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "ServiceEvent" }),
);

export type ServiceEvent = typeof ServiceEvent.Type;

export const ServiceCurrentRevisionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: optionalKey(Schema_String),
      requestedTaskCount: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      runningTaskCount: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      pendingTaskCount: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
    }).annotate({ identifier: "ServiceCurrentRevisionSummary" }),
);

export type ServiceCurrentRevisionSummary =
  typeof ServiceCurrentRevisionSummary.Type;

export const ScaleUnit = /* @__PURE__ */ initializeSchema(() =>
  Literal("PERCENT").annotate({ identifier: "ScaleUnit" }),
);

export type ScaleUnit = typeof ScaleUnit.Type;

export const StabilityStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("STEADY_STATE"), Literal("STABILIZING")]).annotate({
    identifier: "StabilityStatus",
  }),
);

export type StabilityStatus = typeof StabilityStatus.Type;

export const DeploymentEphemeralStorage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    kmsKeyId: optionalKey(Schema_String),
  }).annotate({ identifier: "DeploymentEphemeralStorage" }),
);

export type DeploymentEphemeralStorage = typeof DeploymentEphemeralStorage.Type;

export const SettingType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("user"), Literal("aws_managed")]).annotate({
    identifier: "SettingType",
  }),
);

export type SettingType = typeof SettingType.Type;

export const AgentUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("STAGING"),
    Literal("STAGED"),
    Literal("UPDATING"),
    Literal("UPDATED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "AgentUpdateStatus" }),
);

export type AgentUpdateStatus = typeof AgentUpdateStatus.Type;

export const DaemonRollback = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reason: optionalKey(Schema_String),
    startedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    rollbackTargetDaemonRevisionArn: optionalKey(Schema_String),
    rollbackCapacityProviders: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "DaemonRollback" }),
);

export type DaemonRollback = typeof DaemonRollback.Type;

export const DaemonContainerImage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerName: optionalKey(Schema_String),
    imageDigest: optionalKey(Schema_String),
    image: optionalKey(Schema_String),
  }).annotate({ identifier: "DaemonContainerImage" }),
);

export type DaemonContainerImage = typeof DaemonContainerImage.Type;

export const DaemonTaskDefinitionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACTIVE"),
    Literal("DELETE_IN_PROGRESS"),
    Literal("DELETED"),
  ]).annotate({ identifier: "DaemonTaskDefinitionStatus" }),
);

export type DaemonTaskDefinitionStatus = typeof DaemonTaskDefinitionStatus.Type;

export const AccessType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PUBLIC"), Literal("PRIVATE")]).annotate({
    identifier: "AccessType",
  }),
);

export type AccessType = typeof AccessType.Type;

export const ServiceRevisionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(Schema_String),
    requestedTaskCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    runningTaskCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    pendingTaskCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    requestedTestTrafficWeight: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    requestedProductionTrafficWeight: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ServiceRevisionSummary" }),
);

export type ServiceRevisionSummary = typeof ServiceRevisionSummary.Type;

export const ServiceDeploymentLifecycleStage = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("RECONCILE_SERVICE"),
      Literal("PRE_SCALE_UP"),
      Literal("SCALE_UP"),
      Literal("POST_SCALE_UP"),
      Literal("TEST_TRAFFIC_SHIFT"),
      Literal("POST_TEST_TRAFFIC_SHIFT"),
      Literal("PRODUCTION_TRAFFIC_SHIFT"),
      Literal("POST_PRODUCTION_TRAFFIC_SHIFT"),
      Literal("BAKE_TIME"),
      Literal("CLEAN_UP"),
    ]).annotate({ identifier: "ServiceDeploymentLifecycleStage" }),
);

export type ServiceDeploymentLifecycleStage =
  typeof ServiceDeploymentLifecycleStage.Type;

export const Rollback = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reason: optionalKey(Schema_String),
    startedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    serviceRevisionArn: optionalKey(Schema_String),
  }).annotate({ identifier: "Rollback" }),
);

export type Rollback = typeof Rollback.Type;

export const ContainerImage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerName: optionalKey(Schema_String),
    imageDigest: optionalKey(Schema_String),
    image: optionalKey(Schema_String),
  }).annotate({ identifier: "ContainerImage" }),
);

export type ContainerImage = typeof ContainerImage.Type;

export const Connectivity = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CONNECTED"), Literal("DISCONNECTED")]).annotate({
    identifier: "Connectivity",
  }),
);

export type Connectivity = typeof Connectivity.Type;

export const HealthStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("HEALTHY"),
    Literal("UNHEALTHY"),
    Literal("UNKNOWN"),
  ]).annotate({ identifier: "HealthStatus" }),
);

export type HealthStatus = typeof HealthStatus.Type;

export const TaskStopCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TaskFailedToStart"),
    Literal("EssentialContainerExited"),
    Literal("UserInitiated"),
    Literal("ServiceSchedulerInitiated"),
    Literal("SpotInterruption"),
    Literal("TerminationNotice"),
    Literal("InfrastructureHealth"),
  ]).annotate({ identifier: "TaskStopCode" }),
);

export type TaskStopCode = typeof TaskStopCode.Type;

export const TaskEphemeralStorage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sizeInGiB: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    kmsKeyId: optionalKey(Schema_String),
  }).annotate({ identifier: "TaskEphemeralStorage" }),
);

export type TaskEphemeralStorage = typeof TaskEphemeralStorage.Type;

export const PlatformDeviceType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("GPU"), Literal("NEURON_DEVICE")]).annotate({
    identifier: "PlatformDeviceType",
  }),
);

export type PlatformDeviceType = typeof PlatformDeviceType.Type;

export const RepositoryCredentials = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    credentialsParameter: Schema_String,
  }).annotate({ identifier: "RepositoryCredentials", format: "password" }),
);

export type RepositoryCredentials = typeof RepositoryCredentials.Type;

export const HealthCheck = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    command: Schema_Array(Schema_String),
    interval: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    timeout: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    retries: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    startPeriod: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "HealthCheck" }),
);

export type HealthCheck = typeof HealthCheck.Type;

export const MountPoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceVolume: optionalKey(Schema_String),
    containerPath: optionalKey(Schema_String),
    readOnly: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "MountPoint" }),
);

export type MountPoint = typeof MountPoint.Type;

export const SystemControl = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    namespace: optionalKey(Schema_String),
    value: optionalKey(Schema_String),
  }).annotate({ identifier: "SystemControl" }),
);

export type SystemControl = typeof SystemControl.Type;

export const ContainerRestartPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: Schema_Boolean,
    ignoredExitCodes: optionalKey(
      Schema_Array(Schema_Number.annotate({ format: "int32" }).check(isInt())),
    ),
    restartAttemptPeriod: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "ContainerRestartPolicy" }),
);

export type ContainerRestartPolicy = typeof ContainerRestartPolicy.Type;

export const HostVolumeProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourcePath: optionalKey(Schema_String),
  }).annotate({ identifier: "HostVolumeProperties" }),
);

export type HostVolumeProperties = typeof HostVolumeProperties.Type;

export const VolumeFrom = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceContainer: optionalKey(Schema_String),
    readOnly: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "VolumeFrom" }),
);

export type VolumeFrom = typeof VolumeFrom.Type;

export const VersionConsistency = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enabled"), Literal("disabled")]).annotate({
    identifier: "VersionConsistency",
  }),
);

export type VersionConsistency = typeof VersionConsistency.Type;

export const HostEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    hostname: Schema_String,
    ipAddress: Schema_String,
  }).annotate({ identifier: "HostEntry" }),
);

export type HostEntry = typeof HostEntry.Type;

export const DockerLabelsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "DockerLabelsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DockerLabelsMap = typeof DockerLabelsMap.Type;

export const S3FilesVolumeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fileSystemArn: Schema_String,
    rootDirectory: optionalKey(Schema_String),
    transitEncryptionPort: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    accessPointArn: optionalKey(Schema_String),
  }).annotate({ identifier: "S3FilesVolumeConfiguration" }),
);

export type S3FilesVolumeConfiguration = typeof S3FilesVolumeConfiguration.Type;

export const TaskDefinitionPlacementConstraintType =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("memberOf").annotate({
      identifier: "TaskDefinitionPlacementConstraintType",
    }),
  );

export type TaskDefinitionPlacementConstraintType =
  typeof TaskDefinitionPlacementConstraintType.Type;

export const ProxyConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Literal("APPMESH").annotate({ identifier: "ProxyConfigurationType" }),
);

export type ProxyConfigurationType = typeof ProxyConfigurationType.Type;

export const CPUArchitecture = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("X86_64"), Literal("ARM64")]).annotate({
    identifier: "CPUArchitecture",
  }),
);

export type CPUArchitecture = typeof CPUArchitecture.Type;

export const OSFamily = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("WINDOWS_SERVER_2019_FULL"),
    Literal("WINDOWS_SERVER_2019_CORE"),
    Literal("WINDOWS_SERVER_2016_FULL"),
    Literal("WINDOWS_SERVER_2004_CORE"),
    Literal("WINDOWS_SERVER_2022_CORE"),
    Literal("WINDOWS_SERVER_2022_FULL"),
    Literal("WINDOWS_SERVER_2025_CORE"),
    Literal("WINDOWS_SERVER_2025_FULL"),
    Literal("WINDOWS_SERVER_20H2_CORE"),
    Literal("LINUX"),
  ]).annotate({ identifier: "OSFamily" }),
);

export type OSFamily = typeof OSFamily.Type;

export const IsolationMode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SHARED"),
    Literal("ISOLATED_SANDBOX"),
    Literal("CONFIDENTIAL_SANDBOX"),
  ]).annotate({ identifier: "IsolationMode" }),
);

export type IsolationMode = typeof IsolationMode.Type;

export const InferenceAcceleratorOverride = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      deviceName: optionalKey(Schema_String),
      deviceType: optionalKey(Schema_String),
    }).annotate({ identifier: "InferenceAcceleratorOverride" }),
);

export type InferenceAcceleratorOverride =
  typeof InferenceAcceleratorOverride.Type;

export const TransportProtocol = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("tcp"), Literal("udp")]).annotate({
    identifier: "TransportProtocol",
  }),
);

export type TransportProtocol = typeof TransportProtocol.Type;

export const ManagedAgentName = /* @__PURE__ */ initializeSchema(() =>
  Literal("ExecuteCommandAgent").annotate({ identifier: "ManagedAgentName" }),
);

export type ManagedAgentName = typeof ManagedAgentName.Type;

export const ManagedScalingStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "ManagedScalingStatus",
  }),
);

export type ManagedScalingStatus = typeof ManagedScalingStatus.Type;

export const ManagedInstancesNetworkConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      subnets: optionalKey(Schema_Array(Schema_String)),
      securityGroups: optionalKey(Schema_Array(Schema_String)),
    }).annotate({ identifier: "ManagedInstancesNetworkConfiguration" }),
  );

export type ManagedInstancesNetworkConfiguration =
  typeof ManagedInstancesNetworkConfiguration.Type;

export const ManagedInstancesStorageConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      storageSizeGiB: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
        ),
      ),
      volumeType: optionalKey(Schema_String),
      iops: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      throughputMiBps: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    }).annotate({ identifier: "ManagedInstancesStorageConfiguration" }),
  );

export type ManagedInstancesStorageConfiguration =
  typeof ManagedInstancesStorageConfiguration.Type;

export const ManagedInstancesLocalStorageConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      useLocalStorage: optionalKey(Schema_Boolean.annotate({ default: false })),
    }).annotate({ identifier: "ManagedInstancesLocalStorageConfiguration" }),
  );

export type ManagedInstancesLocalStorageConfiguration =
  typeof ManagedInstancesLocalStorageConfiguration.Type;

export const ManagedInstancesMonitoringOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("BASIC"), Literal("DETAILED")]).annotate({
      identifier: "ManagedInstancesMonitoringOptions",
    }),
  );

export type ManagedInstancesMonitoringOptions =
  typeof ManagedInstancesMonitoringOptions.Type;

export const CapacityOptionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ON_DEMAND"), Literal("SPOT"), Literal("RESERVED")]).annotate({
    identifier: "CapacityOptionType",
  }),
);

export type CapacityOptionType = typeof CapacityOptionType.Type;

export const AutoRepairActionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "AutoRepairActionsStatus",
  }),
);

export type AutoRepairActionsStatus = typeof AutoRepairActionsStatus.Type;

export const ExecuteCommandLogging = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NONE"), Literal("DEFAULT"), Literal("OVERRIDE")]).annotate({
    identifier: "ExecuteCommandLogging",
  }),
);

export type ExecuteCommandLogging = typeof ExecuteCommandLogging.Type;

export const ExecuteCommandLogConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      cloudWatchLogGroupName: optionalKey(Schema_String),
      cloudWatchEncryptionEnabled: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      s3BucketName: optionalKey(Schema_String),
      s3EncryptionEnabled: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      s3KeyPrefix: optionalKey(Schema_String),
    }).annotate({ identifier: "ExecuteCommandLogConfiguration" }),
);

export type ExecuteCommandLogConfiguration =
  typeof ExecuteCommandLogConfiguration.Type;

export const ExpressGatewayServiceStatusCode = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("ACTIVE"),
      Literal("DRAINING"),
      Literal("INACTIVE"),
    ]).annotate({ identifier: "ExpressGatewayServiceStatusCode" }),
);

export type ExpressGatewayServiceStatusCode =
  typeof ExpressGatewayServiceStatusCode.Type;

export const GatewayElbScheme = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("internet-facing"), Literal("internal")]).annotate({
    identifier: "GatewayElbScheme",
  }),
);

export type GatewayElbScheme = typeof GatewayElbScheme.Type;

export const GatewayAlbProtocol = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("HTTP"), Literal("HTTPS")]).annotate({
    identifier: "GatewayAlbProtocol",
  }),
);

export type GatewayAlbProtocol = typeof GatewayAlbProtocol.Type;

export const GatewayAlbDesyncMitigationMode = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("monitor"),
      Literal("defensive"),
      Literal("strictest"),
    ]).annotate({ identifier: "GatewayAlbDesyncMitigationMode" }),
);

export type GatewayAlbDesyncMitigationMode =
  typeof GatewayAlbDesyncMitigationMode.Type;

export const DeploymentLifecycleHookTargetType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("AWS_LAMBDA"), Literal("PAUSE")]).annotate({
      identifier: "DeploymentLifecycleHookTargetType",
    }),
  );

export type DeploymentLifecycleHookTargetType =
  typeof DeploymentLifecycleHookTargetType.Type;

export const DeploymentLifecycleHookStage = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("RECONCILE_SERVICE"),
      Literal("PRE_SCALE_UP"),
      Literal("POST_SCALE_UP"),
      Literal("TEST_TRAFFIC_SHIFT"),
      Literal("POST_TEST_TRAFFIC_SHIFT"),
      Literal("PRE_PRODUCTION_TRAFFIC_SHIFT"),
      Literal("PRODUCTION_TRAFFIC_SHIFT"),
      Literal("POST_PRODUCTION_TRAFFIC_SHIFT"),
    ]).annotate({ identifier: "DeploymentLifecycleHookStage" }),
);

export type DeploymentLifecycleHookStage =
  typeof DeploymentLifecycleHookStage.Type;

export const ServiceRevisionCleanup = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("BLOCKING"), Literal("DEFERRED")]).annotate({
    identifier: "ServiceRevisionCleanup",
  }),
);

export type ServiceRevisionCleanup = typeof ServiceRevisionCleanup.Type;

export const AssignPublicIp = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "AssignPublicIp",
  }),
);

export type AssignPublicIp = typeof AssignPublicIp.Type;

export const TimeoutConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    idleTimeoutSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    perRequestTimeoutSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
  }).annotate({ identifier: "TimeoutConfiguration" }),
);

export type TimeoutConfiguration = typeof TimeoutConfiguration.Type;

export const LogDriver = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("json-file"),
    Literal("syslog"),
    Literal("journald"),
    Literal("gelf"),
    Literal("fluentd"),
    Literal("awslogs"),
    Literal("splunk"),
    Literal("awsfirelens"),
  ]).annotate({ identifier: "LogDriver" }),
);

export type LogDriver = typeof LogDriver.Type;

export const LogConfigurationOptionsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "LogConfigurationOptionsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LogConfigurationOptionsMap = typeof LogConfigurationOptionsMap.Type;

export const ServiceConnectAccessLoggingFormat =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("TEXT"), Literal("JSON")]).annotate({
      identifier: "ServiceConnectAccessLoggingFormat",
    }),
  );

export type ServiceConnectAccessLoggingFormat =
  typeof ServiceConnectAccessLoggingFormat.Type;

export const ServiceConnectIncludeQueryParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("DISABLED"), Literal("ENABLED")]).annotate({
      identifier: "ServiceConnectIncludeQueryParameters",
    }),
  );

export type ServiceConnectIncludeQueryParameters =
  typeof ServiceConnectIncludeQueryParameters.Type;

export const ServiceConnectContainerLogLevel = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("debug"), Literal("info")]).annotate({
      identifier: "ServiceConnectContainerLogLevel",
    }),
);

export type ServiceConnectContainerLogLevel =
  typeof ServiceConnectContainerLogLevel.Type;

export const TaskFilesystemType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ext3"),
    Literal("ext4"),
    Literal("xfs"),
    Literal("ntfs"),
  ]).annotate({ identifier: "TaskFilesystemType" }),
);

export type TaskFilesystemType = typeof TaskFilesystemType.Type;

export const GatewayConnectorHealthCheckProtocol =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("HTTP"), Literal("HTTPS")]).annotate({
      identifier: "GatewayConnectorHealthCheckProtocol",
    }),
  );

export type GatewayConnectorHealthCheckProtocol =
  typeof GatewayConnectorHealthCheckProtocol.Type;

export const GatewayConnectorHealthCheckMatcher =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      httpCode: optionalKey(Schema_String),
      grpcCode: optionalKey(Schema_String),
    }).annotate({ identifier: "GatewayConnectorHealthCheckMatcher" }),
  );

export type GatewayConnectorHealthCheckMatcher =
  typeof GatewayConnectorHealthCheckMatcher.Type;

export const MetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "MetricName" }),
  ),
);

export type MetricName = typeof MetricName.Type;

export const DeploymentRolloutState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("COMPLETED"),
    Literal("FAILED"),
    Literal("IN_PROGRESS"),
  ]).annotate({ identifier: "DeploymentRolloutState" }),
);

export type DeploymentRolloutState = typeof DeploymentRolloutState.Type;

export const ServiceConnectServiceResource = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      discoveryName: optionalKey(Schema_String),
      discoveryArn: optionalKey(Schema_String),
    }).annotate({ identifier: "ServiceConnectServiceResource" }),
);

export type ServiceConnectServiceResource =
  typeof ServiceConnectServiceResource.Type;

export const InstanceHealthCheckState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("OK"),
    Literal("IMPAIRED"),
    Literal("INSUFFICIENT_DATA"),
    Literal("INITIALIZING"),
  ]).annotate({ identifier: "InstanceHealthCheckState" }),
);

export type InstanceHealthCheckState = typeof InstanceHealthCheckState.Type;

export const GpuSharingMode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IDLE"),
    Literal("NVIDIA_MPS"),
    Literal("DEDICATED"),
  ]).annotate({ identifier: "GpuSharingMode" }),
);

export type GpuSharingMode = typeof GpuSharingMode.Type;

export const DaemonCapacityProvider = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(Schema_String),
    runningCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    withoutDaemonCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
  }).annotate({ identifier: "DaemonCapacityProvider" }),
);

export type DaemonCapacityProvider = typeof DaemonCapacityProvider.Type;

export const DaemonDeploymentCapacityProvider =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: optionalKey(Schema_String),
      runningInstanceCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      withoutDaemonInstanceCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      drainingInstanceCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }).annotate({ identifier: "DaemonDeploymentCapacityProvider" }),
  );

export type DaemonDeploymentCapacityProvider =
  typeof DaemonDeploymentCapacityProvider.Type;

export const DaemonDeploymentRollbackMonitorsStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("TRIGGERED"),
      Literal("MONITORING"),
      Literal("MONITORING_COMPLETE"),
      Literal("DISABLED"),
    ]).annotate({ identifier: "DaemonDeploymentRollbackMonitorsStatus" }),
  );

export type DaemonDeploymentRollbackMonitorsStatus =
  typeof DaemonDeploymentRollbackMonitorsStatus.Type;

export const GatewayOperationError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    operation: optionalKey(Schema_String),
    code: optionalKey(Schema_String),
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "GatewayOperationError" }),
);

export type GatewayOperationError = typeof GatewayOperationError.Type;

export const ElbGatewayResources = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    loadBalancerArn: optionalKey(Schema_String),
    listenerArn: optionalKey(Schema_String),
    securityGroup: optionalKey(Schema_String),
    gatewayRouteArns: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "ElbGatewayResources" }),
);

export type ElbGatewayResources = typeof ElbGatewayResources.Type;

export const DeploymentLifecycleHookStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("AWAITING_ACTION"),
      Literal("IN_PROGRESS"),
      Literal("SUCCEEDED"),
      Literal("FAILED"),
      Literal("TIMED_OUT"),
    ]).annotate({ identifier: "DeploymentLifecycleHookStatus" }),
);

export type DeploymentLifecycleHookStatus =
  typeof DeploymentLifecycleHookStatus.Type;

export const ServiceDeploymentRollbackMonitorsStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("TRIGGERED"),
      Literal("MONITORING"),
      Literal("MONITORING_COMPLETE"),
      Literal("DISABLED"),
    ]).annotate({ identifier: "ServiceDeploymentRollbackMonitorsStatus" }),
  );

export type ServiceDeploymentRollbackMonitorsStatus =
  typeof ServiceDeploymentRollbackMonitorsStatus.Type;

export const ServiceRevisionLoadBalancer = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      targetGroupArn: optionalKey(Schema_String),
      productionListenerRule: optionalKey(Schema_String),
    }).annotate({ identifier: "ServiceRevisionLoadBalancer" }),
);

export type ServiceRevisionLoadBalancer =
  typeof ServiceRevisionLoadBalancer.Type;

export const ServiceRevisionVpcLatticeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      targetGroupArn: optionalKey(Schema_String),
      productionListenerRule: optionalKey(Schema_String),
    }).annotate({ identifier: "ServiceRevisionVpcLatticeConfiguration" }),
  );

export type ServiceRevisionVpcLatticeConfiguration =
  typeof ServiceRevisionVpcLatticeConfiguration.Type;

export const RuntimePlatformOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cpuArchitecture: optionalKey(Schema_String),
  }).annotate({ identifier: "RuntimePlatformOverride" }),
);

export type RuntimePlatformOverride = typeof RuntimePlatformOverride.Type;

export const NetworkInterface = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attachmentId: optionalKey(Schema_String),
    privateIpv4Address: optionalKey(Schema_String),
    ipv6Address: optionalKey(Schema_String),
  }).annotate({ identifier: "NetworkInterface" }),
);

export type NetworkInterface = typeof NetworkInterface.Type;

export const AttestationPolicyStatus = /* @__PURE__ */ initializeSchema(() =>
  Literal("CONFIGURED").annotate({ identifier: "AttestationPolicyStatus" }),
);

export type AttestationPolicyStatus = typeof AttestationPolicyStatus.Type;

export const EnvironmentFileType = /* @__PURE__ */ initializeSchema(() =>
  Literal("s3").annotate({ identifier: "EnvironmentFileType" }),
);

export type EnvironmentFileType = typeof EnvironmentFileType.Type;

export const FirelensConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("fluentd"), Literal("fluentbit")]).annotate({
    identifier: "FirelensConfigurationType",
  }),
);

export type FirelensConfigurationType = typeof FirelensConfigurationType.Type;

export const FirelensConfigurationOptionsMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, Schema_String).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "FirelensConfigurationOptionsMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type FirelensConfigurationOptionsMap =
  typeof FirelensConfigurationOptionsMap.Type;

export const UlimitName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("core"),
    Literal("cpu"),
    Literal("data"),
    Literal("fsize"),
    Literal("locks"),
    Literal("memlock"),
    Literal("msgqueue"),
    Literal("nice"),
    Literal("nofile"),
    Literal("nproc"),
    Literal("rss"),
    Literal("rtprio"),
    Literal("rttime"),
    Literal("sigpending"),
    Literal("stack"),
  ]).annotate({ identifier: "UlimitName" }),
);

export type UlimitName = typeof UlimitName.Type;

export const KernelCapabilities = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    add: optionalKey(Schema_Array(Schema_String)),
    drop: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "KernelCapabilities" }),
);

export type KernelCapabilities = typeof KernelCapabilities.Type;

export const Tmpfs = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerPath: Schema_String,
    size: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      isInt(),
    ),
    mountOptions: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "Tmpfs" }),
);

export type Tmpfs = typeof Tmpfs.Type;

export const ContainerCondition = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("START"),
    Literal("COMPLETE"),
    Literal("SUCCESS"),
    Literal("HEALTHY"),
  ]).annotate({ identifier: "ContainerCondition" }),
);

export type ContainerCondition = typeof ContainerCondition.Type;

export const ApplicationProtocol = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("http"), Literal("http2"), Literal("grpc")]).annotate({
    identifier: "ApplicationProtocol",
  }),
);

export type ApplicationProtocol = typeof ApplicationProtocol.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("GPU"),
    Literal("InferenceAccelerator"),
    Literal("NeuronDevice"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const Scope = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("task"), Literal("shared")]).annotate({ identifier: "Scope" }),
);

export type Scope = typeof Scope.Type;

export const StringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "StringMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StringMap = typeof StringMap.Type;

export const EFSTransitEncryption = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "EFSTransitEncryption",
  }),
);

export type EFSTransitEncryption = typeof EFSTransitEncryption.Type;

export const FSxWindowsFileServerAuthorizationConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      credentialsParameter: Schema_String,
      domain: Schema_String,
    }).annotate({ identifier: "FSxWindowsFileServerAuthorizationConfig" }),
  );

export type FSxWindowsFileServerAuthorizationConfig =
  typeof FSxWindowsFileServerAuthorizationConfig.Type;

export const TaskManagedEBSVolumeTerminationPolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      deleteOnTermination: Schema_Boolean,
    }).annotate({ identifier: "TaskManagedEBSVolumeTerminationPolicy" }),
  );

export type TaskManagedEBSVolumeTerminationPolicy =
  typeof TaskManagedEBSVolumeTerminationPolicy.Type;

export const UpdateGatewayNetworkConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      inboundSecurityGroup: optionalKey(Schema_String),
    }).annotate({ identifier: "UpdateGatewayNetworkConfiguration" }),
  );

export type UpdateGatewayNetworkConfiguration =
  typeof UpdateGatewayNetworkConfiguration.Type;

export const VCpuCountRangeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    min: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    max: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "VCpuCountRangeRequest" }),
);

export type VCpuCountRangeRequest = typeof VCpuCountRangeRequest.Type;

export const MemoryMiBRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    min: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    max: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "MemoryMiBRequest" }),
);

export type MemoryMiBRequest = typeof MemoryMiBRequest.Type;

export const CpuManufacturer = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("intel"),
    Literal("amd"),
    Literal("amazon-web-services"),
  ]).annotate({ identifier: "CpuManufacturer" }),
);

export type CpuManufacturer = typeof CpuManufacturer.Type;

export const MemoryGiBPerVCpuRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    min: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    max: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "MemoryGiBPerVCpuRequest" }),
);

export type MemoryGiBPerVCpuRequest = typeof MemoryGiBPerVCpuRequest.Type;

export const ExcludedInstanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(30),
    schemaPattern_2.annotate({ identifier: "ExcludedInstanceType" }),
  ),
);

export type ExcludedInstanceType = typeof ExcludedInstanceType.Type;

export const InstanceGeneration = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("current"), Literal("previous")]).annotate({
    identifier: "InstanceGeneration",
  }),
);

export type InstanceGeneration = typeof InstanceGeneration.Type;

export const BareMetal = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("included"),
    Literal("required"),
    Literal("excluded"),
  ]).annotate({ identifier: "BareMetal" }),
);

export type BareMetal = typeof BareMetal.Type;

export const BurstablePerformance = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("included"),
    Literal("required"),
    Literal("excluded"),
  ]).annotate({ identifier: "BurstablePerformance" }),
);

export type BurstablePerformance = typeof BurstablePerformance.Type;

export const NetworkInterfaceCountRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      min: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      max: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }).annotate({ identifier: "NetworkInterfaceCountRequest" }),
);

export type NetworkInterfaceCountRequest =
  typeof NetworkInterfaceCountRequest.Type;

export const LocalStorage = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("included"),
    Literal("required"),
    Literal("excluded"),
  ]).annotate({ identifier: "LocalStorage" }),
);

export type LocalStorage = typeof LocalStorage.Type;

export const LocalStorageType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("hdd"), Literal("ssd")]).annotate({
    identifier: "LocalStorageType",
  }),
);

export type LocalStorageType = typeof LocalStorageType.Type;

export const TotalLocalStorageGBRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    min: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    max: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TotalLocalStorageGBRequest" }),
);

export type TotalLocalStorageGBRequest = typeof TotalLocalStorageGBRequest.Type;

export const BaselineEbsBandwidthMbpsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      min: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      max: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }).annotate({ identifier: "BaselineEbsBandwidthMbpsRequest" }),
);

export type BaselineEbsBandwidthMbpsRequest =
  typeof BaselineEbsBandwidthMbpsRequest.Type;

export const AcceleratorType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("gpu"), Literal("fpga"), Literal("inference")]).annotate({
    identifier: "AcceleratorType",
  }),
);

export type AcceleratorType = typeof AcceleratorType.Type;

export const AcceleratorCountRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    min: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    max: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "AcceleratorCountRequest" }),
);

export type AcceleratorCountRequest = typeof AcceleratorCountRequest.Type;

export const AcceleratorManufacturer = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("amazon-web-services"),
    Literal("amd"),
    Literal("nvidia"),
    Literal("xilinx"),
    Literal("habana"),
  ]).annotate({ identifier: "AcceleratorManufacturer" }),
);

export type AcceleratorManufacturer = typeof AcceleratorManufacturer.Type;

export const AcceleratorName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("a100"),
    Literal("inferentia"),
    Literal("k520"),
    Literal("k80"),
    Literal("m60"),
    Literal("radeon-pro-v520"),
    Literal("t4"),
    Literal("vu9p"),
    Literal("v100"),
    Literal("a10g"),
    Literal("h100"),
    Literal("t4g"),
    Literal("l40s"),
    Literal("l4"),
  ]).annotate({ identifier: "AcceleratorName" }),
);

export type AcceleratorName = typeof AcceleratorName.Type;

export const AcceleratorTotalMemoryMiBRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      min: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      max: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }).annotate({ identifier: "AcceleratorTotalMemoryMiBRequest" }),
  );

export type AcceleratorTotalMemoryMiBRequest =
  typeof AcceleratorTotalMemoryMiBRequest.Type;

export const NetworkBandwidthGbpsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      min: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      max: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "NetworkBandwidthGbpsRequest" }),
);

export type NetworkBandwidthGbpsRequest =
  typeof NetworkBandwidthGbpsRequest.Type;

export const AllowedInstanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(30),
    schemaPattern_2.annotate({ identifier: "AllowedInstanceType" }),
  ),
);

export type AllowedInstanceType = typeof AllowedInstanceType.Type;

export const CapacityReservationPreference = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("RESERVATIONS_ONLY"),
      Literal("RESERVATIONS_FIRST"),
      Literal("RESERVATIONS_EXCLUDED"),
    ]).annotate({ identifier: "CapacityReservationPreference" }),
);

export type CapacityReservationPreference =
  typeof CapacityReservationPreference.Type;

export const GatewayElbIpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ipv4"),
    Literal("dualstack"),
    Literal("dualstack-without-public-ipv4"),
  ]).annotate({ identifier: "GatewayElbIpAddressType" }),
);

export type GatewayElbIpAddressType = typeof GatewayElbIpAddressType.Type;

export const GatewayTestTrafficHeader = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    values: Schema_Array(Schema_String),
  }).annotate({ identifier: "GatewayTestTrafficHeader" }),
);

export type GatewayTestTrafficHeader = typeof GatewayTestTrafficHeader.Type;

export const ThresholdType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("COUNT"),
    Literal("BOUNDED_PERCENT"),
    Literal("UNBOUNDED_PERCENT"),
  ]).annotate({ identifier: "ThresholdType" }),
);

export type ThresholdType = typeof ThresholdType.Type;

export const ServiceConnectTlsCertificateAuthority =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      awsPcaAuthorityArn: optionalKey(Schema_String),
    }).annotate({ identifier: "ServiceConnectTlsCertificateAuthority" }),
  );

export type ServiceConnectTlsCertificateAuthority =
  typeof ServiceConnectTlsCertificateAuthority.Type;

export const EBSResourceType = /* @__PURE__ */ initializeSchema(() =>
  Literal("volume").annotate({ identifier: "EBSResourceType" }),
);

export type EBSResourceType = typeof EBSResourceType.Type;

export const InstanceHealthCheckType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CONTAINER_RUNTIME"),
    Literal("ACCELERATED_COMPUTE"),
    Literal("DAEMON"),
    Literal("AGENT_CONNECTIVITY"),
  ]).annotate({ identifier: "InstanceHealthCheckType" }),
);

export type InstanceHealthCheckType = typeof InstanceHealthCheckType.Type;

export const GatewayRouteLoadBalancerSecurityGroup =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: optionalKey(Schema_String),
      ruleArns: optionalKey(Schema_Array(Schema_String)),
    }).annotate({ identifier: "GatewayRouteLoadBalancerSecurityGroup" }),
  );

export type GatewayRouteLoadBalancerSecurityGroup =
  typeof GatewayRouteLoadBalancerSecurityGroup.Type;

export const ManagedResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PROVISIONING"),
    Literal("ACTIVE"),
    Literal("DEPROVISIONING"),
    Literal("DELETED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "ManagedResourceStatus" }),
);

export type ManagedResourceStatus = typeof ManagedResourceStatus.Type;

export const NvidiaMpsAllocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memory: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    maxComputePercent: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "NvidiaMpsAllocation" }),
);

export type NvidiaMpsAllocation = typeof NvidiaMpsAllocation.Type;

export const DeviceCgroupPermission = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("read"), Literal("write"), Literal("mknod")]).annotate({
    identifier: "DeviceCgroupPermission",
  }),
);

export type DeviceCgroupPermission = typeof DeviceCgroupPermission.Type;

export const EFSAuthorizationConfigIAM = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "EFSAuthorizationConfigIAM",
  }),
);

export type EFSAuthorizationConfigIAM = typeof EFSAuthorizationConfigIAM.Type;

export const GatewayElbAccessLogS3Destination =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      bucket: Schema_String,
      prefix: optionalKey(Schema_String),
    }).annotate({ identifier: "GatewayElbAccessLogS3Destination" }),
  );

export type GatewayElbAccessLogS3Destination =
  typeof GatewayElbAccessLogS3Destination.Type;

export const GatewayConnectionAlbResources = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      acmCertificateArn: optionalKey(Schema_String),
      loadBalancerArn: optionalKey(Schema_String),
      loadBalancerSecurityGroupArns: optionalKey(Schema_Array(Schema_String)),
      listenerArn: optionalKey(Schema_String),
      listenerRuleArn: optionalKey(Schema_String),
      testListenerRuleArn: optionalKey(Schema_String),
      targetGroupArn: optionalKey(Schema_String),
      alternateTargetGroupArn: optionalKey(Schema_String),
    }).annotate({ identifier: "GatewayConnectionAlbResources" }),
);

export type GatewayConnectionAlbResources =
  typeof GatewayConnectionAlbResources.Type;

export const ServiceConnectTestTrafficHeaderMatchRules =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      exact: Schema_String,
    }).annotate({ identifier: "ServiceConnectTestTrafficHeaderMatchRules" }),
  );

export type ServiceConnectTestTrafficHeaderMatchRules =
  typeof ServiceConnectTestTrafficHeaderMatchRules.Type;

export const AssociateGatewayWithClusterResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      gatewayArn: optionalKey(Schema_String),
      clusterArn: optionalKey(Schema_String),
      status: optionalKey(GatewayClusterAssociationStatus),
    }),
  );

export type AssociateGatewayWithClusterResponse =
  typeof AssociateGatewayWithClusterResponse.Type;

export const DisassociateGatewayFromClusterResponse =
  AssociateGatewayWithClusterResponse;

export type DisassociateGatewayFromClusterResponse =
  typeof DisassociateGatewayFromClusterResponse.Type;

export const ListGatewayClusterAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      gateway: optionalKey(Schema_String),
      cluster: optionalKey(Schema_String),
      status: optionalKey(
        Schema_Array(GatewayClusterAssociationStatus).check(
          isMaxLength(3),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type ListGatewayClusterAssociationsRequest =
  typeof ListGatewayClusterAssociationsRequest.Type;

export const GatewayClusterAssociationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      gatewayArn: optionalKey(Schema_String),
      clusterArn: optionalKey(Schema_String),
      status: optionalKey(GatewayClusterAssociationStatus),
    }).annotate({ identifier: "GatewayClusterAssociationSummary" }),
  );

export type GatewayClusterAssociationSummary =
  typeof GatewayClusterAssociationSummary.Type;

export const ContinueServiceDeploymentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceDeploymentArn: Schema_String,
      hookId: Schema_String,
      action: optionalKey(DeploymentLifecycleHookAction),
    }),
  );

export type ContinueServiceDeploymentRequest =
  typeof ContinueServiceDeploymentRequest.Type;

export const DeploymentLifecycleHookTimeoutConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      timeoutInMinutes: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(20160).annotate({
            expected: "a value less than or equal to 20160",
          }),
        ),
      ),
      action: optionalKey(DeploymentLifecycleHookAction),
    }).annotate({ identifier: "DeploymentLifecycleHookTimeoutConfiguration" }),
  );

export type DeploymentLifecycleHookTimeoutConfiguration =
  typeof DeploymentLifecycleHookTimeoutConfiguration.Type;

export const PutClusterCapacityProvidersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cluster: Schema_String,
      capacityProviders: Schema_Array(Schema_String),
      defaultCapacityProviderStrategy: Schema_Array(
        CapacityProviderStrategyItem,
      ),
    }),
  );

export type PutClusterCapacityProvidersRequest =
  typeof PutClusterCapacityProvidersRequest.Type;

export const CreateDaemonResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    daemonArn: optionalKey(Schema_String),
    status: optionalKey(DaemonStatus),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    deploymentArn: optionalKey(Schema_String),
  }),
);

export type CreateDaemonResponse = typeof CreateDaemonResponse.Type;

export const DeleteDaemonResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    daemonArn: optionalKey(Schema_String),
    status: optionalKey(DaemonStatus),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    updatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    deploymentArn: optionalKey(Schema_String),
  }),
);

export type DeleteDaemonResponse = typeof DeleteDaemonResponse.Type;

export const UpdateDaemonResponse = DeleteDaemonResponse;

export type UpdateDaemonResponse = typeof UpdateDaemonResponse.Type;

export const DaemonSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    daemonArn: optionalKey(Schema_String),
    status: optionalKey(DaemonStatus),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    updatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DaemonSummary" }),
);

export type DaemonSummary = typeof DaemonSummary.Type;

export const CreateGatewayResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gatewayArn: optionalKey(Schema_String),
    name: optionalKey(Schema_String),
    status: optionalKey(GatewayStatus),
  }),
);

export type CreateGatewayResponse = typeof CreateGatewayResponse.Type;

export const DeleteGatewayResponse = CreateGatewayResponse;

export type DeleteGatewayResponse = typeof DeleteGatewayResponse.Type;

export const ListGatewaysRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    names: optionalKey(Schema_Array(Schema_String)),
    status: optionalKey(
      Schema_Array(GatewayStatus).check(
        isMaxLength(5),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListGatewaysRequest = typeof ListGatewaysRequest.Type;

export const UpdateGatewayResponse = CreateGatewayResponse;

export type UpdateGatewayResponse = typeof UpdateGatewayResponse.Type;

export const GatewaySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gatewayArn: optionalKey(Schema_String),
    name: optionalKey(Schema_String),
    status: optionalKey(GatewayStatus),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "GatewaySummary" }),
);

export type GatewaySummary = typeof GatewaySummary.Type;

export const DeleteAccountSettingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: SettingName,
      principalArn: optionalKey(Schema_String),
    }),
);

export type DeleteAccountSettingRequest =
  typeof DeleteAccountSettingRequest.Type;

export const ListAccountSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(SettingName),
    value: optionalKey(Schema_String),
    principalArn: optionalKey(Schema_String),
    effectiveSettings: optionalKey(Schema_Boolean.annotate({ default: false })),
    nextToken: optionalKey(Schema_String),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
  }),
);

export type ListAccountSettingsRequest = typeof ListAccountSettingsRequest.Type;

export const PutAccountSettingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: SettingName,
    value: Schema_String,
    principalArn: optionalKey(Schema_String),
  }),
);

export type PutAccountSettingRequest = typeof PutAccountSettingRequest.Type;

export const PutAccountSettingDefaultRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: SettingName,
      value: Schema_String,
    }),
);

export type PutAccountSettingDefaultRequest =
  typeof PutAccountSettingDefaultRequest.Type;

export const DescribeCapacityProvidersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      capacityProviders: optionalKey(Schema_Array(Schema_String)),
      cluster: optionalKey(Schema_String),
      include: optionalKey(Schema_Array(CapacityProviderField)),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeCapacityProvidersRequest =
  typeof DescribeCapacityProvidersRequest.Type;

export const DescribeClustersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusters: optionalKey(Schema_Array(Schema_String)),
    include: optionalKey(Schema_Array(ClusterField)),
  }),
);

export type DescribeClustersRequest = typeof DescribeClustersRequest.Type;

export const DescribeContainerInstancesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cluster: optionalKey(Schema_String),
      containerInstances: Schema_Array(Schema_String),
      include: optionalKey(Schema_Array(ContainerInstanceField)),
    }),
  );

export type DescribeContainerInstancesRequest =
  typeof DescribeContainerInstancesRequest.Type;

export const DescribeExpressGatewayServiceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceArn: Schema_String,
      include: optionalKey(Schema_Array(ExpressGatewayServiceInclude)),
    }),
  );

export type DescribeExpressGatewayServiceRequest =
  typeof DescribeExpressGatewayServiceRequest.Type;

export const DescribeServicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cluster: optionalKey(Schema_String),
    services: Schema_Array(Schema_String),
    include: optionalKey(Schema_Array(ServiceField)),
  }),
);

export type DescribeServicesRequest = typeof DescribeServicesRequest.Type;

export const DescribeTaskDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      taskDefinition: Schema_String,
      include: optionalKey(Schema_Array(TaskDefinitionField)),
    }),
);

export type DescribeTaskDefinitionRequest =
  typeof DescribeTaskDefinitionRequest.Type;

export const DescribeTaskSetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cluster: Schema_String,
    service: Schema_String,
    taskSets: optionalKey(Schema_Array(Schema_String)),
    include: optionalKey(Schema_Array(TaskSetField)),
  }),
);

export type DescribeTaskSetsRequest = typeof DescribeTaskSetsRequest.Type;

export const DescribeTasksRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cluster: optionalKey(Schema_String),
    tasks: Schema_Array(Schema_String),
    include: optionalKey(Schema_Array(TaskField)),
  }),
);

export type DescribeTasksRequest = typeof DescribeTasksRequest.Type;

export const ExecuteCommandResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterArn: optionalKey(Schema_String),
    containerArn: optionalKey(Schema_String),
    containerName: optionalKey(Schema_String),
    interactive: optionalKey(Schema_Boolean.annotate({ default: false })),
    session: optionalKey(Session),
    taskArn: optionalKey(Schema_String),
  }),
);

export type ExecuteCommandResponse = typeof ExecuteCommandResponse.Type;

export const GetTaskProtectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    protectedTasks: optionalKey(Schema_Array(ProtectedTask)),
    failures: optionalKey(Schema_Array(Failure)),
  }),
);

export type GetTaskProtectionResponse = typeof GetTaskProtectionResponse.Type;

export const UpdateTaskProtectionResponse = GetTaskProtectionResponse;

export type UpdateTaskProtectionResponse =
  typeof UpdateTaskProtectionResponse.Type;

export const ListAttributesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cluster: optionalKey(Schema_String),
    targetType: TargetType,
    attributeName: optionalKey(Schema_String),
    attributeValue: optionalKey(Schema_String),
    nextToken: optionalKey(Schema_String),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }),
);

export type ListAttributesRequest = typeof ListAttributesRequest.Type;

export const Attribute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    value: optionalKey(Schema_String),
    targetType: optionalKey(TargetType),
    targetId: optionalKey(Schema_String),
  }).annotate({ identifier: "Attribute" }),
);

export type Attribute = typeof Attribute.Type;

export const ListContainerInstancesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      cluster: optionalKey(Schema_String),
      filter: optionalKey(Schema_String),
      nextToken: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      status: optionalKey(ContainerInstanceStatus),
    }),
);

export type ListContainerInstancesRequest =
  typeof ListContainerInstancesRequest.Type;

export const UpdateContainerInstancesStateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cluster: optionalKey(Schema_String),
      containerInstances: Schema_Array(Schema_String),
      status: ContainerInstanceStatus,
    }),
  );

export type UpdateContainerInstancesStateRequest =
  typeof UpdateContainerInstancesStateRequest.Type;

export const DaemonDeploymentSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    daemonDeploymentArn: optionalKey(Schema_String),
    daemonArn: optionalKey(Schema_String),
    clusterArn: optionalKey(Schema_String),
    status: optionalKey(DaemonDeploymentStatus),
    statusReason: optionalKey(Schema_String),
    targetDaemonRevisionArn: optionalKey(Schema_String),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    startedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    stoppedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    finishedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DaemonDeploymentSummary" }),
);

export type DaemonDeploymentSummary = typeof DaemonDeploymentSummary.Type;

export const ListDaemonDeploymentsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      daemonArn: Schema_String,
      status: optionalKey(Schema_Array(DaemonDeploymentStatus)),
      createdAt: optionalKey(CreatedAt),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      nextToken: optionalKey(Schema_String),
    }),
);

export type ListDaemonDeploymentsRequest =
  typeof ListDaemonDeploymentsRequest.Type;

export const ListDaemonTaskDefinitionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      familyPrefix: optionalKey(Schema_String),
      family: optionalKey(Schema_String),
      revision: optionalKey(DaemonTaskDefinitionRevisionFilter),
      status: optionalKey(DaemonTaskDefinitionStatusFilter),
      sort: optionalKey(SortOrder),
      nextToken: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }),
  );

export type ListDaemonTaskDefinitionsRequest =
  typeof ListDaemonTaskDefinitionsRequest.Type;

export const ListGatewayRoutesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gateway: optionalKey(Schema_String),
    cluster: optionalKey(Schema_String),
    service: optionalKey(Schema_String),
    serviceContainerPortName: optionalKey(Schema_String),
    status: optionalKey(
      Schema_Array(GatewayRouteStatus).check(
        isMaxLength(7),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListGatewayRoutesRequest = typeof ListGatewayRoutesRequest.Type;

export const GatewayRouteSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gatewayRouteArn: optionalKey(Schema_String),
    gatewayArn: optionalKey(Schema_String),
    clusterArn: optionalKey(Schema_String),
    serviceArn: optionalKey(Schema_String),
    serviceContainerPortName: optionalKey(Schema_String),
    status: optionalKey(GatewayRouteStatus),
  }).annotate({ identifier: "GatewayRouteSummary" }),
);

export type GatewayRouteSummary = typeof GatewayRouteSummary.Type;

export const ListServiceDeploymentsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      service: Schema_String,
      cluster: optionalKey(Schema_String),
      status: optionalKey(Schema_Array(ServiceDeploymentStatus)),
      createdAt: optionalKey(CreatedAt),
      nextToken: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }),
);

export type ListServiceDeploymentsRequest =
  typeof ListServiceDeploymentsRequest.Type;

export const ServiceDeploymentBrief = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceDeploymentArn: optionalKey(Schema_String),
    serviceArn: optionalKey(Schema_String),
    clusterArn: optionalKey(Schema_String),
    startedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    finishedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    targetServiceRevisionArn: optionalKey(Schema_String),
    status: optionalKey(ServiceDeploymentStatus),
    statusReason: optionalKey(Schema_String),
  }).annotate({ identifier: "ServiceDeploymentBrief" }),
);

export type ServiceDeploymentBrief = typeof ServiceDeploymentBrief.Type;

export const ListServicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cluster: optionalKey(Schema_String),
    nextToken: optionalKey(Schema_String),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    launchType: optionalKey(LaunchType),
    schedulingStrategy: optionalKey(SchedulingStrategy),
    resourceManagementType: optionalKey(ResourceManagementType),
  }),
);

export type ListServicesRequest = typeof ListServicesRequest.Type;

export const ListTaskDefinitionFamiliesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      familyPrefix: optionalKey(Schema_String),
      status: optionalKey(TaskDefinitionFamilyStatus),
      nextToken: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }),
  );

export type ListTaskDefinitionFamiliesRequest =
  typeof ListTaskDefinitionFamiliesRequest.Type;

export const ListTaskDefinitionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    familyPrefix: optionalKey(Schema_String),
    status: optionalKey(TaskDefinitionStatus),
    sort: optionalKey(SortOrder),
    nextToken: optionalKey(Schema_String),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }),
);

export type ListTaskDefinitionsRequest = typeof ListTaskDefinitionsRequest.Type;

export const ListTasksRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cluster: optionalKey(Schema_String),
    containerInstance: optionalKey(Schema_String),
    family: optionalKey(Schema_String),
    nextToken: optionalKey(Schema_String),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    startedBy: optionalKey(Schema_String),
    serviceName: optionalKey(Schema_String),
    desiredStatus: optionalKey(DesiredStatus),
    launchType: optionalKey(LaunchType),
    daemonName: optionalKey(Schema_String),
  }),
);

export type ListTasksRequest = typeof ListTasksRequest.Type;

export const StopServiceDeploymentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceDeploymentArn: Schema_String,
      stopType: optionalKey(StopServiceDeploymentStopType),
    }),
);

export type StopServiceDeploymentRequest =
  typeof StopServiceDeploymentRequest.Type;

export const SubmitAttachmentStateChangesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cluster: optionalKey(Schema_String),
      attachments: Schema_Array(AttachmentStateChange),
    }),
  );

export type SubmitAttachmentStateChangesRequest =
  typeof SubmitAttachmentStateChangesRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(TagKey),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: optionalKey(TagKey),
    value: optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ClusterSetting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(ClusterSettingName),
    value: optionalKey(Schema_String),
  }).annotate({ identifier: "ClusterSetting" }),
);

export type ClusterSetting = typeof ClusterSetting.Type;

export const Attachment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(Schema_String),
    type: optionalKey(Schema_String),
    status: optionalKey(Schema_String),
    details: optionalKey(Schema_Array(KeyValuePair)),
  }).annotate({ identifier: "Attachment" }),
);

export type Attachment = typeof Attachment.Type;

export const DaemonDeploymentConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      drainPercent: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      alarms: optionalKey(DaemonAlarmConfiguration),
      bakeTimeInMinutes: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
    }).annotate({ identifier: "DaemonDeploymentConfiguration" }),
);

export type DaemonDeploymentConfiguration =
  typeof DaemonDeploymentConfiguration.Type;

export const ExpressGatewayContainer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    image: Schema_String,
    containerPort: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    awsLogsConfiguration: optionalKey(
      ExpressGatewayServiceAwsLogsConfiguration,
    ),
    repositoryCredentials: optionalKey(ExpressGatewayRepositoryCredentials),
    command: optionalKey(Schema_Array(Schema_String)),
    environment: optionalKey(
      Schema_Array(KeyValuePair).annotate({ format: "password" }),
    ),
    secrets: optionalKey(Schema_Array(Secret)),
  }).annotate({ identifier: "ExpressGatewayContainer" }),
);

export type ExpressGatewayContainer = typeof ExpressGatewayContainer.Type;

export const ExpressGatewayScalingTarget = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      minTaskCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      maxTaskCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      autoScalingMetric: optionalKey(ExpressGatewayServiceScalingMetric),
      autoScalingTargetValue: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }).annotate({ identifier: "ExpressGatewayScalingTarget" }),
);

export type ExpressGatewayScalingTarget =
  typeof ExpressGatewayScalingTarget.Type;

export const LoadBalancer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetGroupArn: optionalKey(Schema_String),
    loadBalancerName: optionalKey(Schema_String),
    containerName: optionalKey(Schema_String),
    containerPort: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    advancedConfiguration: optionalKey(AdvancedConfiguration),
  }).annotate({ identifier: "LoadBalancer" }),
);

export type LoadBalancer = typeof LoadBalancer.Type;

export const PlacementConstraint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(PlacementConstraintType),
    expression: optionalKey(Schema_String),
  }).annotate({ identifier: "PlacementConstraint" }),
);

export type PlacementConstraint = typeof PlacementConstraint.Type;

export const PlacementStrategy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(PlacementStrategyType),
    field: optionalKey(Schema_String),
  }).annotate({ identifier: "PlacementStrategy" }),
);

export type PlacementStrategy = typeof PlacementStrategy.Type;

export const DeploymentController = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: DeploymentControllerType,
  }).annotate({ identifier: "DeploymentController" }),
);

export type DeploymentController = typeof DeploymentController.Type;

export const VpcLatticeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    roleArn: Schema_String,
    targetGroupArn: Schema_String,
    portName: Schema_String,
    advancedConfiguration: optionalKey(VpcLatticeAdvancedConfiguration),
  }).annotate({ identifier: "VpcLatticeConfiguration" }),
);

export type VpcLatticeConfiguration = typeof VpcLatticeConfiguration.Type;

export const Scale = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    unit: optionalKey(ScaleUnit),
  }).annotate({ identifier: "Scale" }),
);

export type Scale = typeof Scale.Type;

export const Setting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(SettingName),
    value: optionalKey(Schema_String),
    principalArn: optionalKey(Schema_String),
    type: optionalKey(SettingType),
  }).annotate({ identifier: "Setting" }),
);

export type Setting = typeof Setting.Type;

export const DaemonRevision = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    daemonRevisionArn: optionalKey(Schema_String),
    clusterArn: optionalKey(Schema_String),
    daemonArn: optionalKey(Schema_String),
    daemonTaskDefinitionArn: optionalKey(Schema_String),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    containerImages: optionalKey(Schema_Array(DaemonContainerImage)),
    propagateTags: optionalKey(DaemonPropagateTags),
    enableECSManagedTags: optionalKey(Schema_Boolean),
    enableExecuteCommand: optionalKey(Schema_Boolean),
    critical: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "DaemonRevision" }),
);

export type DaemonRevision = typeof DaemonRevision.Type;

export const DaemonTaskDefinitionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: optionalKey(Schema_String),
      registeredAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      registeredBy: optionalKey(Schema_String),
      deleteRequestedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      status: optionalKey(DaemonTaskDefinitionStatus),
    }).annotate({ identifier: "DaemonTaskDefinitionSummary" }),
);

export type DaemonTaskDefinitionSummary =
  typeof DaemonTaskDefinitionSummary.Type;

export const GatewayConnectorFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessTypes: optionalKey(
      Schema_Array(AccessType).check(
        isMaxLength(2),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
  }).annotate({ identifier: "GatewayConnectorFilters" }),
);

export type GatewayConnectorFilters = typeof GatewayConnectorFilters.Type;

export const IngressPathSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessType: AccessType,
    endpoint: Schema_String,
  }).annotate({ identifier: "IngressPathSummary" }),
);

export type IngressPathSummary = typeof IngressPathSummary.Type;

export const PlatformDevice = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String,
    type: PlatformDeviceType,
  }).annotate({ identifier: "PlatformDevice" }),
);

export type PlatformDevice = typeof PlatformDevice.Type;

export const TaskDefinitionPlacementConstraint =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      type: optionalKey(TaskDefinitionPlacementConstraintType),
      expression: optionalKey(Schema_String),
    }).annotate({ identifier: "TaskDefinitionPlacementConstraint" }),
  );

export type TaskDefinitionPlacementConstraint =
  typeof TaskDefinitionPlacementConstraint.Type;

export const ProxyConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(ProxyConfigurationType),
    containerName: Schema_String,
    properties: optionalKey(Schema_Array(KeyValuePair)),
  }).annotate({ identifier: "ProxyConfiguration" }),
);

export type ProxyConfiguration = typeof ProxyConfiguration.Type;

export const RuntimePlatform = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cpuArchitecture: optionalKey(CPUArchitecture),
    operatingSystemFamily: optionalKey(OSFamily),
  }).annotate({ identifier: "RuntimePlatform" }),
);

export type RuntimePlatform = typeof RuntimePlatform.Type;

export const TrustedExecutionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      isolationMode: IsolationMode,
      attestationPolicy: optionalKey(Schema_String),
    }).annotate({ identifier: "TrustedExecutionConfiguration" }),
);

export type TrustedExecutionConfiguration =
  typeof TrustedExecutionConfiguration.Type;

export const NetworkBinding = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bindIP: optionalKey(Schema_String),
    containerPort: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    hostPort: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    protocol: optionalKey(TransportProtocol),
    containerPortRange: optionalKey(Schema_String),
    hostPortRange: optionalKey(Schema_String),
  }).annotate({ identifier: "NetworkBinding" }),
);

export type NetworkBinding = typeof NetworkBinding.Type;

export const ManagedAgentStateChange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerName: Schema_String,
    managedAgentName: ManagedAgentName,
    status: Schema_String,
    reason: optionalKey(Schema_String),
  }).annotate({ identifier: "ManagedAgentStateChange" }),
);

export type ManagedAgentStateChange = typeof ManagedAgentStateChange.Type;

export const ManagedAgent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lastStartedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    name: optionalKey(ManagedAgentName),
    reason: optionalKey(Schema_String),
    lastStatus: optionalKey(Schema_String),
  }).annotate({ identifier: "ManagedAgent" }),
);

export type ManagedAgent = typeof ManagedAgent.Type;

export const ManagedScaling = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(ManagedScalingStatus),
    targetCapacity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    minimumScalingStepSize: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    maximumScalingStepSize: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    instanceWarmupPeriod: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
  }).annotate({ identifier: "ManagedScaling" }),
);

export type ManagedScaling = typeof ManagedScaling.Type;

export const AutoRepairConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionsStatus: optionalKey(AutoRepairActionsStatus),
  }).annotate({ identifier: "AutoRepairConfiguration" }),
);

export type AutoRepairConfiguration = typeof AutoRepairConfiguration.Type;

export const ExecuteCommandConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      kmsKeyId: optionalKey(Schema_String),
      logging: optionalKey(ExecuteCommandLogging),
      logConfiguration: optionalKey(ExecuteCommandLogConfiguration),
    }).annotate({ identifier: "ExecuteCommandConfiguration" }),
);

export type ExecuteCommandConfiguration =
  typeof ExecuteCommandConfiguration.Type;

export const ExpressGatewayServiceStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      statusCode: optionalKey(ExpressGatewayServiceStatusCode),
      statusReason: optionalKey(Schema_String),
    }).annotate({ identifier: "ExpressGatewayServiceStatus" }),
);

export type ExpressGatewayServiceStatus =
  typeof ExpressGatewayServiceStatus.Type;

export const DeploymentEarlySuccessCriteria = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      enable: Schema_Boolean.annotate({ default: false }),
      healthyPercent: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      sourceServiceRevisionCleanup: optionalKey(ServiceRevisionCleanup),
    }).annotate({ identifier: "DeploymentEarlySuccessCriteria" }),
);

export type DeploymentEarlySuccessCriteria =
  typeof DeploymentEarlySuccessCriteria.Type;

export const AwsVpcConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    subnets: Schema_Array(Schema_String),
    securityGroups: optionalKey(Schema_Array(Schema_String)),
    assignPublicIp: optionalKey(AssignPublicIp),
  }).annotate({ identifier: "AwsVpcConfiguration" }),
);

export type AwsVpcConfiguration = typeof AwsVpcConfiguration.Type;

export const LogDriverVolumeConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      driver: LogDriver,
    }).annotate({ identifier: "LogDriverVolumeConfiguration" }),
);

export type LogDriverVolumeConfiguration =
  typeof LogDriverVolumeConfiguration.Type;

export const LogConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logDriver: LogDriver,
    options: optionalKey(LogConfigurationOptionsMap),
    secretOptions: optionalKey(Schema_Array(Secret)),
  }).annotate({ identifier: "LogConfiguration" }),
);

export type LogConfiguration = typeof LogConfiguration.Type;

export const ServiceConnectAccessLogConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      format: ServiceConnectAccessLoggingFormat,
      includeQueryParameters: optionalKey(ServiceConnectIncludeQueryParameters),
    }).annotate({ identifier: "ServiceConnectAccessLogConfiguration" }),
  );

export type ServiceConnectAccessLogConfiguration =
  typeof ServiceConnectAccessLogConfiguration.Type;

export const ServiceConnectContainerConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          logLevel: ServiceConnectContainerLogLevel,
        }).annotate({ title: "logLevel" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ServiceConnectContainerConfiguration" }),
  );

export type ServiceConnectContainerConfiguration =
  typeof ServiceConnectContainerConfiguration.Type;

export const GatewayConnectorHealthCheck = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      healthCheckProtocol: optionalKey(GatewayConnectorHealthCheckProtocol),
      healthCheckPort: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      healthCheckPath: optionalKey(Schema_String),
      healthCheckTimeoutSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      healthCheckIntervalSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      healthyThresholdCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      unhealthyThresholdCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      matcher: optionalKey(GatewayConnectorHealthCheckMatcher),
    }).annotate({ identifier: "GatewayConnectorHealthCheck" }),
);

export type GatewayConnectorHealthCheck =
  typeof GatewayConnectorHealthCheck.Type;

export const MetricConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    metricNames: Schema_Array(MetricName).check(isMinLength(1), isMaxLength(5)),
    resolutionSeconds: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(20).annotate({
        expected: "a value greater than or equal to 20",
      }),
      isLessThanOrEqualTo(60).annotate({
        expected: "a value less than or equal to 60",
      }),
    ),
  }).annotate({ identifier: "MetricConfiguration" }),
);

export type MetricConfiguration = typeof MetricConfiguration.Type;

export const GpuDevice = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gpuId: optionalKey(Schema_String),
    sharingMode: optionalKey(GpuSharingMode),
    totalMemoryInMiB: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    remainingMemoryInMiB: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    containerCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "GpuDevice" }),
);

export type GpuDevice = typeof GpuDevice.Type;

export const DaemonRevisionDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(Schema_String),
    capacityProviders: optionalKey(Schema_Array(DaemonCapacityProvider)),
    totalRunningCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    totalWithoutDaemonCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
  }).annotate({ identifier: "DaemonRevisionDetail" }),
);

export type DaemonRevisionDetail = typeof DaemonRevisionDetail.Type;

export const DaemonDeploymentRevisionDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: optionalKey(Schema_String),
      capacityProviders: optionalKey(
        Schema_Array(DaemonDeploymentCapacityProvider),
      ),
      totalRunningInstanceCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      totalWithoutDaemonInstanceCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      totalDrainingInstanceCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }).annotate({ identifier: "DaemonDeploymentRevisionDetail" }),
);

export type DaemonDeploymentRevisionDetail =
  typeof DaemonDeploymentRevisionDetail.Type;

export const DaemonCircuitBreaker = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    failureCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    status: optionalKey(DaemonDeploymentRollbackMonitorsStatus),
    threshold: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
  }).annotate({ identifier: "DaemonCircuitBreaker" }),
);

export type DaemonCircuitBreaker = typeof DaemonCircuitBreaker.Type;

export const DaemonDeploymentAlarms = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(DaemonDeploymentRollbackMonitorsStatus),
    alarmNames: optionalKey(Schema_Array(Schema_String)),
    triggeredAlarmNames: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "DaemonDeploymentAlarms" }),
);

export type DaemonDeploymentAlarms = typeof DaemonDeploymentAlarms.Type;

export const GatewayResourceFailure = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(Schema_String),
    errors: optionalKey(
      Schema_Array(GatewayOperationError).check(isMaxLength(5)),
    ),
  }).annotate({ identifier: "GatewayResourceFailure" }),
);

export type GatewayResourceFailure = typeof GatewayResourceFailure.Type;

export const GatewayInfrastructureResources = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          hostSharedAlb: Schema_Array(ElbGatewayResources).check(
            isMaxLength(20),
          ),
        }).annotate({ title: "hostSharedAlb" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "GatewayInfrastructureResources" }),
);

export type GatewayInfrastructureResources =
  typeof GatewayInfrastructureResources.Type;

export const DeploymentLifecycleHookDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      hookId: optionalKey(Schema_String),
      targetType: optionalKey(DeploymentLifecycleHookTargetType),
      targetArn: optionalKey(Schema_String),
      status: optionalKey(DeploymentLifecycleHookStatus),
      expiresAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      timeoutAction: optionalKey(DeploymentLifecycleHookAction),
    }).annotate({ identifier: "DeploymentLifecycleHookDetail" }),
);

export type DeploymentLifecycleHookDetail =
  typeof DeploymentLifecycleHookDetail.Type;

export const ServiceDeploymentCircuitBreaker = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      status: optionalKey(ServiceDeploymentRollbackMonitorsStatus),
      failureCount: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      threshold: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
    }).annotate({ identifier: "ServiceDeploymentCircuitBreaker" }),
);

export type ServiceDeploymentCircuitBreaker =
  typeof ServiceDeploymentCircuitBreaker.Type;

export const ServiceDeploymentAlarms = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(ServiceDeploymentRollbackMonitorsStatus),
    alarmNames: optionalKey(Schema_Array(Schema_String)),
    triggeredAlarmNames: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "ServiceDeploymentAlarms" }),
);

export type ServiceDeploymentAlarms = typeof ServiceDeploymentAlarms.Type;

export const ResolvedConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    loadBalancers: optionalKey(Schema_Array(ServiceRevisionLoadBalancer)),
    vpcLatticeConfigurations: optionalKey(
      Schema_Array(ServiceRevisionVpcLatticeConfiguration),
    ),
  }).annotate({ identifier: "ResolvedConfiguration" }),
);

export type ResolvedConfiguration = typeof ResolvedConfiguration.Type;

export const ServiceRevisionOverrides = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    runtimePlatform: optionalKey(RuntimePlatformOverride),
  }).annotate({ identifier: "ServiceRevisionOverrides" }),
);

export type ServiceRevisionOverrides = typeof ServiceRevisionOverrides.Type;

export const TrustedExecutionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    isolationMode: IsolationMode,
    attestationPolicyStatus: optionalKey(AttestationPolicyStatus),
  }).annotate({ identifier: "TrustedExecutionSummary" }),
);

export type TrustedExecutionSummary = typeof TrustedExecutionSummary.Type;

export const EnvironmentFile = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: Schema_String,
    type: EnvironmentFileType,
  }).annotate({ identifier: "EnvironmentFile" }),
);

export type EnvironmentFile = typeof EnvironmentFile.Type;

export const FirelensConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: FirelensConfigurationType,
    options: optionalKey(FirelensConfigurationOptionsMap),
  }).annotate({ identifier: "FirelensConfiguration" }),
);

export type FirelensConfiguration = typeof FirelensConfiguration.Type;

export const Ulimit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: UlimitName,
    softLimit: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      isInt(),
    ),
    hardLimit: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      isInt(),
    ),
  }).annotate({ identifier: "Ulimit" }),
);

export type Ulimit = typeof Ulimit.Type;

export const ContainerDependency = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerName: Schema_String,
    condition: ContainerCondition,
  }).annotate({ identifier: "ContainerDependency" }),
);

export type ContainerDependency = typeof ContainerDependency.Type;

export const PortMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerPort: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    hostPort: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    protocol: optionalKey(TransportProtocol),
    name: optionalKey(Schema_String),
    appProtocol: optionalKey(ApplicationProtocol),
    containerPortRange: optionalKey(Schema_String),
  }).annotate({ identifier: "PortMapping" }),
);

export type PortMapping = typeof PortMapping.Type;

export const DockerVolumeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scope: optionalKey(Scope),
    autoprovision: optionalKey(Schema_Boolean),
    driver: optionalKey(Schema_String),
    driverOpts: optionalKey(StringMap),
    labels: optionalKey(StringMap),
  }).annotate({ identifier: "DockerVolumeConfiguration" }),
);

export type DockerVolumeConfiguration = typeof DockerVolumeConfiguration.Type;

export const FSxWindowsFileServerVolumeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      fileSystemId: Schema_String,
      rootDirectory: Schema_String,
      authorizationConfig: FSxWindowsFileServerAuthorizationConfig,
    }).annotate({ identifier: "FSxWindowsFileServerVolumeConfiguration" }),
  );

export type FSxWindowsFileServerVolumeConfiguration =
  typeof FSxWindowsFileServerVolumeConfiguration.Type;

export const InstanceRequirementsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      vCpuCount: VCpuCountRangeRequest,
      memoryMiB: MemoryMiBRequest,
      cpuManufacturers: optionalKey(Schema_Array(CpuManufacturer)),
      memoryGiBPerVCpu: optionalKey(MemoryGiBPerVCpuRequest),
      excludedInstanceTypes: optionalKey(
        Schema_Array(ExcludedInstanceType).check(
          isMinLength(0),
          isMaxLength(400),
        ),
      ),
      instanceGenerations: optionalKey(Schema_Array(InstanceGeneration)),
      spotMaxPricePercentageOverLowestPrice: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      onDemandMaxPricePercentageOverLowestPrice: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      bareMetal: optionalKey(BareMetal),
      burstablePerformance: optionalKey(BurstablePerformance),
      requireHibernateSupport: optionalKey(Schema_Boolean),
      networkInterfaceCount: optionalKey(NetworkInterfaceCountRequest),
      localStorage: optionalKey(LocalStorage),
      localStorageTypes: optionalKey(Schema_Array(LocalStorageType)),
      totalLocalStorageGB: optionalKey(TotalLocalStorageGBRequest),
      baselineEbsBandwidthMbps: optionalKey(BaselineEbsBandwidthMbpsRequest),
      acceleratorTypes: optionalKey(Schema_Array(AcceleratorType)),
      acceleratorCount: optionalKey(AcceleratorCountRequest),
      acceleratorManufacturers: optionalKey(
        Schema_Array(AcceleratorManufacturer),
      ),
      acceleratorNames: optionalKey(Schema_Array(AcceleratorName)),
      acceleratorTotalMemoryMiB: optionalKey(AcceleratorTotalMemoryMiBRequest),
      networkBandwidthGbps: optionalKey(NetworkBandwidthGbpsRequest),
      allowedInstanceTypes: optionalKey(
        Schema_Array(AllowedInstanceType).check(
          isMinLength(0),
          isMaxLength(400),
        ),
      ),
      maxSpotPriceAsPercentageOfOptimalOnDemandPrice: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }).annotate({ identifier: "InstanceRequirementsRequest" }),
);

export type InstanceRequirementsRequest =
  typeof InstanceRequirementsRequest.Type;

export const CapacityReservationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reservationGroupArn: optionalKey(Schema_String),
    reservationPreference: optionalKey(CapacityReservationPreference),
  }).annotate({ identifier: "CapacityReservationRequest" }),
);

export type CapacityReservationRequest = typeof CapacityReservationRequest.Type;

export const GatewayElbNetworkConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      inboundSecurityGroup: optionalKey(Schema_String),
      subnets: optionalKey(Schema_Array(Schema_String)),
      ipAddressType: optionalKey(GatewayElbIpAddressType),
    }).annotate({ identifier: "GatewayElbNetworkConfiguration" }),
);

export type GatewayElbNetworkConfiguration =
  typeof GatewayElbNetworkConfiguration.Type;

export const GatewayAlbTestTrafficRules = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    header: optionalKey(GatewayTestTrafficHeader),
  }).annotate({ identifier: "GatewayAlbTestTrafficRules" }),
);

export type GatewayAlbTestTrafficRules = typeof GatewayAlbTestTrafficRules.Type;

export const ThresholdConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: ThresholdType,
    value: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      isInt(),
    ),
  }).annotate({ identifier: "ThresholdConfiguration" }),
);

export type ThresholdConfiguration = typeof ThresholdConfiguration.Type;

export const ServiceConnectTlsConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      issuerCertificateAuthority: ServiceConnectTlsCertificateAuthority,
      kmsKey: optionalKey(Schema_String),
      roleArn: optionalKey(Schema_String),
    }).annotate({ identifier: "ServiceConnectTlsConfiguration" }),
);

export type ServiceConnectTlsConfiguration =
  typeof ServiceConnectTlsConfiguration.Type;

export const InstanceHealthCheckResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(InstanceHealthCheckType),
    status: optionalKey(InstanceHealthCheckState),
    statusReason: optionalKey(Schema_String),
    lastUpdated: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastStatusChange: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "InstanceHealthCheckResult" }),
);

export type InstanceHealthCheckResult = typeof InstanceHealthCheckResult.Type;

export const GatewayRouteAlbResources = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    acmCertificateArn: optionalKey(Schema_String),
    loadBalancerArn: optionalKey(Schema_String),
    listenerArn: optionalKey(Schema_String),
    listenerRuleArn: optionalKey(Schema_String),
    testListenerRuleArns: optionalKey(Schema_Array(Schema_String)),
    loadBalancerSecurityGroups: optionalKey(
      Schema_Array(GatewayRouteLoadBalancerSecurityGroup),
    ),
    serviceSecurityGroupArn: optionalKey(Schema_String),
  }).annotate({ identifier: "GatewayRouteAlbResources" }),
);

export type GatewayRouteAlbResources = typeof GatewayRouteAlbResources.Type;

export const ManagedMetricAlarm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(Schema_String),
    status: ManagedResourceStatus,
    statusReason: optionalKey(Schema_String),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ManagedMetricAlarm" }),
);

export type ManagedMetricAlarm = typeof ManagedMetricAlarm.Type;

export const ManagedSecurityGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(Schema_String),
    status: ManagedResourceStatus,
    statusReason: optionalKey(Schema_String),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ManagedSecurityGroup" }),
);

export type ManagedSecurityGroup = typeof ManagedSecurityGroup.Type;

export const ManagedLogGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(Schema_String),
    status: ManagedResourceStatus,
    statusReason: optionalKey(Schema_String),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    logGroupName: Schema_String,
  }).annotate({ identifier: "ManagedLogGroup" }),
);

export type ManagedLogGroup = typeof ManagedLogGroup.Type;

export const ManagedLoadBalancer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(Schema_String),
    status: ManagedResourceStatus,
    statusReason: optionalKey(Schema_String),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    scheme: Schema_String,
    subnetIds: optionalKey(Schema_Array(Schema_String)),
    securityGroupIds: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "ManagedLoadBalancer" }),
);

export type ManagedLoadBalancer = typeof ManagedLoadBalancer.Type;

export const ManagedCertificate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(Schema_String),
    status: ManagedResourceStatus,
    statusReason: optionalKey(Schema_String),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    domainName: Schema_String,
  }).annotate({ identifier: "ManagedCertificate" }),
);

export type ManagedCertificate = typeof ManagedCertificate.Type;

export const ManagedListener = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(Schema_String),
    status: ManagedResourceStatus,
    statusReason: optionalKey(Schema_String),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ManagedListener" }),
);

export type ManagedListener = typeof ManagedListener.Type;

export const ManagedListenerRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(Schema_String),
    status: ManagedResourceStatus,
    statusReason: optionalKey(Schema_String),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ManagedListenerRule" }),
);

export type ManagedListenerRule = typeof ManagedListenerRule.Type;

export const ManagedTargetGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(Schema_String),
    status: ManagedResourceStatus,
    statusReason: optionalKey(Schema_String),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    healthCheckPath: Schema_String,
    healthCheckPort: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(isInt()),
    port: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      isInt(),
    ),
  }).annotate({ identifier: "ManagedTargetGroup" }),
);

export type ManagedTargetGroup = typeof ManagedTargetGroup.Type;

export const ManagedScalableTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(Schema_String),
    status: ManagedResourceStatus,
    statusReason: optionalKey(Schema_String),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    minCapacity: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      isInt(),
    ),
    maxCapacity: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      isInt(),
    ),
  }).annotate({ identifier: "ManagedScalableTarget" }),
);

export type ManagedScalableTarget = typeof ManagedScalableTarget.Type;

export const ManagedApplicationAutoScalingPolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: optionalKey(Schema_String),
      status: ManagedResourceStatus,
      statusReason: optionalKey(Schema_String),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      policyType: Schema_String,
      targetValue: Schema_Number.annotate({
        format: "double",
        default: 0,
      }).check(Schema_isFinite()),
      metric: Schema_String,
    }).annotate({ identifier: "ManagedApplicationAutoScalingPolicy" }),
  );

export type ManagedApplicationAutoScalingPolicy =
  typeof ManagedApplicationAutoScalingPolicy.Type;

export const SharingStrategy = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        nvidiaMps: NvidiaMpsAllocation,
      }).annotate({ title: "nvidiaMps" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SharingStrategy" }),
);

export type SharingStrategy = typeof SharingStrategy.Type;

export const Device = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    hostPath: Schema_String,
    containerPath: optionalKey(Schema_String),
    permissions: optionalKey(Schema_Array(DeviceCgroupPermission)),
  }).annotate({ identifier: "Device" }),
);

export type Device = typeof Device.Type;

export const EFSAuthorizationConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessPointId: optionalKey(Schema_String),
    iam: optionalKey(EFSAuthorizationConfigIAM),
  }).annotate({ identifier: "EFSAuthorizationConfig" }),
);

export type EFSAuthorizationConfig = typeof EFSAuthorizationConfig.Type;

export const GatewayElbAccessLogDestination = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          s3: GatewayElbAccessLogS3Destination,
        }).annotate({ title: "s3" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "GatewayElbAccessLogDestination" }),
);

export type GatewayElbAccessLogDestination =
  typeof GatewayElbAccessLogDestination.Type;

export const GatewayConnectionResources = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        hostSharedAlb: Schema_Array(GatewayConnectionAlbResources).check(
          isMaxLength(1),
        ),
      }).annotate({ title: "hostSharedAlb" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "GatewayConnectionResources" }),
);

export type GatewayConnectionResources = typeof GatewayConnectionResources.Type;

export const ServiceConnectTestTrafficHeaderRules =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String,
      value: optionalKey(ServiceConnectTestTrafficHeaderMatchRules),
    }).annotate({ identifier: "ServiceConnectTestTrafficHeaderRules" }),
  );

export type ServiceConnectTestTrafficHeaderRules =
  typeof ServiceConnectTestTrafficHeaderRules.Type;

export const ListGatewayClusterAssociationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      gatewayClusterAssociations: optionalKey(
        Schema_Array(GatewayClusterAssociationSummary),
      ),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type ListGatewayClusterAssociationsResponse =
  typeof ListGatewayClusterAssociationsResponse.Type;

export const DeploymentLifecycleHook = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetType: optionalKey(DeploymentLifecycleHookTargetType),
    hookTargetArn: optionalKey(Schema_String),
    roleArn: optionalKey(Schema_String),
    lifecycleStages: optionalKey(Schema_Array(DeploymentLifecycleHookStage)),
    hookDetails: optionalKey(Json.annotate({ expected: "JSON value" })),
    timeoutConfiguration: optionalKey(
      DeploymentLifecycleHookTimeoutConfiguration,
    ),
  }).annotate({ identifier: "DeploymentLifecycleHook" }),
);

export type DeploymentLifecycleHook = typeof DeploymentLifecycleHook.Type;

export const ListDaemonsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    daemonSummariesList: optionalKey(Schema_Array(DaemonSummary)),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListDaemonsResponse = typeof ListDaemonsResponse.Type;

export const ListGatewaysResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gateways: optionalKey(Schema_Array(GatewaySummary)),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListGatewaysResponse = typeof ListGatewaysResponse.Type;

export const DeleteAttributesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cluster: optionalKey(Schema_String),
    attributes: Schema_Array(Attribute),
  }),
);

export type DeleteAttributesRequest = typeof DeleteAttributesRequest.Type;

export const DeleteAttributesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attributes: optionalKey(Schema_Array(Attribute)),
  }),
);

export type DeleteAttributesResponse = typeof DeleteAttributesResponse.Type;

export const ListAttributesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attributes: optionalKey(Schema_Array(Attribute)),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListAttributesResponse = typeof ListAttributesResponse.Type;

export const PutAttributesRequest = DeleteAttributesRequest;

export type PutAttributesRequest = typeof PutAttributesRequest.Type;

export const PutAttributesResponse = DeleteAttributesResponse;

export type PutAttributesResponse = typeof PutAttributesResponse.Type;

export const ListDaemonDeploymentsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(Schema_String),
      daemonDeployments: optionalKey(Schema_Array(DaemonDeploymentSummary)),
    }),
);

export type ListDaemonDeploymentsResponse =
  typeof ListDaemonDeploymentsResponse.Type;

export const ListGatewayRoutesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gatewayRoutes: optionalKey(Schema_Array(GatewayRouteSummary)),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListGatewayRoutesResponse = typeof ListGatewayRoutesResponse.Type;

export const ListServiceDeploymentsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceDeployments: optionalKey(Schema_Array(ServiceDeploymentBrief)),
      nextToken: optionalKey(Schema_String),
    }),
);

export type ListServiceDeploymentsResponse =
  typeof ListServiceDeploymentsResponse.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
    tags: Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const EBSTagSpecification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceType: EBSResourceType,
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    propagateTags: optionalKey(PropagateTags),
  }).annotate({ identifier: "EBSTagSpecification" }),
);

export type EBSTagSpecification = typeof EBSTagSpecification.Type;

export const UpdateClusterSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      cluster: Schema_String,
      settings: Schema_Array(ClusterSetting),
    }),
);

export type UpdateClusterSettingsRequest =
  typeof UpdateClusterSettingsRequest.Type;

export const CreateDaemonRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    daemonName: Schema_String,
    clusterArn: optionalKey(Schema_String),
    daemonTaskDefinitionArn: Schema_String,
    capacityProviderArns: Schema_Array(Schema_String),
    deploymentConfiguration: optionalKey(DaemonDeploymentConfiguration),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    propagateTags: optionalKey(DaemonPropagateTags),
    enableECSManagedTags: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    enableExecuteCommand: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    clientToken: optionalKey(Schema_String),
    critical: optionalKey(Schema_Boolean),
  }),
);

export type CreateDaemonRequest = typeof CreateDaemonRequest.Type;

export const UpdateDaemonRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    daemonArn: Schema_String,
    daemonTaskDefinitionArn: Schema_String,
    capacityProviderArns: Schema_Array(Schema_String),
    deploymentConfiguration: optionalKey(DaemonDeploymentConfiguration),
    propagateTags: optionalKey(DaemonPropagateTags),
    enableECSManagedTags: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    enableExecuteCommand: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    critical: optionalKey(Schema_Boolean),
  }),
);

export type UpdateDaemonRequest = typeof UpdateDaemonRequest.Type;

export const CreateExpressGatewayServiceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      executionRoleArn: optionalKey(Schema_String),
      infrastructureRoleArn: Schema_String,
      serviceName: optionalKey(Schema_String),
      cluster: optionalKey(Schema_String),
      healthCheckPath: optionalKey(Schema_String),
      primaryContainer: optionalKey(ExpressGatewayContainer),
      taskRoleArn: optionalKey(Schema_String),
      networkConfiguration: optionalKey(
        ExpressGatewayServiceNetworkConfiguration,
      ),
      cpu: optionalKey(Schema_String),
      memory: optionalKey(Schema_String),
      cpuArchitecture: optionalKey(ExpressCpuArchitecture),
      scalingTarget: optionalKey(ExpressGatewayScalingTarget),
      tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
      taskDefinitionArn: optionalKey(Schema_String),
    }),
  );

export type CreateExpressGatewayServiceRequest =
  typeof CreateExpressGatewayServiceRequest.Type;

export const UpdateExpressGatewayServiceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceArn: Schema_String,
      executionRoleArn: optionalKey(Schema_String),
      healthCheckPath: optionalKey(Schema_String),
      primaryContainer: optionalKey(ExpressGatewayContainer),
      taskRoleArn: optionalKey(Schema_String),
      networkConfiguration: optionalKey(
        ExpressGatewayServiceNetworkConfiguration,
      ),
      cpu: optionalKey(Schema_String),
      memory: optionalKey(Schema_String),
      cpuArchitecture: optionalKey(ExpressCpuArchitecture),
      scalingTarget: optionalKey(ExpressGatewayScalingTarget),
      taskDefinitionArn: optionalKey(Schema_String),
    }),
  );

export type UpdateExpressGatewayServiceRequest =
  typeof UpdateExpressGatewayServiceRequest.Type;

export const UpdateTaskSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cluster: Schema_String,
    service: Schema_String,
    taskSet: Schema_String,
    scale: Scale,
  }),
);

export type UpdateTaskSetRequest = typeof UpdateTaskSetRequest.Type;

export const DeleteAccountSettingResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      setting: optionalKey(Setting),
    }),
);

export type DeleteAccountSettingResponse =
  typeof DeleteAccountSettingResponse.Type;

export const ListAccountSettingsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      settings: optionalKey(Schema_Array(Setting)),
      nextToken: optionalKey(Schema_String),
    }),
);

export type ListAccountSettingsResponse =
  typeof ListAccountSettingsResponse.Type;

export const PutAccountSettingResponse = DeleteAccountSettingResponse;

export type PutAccountSettingResponse = typeof PutAccountSettingResponse.Type;

export const PutAccountSettingDefaultResponse = DeleteAccountSettingResponse;

export type PutAccountSettingDefaultResponse =
  typeof PutAccountSettingDefaultResponse.Type;

export const DescribeDaemonRevisionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      daemonRevisions: optionalKey(Schema_Array(DaemonRevision)),
      failures: optionalKey(Schema_Array(Failure)),
    }),
);

export type DescribeDaemonRevisionsResponse =
  typeof DescribeDaemonRevisionsResponse.Type;

export const ListDaemonTaskDefinitionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      daemonTaskDefinitions: optionalKey(
        Schema_Array(DaemonTaskDefinitionSummary),
      ),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type ListDaemonTaskDefinitionsResponse =
  typeof ListDaemonTaskDefinitionsResponse.Type;

export const ExpressGatewayServiceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceRevisionArn: optionalKey(Schema_String),
      executionRoleArn: optionalKey(Schema_String),
      taskRoleArn: optionalKey(Schema_String),
      taskDefinitionArn: optionalKey(Schema_String),
      cpu: optionalKey(Schema_String),
      memory: optionalKey(Schema_String),
      cpuArchitecture: optionalKey(ExpressCpuArchitecture),
      networkConfiguration: optionalKey(
        ExpressGatewayServiceNetworkConfiguration,
      ),
      healthCheckPath: optionalKey(Schema_String),
      primaryContainer: optionalKey(ExpressGatewayContainer),
      scalingTarget: optionalKey(ExpressGatewayScalingTarget),
      ingressPaths: optionalKey(Schema_Array(IngressPathSummary)),
      createdAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "ExpressGatewayServiceConfiguration" }),
  );

export type ExpressGatewayServiceConfiguration =
  typeof ExpressGatewayServiceConfiguration.Type;

export const RegisterContainerInstanceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cluster: optionalKey(Schema_String),
      instanceIdentityDocument: optionalKey(Schema_String),
      instanceIdentityDocumentSignature: optionalKey(Schema_String),
      totalResources: optionalKey(Schema_Array(Resource)),
      versionInfo: optionalKey(VersionInfo),
      containerInstanceArn: optionalKey(Schema_String),
      attributes: optionalKey(Schema_Array(Attribute)),
      platformDevices: optionalKey(Schema_Array(PlatformDevice)),
      tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
  );

export type RegisterContainerInstanceRequest =
  typeof RegisterContainerInstanceRequest.Type;

export const SubmitContainerStateChangeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cluster: optionalKey(Schema_String),
      task: optionalKey(Schema_String),
      containerName: optionalKey(Schema_String),
      runtimeId: optionalKey(Schema_String),
      status: optionalKey(Schema_String),
      exitCode: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      reason: optionalKey(Schema_String),
      networkBindings: optionalKey(Schema_Array(NetworkBinding)),
    }),
  );

export type SubmitContainerStateChangeRequest =
  typeof SubmitContainerStateChangeRequest.Type;

export const ContainerStateChange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerName: optionalKey(Schema_String),
    imageDigest: optionalKey(Schema_String),
    runtimeId: optionalKey(Schema_String),
    exitCode: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    networkBindings: optionalKey(Schema_Array(NetworkBinding)),
    reason: optionalKey(Schema_String),
    status: optionalKey(Schema_String),
  }).annotate({ identifier: "ContainerStateChange" }),
);

export type ContainerStateChange = typeof ContainerStateChange.Type;

export const AutoScalingGroupProvider = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    autoScalingGroupArn: Schema_String,
    managedScaling: optionalKey(ManagedScaling),
    managedTerminationProtection: optionalKey(ManagedTerminationProtection),
    managedDraining: optionalKey(ManagedDraining),
  }).annotate({ identifier: "AutoScalingGroupProvider" }),
);

export type AutoScalingGroupProvider = typeof AutoScalingGroupProvider.Type;

export const AutoScalingGroupProviderUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      managedScaling: optionalKey(ManagedScaling),
      managedTerminationProtection: optionalKey(ManagedTerminationProtection),
      managedDraining: optionalKey(ManagedDraining),
    }).annotate({ identifier: "AutoScalingGroupProviderUpdate" }),
);

export type AutoScalingGroupProviderUpdate =
  typeof AutoScalingGroupProviderUpdate.Type;

export const ClusterConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    executeCommandConfiguration: optionalKey(ExecuteCommandConfiguration),
    managedStorageConfiguration: optionalKey(ManagedStorageConfiguration),
  }).annotate({ identifier: "ClusterConfiguration" }),
);

export type ClusterConfiguration = typeof ClusterConfiguration.Type;

export const NetworkConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    awsvpcConfiguration: optionalKey(AwsVpcConfiguration),
  }).annotate({ identifier: "NetworkConfiguration" }),
);

export type NetworkConfiguration = typeof NetworkConfiguration.Type;

export const DaemonVolume = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(Schema_String),
    host: optionalKey(HostVolumeProperties),
    logDriverVolumeConfiguration: optionalKey(LogDriverVolumeConfiguration),
  }).annotate({ identifier: "DaemonVolume" }),
);

export type DaemonVolume = typeof DaemonVolume.Type;

export const GatewayConnector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    portName: Schema_String,
    healthCheck: optionalKey(GatewayConnectorHealthCheck),
    filters: optionalKey(GatewayConnectorFilters),
    deregistrationDelay: optionalKey(GatewayConnectorDeregistrationDelay),
  }).annotate({ identifier: "GatewayConnector" }),
);

export type GatewayConnector = typeof GatewayConnector.Type;

export const MonitoringConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    metricConfigurations: optionalKey(
      Schema_Array(MetricConfiguration).check(isMinLength(0), isMaxLength(5)),
    ),
  }).annotate({ identifier: "MonitoringConfiguration" }),
);

export type MonitoringConfiguration = typeof MonitoringConfiguration.Type;

export const DaemonDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    daemonArn: optionalKey(Schema_String),
    clusterArn: optionalKey(Schema_String),
    status: optionalKey(DaemonStatus),
    currentRevisions: optionalKey(Schema_Array(DaemonRevisionDetail)),
    deploymentArn: optionalKey(Schema_String),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    updatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DaemonDetail" }),
);

export type DaemonDetail = typeof DaemonDetail.Type;

export const DaemonDeployment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    daemonDeploymentArn: optionalKey(Schema_String),
    clusterArn: optionalKey(Schema_String),
    status: optionalKey(DaemonDeploymentStatus),
    statusReason: optionalKey(Schema_String),
    targetDaemonRevision: optionalKey(DaemonDeploymentRevisionDetail),
    sourceDaemonRevisions: optionalKey(
      Schema_Array(DaemonDeploymentRevisionDetail),
    ),
    circuitBreaker: optionalKey(DaemonCircuitBreaker),
    alarms: optionalKey(DaemonDeploymentAlarms),
    rollback: optionalKey(DaemonRollback),
    deploymentConfiguration: optionalKey(DaemonDeploymentConfiguration),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    startedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    stoppedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    finishedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DaemonDeployment" }),
);

export type DaemonDeployment = typeof DaemonDeployment.Type;

export const GatewayResources = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gatewayArn: optionalKey(Schema_String),
    resources: optionalKey(GatewayInfrastructureResources),
  }).annotate({ identifier: "GatewayResources" }),
);

export type GatewayResources = typeof GatewayResources.Type;

export const InstanceLaunchTemplate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ec2InstanceProfileArn: Schema_String,
    networkConfiguration: ManagedInstancesNetworkConfiguration,
    storageConfiguration: optionalKey(ManagedInstancesStorageConfiguration),
    localStorageConfiguration: optionalKey(
      ManagedInstancesLocalStorageConfiguration,
    ),
    monitoring: optionalKey(ManagedInstancesMonitoringOptions),
    capacityOptionType: optionalKey(CapacityOptionType),
    instanceMetadataTagsPropagation: optionalKey(Schema_Boolean),
    instanceRequirements: optionalKey(InstanceRequirementsRequest),
    fipsEnabled: optionalKey(Schema_Boolean),
    capacityReservations: optionalKey(CapacityReservationRequest),
    nitroEnclavesEnabled: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "InstanceLaunchTemplate" }),
);

export type InstanceLaunchTemplate = typeof InstanceLaunchTemplate.Type;

export const InstanceLaunchTemplateUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ec2InstanceProfileArn: optionalKey(Schema_String),
      networkConfiguration: optionalKey(ManagedInstancesNetworkConfiguration),
      storageConfiguration: optionalKey(ManagedInstancesStorageConfiguration),
      instanceMetadataTagsPropagation: optionalKey(Schema_Boolean),
      localStorageConfiguration: optionalKey(
        ManagedInstancesLocalStorageConfiguration,
      ),
      monitoring: optionalKey(ManagedInstancesMonitoringOptions),
      instanceRequirements: optionalKey(InstanceRequirementsRequest),
      capacityReservations: optionalKey(CapacityReservationRequest),
    }).annotate({ identifier: "InstanceLaunchTemplateUpdate" }),
);

export type InstanceLaunchTemplateUpdate =
  typeof InstanceLaunchTemplateUpdate.Type;

export const DeploymentCircuitBreaker = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enable: Schema_Boolean.annotate({ default: false }),
    rollback: Schema_Boolean.annotate({ default: false }),
    resetOnHealthyTask: optionalKey(Schema_Boolean),
    thresholdConfiguration: optionalKey(ThresholdConfiguration),
  }).annotate({ identifier: "DeploymentCircuitBreaker" }),
);

export type DeploymentCircuitBreaker = typeof DeploymentCircuitBreaker.Type;

export const ContainerInstanceHealthStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      overallStatus: optionalKey(InstanceHealthCheckState),
      details: optionalKey(Schema_Array(InstanceHealthCheckResult)),
    }).annotate({ identifier: "ContainerInstanceHealthStatus" }),
);

export type ContainerInstanceHealthStatus =
  typeof ContainerInstanceHealthStatus.Type;

export const GatewayRouteResources = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        hostSharedAlb: Schema_Array(GatewayRouteAlbResources),
      }).annotate({ title: "hostSharedAlb" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "GatewayRouteResources" }),
);

export type GatewayRouteResources = typeof GatewayRouteResources.Type;

export const ManagedIngressPath = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessType: AccessType,
    endpoint: Schema_String,
    loadBalancer: optionalKey(ManagedLoadBalancer),
    loadBalancerSecurityGroups: optionalKey(Schema_Array(ManagedSecurityGroup)),
    certificate: optionalKey(ManagedCertificate),
    listener: optionalKey(ManagedListener),
    rule: optionalKey(ManagedListenerRule),
    targetGroups: optionalKey(Schema_Array(ManagedTargetGroup)),
  }).annotate({ identifier: "ManagedIngressPath" }),
);

export type ManagedIngressPath = typeof ManagedIngressPath.Type;

export const ManagedAutoScaling = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scalableTarget: optionalKey(ManagedScalableTarget),
    applicationAutoScalingPolicies: optionalKey(
      Schema_Array(ManagedApplicationAutoScalingPolicy),
    ),
  }).annotate({ identifier: "ManagedAutoScaling" }),
);

export type ManagedAutoScaling = typeof ManagedAutoScaling.Type;

export const Container = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerArn: optionalKey(Schema_String),
    taskArn: optionalKey(Schema_String),
    name: optionalKey(Schema_String),
    image: optionalKey(Schema_String),
    imageDigest: optionalKey(Schema_String),
    runtimeId: optionalKey(Schema_String),
    lastStatus: optionalKey(Schema_String),
    exitCode: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    reason: optionalKey(Schema_String),
    networkBindings: optionalKey(Schema_Array(NetworkBinding)),
    networkInterfaces: optionalKey(Schema_Array(NetworkInterface)),
    healthStatus: optionalKey(HealthStatus),
    managedAgents: optionalKey(Schema_Array(ManagedAgent)),
    cpu: optionalKey(Schema_String),
    memory: optionalKey(Schema_String),
    memoryReservation: optionalKey(Schema_String),
    gpuIds: optionalKey(Schema_Array(Schema_String)),
    neuronDeviceIds: optionalKey(Schema_Array(Schema_String)),
    gpuSharingStrategy: optionalKey(SharingStrategy),
  }).annotate({ identifier: "Container" }),
);

export type Container = typeof Container.Type;

export const ResourceRequirement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: optionalKey(Schema_String.annotate({ default: "" })),
    type: ResourceType,
    sharingStrategy: optionalKey(SharingStrategy),
  }).annotate({ identifier: "ResourceRequirement" }),
);

export type ResourceRequirement = typeof ResourceRequirement.Type;

export const DaemonLinuxParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    capabilities: optionalKey(KernelCapabilities),
    devices: optionalKey(Schema_Array(Device)),
    initProcessEnabled: optionalKey(Schema_Boolean),
    tmpfs: optionalKey(Schema_Array(Tmpfs)),
  }).annotate({ identifier: "DaemonLinuxParameters" }),
);

export type DaemonLinuxParameters = typeof DaemonLinuxParameters.Type;

export const LinuxParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    capabilities: optionalKey(KernelCapabilities),
    devices: optionalKey(Schema_Array(Device)),
    initProcessEnabled: optionalKey(Schema_Boolean),
    sharedMemorySize: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    tmpfs: optionalKey(Schema_Array(Tmpfs)),
    maxSwap: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    swappiness: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "LinuxParameters" }),
);

export type LinuxParameters = typeof LinuxParameters.Type;

export const EFSVolumeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fileSystemId: Schema_String,
    rootDirectory: optionalKey(Schema_String),
    transitEncryption: optionalKey(EFSTransitEncryption),
    transitEncryptionPort: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    authorizationConfig: optionalKey(EFSAuthorizationConfig),
  }).annotate({ identifier: "EFSVolumeConfiguration" }),
);

export type EFSVolumeConfiguration = typeof EFSVolumeConfiguration.Type;

export const GatewayElbAccessLogConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      destination: optionalKey(GatewayElbAccessLogDestination),
    }).annotate({ identifier: "GatewayElbAccessLogConfiguration" }),
  );

export type GatewayElbAccessLogConfiguration =
  typeof GatewayElbAccessLogConfiguration.Type;

export const GatewayConnection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gatewayArn: optionalKey(Schema_String),
    gatewayRouteArn: optionalKey(Schema_String),
    portName: optionalKey(Schema_String),
    serviceUrl: optionalKey(Schema_String),
    accessType: optionalKey(AccessType),
    status: optionalKey(GatewayRouteStatus),
    resources: optionalKey(GatewayConnectionResources),
  }).annotate({ identifier: "GatewayConnection" }),
);

export type GatewayConnection = typeof GatewayConnection.Type;

export const ServiceConnectTestTrafficRules = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      header: ServiceConnectTestTrafficHeaderRules,
    }).annotate({ identifier: "ServiceConnectTestTrafficRules" }),
);

export type ServiceConnectTestTrafficRules =
  typeof ServiceConnectTestTrafficRules.Type;

export const ServiceManagedEBSVolumeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      encrypted: optionalKey(Schema_Boolean),
      kmsKeyId: optionalKey(Schema_String),
      volumeType: optionalKey(Schema_String),
      sizeInGiB: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      snapshotId: optionalKey(Schema_String),
      volumeInitializationRate: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      iops: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      throughput: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      tagSpecifications: optionalKey(Schema_Array(EBSTagSpecification)),
      roleArn: Schema_String,
      filesystemType: optionalKey(TaskFilesystemType),
    }).annotate({ identifier: "ServiceManagedEBSVolumeConfiguration" }),
  );

export type ServiceManagedEBSVolumeConfiguration =
  typeof ServiceManagedEBSVolumeConfiguration.Type;

export const TaskManagedEBSVolumeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      encrypted: optionalKey(Schema_Boolean),
      kmsKeyId: optionalKey(Schema_String),
      volumeType: optionalKey(Schema_String),
      sizeInGiB: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      snapshotId: optionalKey(Schema_String),
      volumeInitializationRate: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      iops: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      throughput: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      tagSpecifications: optionalKey(Schema_Array(EBSTagSpecification)),
      roleArn: Schema_String,
      terminationPolicy: optionalKey(TaskManagedEBSVolumeTerminationPolicy),
      filesystemType: optionalKey(TaskFilesystemType),
    }).annotate({ identifier: "TaskManagedEBSVolumeConfiguration" }),
  );

export type TaskManagedEBSVolumeConfiguration =
  typeof TaskManagedEBSVolumeConfiguration.Type;

export const ECSExpressGatewayService = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cluster: optionalKey(Schema_String),
    serviceName: optionalKey(Schema_String),
    serviceArn: optionalKey(Schema_String),
    infrastructureRoleArn: optionalKey(Schema_String),
    status: optionalKey(ExpressGatewayServiceStatus),
    currentDeployment: optionalKey(Schema_String),
    activeConfigurations: optionalKey(
      Schema_Array(ExpressGatewayServiceConfiguration),
    ),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    updatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ECSExpressGatewayService" }),
);

export type ECSExpressGatewayService = typeof ECSExpressGatewayService.Type;

export const UpdatedExpressGatewayService = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceArn: optionalKey(Schema_String),
      cluster: optionalKey(Schema_String),
      serviceName: optionalKey(Schema_String),
      status: optionalKey(ExpressGatewayServiceStatus),
      targetConfiguration: optionalKey(ExpressGatewayServiceConfiguration),
      createdAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      updatedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "UpdatedExpressGatewayService" }),
);

export type UpdatedExpressGatewayService =
  typeof UpdatedExpressGatewayService.Type;

export const SubmitTaskStateChangeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      cluster: optionalKey(Schema_String),
      task: optionalKey(Schema_String),
      status: optionalKey(Schema_String),
      reason: optionalKey(Schema_String),
      containers: optionalKey(Schema_Array(ContainerStateChange)),
      attachments: optionalKey(Schema_Array(AttachmentStateChange)),
      managedAgents: optionalKey(Schema_Array(ManagedAgentStateChange)),
      pullStartedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      pullStoppedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      executionStoppedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type SubmitTaskStateChangeRequest =
  typeof SubmitTaskStateChangeRequest.Type;

export const CreateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: optionalKey(Schema_String),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    settings: optionalKey(Schema_Array(ClusterSetting)),
    configuration: optionalKey(ClusterConfiguration),
    capacityProviders: optionalKey(Schema_Array(Schema_String)),
    defaultCapacityProviderStrategy: optionalKey(
      Schema_Array(CapacityProviderStrategyItem),
    ),
    serviceConnectDefaults: optionalKey(ClusterServiceConnectDefaultsRequest),
  }),
);

export type CreateClusterRequest = typeof CreateClusterRequest.Type;

export const UpdateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cluster: Schema_String,
    settings: optionalKey(Schema_Array(ClusterSetting)),
    configuration: optionalKey(ClusterConfiguration),
    serviceConnectDefaults: optionalKey(ClusterServiceConnectDefaultsRequest),
  }),
);

export type UpdateClusterRequest = typeof UpdateClusterRequest.Type;

export const Cluster = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterArn: optionalKey(Schema_String),
    clusterName: optionalKey(Schema_String),
    configuration: optionalKey(ClusterConfiguration),
    status: optionalKey(Schema_String),
    registeredContainerInstancesCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    runningTasksCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    pendingTasksCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    activeServicesCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    statistics: optionalKey(Schema_Array(KeyValuePair)),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    settings: optionalKey(Schema_Array(ClusterSetting)),
    capacityProviders: optionalKey(Schema_Array(Schema_String)),
    defaultCapacityProviderStrategy: optionalKey(
      Schema_Array(CapacityProviderStrategyItem),
    ),
    attachments: optionalKey(Schema_Array(Attachment)),
    attachmentsStatus: optionalKey(Schema_String),
    serviceConnectDefaults: optionalKey(ClusterServiceConnectDefaults),
  }).annotate({ identifier: "Cluster" }),
);

export type Cluster = typeof Cluster.Type;

export const CreateTaskSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    service: Schema_String,
    cluster: Schema_String,
    externalId: optionalKey(Schema_String),
    taskDefinition: Schema_String,
    networkConfiguration: optionalKey(NetworkConfiguration),
    loadBalancers: optionalKey(Schema_Array(LoadBalancer)),
    serviceRegistries: optionalKey(Schema_Array(ServiceRegistry)),
    launchType: optionalKey(LaunchType),
    capacityProviderStrategy: optionalKey(
      Schema_Array(CapacityProviderStrategyItem),
    ),
    platformVersion: optionalKey(Schema_String),
    scale: optionalKey(Scale),
    clientToken: optionalKey(Schema_String),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type CreateTaskSetRequest = typeof CreateTaskSetRequest.Type;

export const TaskSet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(Schema_String),
    taskSetArn: optionalKey(Schema_String),
    serviceArn: optionalKey(Schema_String),
    clusterArn: optionalKey(Schema_String),
    startedBy: optionalKey(Schema_String),
    externalId: optionalKey(Schema_String),
    status: optionalKey(Schema_String),
    taskDefinition: optionalKey(Schema_String),
    computedDesiredCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    pendingCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    runningCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    updatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    launchType: optionalKey(LaunchType),
    capacityProviderStrategy: optionalKey(
      Schema_Array(CapacityProviderStrategyItem),
    ),
    platformVersion: optionalKey(Schema_String),
    platformFamily: optionalKey(Schema_String),
    networkConfiguration: optionalKey(NetworkConfiguration),
    loadBalancers: optionalKey(Schema_Array(LoadBalancer)),
    serviceRegistries: optionalKey(Schema_Array(ServiceRegistry)),
    scale: optionalKey(Scale),
    stabilityStatus: optionalKey(StabilityStatus),
    stabilityStatusAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    fargateEphemeralStorage: optionalKey(DeploymentEphemeralStorage),
  }).annotate({ identifier: "TaskSet" }),
);

export type TaskSet = typeof TaskSet.Type;

export const DescribeDaemonResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    daemon: optionalKey(DaemonDetail),
  }),
);

export type DescribeDaemonResponse = typeof DescribeDaemonResponse.Type;

export const DescribeDaemonDeploymentsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      failures: optionalKey(Schema_Array(Failure)),
      daemonDeployments: optionalKey(Schema_Array(DaemonDeployment)),
    }),
  );

export type DescribeDaemonDeploymentsResponse =
  typeof DescribeDaemonDeploymentsResponse.Type;

export const DescribeGatewayResourcesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      gatewayResources: optionalKey(GatewayResources),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeGatewayResourcesResponse =
  typeof DescribeGatewayResourcesResponse.Type;

export const CreateManagedInstancesProviderConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      infrastructureRoleArn: Schema_String,
      instanceLaunchTemplate: InstanceLaunchTemplate,
      propagateTags: optionalKey(PropagateMITags),
      infrastructureOptimization: optionalKey(InfrastructureOptimization),
      autoRepairConfiguration: optionalKey(AutoRepairConfiguration),
    }).annotate({ identifier: "CreateManagedInstancesProviderConfiguration" }),
  );

export type CreateManagedInstancesProviderConfiguration =
  typeof CreateManagedInstancesProviderConfiguration.Type;

export const ManagedInstancesProvider = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    infrastructureRoleArn: optionalKey(Schema_String),
    instanceLaunchTemplate: optionalKey(InstanceLaunchTemplate),
    propagateTags: optionalKey(PropagateMITags),
    infrastructureOptimization: optionalKey(InfrastructureOptimization),
    autoRepairConfiguration: optionalKey(AutoRepairConfiguration),
  }).annotate({ identifier: "ManagedInstancesProvider" }),
);

export type ManagedInstancesProvider = typeof ManagedInstancesProvider.Type;

export const UpdateManagedInstancesProviderConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      infrastructureRoleArn: Schema_String,
      instanceLaunchTemplate: InstanceLaunchTemplateUpdate,
      propagateTags: optionalKey(PropagateMITags),
      infrastructureOptimization: optionalKey(InfrastructureOptimization),
      autoRepairConfiguration: optionalKey(AutoRepairConfiguration),
    }).annotate({ identifier: "UpdateManagedInstancesProviderConfiguration" }),
  );

export type UpdateManagedInstancesProviderConfiguration =
  typeof UpdateManagedInstancesProviderConfiguration.Type;

export const DeploymentConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deploymentCircuitBreaker: optionalKey(DeploymentCircuitBreaker),
    maximumPercent: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    minimumHealthyPercent: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    alarms: optionalKey(DeploymentAlarms),
    strategy: optionalKey(DeploymentStrategy),
    bakeTimeInMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    lifecycleHooks: optionalKey(Schema_Array(DeploymentLifecycleHook)),
    linearConfiguration: optionalKey(LinearConfiguration),
    canaryConfiguration: optionalKey(CanaryConfiguration),
    earlySuccessCriteria: optionalKey(DeploymentEarlySuccessCriteria),
  }).annotate({ identifier: "DeploymentConfiguration" }),
);

export type DeploymentConfiguration = typeof DeploymentConfiguration.Type;

export const ContainerInstance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerInstanceArn: optionalKey(Schema_String),
    ec2InstanceId: optionalKey(Schema_String),
    capacityProviderName: optionalKey(Schema_String),
    version: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    versionInfo: optionalKey(VersionInfo),
    remainingResources: optionalKey(Schema_Array(Resource)),
    registeredResources: optionalKey(Schema_Array(Resource)),
    status: optionalKey(Schema_String),
    statusReason: optionalKey(Schema_String),
    agentConnected: optionalKey(Schema_Boolean.annotate({ default: false })),
    runningTasksCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    pendingTasksCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    agentUpdateStatus: optionalKey(AgentUpdateStatus),
    attributes: optionalKey(Schema_Array(Attribute)),
    registeredAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    attachments: optionalKey(Schema_Array(Attachment)),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    healthStatus: optionalKey(ContainerInstanceHealthStatus),
    gpuDevices: optionalKey(Schema_Array(GpuDevice)),
  }).annotate({ identifier: "ContainerInstance" }),
);

export type ContainerInstance = typeof ContainerInstance.Type;

export const GatewayRoute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gatewayRouteArn: optionalKey(Schema_String),
    serviceArn: optionalKey(Schema_String),
    serviceContainerPortName: optionalKey(Schema_String),
    status: optionalKey(GatewayRouteStatus),
    serviceUrl: optionalKey(Schema_String),
    resources: optionalKey(GatewayRouteResources),
  }).annotate({ identifier: "GatewayRoute" }),
);

export type GatewayRoute = typeof GatewayRoute.Type;

export const ContainerOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(Schema_String),
    command: optionalKey(Schema_Array(Schema_String)),
    environment: optionalKey(
      Schema_Array(KeyValuePair).annotate({ format: "password" }),
    ),
    environmentFiles: optionalKey(Schema_Array(EnvironmentFile)),
    cpu: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    memory: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    memoryReservation: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    resourceRequirements: optionalKey(Schema_Array(ResourceRequirement)),
  }).annotate({ identifier: "ContainerOverride" }),
);

export type ContainerOverride = typeof ContainerOverride.Type;

export const DaemonContainerDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(Schema_String),
    image: Schema_String,
    memory: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    memoryReservation: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    repositoryCredentials: optionalKey(RepositoryCredentials),
    healthCheck: optionalKey(HealthCheck),
    cpu: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    essential: optionalKey(Schema_Boolean),
    entryPoint: optionalKey(Schema_Array(Schema_String)),
    command: optionalKey(Schema_Array(Schema_String)),
    workingDirectory: optionalKey(Schema_String),
    environmentFiles: optionalKey(Schema_Array(EnvironmentFile)),
    environment: optionalKey(
      Schema_Array(KeyValuePair).annotate({ format: "password" }),
    ),
    secrets: optionalKey(Schema_Array(Secret)),
    readonlyRootFilesystem: optionalKey(Schema_Boolean),
    mountPoints: optionalKey(Schema_Array(MountPoint)),
    logConfiguration: optionalKey(LogConfiguration),
    firelensConfiguration: optionalKey(FirelensConfiguration),
    privileged: optionalKey(Schema_Boolean),
    user: optionalKey(Schema_String),
    ulimits: optionalKey(Schema_Array(Ulimit)),
    linuxParameters: optionalKey(DaemonLinuxParameters),
    dependsOn: optionalKey(Schema_Array(ContainerDependency)),
    startTimeout: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    stopTimeout: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    systemControls: optionalKey(Schema_Array(SystemControl)),
    interactive: optionalKey(Schema_Boolean),
    pseudoTerminal: optionalKey(Schema_Boolean),
    restartPolicy: optionalKey(ContainerRestartPolicy),
  }).annotate({ identifier: "DaemonContainerDefinition" }),
);

export type DaemonContainerDefinition = typeof DaemonContainerDefinition.Type;

export const ContainerDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(Schema_String),
    image: optionalKey(Schema_String),
    repositoryCredentials: optionalKey(RepositoryCredentials),
    cpu: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    memory: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    memoryReservation: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    links: optionalKey(Schema_Array(Schema_String)),
    portMappings: optionalKey(Schema_Array(PortMapping)),
    essential: optionalKey(Schema_Boolean),
    restartPolicy: optionalKey(ContainerRestartPolicy),
    entryPoint: optionalKey(Schema_Array(Schema_String)),
    command: optionalKey(Schema_Array(Schema_String)),
    environment: optionalKey(
      Schema_Array(KeyValuePair).annotate({ format: "password" }),
    ),
    environmentFiles: optionalKey(Schema_Array(EnvironmentFile)),
    mountPoints: optionalKey(Schema_Array(MountPoint)),
    volumesFrom: optionalKey(Schema_Array(VolumeFrom)),
    linuxParameters: optionalKey(LinuxParameters),
    secrets: optionalKey(Schema_Array(Secret)),
    dependsOn: optionalKey(Schema_Array(ContainerDependency)),
    startTimeout: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    stopTimeout: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    versionConsistency: optionalKey(VersionConsistency),
    hostname: optionalKey(Schema_String),
    user: optionalKey(Schema_String),
    workingDirectory: optionalKey(Schema_String),
    disableNetworking: optionalKey(Schema_Boolean),
    privileged: optionalKey(Schema_Boolean),
    readonlyRootFilesystem: optionalKey(Schema_Boolean),
    dnsServers: optionalKey(Schema_Array(Schema_String)),
    dnsSearchDomains: optionalKey(Schema_Array(Schema_String)),
    extraHosts: optionalKey(Schema_Array(HostEntry)),
    dockerSecurityOptions: optionalKey(Schema_Array(Schema_String)),
    interactive: optionalKey(Schema_Boolean),
    pseudoTerminal: optionalKey(Schema_Boolean),
    dockerLabels: optionalKey(DockerLabelsMap),
    ulimits: optionalKey(Schema_Array(Ulimit)),
    logConfiguration: optionalKey(LogConfiguration),
    healthCheck: optionalKey(HealthCheck),
    systemControls: optionalKey(Schema_Array(SystemControl)),
    resourceRequirements: optionalKey(Schema_Array(ResourceRequirement)),
    firelensConfiguration: optionalKey(FirelensConfiguration),
    credentialSpecs: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "ContainerDefinition" }),
);

export type ContainerDefinition = typeof ContainerDefinition.Type;

export const Volume = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(Schema_String),
    host: optionalKey(HostVolumeProperties),
    dockerVolumeConfiguration: optionalKey(DockerVolumeConfiguration),
    efsVolumeConfiguration: optionalKey(EFSVolumeConfiguration),
    s3filesVolumeConfiguration: optionalKey(S3FilesVolumeConfiguration),
    fsxWindowsFileServerVolumeConfiguration: optionalKey(
      FSxWindowsFileServerVolumeConfiguration,
    ),
    configuredAtLaunch: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "Volume" }),
);

export type Volume = typeof Volume.Type;

export const HostSharedAlbConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkConfiguration: optionalKey(GatewayElbNetworkConfiguration),
    scheme: optionalKey(GatewayElbScheme),
    webACLArn: optionalKey(Schema_String),
    accessLogs: optionalKey(GatewayElbAccessLogConfiguration),
    port: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    protocol: optionalKey(GatewayAlbProtocol),
    maxAlbCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    httpDesync: optionalKey(GatewayAlbDesyncMitigationMode),
    testTrafficRules: optionalKey(GatewayAlbTestTrafficRules),
  }).annotate({ identifier: "HostSharedAlbConfiguration" }),
);

export type HostSharedAlbConfiguration = typeof HostSharedAlbConfiguration.Type;

export const UpdateGatewayAlbConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      networkConfiguration: optionalKey(UpdateGatewayNetworkConfiguration),
      maxAlbCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      webACLArn: optionalKey(Schema_String),
      accessLogs: optionalKey(GatewayElbAccessLogConfiguration),
      httpDesync: optionalKey(GatewayAlbDesyncMitigationMode),
      testTrafficRules: optionalKey(GatewayAlbTestTrafficRules),
    }).annotate({ identifier: "UpdateGatewayAlbConfiguration" }),
);

export type UpdateGatewayAlbConfiguration =
  typeof UpdateGatewayAlbConfiguration.Type;

export const DescribeGatewayAlbConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      networkConfiguration: optionalKey(GatewayElbNetworkConfiguration),
      scheme: optionalKey(GatewayElbScheme),
      accessLogs: optionalKey(GatewayElbAccessLogConfiguration),
      webACLArn: optionalKey(Schema_String),
      port: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      protocol: optionalKey(GatewayAlbProtocol),
      maxAlbCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      currentAlbCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      httpDesync: optionalKey(GatewayAlbDesyncMitigationMode),
      testTrafficRules: optionalKey(GatewayAlbTestTrafficRules),
    }).annotate({ identifier: "DescribeGatewayAlbConfiguration" }),
);

export type DescribeGatewayAlbConfiguration =
  typeof DescribeGatewayAlbConfiguration.Type;

export const ECSManagedResources = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ingressPaths: optionalKey(Schema_Array(ManagedIngressPath)),
    autoScaling: optionalKey(ManagedAutoScaling),
    metricAlarms: optionalKey(Schema_Array(ManagedMetricAlarm)),
    serviceSecurityGroups: optionalKey(Schema_Array(ManagedSecurityGroup)),
    logGroups: optionalKey(Schema_Array(ManagedLogGroup)),
    gatewayConnections: optionalKey(
      Schema_Array(GatewayConnection).check(isMaxLength(5)),
    ),
  }).annotate({ identifier: "ECSManagedResources" }),
);

export type ECSManagedResources = typeof ECSManagedResources.Type;

export const ServiceConnectClientAlias = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    port: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    dnsName: optionalKey(Schema_String),
    testTrafficRules: optionalKey(ServiceConnectTestTrafficRules),
  }).annotate({ identifier: "ServiceConnectClientAlias" }),
);

export type ServiceConnectClientAlias = typeof ServiceConnectClientAlias.Type;

export const ServiceVolumeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    managedEBSVolume: optionalKey(ServiceManagedEBSVolumeConfiguration),
  }).annotate({ identifier: "ServiceVolumeConfiguration" }),
);

export type ServiceVolumeConfiguration = typeof ServiceVolumeConfiguration.Type;

export const TaskVolumeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    managedEBSVolume: optionalKey(TaskManagedEBSVolumeConfiguration),
  }).annotate({ identifier: "TaskVolumeConfiguration" }),
);

export type TaskVolumeConfiguration = typeof TaskVolumeConfiguration.Type;

export const CreateExpressGatewayServiceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      service: optionalKey(ECSExpressGatewayService),
    }),
  );

export type CreateExpressGatewayServiceResponse =
  typeof CreateExpressGatewayServiceResponse.Type;

export const DeleteExpressGatewayServiceResponse =
  CreateExpressGatewayServiceResponse;

export type DeleteExpressGatewayServiceResponse =
  typeof DeleteExpressGatewayServiceResponse.Type;

export const DescribeExpressGatewayServiceResponse =
  CreateExpressGatewayServiceResponse;

export type DescribeExpressGatewayServiceResponse =
  typeof DescribeExpressGatewayServiceResponse.Type;

export const UpdateExpressGatewayServiceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      service: optionalKey(UpdatedExpressGatewayService),
    }),
  );

export type UpdateExpressGatewayServiceResponse =
  typeof UpdateExpressGatewayServiceResponse.Type;

export const CreateClusterResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cluster: optionalKey(Cluster),
  }),
);

export type CreateClusterResponse = typeof CreateClusterResponse.Type;

export const DeleteClusterResponse = CreateClusterResponse;

export type DeleteClusterResponse = typeof DeleteClusterResponse.Type;

export const DescribeClustersResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusters: optionalKey(Schema_Array(Cluster)),
    failures: optionalKey(Schema_Array(Failure)),
  }),
);

export type DescribeClustersResponse = typeof DescribeClustersResponse.Type;

export const PutClusterCapacityProvidersResponse = CreateClusterResponse;

export type PutClusterCapacityProvidersResponse =
  typeof PutClusterCapacityProvidersResponse.Type;

export const UpdateClusterResponse = CreateClusterResponse;

export type UpdateClusterResponse = typeof UpdateClusterResponse.Type;

export const UpdateClusterSettingsResponse = CreateClusterResponse;

export type UpdateClusterSettingsResponse =
  typeof UpdateClusterSettingsResponse.Type;

export const CreateTaskSetResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    taskSet: optionalKey(TaskSet),
  }),
);

export type CreateTaskSetResponse = typeof CreateTaskSetResponse.Type;

export const DeleteTaskSetResponse = CreateTaskSetResponse;

export type DeleteTaskSetResponse = typeof DeleteTaskSetResponse.Type;

export const DescribeTaskSetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    taskSets: optionalKey(Schema_Array(TaskSet)),
    failures: optionalKey(Schema_Array(Failure)),
  }),
);

export type DescribeTaskSetsResponse = typeof DescribeTaskSetsResponse.Type;

export const UpdateServicePrimaryTaskSetResponse = CreateTaskSetResponse;

export type UpdateServicePrimaryTaskSetResponse =
  typeof UpdateServicePrimaryTaskSetResponse.Type;

export const UpdateTaskSetResponse = CreateTaskSetResponse;

export type UpdateTaskSetResponse = typeof UpdateTaskSetResponse.Type;

export const CreateCapacityProviderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String,
      cluster: optionalKey(Schema_String),
      autoScalingGroupProvider: optionalKey(AutoScalingGroupProvider),
      managedInstancesProvider: optionalKey(
        CreateManagedInstancesProviderConfiguration,
      ),
      tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
);

export type CreateCapacityProviderRequest =
  typeof CreateCapacityProviderRequest.Type;

export const CapacityProvider = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    capacityProviderArn: optionalKey(Schema_String),
    name: optionalKey(Schema_String),
    cluster: optionalKey(Schema_String),
    status: optionalKey(CapacityProviderStatus),
    autoScalingGroupProvider: optionalKey(AutoScalingGroupProvider),
    managedInstancesProvider: optionalKey(ManagedInstancesProvider),
    updateStatus: optionalKey(CapacityProviderUpdateStatus),
    updateStatusReason: optionalKey(Schema_String),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    type: optionalKey(CapacityProviderType),
  }).annotate({ identifier: "CapacityProvider" }),
);

export type CapacityProvider = typeof CapacityProvider.Type;

export const UpdateCapacityProviderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String,
      cluster: optionalKey(Schema_String),
      autoScalingGroupProvider: optionalKey(AutoScalingGroupProviderUpdate),
      managedInstancesProvider: optionalKey(
        UpdateManagedInstancesProviderConfiguration,
      ),
    }),
);

export type UpdateCapacityProviderRequest =
  typeof UpdateCapacityProviderRequest.Type;

export const ServiceDeployment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceDeploymentArn: optionalKey(Schema_String),
    serviceArn: optionalKey(Schema_String),
    clusterArn: optionalKey(Schema_String),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    startedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    finishedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    stoppedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    updatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    sourceServiceRevisions: optionalKey(Schema_Array(ServiceRevisionSummary)),
    targetServiceRevision: optionalKey(ServiceRevisionSummary),
    status: optionalKey(ServiceDeploymentStatus),
    statusReason: optionalKey(Schema_String),
    lifecycleStage: optionalKey(ServiceDeploymentLifecycleStage),
    lifecycleHookDetails: optionalKey(
      Schema_Array(DeploymentLifecycleHookDetail),
    ),
    deploymentConfiguration: optionalKey(DeploymentConfiguration),
    rollback: optionalKey(Rollback),
    deploymentCircuitBreaker: optionalKey(ServiceDeploymentCircuitBreaker),
    alarms: optionalKey(ServiceDeploymentAlarms),
  }).annotate({ identifier: "ServiceDeployment" }),
);

export type ServiceDeployment = typeof ServiceDeployment.Type;

export const DeregisterContainerInstanceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      containerInstance: optionalKey(ContainerInstance),
    }),
  );

export type DeregisterContainerInstanceResponse =
  typeof DeregisterContainerInstanceResponse.Type;

export const DescribeContainerInstancesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      containerInstances: optionalKey(Schema_Array(ContainerInstance)),
      failures: optionalKey(Schema_Array(Failure)),
    }),
  );

export type DescribeContainerInstancesResponse =
  typeof DescribeContainerInstancesResponse.Type;

export const RegisterContainerInstanceResponse =
  DeregisterContainerInstanceResponse;

export type RegisterContainerInstanceResponse =
  typeof RegisterContainerInstanceResponse.Type;

export const UpdateContainerAgentResponse = DeregisterContainerInstanceResponse;

export type UpdateContainerAgentResponse =
  typeof UpdateContainerAgentResponse.Type;

export const UpdateContainerInstancesStateResponse =
  DescribeContainerInstancesResponse;

export type UpdateContainerInstancesStateResponse =
  typeof UpdateContainerInstancesStateResponse.Type;

export const DescribeGatewayRouteResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      gatewayRoute: optionalKey(GatewayRoute),
    }),
);

export type DescribeGatewayRouteResponse =
  typeof DescribeGatewayRouteResponse.Type;

export const TaskOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerOverrides: optionalKey(Schema_Array(ContainerOverride)),
    cpu: optionalKey(Schema_String),
    inferenceAcceleratorOverrides: optionalKey(
      Schema_Array(InferenceAcceleratorOverride),
    ),
    executionRoleArn: optionalKey(Schema_String),
    memory: optionalKey(Schema_String),
    taskRoleArn: optionalKey(Schema_String),
    ephemeralStorage: optionalKey(EphemeralStorage),
  }).annotate({ identifier: "TaskOverride" }),
);

export type TaskOverride = typeof TaskOverride.Type;

export const RegisterDaemonTaskDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      family: Schema_String,
      taskRoleArn: optionalKey(Schema_String),
      executionRoleArn: optionalKey(Schema_String),
      containerDefinitions: Schema_Array(DaemonContainerDefinition),
      cpu: optionalKey(Schema_String),
      memory: optionalKey(Schema_String),
      volumes: optionalKey(Schema_Array(DaemonVolume)),
      tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
      pidMode: optionalKey(DaemonPidMode),
      ipcMode: optionalKey(DaemonIpcMode),
    }),
  );

export type RegisterDaemonTaskDefinitionRequest =
  typeof RegisterDaemonTaskDefinitionRequest.Type;

export const DaemonTaskDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    daemonTaskDefinitionArn: optionalKey(Schema_String),
    family: optionalKey(Schema_String),
    revision: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    taskRoleArn: optionalKey(Schema_String),
    executionRoleArn: optionalKey(Schema_String),
    containerDefinitions: optionalKey(Schema_Array(DaemonContainerDefinition)),
    volumes: optionalKey(Schema_Array(DaemonVolume)),
    cpu: optionalKey(Schema_String),
    memory: optionalKey(Schema_String),
    status: optionalKey(DaemonTaskDefinitionStatus),
    registeredAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    deleteRequestedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    registeredBy: optionalKey(Schema_String),
    pidMode: optionalKey(DaemonPidMode),
    ipcMode: optionalKey(DaemonIpcMode),
  }).annotate({ identifier: "DaemonTaskDefinition" }),
);

export type DaemonTaskDefinition = typeof DaemonTaskDefinition.Type;

export const RegisterTaskDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      family: Schema_String,
      taskRoleArn: optionalKey(Schema_String),
      executionRoleArn: optionalKey(Schema_String),
      networkMode: optionalKey(NetworkMode),
      containerDefinitions: Schema_Array(ContainerDefinition),
      volumes: optionalKey(Schema_Array(Volume)),
      placementConstraints: optionalKey(
        Schema_Array(TaskDefinitionPlacementConstraint),
      ),
      requiresCompatibilities: optionalKey(Schema_Array(Compatibility)),
      cpu: optionalKey(Schema_String),
      memory: optionalKey(Schema_String),
      tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
      pidMode: optionalKey(PidMode),
      ipcMode: optionalKey(IpcMode),
      proxyConfiguration: optionalKey(ProxyConfiguration),
      inferenceAccelerators: optionalKey(Schema_Array(InferenceAccelerator)),
      ephemeralStorage: optionalKey(EphemeralStorage),
      runtimePlatform: optionalKey(RuntimePlatform),
      enableFaultInjection: optionalKey(Schema_Boolean),
      trustedExecutionConfiguration: optionalKey(TrustedExecutionConfiguration),
    }),
);

export type RegisterTaskDefinitionRequest =
  typeof RegisterTaskDefinitionRequest.Type;

export const TaskDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    taskDefinitionArn: optionalKey(Schema_String),
    containerDefinitions: optionalKey(Schema_Array(ContainerDefinition)),
    family: optionalKey(Schema_String),
    taskRoleArn: optionalKey(Schema_String),
    executionRoleArn: optionalKey(Schema_String),
    networkMode: optionalKey(NetworkMode),
    revision: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    volumes: optionalKey(Schema_Array(Volume)),
    status: optionalKey(TaskDefinitionStatus),
    requiresAttributes: optionalKey(Schema_Array(Attribute)),
    placementConstraints: optionalKey(
      Schema_Array(TaskDefinitionPlacementConstraint),
    ),
    compatibilities: optionalKey(Schema_Array(Compatibility)),
    runtimePlatform: optionalKey(RuntimePlatform),
    requiresCompatibilities: optionalKey(Schema_Array(Compatibility)),
    cpu: optionalKey(Schema_String),
    memory: optionalKey(Schema_String),
    inferenceAccelerators: optionalKey(Schema_Array(InferenceAccelerator)),
    pidMode: optionalKey(PidMode),
    ipcMode: optionalKey(IpcMode),
    proxyConfiguration: optionalKey(ProxyConfiguration),
    registeredAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    deregisteredAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    deleteRequestedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    registeredBy: optionalKey(Schema_String),
    ephemeralStorage: optionalKey(EphemeralStorage),
    enableFaultInjection: optionalKey(Schema_Boolean),
    trustedExecutionConfiguration: optionalKey(TrustedExecutionConfiguration),
  }).annotate({ identifier: "TaskDefinition" }),
);

export type TaskDefinition = typeof TaskDefinition.Type;

export const GatewayConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        hostSharedAlb: HostSharedAlbConfiguration,
      }).annotate({ title: "hostSharedAlb" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "GatewayConfiguration" }),
);

export type GatewayConfiguration = typeof GatewayConfiguration.Type;

export const UpdateGatewayConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        hostSharedAlb: UpdateGatewayAlbConfiguration,
      }).annotate({ title: "hostSharedAlb" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "UpdateGatewayConfiguration" }),
);

export type UpdateGatewayConfiguration = typeof UpdateGatewayConfiguration.Type;

export const DescribeGatewayConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          hostSharedAlb: DescribeGatewayAlbConfiguration,
        }).annotate({ title: "hostSharedAlb" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "DescribeGatewayConfiguration" }),
);

export type DescribeGatewayConfiguration =
  typeof DescribeGatewayConfiguration.Type;

export const ServiceConnectService = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    portName: Schema_String,
    discoveryName: optionalKey(Schema_String),
    clientAliases: optionalKey(Schema_Array(ServiceConnectClientAlias)),
    ingressPortOverride: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    timeout: optionalKey(TimeoutConfiguration),
    tls: optionalKey(ServiceConnectTlsConfiguration),
  }).annotate({ identifier: "ServiceConnectService" }),
);

export type ServiceConnectService = typeof ServiceConnectService.Type;

export const CreateCapacityProviderResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      capacityProvider: optionalKey(CapacityProvider),
    }),
);

export type CreateCapacityProviderResponse =
  typeof CreateCapacityProviderResponse.Type;

export const DeleteCapacityProviderResponse = CreateCapacityProviderResponse;

export type DeleteCapacityProviderResponse =
  typeof DeleteCapacityProviderResponse.Type;

export const DescribeCapacityProvidersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      capacityProviders: optionalKey(Schema_Array(CapacityProvider)),
      failures: optionalKey(Schema_Array(Failure)),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeCapacityProvidersResponse =
  typeof DescribeCapacityProvidersResponse.Type;

export const UpdateCapacityProviderResponse = CreateCapacityProviderResponse;

export type UpdateCapacityProviderResponse =
  typeof UpdateCapacityProviderResponse.Type;

export const DescribeServiceDeploymentsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceDeployments: optionalKey(Schema_Array(ServiceDeployment)),
      failures: optionalKey(Schema_Array(Failure)),
    }),
  );

export type DescribeServiceDeploymentsResponse =
  typeof DescribeServiceDeploymentsResponse.Type;

export const RunTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    capacityProviderStrategy: optionalKey(
      Schema_Array(CapacityProviderStrategyItem),
    ),
    cluster: optionalKey(Schema_String),
    count: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    enableECSManagedTags: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    enableExecuteCommand: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    group: optionalKey(Schema_String),
    launchType: optionalKey(LaunchType),
    networkConfiguration: optionalKey(NetworkConfiguration),
    overrides: optionalKey(TaskOverride),
    placementConstraints: optionalKey(Schema_Array(PlacementConstraint)),
    placementStrategy: optionalKey(Schema_Array(PlacementStrategy)),
    platformVersion: optionalKey(Schema_String),
    propagateTags: optionalKey(PropagateTags),
    referenceId: optionalKey(Schema_String),
    startedBy: optionalKey(Schema_String),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    taskDefinition: Schema_String,
    clientToken: optionalKey(Schema_String),
    volumeConfigurations: optionalKey(Schema_Array(TaskVolumeConfiguration)),
  }),
);

export type RunTaskRequest = typeof RunTaskRequest.Type;

export const StartTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cluster: optionalKey(Schema_String),
    containerInstances: Schema_Array(Schema_String),
    enableECSManagedTags: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    enableExecuteCommand: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    group: optionalKey(Schema_String),
    networkConfiguration: optionalKey(NetworkConfiguration),
    overrides: optionalKey(TaskOverride),
    propagateTags: optionalKey(PropagateTags),
    referenceId: optionalKey(Schema_String),
    startedBy: optionalKey(Schema_String),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    taskDefinition: Schema_String,
    volumeConfigurations: optionalKey(Schema_Array(TaskVolumeConfiguration)),
  }),
);

export type StartTaskRequest = typeof StartTaskRequest.Type;

export const Task = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attachments: optionalKey(Schema_Array(Attachment)),
    attributes: optionalKey(Schema_Array(Attribute)),
    availabilityZone: optionalKey(Schema_String),
    capacityProviderName: optionalKey(Schema_String),
    clusterArn: optionalKey(Schema_String),
    connectivity: optionalKey(Connectivity),
    connectivityAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    containerInstanceArn: optionalKey(Schema_String),
    containers: optionalKey(Schema_Array(Container)),
    cpu: optionalKey(Schema_String),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    desiredStatus: optionalKey(Schema_String),
    enableExecuteCommand: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    executionStoppedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    group: optionalKey(Schema_String),
    healthStatus: optionalKey(HealthStatus),
    inferenceAccelerators: optionalKey(Schema_Array(InferenceAccelerator)),
    lastStatus: optionalKey(Schema_String),
    launchType: optionalKey(LaunchType),
    memory: optionalKey(Schema_String),
    overrides: optionalKey(TaskOverride),
    platformVersion: optionalKey(Schema_String),
    platformFamily: optionalKey(Schema_String),
    pullStartedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    pullStoppedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    startedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    startedBy: optionalKey(Schema_String),
    stopCode: optionalKey(TaskStopCode),
    stoppedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    stoppedReason: optionalKey(Schema_String),
    stoppingAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    taskArn: optionalKey(Schema_String),
    taskDefinitionArn: optionalKey(Schema_String),
    version: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    ephemeralStorage: optionalKey(EphemeralStorage),
    fargateEphemeralStorage: optionalKey(TaskEphemeralStorage),
    trustedExecutionSummary: optionalKey(TrustedExecutionSummary),
  }).annotate({ identifier: "Task" }),
);

export type Task = typeof Task.Type;

export const DescribeDaemonTaskDefinitionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      daemonTaskDefinition: optionalKey(DaemonTaskDefinition),
    }),
  );

export type DescribeDaemonTaskDefinitionResponse =
  typeof DescribeDaemonTaskDefinitionResponse.Type;

export const DeleteTaskDefinitionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      taskDefinitions: optionalKey(Schema_Array(TaskDefinition)),
      failures: optionalKey(Schema_Array(Failure)),
    }),
);

export type DeleteTaskDefinitionsResponse =
  typeof DeleteTaskDefinitionsResponse.Type;

export const DeregisterTaskDefinitionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      taskDefinition: optionalKey(TaskDefinition),
    }),
  );

export type DeregisterTaskDefinitionResponse =
  typeof DeregisterTaskDefinitionResponse.Type;

export const DescribeTaskDefinitionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      taskDefinition: optionalKey(TaskDefinition),
      tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
);

export type DescribeTaskDefinitionResponse =
  typeof DescribeTaskDefinitionResponse.Type;

export const RegisterTaskDefinitionResponse = DescribeTaskDefinitionResponse;

export type RegisterTaskDefinitionResponse =
  typeof RegisterTaskDefinitionResponse.Type;

export const CreateGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    infrastructureRoleArn: Schema_String,
    clientToken: optionalKey(Schema_String),
    deletionProtection: optionalKey(Schema_Boolean),
    configuration: GatewayConfiguration,
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    propagateTags: optionalKey(PropagateGatewayTags),
  }),
);

export type CreateGatewayRequest = typeof CreateGatewayRequest.Type;

export const UpdateGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gateway: Schema_String,
    infrastructureRoleArn: optionalKey(Schema_String),
    deletionProtection: optionalKey(Schema_Boolean),
    configuration: optionalKey(UpdateGatewayConfiguration),
    propagateTags: optionalKey(PropagateGatewayTags),
  }),
);

export type UpdateGatewayRequest = typeof UpdateGatewayRequest.Type;

export const Gateway = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gatewayArn: optionalKey(Schema_String),
    name: optionalKey(Schema_String),
    status: optionalKey(GatewayStatus),
    statusReason: optionalKey(Schema_String),
    failures: optionalKey(
      Schema_Array(GatewayResourceFailure).check(isMaxLength(200)),
    ),
    infrastructureRoleArn: optionalKey(Schema_String),
    deletionProtection: optionalKey(Schema_Boolean),
    configuration: optionalKey(DescribeGatewayConfiguration),
    accessType: optionalKey(AccessType),
    propagateTags: optionalKey(PropagateGatewayTags),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    updatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Gateway" }),
);

export type Gateway = typeof Gateway.Type;

export const ServiceConnectConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      enabled: Schema_Boolean.annotate({ default: false }),
      namespace: optionalKey(Schema_String),
      services: optionalKey(Schema_Array(ServiceConnectService)),
      logConfiguration: optionalKey(LogConfiguration),
      accessLogConfiguration: optionalKey(ServiceConnectAccessLogConfiguration),
      containerConfigurations: optionalKey(
        Schema_Array(ServiceConnectContainerConfiguration).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
    }).annotate({ identifier: "ServiceConnectConfiguration" }),
);

export type ServiceConnectConfiguration =
  typeof ServiceConnectConfiguration.Type;

export const DescribeTasksResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tasks: optionalKey(Schema_Array(Task)),
    failures: optionalKey(Schema_Array(Failure)),
  }),
);

export type DescribeTasksResponse = typeof DescribeTasksResponse.Type;

export const RunTaskResponse = DescribeTasksResponse;

export type RunTaskResponse = typeof RunTaskResponse.Type;

export const StartTaskResponse = DescribeTasksResponse;

export type StartTaskResponse = typeof StartTaskResponse.Type;

export const StopTaskResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    task: optionalKey(Task),
  }),
);

export type StopTaskResponse = typeof StopTaskResponse.Type;

export const DescribeGatewayResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gateway: optionalKey(Gateway),
  }),
);

export type DescribeGatewayResponse = typeof DescribeGatewayResponse.Type;

export const CreateServiceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cluster: optionalKey(Schema_String),
    serviceName: Schema_String,
    taskDefinition: optionalKey(Schema_String),
    availabilityZoneRebalancing: optionalKey(AvailabilityZoneRebalancing),
    loadBalancers: optionalKey(Schema_Array(LoadBalancer)),
    serviceRegistries: optionalKey(Schema_Array(ServiceRegistry)),
    desiredCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    clientToken: optionalKey(Schema_String),
    launchType: optionalKey(LaunchType),
    capacityProviderStrategy: optionalKey(
      Schema_Array(CapacityProviderStrategyItem),
    ),
    platformVersion: optionalKey(Schema_String),
    role: optionalKey(Schema_String),
    deploymentConfiguration: optionalKey(DeploymentConfiguration),
    placementConstraints: optionalKey(Schema_Array(PlacementConstraint)),
    placementStrategy: optionalKey(Schema_Array(PlacementStrategy)),
    networkConfiguration: optionalKey(NetworkConfiguration),
    healthCheckGracePeriodSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    schedulingStrategy: optionalKey(SchedulingStrategy),
    deploymentController: optionalKey(DeploymentController),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    enableECSManagedTags: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    propagateTags: optionalKey(PropagateTags),
    enableExecuteCommand: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    serviceConnectConfiguration: optionalKey(ServiceConnectConfiguration),
    volumeConfigurations: optionalKey(Schema_Array(ServiceVolumeConfiguration)),
    vpcLatticeConfigurations: optionalKey(
      Schema_Array(VpcLatticeConfiguration),
    ),
    gatewayConnectors: optionalKey(
      Schema_Array(GatewayConnector).check(isMaxLength(1)),
    ),
    monitoring: optionalKey(MonitoringConfiguration),
  }),
);

export type CreateServiceRequest = typeof CreateServiceRequest.Type;

export const UpdateServiceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cluster: optionalKey(Schema_String),
    service: Schema_String,
    desiredCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    taskDefinition: optionalKey(Schema_String),
    capacityProviderStrategy: optionalKey(
      Schema_Array(CapacityProviderStrategyItem),
    ),
    deploymentConfiguration: optionalKey(DeploymentConfiguration),
    availabilityZoneRebalancing: optionalKey(AvailabilityZoneRebalancing),
    networkConfiguration: optionalKey(NetworkConfiguration),
    placementConstraints: optionalKey(Schema_Array(PlacementConstraint)),
    placementStrategy: optionalKey(Schema_Array(PlacementStrategy)),
    platformVersion: optionalKey(Schema_String),
    forceNewDeployment: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    healthCheckGracePeriodSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    deploymentController: optionalKey(DeploymentController),
    enableExecuteCommand: optionalKey(Schema_Boolean),
    enableECSManagedTags: optionalKey(Schema_Boolean),
    loadBalancers: optionalKey(Schema_Array(LoadBalancer)),
    propagateTags: optionalKey(PropagateTags),
    serviceRegistries: optionalKey(Schema_Array(ServiceRegistry)),
    serviceConnectConfiguration: optionalKey(ServiceConnectConfiguration),
    volumeConfigurations: optionalKey(Schema_Array(ServiceVolumeConfiguration)),
    vpcLatticeConfigurations: optionalKey(
      Schema_Array(VpcLatticeConfiguration),
    ),
    gatewayConnectors: optionalKey(
      Schema_Array(GatewayConnector).check(isMaxLength(1)),
    ),
    monitoring: optionalKey(MonitoringConfiguration),
  }),
);

export type UpdateServiceRequest = typeof UpdateServiceRequest.Type;

export const ServiceRevision = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceRevisionArn: optionalKey(Schema_String),
    serviceArn: optionalKey(Schema_String),
    clusterArn: optionalKey(Schema_String),
    taskDefinition: optionalKey(Schema_String),
    capacityProviderStrategy: optionalKey(
      Schema_Array(CapacityProviderStrategyItem),
    ),
    launchType: optionalKey(LaunchType),
    platformVersion: optionalKey(Schema_String),
    platformFamily: optionalKey(Schema_String),
    loadBalancers: optionalKey(Schema_Array(LoadBalancer)),
    serviceRegistries: optionalKey(Schema_Array(ServiceRegistry)),
    networkConfiguration: optionalKey(NetworkConfiguration),
    containerImages: optionalKey(Schema_Array(ContainerImage)),
    guardDutyEnabled: optionalKey(Schema_Boolean.annotate({ default: false })),
    serviceConnectConfiguration: optionalKey(ServiceConnectConfiguration),
    volumeConfigurations: optionalKey(Schema_Array(ServiceVolumeConfiguration)),
    fargateEphemeralStorage: optionalKey(DeploymentEphemeralStorage),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    vpcLatticeConfigurations: optionalKey(
      Schema_Array(VpcLatticeConfiguration),
    ),
    resolvedConfiguration: optionalKey(ResolvedConfiguration),
    ecsManagedResources: optionalKey(ECSManagedResources),
    overrides: optionalKey(ServiceRevisionOverrides),
    gatewayConnectors: optionalKey(
      Schema_Array(GatewayConnector).check(isMaxLength(1)),
    ),
    monitoring: optionalKey(MonitoringConfiguration),
  }).annotate({ identifier: "ServiceRevision" }),
);

export type ServiceRevision = typeof ServiceRevision.Type;

export const Deployment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(Schema_String),
    status: optionalKey(Schema_String),
    taskDefinition: optionalKey(Schema_String),
    desiredCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    pendingCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    runningCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    failedTasks: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    updatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    capacityProviderStrategy: optionalKey(
      Schema_Array(CapacityProviderStrategyItem),
    ),
    launchType: optionalKey(LaunchType),
    platformVersion: optionalKey(Schema_String),
    platformFamily: optionalKey(Schema_String),
    networkConfiguration: optionalKey(NetworkConfiguration),
    rolloutState: optionalKey(DeploymentRolloutState),
    rolloutStateReason: optionalKey(Schema_String),
    serviceConnectConfiguration: optionalKey(ServiceConnectConfiguration),
    serviceConnectResources: optionalKey(
      Schema_Array(ServiceConnectServiceResource),
    ),
    volumeConfigurations: optionalKey(Schema_Array(ServiceVolumeConfiguration)),
    fargateEphemeralStorage: optionalKey(DeploymentEphemeralStorage),
    vpcLatticeConfigurations: optionalKey(
      Schema_Array(VpcLatticeConfiguration),
    ),
  }).annotate({ identifier: "Deployment" }),
);

export type Deployment = typeof Deployment.Type;

export const DescribeServiceRevisionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceRevisions: optionalKey(Schema_Array(ServiceRevision)),
      failures: optionalKey(Schema_Array(Failure)),
    }),
  );

export type DescribeServiceRevisionsResponse =
  typeof DescribeServiceRevisionsResponse.Type;

export const Service = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceArn: optionalKey(Schema_String),
    serviceName: optionalKey(Schema_String),
    clusterArn: optionalKey(Schema_String),
    loadBalancers: optionalKey(Schema_Array(LoadBalancer)),
    serviceRegistries: optionalKey(Schema_Array(ServiceRegistry)),
    status: optionalKey(Schema_String),
    desiredCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    runningCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    pendingCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    launchType: optionalKey(LaunchType),
    capacityProviderStrategy: optionalKey(
      Schema_Array(CapacityProviderStrategyItem),
    ),
    platformVersion: optionalKey(Schema_String),
    platformFamily: optionalKey(Schema_String),
    taskDefinition: optionalKey(Schema_String),
    deploymentConfiguration: optionalKey(DeploymentConfiguration),
    taskSets: optionalKey(Schema_Array(TaskSet)),
    deployments: optionalKey(Schema_Array(Deployment)),
    roleArn: optionalKey(Schema_String),
    events: optionalKey(Schema_Array(ServiceEvent)),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    currentServiceDeployment: optionalKey(Schema_String),
    currentServiceRevisions: optionalKey(
      Schema_Array(ServiceCurrentRevisionSummary),
    ),
    placementConstraints: optionalKey(Schema_Array(PlacementConstraint)),
    placementStrategy: optionalKey(Schema_Array(PlacementStrategy)),
    networkConfiguration: optionalKey(NetworkConfiguration),
    healthCheckGracePeriodSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    schedulingStrategy: optionalKey(SchedulingStrategy),
    deploymentController: optionalKey(DeploymentController),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    createdBy: optionalKey(Schema_String),
    enableECSManagedTags: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    propagateTags: optionalKey(PropagateTags),
    enableExecuteCommand: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    availabilityZoneRebalancing: optionalKey(AvailabilityZoneRebalancing),
    resourceManagementType: optionalKey(ResourceManagementType),
  }).annotate({ identifier: "Service" }),
);

export type Service = typeof Service.Type;

export const CreateServiceResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    service: optionalKey(Service),
  }),
);

export type CreateServiceResponse = typeof CreateServiceResponse.Type;

export const DeleteServiceResponse = CreateServiceResponse;

export type DeleteServiceResponse = typeof DeleteServiceResponse.Type;

export const DescribeServicesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    services: optionalKey(Schema_Array(Service)),
    failures: optionalKey(Schema_Array(Failure)),
  }),
);

export type DescribeServicesResponse = typeof DescribeServicesResponse.Type;

export const UpdateServiceResponse = CreateServiceResponse;

export type UpdateServiceResponse = typeof UpdateServiceResponse.Type;
