// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\.\\*\\-]+$", "u")),
);

export const AssociateGatewayWithClusterRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      gateway: Schema.String,
      cluster: Schema.String,
    }),
  );

export type AssociateGatewayWithClusterRequest =
  typeof AssociateGatewayWithClusterRequest.Type;

export const ClientException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      serviceDeploymentArn: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      capacityProvider: Schema.String,
      cluster: Schema.optionalKey(Schema.String),
    }),
);

export type DeleteCapacityProviderRequest =
  typeof DeleteCapacityProviderRequest.Type;

export const DeleteClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cluster: Schema.String,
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
  Schema.Struct({
    daemonArn: Schema.String,
  }),
);

export type DeleteDaemonRequest = typeof DeleteDaemonRequest.Type;

export const DaemonNotActiveException = ClientException;

export type DaemonNotActiveException = typeof DaemonNotActiveException.Type;

export const DaemonNotFoundException = ClientException;

export type DaemonNotFoundException = typeof DaemonNotFoundException.Type;

export const DeleteDaemonTaskDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      daemonTaskDefinition: Schema.String,
    }),
  );

export type DeleteDaemonTaskDefinitionRequest =
  typeof DeleteDaemonTaskDefinitionRequest.Type;

export const DeleteDaemonTaskDefinitionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      daemonTaskDefinitionArn: Schema.optionalKey(Schema.String),
    }),
  );

export type DeleteDaemonTaskDefinitionResponse =
  typeof DeleteDaemonTaskDefinitionResponse.Type;

export const DeleteExpressGatewayServiceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      serviceArn: Schema.String,
    }),
  );

export type DeleteExpressGatewayServiceRequest =
  typeof DeleteExpressGatewayServiceRequest.Type;

export const DeleteGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    gateway: Schema.String,
  }),
);

export type DeleteGatewayRequest = typeof DeleteGatewayRequest.Type;

export const DeleteServiceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cluster: Schema.optionalKey(Schema.String),
    service: Schema.String,
    force: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DeleteServiceRequest = typeof DeleteServiceRequest.Type;

export const DeleteTaskDefinitionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      taskDefinitions: Schema.Array(Schema.String),
    }),
);

export type DeleteTaskDefinitionsRequest =
  typeof DeleteTaskDefinitionsRequest.Type;

export const DeleteTaskSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cluster: Schema.String,
    service: Schema.String,
    taskSet: Schema.String,
    force: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DeleteTaskSetRequest = typeof DeleteTaskSetRequest.Type;

export const TaskSetNotFoundException = ClientException;

export type TaskSetNotFoundException = typeof TaskSetNotFoundException.Type;

export const DeregisterContainerInstanceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      cluster: Schema.optionalKey(Schema.String),
      containerInstance: Schema.String,
      force: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeregisterContainerInstanceRequest =
  typeof DeregisterContainerInstanceRequest.Type;

export const DeregisterTaskDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      taskDefinition: Schema.String,
    }),
);

export type DeregisterTaskDefinitionRequest =
  typeof DeregisterTaskDefinitionRequest.Type;

export const DescribeDaemonRequest = DeleteDaemonRequest;

export type DescribeDaemonRequest = typeof DescribeDaemonRequest.Type;

export const DescribeDaemonDeploymentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      daemonDeploymentArns: Schema.Array(Schema.String),
    }),
  );

export type DescribeDaemonDeploymentsRequest =
  typeof DescribeDaemonDeploymentsRequest.Type;

export const DescribeDaemonRevisionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      daemonRevisionArns: Schema.Array(Schema.String),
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
    Schema.Struct({
      gateway: Schema.String,
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
);

export type DescribeGatewayResourcesRequest =
  typeof DescribeGatewayResourcesRequest.Type;

export const DescribeGatewayRouteRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      gatewayRouteArn: Schema.String,
    }),
);

export type DescribeGatewayRouteRequest =
  typeof DescribeGatewayRouteRequest.Type;

export const DescribeServiceDeploymentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      serviceDeploymentArns: Schema.Array(Schema.String),
    }),
  );

export type DescribeServiceDeploymentsRequest =
  typeof DescribeServiceDeploymentsRequest.Type;

export const DescribeServiceRevisionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      serviceRevisionArns: Schema.Array(Schema.String),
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
    Schema.Struct({
      containerInstance: Schema.optionalKey(Schema.String),
      cluster: Schema.optionalKey(Schema.String),
    }),
);

export type DiscoverPollEndpointRequest =
  typeof DiscoverPollEndpointRequest.Type;

export const DiscoverPollEndpointResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      endpoint: Schema.optionalKey(Schema.String),
      telemetryEndpoint: Schema.optionalKey(Schema.String),
      serviceConnectEndpoint: Schema.optionalKey(Schema.String),
    }),
);

export type DiscoverPollEndpointResponse =
  typeof DiscoverPollEndpointResponse.Type;

export const ExecuteCommandRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cluster: Schema.optionalKey(Schema.String),
    container: Schema.optionalKey(Schema.String),
    command: Schema.String,
    interactive: Schema.Boolean.annotate({ default: false }),
    task: Schema.String,
  }),
);

export type ExecuteCommandRequest = typeof ExecuteCommandRequest.Type;

export const TargetNotConnectedException = ClientException;

export type TargetNotConnectedException =
  typeof TargetNotConnectedException.Type;

export const GetTaskProtectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cluster: Schema.String,
    tasks: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
);

export type GetTaskProtectionRequest = typeof GetTaskProtectionRequest.Type;

export const ListClustersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    nextToken: Schema.optionalKey(Schema.String),
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }),
);

export type ListClustersRequest = typeof ListClustersRequest.Type;

export const ListClustersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clusterArns: Schema.optionalKey(Schema.Array(Schema.String)),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListClustersResponse = typeof ListClustersResponse.Type;

export const ListContainerInstancesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      containerInstanceArns: Schema.optionalKey(Schema.Array(Schema.String)),
      nextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListContainerInstancesResponse =
  typeof ListContainerInstancesResponse.Type;

export const ListDaemonsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clusterArn: Schema.optionalKey(Schema.String),
    capacityProviderArns: Schema.optionalKey(Schema.Array(Schema.String)),
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListDaemonsRequest = typeof ListDaemonsRequest.Type;

export const ListServicesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    serviceArns: Schema.optionalKey(Schema.Array(Schema.String)),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListServicesResponse = typeof ListServicesResponse.Type;

export const ListServicesByNamespaceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      namespace: Schema.String,
      nextToken: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }),
);

export type ListServicesByNamespaceRequest =
  typeof ListServicesByNamespaceRequest.Type;

export const ListServicesByNamespaceResponse = ListServicesResponse;

export type ListServicesByNamespaceResponse =
  typeof ListServicesByNamespaceResponse.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: Schema.String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListTaskDefinitionFamiliesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      families: Schema.optionalKey(Schema.Array(Schema.String)),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ListTaskDefinitionFamiliesResponse =
  typeof ListTaskDefinitionFamiliesResponse.Type;

export const ListTaskDefinitionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      taskDefinitionArns: Schema.optionalKey(Schema.Array(Schema.String)),
      nextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListTaskDefinitionsResponse =
  typeof ListTaskDefinitionsResponse.Type;

export const ListTasksResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    taskArns: Schema.optionalKey(Schema.Array(Schema.String)),
    nextToken: Schema.optionalKey(Schema.String),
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
  Schema.Struct({
    resourceIds: Schema.optionalKey(Schema.Array(Schema.String)),
    message: Schema.optionalKey(Schema.String),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const StopServiceDeploymentResponse = ContinueServiceDeploymentResponse;

export type StopServiceDeploymentResponse =
  typeof StopServiceDeploymentResponse.Type;

export const StopTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cluster: Schema.optionalKey(Schema.String),
    task: Schema.String,
    reason: Schema.optionalKey(Schema.String),
  }),
);

export type StopTaskRequest = typeof StopTaskRequest.Type;

export const SubmitAttachmentStateChangesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      acknowledgment: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      cluster: Schema.optionalKey(Schema.String),
      containerInstance: Schema.String,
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
    Schema.Struct({
      cluster: Schema.String,
      service: Schema.String,
      primaryTaskSet: Schema.String,
    }),
  );

export type UpdateServicePrimaryTaskSetRequest =
  typeof UpdateServicePrimaryTaskSetRequest.Type;

export const UpdateTaskProtectionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      cluster: Schema.String,
      tasks: Schema.Array(Schema.String),
      protectionEnabled: Schema.Boolean.annotate({ default: false }),
      expiresInMinutes: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }),
);

export type UpdateTaskProtectionRequest =
  typeof UpdateTaskProtectionRequest.Type;

export const GatewayClusterAssociationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("ACTIVE"),
      Schema.Literal("DISASSOCIATING"),
      Schema.Literal("INACTIVE"),
    ]).annotate({ identifier: "GatewayClusterAssociationStatus" }),
);

export type GatewayClusterAssociationStatus =
  typeof GatewayClusterAssociationStatus.Type;

export const DeploymentLifecycleHookAction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("ROLLBACK"),
      Schema.Literal("CONTINUE"),
    ]).annotate({ identifier: "DeploymentLifecycleHookAction" }),
);

export type DeploymentLifecycleHookAction =
  typeof DeploymentLifecycleHookAction.Type;

export const CapacityProviderStrategyItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      capacityProvider: Schema.String,
      weight: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      base: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100000).annotate({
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
    Schema.Struct({
      namespace: Schema.String,
    }).annotate({ identifier: "ClusterServiceConnectDefaultsRequest" }),
  );

export type ClusterServiceConnectDefaultsRequest =
  typeof ClusterServiceConnectDefaultsRequest.Type;

export const DaemonPropagateTags = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("DAEMON"), Schema.Literal("NONE")]).annotate({
    identifier: "DaemonPropagateTags",
  }),
);

export type DaemonPropagateTags = typeof DaemonPropagateTags.Type;

export const DaemonStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACTIVE"),
    Schema.Literal("DELETE_IN_PROGRESS"),
  ]).annotate({ identifier: "DaemonStatus" }),
);

export type DaemonStatus = typeof DaemonStatus.Type;

export const ExpressGatewayServiceNetworkConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      securityGroups: Schema.optionalKey(Schema.Array(Schema.String)),
      subnets: Schema.optionalKey(Schema.Array(Schema.String)),
    }).annotate({ identifier: "ExpressGatewayServiceNetworkConfiguration" }),
  );

export type ExpressGatewayServiceNetworkConfiguration =
  typeof ExpressGatewayServiceNetworkConfiguration.Type;

export const ExpressCpuArchitecture = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("X86_64"), Schema.Literal("ARM64")]).annotate({
    identifier: "ExpressCpuArchitecture",
  }),
);

export type ExpressCpuArchitecture = typeof ExpressCpuArchitecture.Type;

export const PropagateGatewayTags = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("NONE"), Schema.Literal("GATEWAY")]).annotate({
    identifier: "PropagateGatewayTags",
  }),
);

export type PropagateGatewayTags = typeof PropagateGatewayTags.Type;

export const GatewayStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACTIVE"),
    Schema.Literal("UPDATE_IN_PROGRESS"),
    Schema.Literal("UPDATE_COMPLETE"),
    Schema.Literal("UPDATE_FAILED"),
    Schema.Literal("DELETED"),
  ]).annotate({ identifier: "GatewayStatus" }),
);

export type GatewayStatus = typeof GatewayStatus.Type;

export const AvailabilityZoneRebalancing = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("ENABLED"),
      Schema.Literal("DISABLED"),
    ]).annotate({ identifier: "AvailabilityZoneRebalancing" }),
);

export type AvailabilityZoneRebalancing =
  typeof AvailabilityZoneRebalancing.Type;

export const ServiceRegistry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    registryArn: Schema.optionalKey(Schema.String),
    port: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    containerName: Schema.optionalKey(Schema.String),
    containerPort: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "ServiceRegistry" }),
);

export type ServiceRegistry = typeof ServiceRegistry.Type;

export const LaunchType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("EC2"),
    Schema.Literal("FARGATE"),
    Schema.Literal("EXTERNAL"),
    Schema.Literal("MANAGED_INSTANCES"),
  ]).annotate({ identifier: "LaunchType" }),
);

export type LaunchType = typeof LaunchType.Type;

export const SchedulingStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("REPLICA"), Schema.Literal("DAEMON")]).annotate({
    identifier: "SchedulingStrategy",
  }),
);

export type SchedulingStrategy = typeof SchedulingStrategy.Type;

export const PropagateTags = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("TASK_DEFINITION"),
    Schema.Literal("SERVICE"),
    Schema.Literal("NONE"),
  ]).annotate({ identifier: "PropagateTags" }),
);

export type PropagateTags = typeof PropagateTags.Type;

export const SettingName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("serviceLongArnFormat"),
    Schema.Literal("taskLongArnFormat"),
    Schema.Literal("containerInstanceLongArnFormat"),
    Schema.Literal("awsvpcTrunking"),
    Schema.Literal("containerInsights"),
    Schema.Literal("fargateFIPSMode"),
    Schema.Literal("tagResourceAuthorization"),
    Schema.Literal("fargateTaskRetirementWaitPeriod"),
    Schema.Literal("guardDutyActivate"),
    Schema.Literal("defaultLogDriverMode"),
    Schema.Literal("fargateEventWindows"),
  ]).annotate({ identifier: "SettingName" }),
);

export type SettingName = typeof SettingName.Type;

export const Failure = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arn: Schema.optionalKey(Schema.String),
    reason: Schema.optionalKey(Schema.String),
    detail: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Failure" }),
);

export type Failure = typeof Failure.Type;

export const CapacityProviderField = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("TAGS").annotate({ identifier: "CapacityProviderField" }),
);

export type CapacityProviderField = typeof CapacityProviderField.Type;

export const ClusterField = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ATTACHMENTS"),
    Schema.Literal("CONFIGURATIONS"),
    Schema.Literal("SETTINGS"),
    Schema.Literal("STATISTICS"),
    Schema.Literal("TAGS"),
  ]).annotate({ identifier: "ClusterField" }),
);

export type ClusterField = typeof ClusterField.Type;

export const ContainerInstanceField = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("TAGS"),
    Schema.Literal("CONTAINER_INSTANCE_HEALTH"),
  ]).annotate({ identifier: "ContainerInstanceField" }),
);

export type ContainerInstanceField = typeof ContainerInstanceField.Type;

export const ExpressGatewayServiceInclude = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Literal("TAGS").annotate({
      identifier: "ExpressGatewayServiceInclude",
    }),
);

export type ExpressGatewayServiceInclude =
  typeof ExpressGatewayServiceInclude.Type;

export const ServiceField = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("TAGS").annotate({ identifier: "ServiceField" }),
);

export type ServiceField = typeof ServiceField.Type;

export const TaskDefinitionField = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("TAGS").annotate({ identifier: "TaskDefinitionField" }),
);

export type TaskDefinitionField = typeof TaskDefinitionField.Type;

export const TaskSetField = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("TAGS").annotate({ identifier: "TaskSetField" }),
);

export type TaskSetField = typeof TaskSetField.Type;

export const TaskField = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("TAGS").annotate({ identifier: "TaskField" }),
);

export type TaskField = typeof TaskField.Type;

export const Session = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    sessionId: Schema.optionalKey(Schema.String),
    streamUrl: Schema.optionalKey(Schema.String),
    tokenValue: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
  }).annotate({ identifier: "Session" }),
);

export type Session = typeof Session.Type;

export const ProtectedTask = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    taskArn: Schema.optionalKey(Schema.String),
    protectionEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    expirationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "ProtectedTask" }),
);

export type ProtectedTask = typeof ProtectedTask.Type;

export const TargetType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("container-instance").annotate({ identifier: "TargetType" }),
);

export type TargetType = typeof TargetType.Type;

export const ContainerInstanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACTIVE"),
    Schema.Literal("DRAINING"),
    Schema.Literal("REGISTERING"),
    Schema.Literal("DEREGISTERING"),
    Schema.Literal("REGISTRATION_FAILED"),
  ]).annotate({ identifier: "ContainerInstanceStatus" }),
);

export type ContainerInstanceStatus = typeof ContainerInstanceStatus.Type;

export const DaemonDeploymentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PENDING"),
    Schema.Literal("SUCCESSFUL"),
    Schema.Literal("STOPPED"),
    Schema.Literal("STOP_REQUESTED"),
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("ROLLBACK_IN_PROGRESS"),
    Schema.Literal("ROLLBACK_SUCCESSFUL"),
    Schema.Literal("ROLLBACK_FAILED"),
  ]).annotate({ identifier: "DaemonDeploymentStatus" }),
);

export type DaemonDeploymentStatus = typeof DaemonDeploymentStatus.Type;

export const CreatedAt = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    before: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    after: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "CreatedAt" }),
);

export type CreatedAt = typeof CreatedAt.Type;

export const DaemonTaskDefinitionRevisionFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Literal("LAST_REGISTERED").annotate({
      identifier: "DaemonTaskDefinitionRevisionFilter",
    }),
  );

export type DaemonTaskDefinitionRevisionFilter =
  typeof DaemonTaskDefinitionRevisionFilter.Type;

export const DaemonTaskDefinitionStatusFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("ACTIVE"),
      Schema.Literal("DELETE_IN_PROGRESS"),
      Schema.Literal("ALL"),
    ]).annotate({ identifier: "DaemonTaskDefinitionStatusFilter" }),
  );

export type DaemonTaskDefinitionStatusFilter =
  typeof DaemonTaskDefinitionStatusFilter.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ASC"), Schema.Literal("DESC")]).annotate({
    identifier: "SortOrder",
  }),
);

export type SortOrder = typeof SortOrder.Type;

export const GatewayRouteStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACTIVE"),
    Schema.Literal("CREATE_IN_PROGRESS"),
    Schema.Literal("CREATE_FAILED"),
    Schema.Literal("UPDATE_IN_PROGRESS"),
    Schema.Literal("UPDATE_FAILED"),
    Schema.Literal("DELETE_IN_PROGRESS"),
    Schema.Literal("DELETE_FAILED"),
  ]).annotate({ identifier: "GatewayRouteStatus" }),
);

export type GatewayRouteStatus = typeof GatewayRouteStatus.Type;

export const ServiceDeploymentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PENDING"),
    Schema.Literal("SUCCESSFUL"),
    Schema.Literal("STOPPED"),
    Schema.Literal("STOP_REQUESTED"),
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("ROLLBACK_REQUESTED"),
    Schema.Literal("ROLLBACK_IN_PROGRESS"),
    Schema.Literal("ROLLBACK_SUCCESSFUL"),
    Schema.Literal("ROLLBACK_FAILED"),
  ]).annotate({ identifier: "ServiceDeploymentStatus" }),
);

export type ServiceDeploymentStatus = typeof ServiceDeploymentStatus.Type;

export const ResourceManagementType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("CUSTOMER"), Schema.Literal("ECS")]).annotate({
    identifier: "ResourceManagementType",
  }),
);

export type ResourceManagementType = typeof ResourceManagementType.Type;

export const TaskDefinitionFamilyStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACTIVE"),
    Schema.Literal("INACTIVE"),
    Schema.Literal("ALL"),
  ]).annotate({ identifier: "TaskDefinitionFamilyStatus" }),
);

export type TaskDefinitionFamilyStatus = typeof TaskDefinitionFamilyStatus.Type;

export const TaskDefinitionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACTIVE"),
    Schema.Literal("INACTIVE"),
    Schema.Literal("DELETE_IN_PROGRESS"),
  ]).annotate({ identifier: "TaskDefinitionStatus" }),
);

export type TaskDefinitionStatus = typeof TaskDefinitionStatus.Type;

export const DesiredStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("RUNNING"),
    Schema.Literal("PENDING"),
    Schema.Literal("STOPPED"),
  ]).annotate({ identifier: "DesiredStatus" }),
);

export type DesiredStatus = typeof DesiredStatus.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(Schema.String),
    type: Schema.optionalKey(Schema.String),
    doubleValue: Schema.optionalKey(
      Schema.Number.annotate({ format: "double", default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    longValue: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    integerValue: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    stringSetValue: Schema.optionalKey(Schema.Array(Schema.String)),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

export const VersionInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    agentVersion: Schema.optionalKey(Schema.String),
    agentHash: Schema.optionalKey(Schema.String),
    dockerVersion: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "VersionInfo" }),
);

export type VersionInfo = typeof VersionInfo.Type;

export const DaemonPidMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("none"), Schema.Literal("shared")]).annotate({
    identifier: "DaemonPidMode",
  }),
);

export type DaemonPidMode = typeof DaemonPidMode.Type;

export const DaemonIpcMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("none"), Schema.Literal("shared")]).annotate({
    identifier: "DaemonIpcMode",
  }),
);

export type DaemonIpcMode = typeof DaemonIpcMode.Type;

export const NetworkMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("bridge"),
    Schema.Literal("host"),
    Schema.Literal("awsvpc"),
    Schema.Literal("none"),
  ]).annotate({ identifier: "NetworkMode" }),
);

export type NetworkMode = typeof NetworkMode.Type;

export const Compatibility = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("EC2"),
    Schema.Literal("FARGATE"),
    Schema.Literal("EXTERNAL"),
    Schema.Literal("MANAGED_INSTANCES"),
  ]).annotate({ identifier: "Compatibility" }),
);

export type Compatibility = typeof Compatibility.Type;

export const PidMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("host"), Schema.Literal("task")]).annotate({
    identifier: "PidMode",
  }),
);

export type PidMode = typeof PidMode.Type;

export const IpcMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("host"),
    Schema.Literal("task"),
    Schema.Literal("none"),
  ]).annotate({ identifier: "IpcMode" }),
);

export type IpcMode = typeof IpcMode.Type;

export const InferenceAccelerator = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deviceName: Schema.String,
    deviceType: Schema.String,
  }).annotate({ identifier: "InferenceAccelerator" }),
);

export type InferenceAccelerator = typeof InferenceAccelerator.Type;

export const EphemeralStorage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    sizeInGiB: Schema.Number.annotate({ format: "int32", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  }).annotate({ identifier: "EphemeralStorage" }),
);

export type EphemeralStorage = typeof EphemeralStorage.Type;

export const StopServiceDeploymentStopType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("ABORT"),
      Schema.Literal("ROLLBACK"),
    ]).annotate({ identifier: "StopServiceDeploymentStopType" }),
);

export type StopServiceDeploymentStopType =
  typeof StopServiceDeploymentStopType.Type;

export const AttachmentStateChange = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    attachmentArn: Schema.String,
    status: Schema.String,
  }).annotate({ identifier: "AttachmentStateChange" }),
);

export type AttachmentStateChange = typeof AttachmentStateChange.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const ManagedTerminationProtection = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("ENABLED"),
      Schema.Literal("DISABLED"),
    ]).annotate({ identifier: "ManagedTerminationProtection" }),
);

export type ManagedTerminationProtection =
  typeof ManagedTerminationProtection.Type;

export const ManagedDraining = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
  ]).annotate({ identifier: "ManagedDraining" }),
);

export type ManagedDraining = typeof ManagedDraining.Type;

export const PropagateMITags = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CAPACITY_PROVIDER"),
    Schema.Literal("NONE"),
  ]).annotate({ identifier: "PropagateMITags" }),
);

export type PropagateMITags = typeof PropagateMITags.Type;

export const InfrastructureOptimization = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    scaleInAfter: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "InfrastructureOptimization" }),
);

export type InfrastructureOptimization = typeof InfrastructureOptimization.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const CapacityProviderStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PROVISIONING"),
    Schema.Literal("ACTIVE"),
    Schema.Literal("DEPROVISIONING"),
    Schema.Literal("INACTIVE"),
  ]).annotate({ identifier: "CapacityProviderStatus" }),
);

export type CapacityProviderStatus = typeof CapacityProviderStatus.Type;

export const CapacityProviderUpdateStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("CREATE_IN_PROGRESS"),
      Schema.Literal("CREATE_COMPLETE"),
      Schema.Literal("CREATE_FAILED"),
      Schema.Literal("DELETE_IN_PROGRESS"),
      Schema.Literal("DELETE_COMPLETE"),
      Schema.Literal("DELETE_FAILED"),
      Schema.Literal("UPDATE_IN_PROGRESS"),
      Schema.Literal("UPDATE_COMPLETE"),
      Schema.Literal("UPDATE_FAILED"),
    ]).annotate({ identifier: "CapacityProviderUpdateStatus" }),
);

export type CapacityProviderUpdateStatus =
  typeof CapacityProviderUpdateStatus.Type;

export const CapacityProviderType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("EC2_AUTOSCALING"),
    Schema.Literal("MANAGED_INSTANCES"),
    Schema.Literal("FARGATE"),
    Schema.Literal("FARGATE_SPOT"),
  ]).annotate({ identifier: "CapacityProviderType" }),
);

export type CapacityProviderType = typeof CapacityProviderType.Type;

export const ClusterSettingName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("containerInsights").annotate({
    identifier: "ClusterSettingName",
  }),
);

export type ClusterSettingName = typeof ClusterSettingName.Type;

export const ManagedStorageConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      kmsKeyId: Schema.optionalKey(Schema.String),
      fargateEphemeralStorageKmsKeyId: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ManagedStorageConfiguration" }),
);

export type ManagedStorageConfiguration =
  typeof ManagedStorageConfiguration.Type;

export const KeyValuePair = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(Schema.String),
    value: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "KeyValuePair" }),
);

export type KeyValuePair = typeof KeyValuePair.Type;

export const ClusterServiceConnectDefaults = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      namespace: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ClusterServiceConnectDefaults" }),
);

export type ClusterServiceConnectDefaults =
  typeof ClusterServiceConnectDefaults.Type;

export const DaemonAlarmConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    alarmNames: Schema.optionalKey(Schema.Array(Schema.String)),
    enable: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }).annotate({ identifier: "DaemonAlarmConfiguration" }),
);

export type DaemonAlarmConfiguration = typeof DaemonAlarmConfiguration.Type;

export const ExpressGatewayServiceAwsLogsConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      logGroup: Schema.String,
      logStreamPrefix: Schema.String,
    }).annotate({ identifier: "ExpressGatewayServiceAwsLogsConfiguration" }),
  );

export type ExpressGatewayServiceAwsLogsConfiguration =
  typeof ExpressGatewayServiceAwsLogsConfiguration.Type;

export const ExpressGatewayRepositoryCredentials =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      credentialsParameter: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ExpressGatewayRepositoryCredentials" }),
  );

export type ExpressGatewayRepositoryCredentials =
  typeof ExpressGatewayRepositoryCredentials.Type;

export const Secret = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.String,
    valueFrom: Schema.String,
  }).annotate({ identifier: "Secret" }),
);

export type Secret = typeof Secret.Type;

export const ExpressGatewayServiceScalingMetric =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("AVERAGE_CPU"),
      Schema.Literal("AVERAGE_MEMORY"),
      Schema.Literal("REQUEST_COUNT_PER_TARGET"),
    ]).annotate({ identifier: "ExpressGatewayServiceScalingMetric" }),
  );

export type ExpressGatewayServiceScalingMetric =
  typeof ExpressGatewayServiceScalingMetric.Type;

export const AdvancedConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    alternateTargetGroupArn: Schema.optionalKey(Schema.String),
    productionListenerRule: Schema.optionalKey(Schema.String),
    testListenerRule: Schema.optionalKey(Schema.String),
    roleArn: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "AdvancedConfiguration" }),
);

export type AdvancedConfiguration = typeof AdvancedConfiguration.Type;

export const DeploymentAlarms = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    alarmNames: Schema.Array(Schema.String),
    rollback: Schema.Boolean.annotate({ default: false }),
    enable: Schema.Boolean.annotate({ default: false }),
  }).annotate({ identifier: "DeploymentAlarms" }),
);

export type DeploymentAlarms = typeof DeploymentAlarms.Type;

export const DeploymentStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ROLLING"),
    Schema.Literal("BLUE_GREEN"),
    Schema.Literal("LINEAR"),
    Schema.Literal("CANARY"),
  ]).annotate({ identifier: "DeploymentStrategy" }),
);

export type DeploymentStrategy = typeof DeploymentStrategy.Type;

export const LinearConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    stepPercent: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    stepBakeTimeInMinutes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "LinearConfiguration" }),
);

export type LinearConfiguration = typeof LinearConfiguration.Type;

export const CanaryConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    canaryPercent: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    canaryBakeTimeInMinutes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "CanaryConfiguration" }),
);

export type CanaryConfiguration = typeof CanaryConfiguration.Type;

export const PlacementConstraintType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("distinctInstance"),
    Schema.Literal("memberOf"),
  ]).annotate({ identifier: "PlacementConstraintType" }),
);

export type PlacementConstraintType = typeof PlacementConstraintType.Type;

export const PlacementStrategyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("random"),
    Schema.Literal("spread"),
    Schema.Literal("binpack"),
  ]).annotate({ identifier: "PlacementStrategyType" }),
);

export type PlacementStrategyType = typeof PlacementStrategyType.Type;

export const DeploymentControllerType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ECS"),
    Schema.Literal("CODE_DEPLOY"),
    Schema.Literal("EXTERNAL"),
  ]).annotate({ identifier: "DeploymentControllerType" }),
);

export type DeploymentControllerType = typeof DeploymentControllerType.Type;

export const VpcLatticeAdvancedConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      alternateTargetGroupArn: Schema.optionalKey(Schema.String),
      productionListenerRule: Schema.optionalKey(Schema.String),
      testListenerRule: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "VpcLatticeAdvancedConfiguration" }),
);

export type VpcLatticeAdvancedConfiguration =
  typeof VpcLatticeAdvancedConfiguration.Type;

export const ServiceEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(Schema.String),
    createdAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ServiceEvent" }),
);

export type ServiceEvent = typeof ServiceEvent.Type;

export const ServiceCurrentRevisionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      arn: Schema.optionalKey(Schema.String),
      requestedTaskCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      runningTaskCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      pendingTaskCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }).annotate({ identifier: "ServiceCurrentRevisionSummary" }),
);

export type ServiceCurrentRevisionSummary =
  typeof ServiceCurrentRevisionSummary.Type;

export const ScaleUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("PERCENT").annotate({ identifier: "ScaleUnit" }),
);

export type ScaleUnit = typeof ScaleUnit.Type;

export const StabilityStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("STEADY_STATE"),
    Schema.Literal("STABILIZING"),
  ]).annotate({ identifier: "StabilityStatus" }),
);

export type StabilityStatus = typeof StabilityStatus.Type;

export const DeploymentEphemeralStorage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    kmsKeyId: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DeploymentEphemeralStorage" }),
);

export type DeploymentEphemeralStorage = typeof DeploymentEphemeralStorage.Type;

export const SettingType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("user"),
    Schema.Literal("aws_managed"),
  ]).annotate({ identifier: "SettingType" }),
);

export type SettingType = typeof SettingType.Type;

export const AgentUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PENDING"),
    Schema.Literal("STAGING"),
    Schema.Literal("STAGED"),
    Schema.Literal("UPDATING"),
    Schema.Literal("UPDATED"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "AgentUpdateStatus" }),
);

export type AgentUpdateStatus = typeof AgentUpdateStatus.Type;

export const DaemonRollback = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    reason: Schema.optionalKey(Schema.String),
    startedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    rollbackTargetDaemonRevisionArn: Schema.optionalKey(Schema.String),
    rollbackCapacityProviders: Schema.optionalKey(Schema.Array(Schema.String)),
  }).annotate({ identifier: "DaemonRollback" }),
);

export type DaemonRollback = typeof DaemonRollback.Type;

export const DaemonContainerImage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    containerName: Schema.optionalKey(Schema.String),
    imageDigest: Schema.optionalKey(Schema.String),
    image: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DaemonContainerImage" }),
);

export type DaemonContainerImage = typeof DaemonContainerImage.Type;

export const DaemonTaskDefinitionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACTIVE"),
    Schema.Literal("DELETE_IN_PROGRESS"),
    Schema.Literal("DELETED"),
  ]).annotate({ identifier: "DaemonTaskDefinitionStatus" }),
);

export type DaemonTaskDefinitionStatus = typeof DaemonTaskDefinitionStatus.Type;

export const AccessType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("PUBLIC"), Schema.Literal("PRIVATE")]).annotate({
    identifier: "AccessType",
  }),
);

export type AccessType = typeof AccessType.Type;

export const ServiceRevisionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arn: Schema.optionalKey(Schema.String),
    requestedTaskCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    runningTaskCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    pendingTaskCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    requestedTestTrafficWeight: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    requestedProductionTrafficWeight: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "ServiceRevisionSummary" }),
);

export type ServiceRevisionSummary = typeof ServiceRevisionSummary.Type;

export const ServiceDeploymentLifecycleStage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("RECONCILE_SERVICE"),
      Schema.Literal("PRE_SCALE_UP"),
      Schema.Literal("SCALE_UP"),
      Schema.Literal("POST_SCALE_UP"),
      Schema.Literal("TEST_TRAFFIC_SHIFT"),
      Schema.Literal("POST_TEST_TRAFFIC_SHIFT"),
      Schema.Literal("PRODUCTION_TRAFFIC_SHIFT"),
      Schema.Literal("POST_PRODUCTION_TRAFFIC_SHIFT"),
      Schema.Literal("BAKE_TIME"),
      Schema.Literal("CLEAN_UP"),
    ]).annotate({ identifier: "ServiceDeploymentLifecycleStage" }),
);

export type ServiceDeploymentLifecycleStage =
  typeof ServiceDeploymentLifecycleStage.Type;

export const Rollback = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    reason: Schema.optionalKey(Schema.String),
    startedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    serviceRevisionArn: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Rollback" }),
);

export type Rollback = typeof Rollback.Type;

export const ContainerImage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    containerName: Schema.optionalKey(Schema.String),
    imageDigest: Schema.optionalKey(Schema.String),
    image: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ContainerImage" }),
);

export type ContainerImage = typeof ContainerImage.Type;

export const Connectivity = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CONNECTED"),
    Schema.Literal("DISCONNECTED"),
  ]).annotate({ identifier: "Connectivity" }),
);

export type Connectivity = typeof Connectivity.Type;

export const HealthStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("HEALTHY"),
    Schema.Literal("UNHEALTHY"),
    Schema.Literal("UNKNOWN"),
  ]).annotate({ identifier: "HealthStatus" }),
);

export type HealthStatus = typeof HealthStatus.Type;

export const TaskStopCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("TaskFailedToStart"),
    Schema.Literal("EssentialContainerExited"),
    Schema.Literal("UserInitiated"),
    Schema.Literal("ServiceSchedulerInitiated"),
    Schema.Literal("SpotInterruption"),
    Schema.Literal("TerminationNotice"),
    Schema.Literal("InfrastructureHealth"),
  ]).annotate({ identifier: "TaskStopCode" }),
);

export type TaskStopCode = typeof TaskStopCode.Type;

export const TaskEphemeralStorage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    sizeInGiB: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    kmsKeyId: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "TaskEphemeralStorage" }),
);

export type TaskEphemeralStorage = typeof TaskEphemeralStorage.Type;

export const PlatformDeviceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("GPU"),
    Schema.Literal("NEURON_DEVICE"),
  ]).annotate({ identifier: "PlatformDeviceType" }),
);

export type PlatformDeviceType = typeof PlatformDeviceType.Type;

export const RepositoryCredentials = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    credentialsParameter: Schema.String,
  }).annotate({ identifier: "RepositoryCredentials", format: "password" }),
);

export type RepositoryCredentials = typeof RepositoryCredentials.Type;

export const HealthCheck = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    command: Schema.Array(Schema.String),
    interval: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    timeout: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    retries: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    startPeriod: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "HealthCheck" }),
);

export type HealthCheck = typeof HealthCheck.Type;

export const MountPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    sourceVolume: Schema.optionalKey(Schema.String),
    containerPath: Schema.optionalKey(Schema.String),
    readOnly: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "MountPoint" }),
);

export type MountPoint = typeof MountPoint.Type;

export const SystemControl = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    namespace: Schema.optionalKey(Schema.String),
    value: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "SystemControl" }),
);

export type SystemControl = typeof SystemControl.Type;

export const ContainerRestartPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    enabled: Schema.Boolean,
    ignoredExitCodes: Schema.optionalKey(
      Schema.Array(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    ),
    restartAttemptPeriod: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "ContainerRestartPolicy" }),
);

export type ContainerRestartPolicy = typeof ContainerRestartPolicy.Type;

export const HostVolumeProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    sourcePath: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "HostVolumeProperties" }),
);

export type HostVolumeProperties = typeof HostVolumeProperties.Type;

export const VolumeFrom = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    sourceContainer: Schema.optionalKey(Schema.String),
    readOnly: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "VolumeFrom" }),
);

export type VolumeFrom = typeof VolumeFrom.Type;

export const VersionConsistency = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("enabled"),
    Schema.Literal("disabled"),
  ]).annotate({ identifier: "VersionConsistency" }),
);

export type VersionConsistency = typeof VersionConsistency.Type;

export const HostEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    hostname: Schema.String,
    ipAddress: Schema.String,
  }).annotate({ identifier: "HostEntry" }),
);

export type HostEntry = typeof HostEntry.Type;

export const DockerLabelsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "DockerLabelsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DockerLabelsMap = typeof DockerLabelsMap.Type;

export const S3FilesVolumeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    fileSystemArn: Schema.String,
    rootDirectory: Schema.optionalKey(Schema.String),
    transitEncryptionPort: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    accessPointArn: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "S3FilesVolumeConfiguration" }),
);

export type S3FilesVolumeConfiguration = typeof S3FilesVolumeConfiguration.Type;

export const TaskDefinitionPlacementConstraintType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Literal("memberOf").annotate({
      identifier: "TaskDefinitionPlacementConstraintType",
    }),
  );

export type TaskDefinitionPlacementConstraintType =
  typeof TaskDefinitionPlacementConstraintType.Type;

export const ProxyConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("APPMESH").annotate({ identifier: "ProxyConfigurationType" }),
);

export type ProxyConfigurationType = typeof ProxyConfigurationType.Type;

export const CPUArchitecture = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("X86_64"), Schema.Literal("ARM64")]).annotate({
    identifier: "CPUArchitecture",
  }),
);

export type CPUArchitecture = typeof CPUArchitecture.Type;

export const OSFamily = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("WINDOWS_SERVER_2019_FULL"),
    Schema.Literal("WINDOWS_SERVER_2019_CORE"),
    Schema.Literal("WINDOWS_SERVER_2016_FULL"),
    Schema.Literal("WINDOWS_SERVER_2004_CORE"),
    Schema.Literal("WINDOWS_SERVER_2022_CORE"),
    Schema.Literal("WINDOWS_SERVER_2022_FULL"),
    Schema.Literal("WINDOWS_SERVER_2025_CORE"),
    Schema.Literal("WINDOWS_SERVER_2025_FULL"),
    Schema.Literal("WINDOWS_SERVER_20H2_CORE"),
    Schema.Literal("LINUX"),
  ]).annotate({ identifier: "OSFamily" }),
);

export type OSFamily = typeof OSFamily.Type;

export const InferenceAcceleratorOverride = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      deviceName: Schema.optionalKey(Schema.String),
      deviceType: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "InferenceAcceleratorOverride" }),
);

export type InferenceAcceleratorOverride =
  typeof InferenceAcceleratorOverride.Type;

export const TransportProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("tcp"), Schema.Literal("udp")]).annotate({
    identifier: "TransportProtocol",
  }),
);

export type TransportProtocol = typeof TransportProtocol.Type;

export const ManagedAgentName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("ExecuteCommandAgent").annotate({
    identifier: "ManagedAgentName",
  }),
);

export type ManagedAgentName = typeof ManagedAgentName.Type;

export const ManagedScalingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
  ]).annotate({ identifier: "ManagedScalingStatus" }),
);

export type ManagedScalingStatus = typeof ManagedScalingStatus.Type;

export const ManagedInstancesNetworkConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      subnets: Schema.optionalKey(Schema.Array(Schema.String)),
      securityGroups: Schema.optionalKey(Schema.Array(Schema.String)),
    }).annotate({ identifier: "ManagedInstancesNetworkConfiguration" }),
  );

export type ManagedInstancesNetworkConfiguration =
  typeof ManagedInstancesNetworkConfiguration.Type;

export const ManagedInstancesStorageConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      storageSizeGiB: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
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
    Schema.Struct({
      useLocalStorage: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "ManagedInstancesLocalStorageConfiguration" }),
  );

export type ManagedInstancesLocalStorageConfiguration =
  typeof ManagedInstancesLocalStorageConfiguration.Type;

export const ManagedInstancesMonitoringOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("BASIC"),
      Schema.Literal("DETAILED"),
    ]).annotate({ identifier: "ManagedInstancesMonitoringOptions" }),
  );

export type ManagedInstancesMonitoringOptions =
  typeof ManagedInstancesMonitoringOptions.Type;

export const CapacityOptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ON_DEMAND"),
    Schema.Literal("SPOT"),
    Schema.Literal("RESERVED"),
  ]).annotate({ identifier: "CapacityOptionType" }),
);

export type CapacityOptionType = typeof CapacityOptionType.Type;

export const AutoRepairActionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
  ]).annotate({ identifier: "AutoRepairActionsStatus" }),
);

export type AutoRepairActionsStatus = typeof AutoRepairActionsStatus.Type;

export const ExecuteCommandLogging = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NONE"),
    Schema.Literal("DEFAULT"),
    Schema.Literal("OVERRIDE"),
  ]).annotate({ identifier: "ExecuteCommandLogging" }),
);

export type ExecuteCommandLogging = typeof ExecuteCommandLogging.Type;

export const ExecuteCommandLogConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      cloudWatchLogGroupName: Schema.optionalKey(Schema.String),
      cloudWatchEncryptionEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      s3BucketName: Schema.optionalKey(Schema.String),
      s3EncryptionEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      s3KeyPrefix: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ExecuteCommandLogConfiguration" }),
);

export type ExecuteCommandLogConfiguration =
  typeof ExecuteCommandLogConfiguration.Type;

export const ExpressGatewayServiceStatusCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("ACTIVE"),
      Schema.Literal("DRAINING"),
      Schema.Literal("INACTIVE"),
    ]).annotate({ identifier: "ExpressGatewayServiceStatusCode" }),
);

export type ExpressGatewayServiceStatusCode =
  typeof ExpressGatewayServiceStatusCode.Type;

export const GatewayElbScheme = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("internet-facing"),
    Schema.Literal("internal"),
  ]).annotate({ identifier: "GatewayElbScheme" }),
);

export type GatewayElbScheme = typeof GatewayElbScheme.Type;

export const GatewayAlbProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("HTTP"), Schema.Literal("HTTPS")]).annotate({
    identifier: "GatewayAlbProtocol",
  }),
);

export type GatewayAlbProtocol = typeof GatewayAlbProtocol.Type;

export const GatewayAlbDesyncMitigationMode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("monitor"),
      Schema.Literal("defensive"),
      Schema.Literal("strictest"),
    ]).annotate({ identifier: "GatewayAlbDesyncMitigationMode" }),
);

export type GatewayAlbDesyncMitigationMode =
  typeof GatewayAlbDesyncMitigationMode.Type;

export const DeploymentLifecycleHookTargetType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("AWS_LAMBDA"),
      Schema.Literal("PAUSE"),
    ]).annotate({ identifier: "DeploymentLifecycleHookTargetType" }),
  );

export type DeploymentLifecycleHookTargetType =
  typeof DeploymentLifecycleHookTargetType.Type;

export const DeploymentLifecycleHookStage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("RECONCILE_SERVICE"),
      Schema.Literal("PRE_SCALE_UP"),
      Schema.Literal("POST_SCALE_UP"),
      Schema.Literal("TEST_TRAFFIC_SHIFT"),
      Schema.Literal("POST_TEST_TRAFFIC_SHIFT"),
      Schema.Literal("PRE_PRODUCTION_TRAFFIC_SHIFT"),
      Schema.Literal("PRODUCTION_TRAFFIC_SHIFT"),
      Schema.Literal("POST_PRODUCTION_TRAFFIC_SHIFT"),
    ]).annotate({ identifier: "DeploymentLifecycleHookStage" }),
);

export type DeploymentLifecycleHookStage =
  typeof DeploymentLifecycleHookStage.Type;

export const ServiceRevisionCleanup = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("BLOCKING"),
    Schema.Literal("DEFERRED"),
  ]).annotate({ identifier: "ServiceRevisionCleanup" }),
);

export type ServiceRevisionCleanup = typeof ServiceRevisionCleanup.Type;

export const AssignPublicIp = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
  ]).annotate({ identifier: "AssignPublicIp" }),
);

export type AssignPublicIp = typeof AssignPublicIp.Type;

export const TimeoutConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    idleTimeoutSeconds: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    perRequestTimeoutSeconds: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
  }).annotate({ identifier: "TimeoutConfiguration" }),
);

export type TimeoutConfiguration = typeof TimeoutConfiguration.Type;

export const LogDriver = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("json-file"),
    Schema.Literal("syslog"),
    Schema.Literal("journald"),
    Schema.Literal("gelf"),
    Schema.Literal("fluentd"),
    Schema.Literal("awslogs"),
    Schema.Literal("splunk"),
    Schema.Literal("awsfirelens"),
  ]).annotate({ identifier: "LogDriver" }),
);

export type LogDriver = typeof LogDriver.Type;

export const LogConfigurationOptionsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "LogConfigurationOptionsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LogConfigurationOptionsMap = typeof LogConfigurationOptionsMap.Type;

export const ServiceConnectAccessLoggingFormat =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([Schema.Literal("TEXT"), Schema.Literal("JSON")]).annotate({
      identifier: "ServiceConnectAccessLoggingFormat",
    }),
  );

export type ServiceConnectAccessLoggingFormat =
  typeof ServiceConnectAccessLoggingFormat.Type;

export const ServiceConnectIncludeQueryParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("DISABLED"),
      Schema.Literal("ENABLED"),
    ]).annotate({ identifier: "ServiceConnectIncludeQueryParameters" }),
  );

export type ServiceConnectIncludeQueryParameters =
  typeof ServiceConnectIncludeQueryParameters.Type;

export const ServiceConnectContainerLogLevel = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([Schema.Literal("debug"), Schema.Literal("info")]).annotate({
      identifier: "ServiceConnectContainerLogLevel",
    }),
);

export type ServiceConnectContainerLogLevel =
  typeof ServiceConnectContainerLogLevel.Type;

export const TaskFilesystemType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ext3"),
    Schema.Literal("ext4"),
    Schema.Literal("xfs"),
    Schema.Literal("ntfs"),
  ]).annotate({ identifier: "TaskFilesystemType" }),
);

export type TaskFilesystemType = typeof TaskFilesystemType.Type;

export const GatewayConnectorHealthCheckProtocol =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([Schema.Literal("HTTP"), Schema.Literal("HTTPS")]).annotate({
      identifier: "GatewayConnectorHealthCheckProtocol",
    }),
  );

export type GatewayConnectorHealthCheckProtocol =
  typeof GatewayConnectorHealthCheckProtocol.Type;

export const GatewayConnectorHealthCheckMatcher =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      httpCode: Schema.optionalKey(Schema.String),
      grpcCode: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "GatewayConnectorHealthCheckMatcher" }),
  );

export type GatewayConnectorHealthCheckMatcher =
  typeof GatewayConnectorHealthCheckMatcher.Type;

export const MetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "MetricName",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type MetricName = typeof MetricName.Type;

export const DeploymentRolloutState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("COMPLETED"),
    Schema.Literal("FAILED"),
    Schema.Literal("IN_PROGRESS"),
  ]).annotate({ identifier: "DeploymentRolloutState" }),
);

export type DeploymentRolloutState = typeof DeploymentRolloutState.Type;

export const ServiceConnectServiceResource = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      discoveryName: Schema.optionalKey(Schema.String),
      discoveryArn: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ServiceConnectServiceResource" }),
);

export type ServiceConnectServiceResource =
  typeof ServiceConnectServiceResource.Type;

export const InstanceHealthCheckState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("OK"),
    Schema.Literal("IMPAIRED"),
    Schema.Literal("INSUFFICIENT_DATA"),
    Schema.Literal("INITIALIZING"),
  ]).annotate({ identifier: "InstanceHealthCheckState" }),
);

export type InstanceHealthCheckState = typeof InstanceHealthCheckState.Type;

export const GpuSharingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("IDLE"),
    Schema.Literal("NVIDIA_MPS"),
    Schema.Literal("DEDICATED"),
  ]).annotate({ identifier: "GpuSharingMode" }),
);

export type GpuSharingMode = typeof GpuSharingMode.Type;

export const DaemonCapacityProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arn: Schema.optionalKey(Schema.String),
    runningCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    withoutDaemonCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "DaemonCapacityProvider" }),
);

export type DaemonCapacityProvider = typeof DaemonCapacityProvider.Type;

export const DaemonDeploymentCapacityProvider =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      arn: Schema.optionalKey(Schema.String),
      runningInstanceCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      withoutDaemonInstanceCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      drainingInstanceCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }).annotate({ identifier: "DaemonDeploymentCapacityProvider" }),
  );

export type DaemonDeploymentCapacityProvider =
  typeof DaemonDeploymentCapacityProvider.Type;

export const DaemonDeploymentRollbackMonitorsStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("TRIGGERED"),
      Schema.Literal("MONITORING"),
      Schema.Literal("MONITORING_COMPLETE"),
      Schema.Literal("DISABLED"),
    ]).annotate({ identifier: "DaemonDeploymentRollbackMonitorsStatus" }),
  );

export type DaemonDeploymentRollbackMonitorsStatus =
  typeof DaemonDeploymentRollbackMonitorsStatus.Type;

export const GatewayOperationError = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    operation: Schema.optionalKey(Schema.String),
    code: Schema.optionalKey(Schema.String),
    message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "GatewayOperationError" }),
);

export type GatewayOperationError = typeof GatewayOperationError.Type;

export const ElbGatewayResources = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    loadBalancerArn: Schema.optionalKey(Schema.String),
    listenerArn: Schema.optionalKey(Schema.String),
    securityGroup: Schema.optionalKey(Schema.String),
    gatewayRouteArns: Schema.optionalKey(Schema.Array(Schema.String)),
  }).annotate({ identifier: "ElbGatewayResources" }),
);

export type ElbGatewayResources = typeof ElbGatewayResources.Type;

export const DeploymentLifecycleHookStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("AWAITING_ACTION"),
      Schema.Literal("IN_PROGRESS"),
      Schema.Literal("SUCCEEDED"),
      Schema.Literal("FAILED"),
      Schema.Literal("TIMED_OUT"),
    ]).annotate({ identifier: "DeploymentLifecycleHookStatus" }),
);

export type DeploymentLifecycleHookStatus =
  typeof DeploymentLifecycleHookStatus.Type;

export const ServiceDeploymentRollbackMonitorsStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("TRIGGERED"),
      Schema.Literal("MONITORING"),
      Schema.Literal("MONITORING_COMPLETE"),
      Schema.Literal("DISABLED"),
    ]).annotate({ identifier: "ServiceDeploymentRollbackMonitorsStatus" }),
  );

export type ServiceDeploymentRollbackMonitorsStatus =
  typeof ServiceDeploymentRollbackMonitorsStatus.Type;

export const ServiceRevisionLoadBalancer = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      targetGroupArn: Schema.optionalKey(Schema.String),
      productionListenerRule: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ServiceRevisionLoadBalancer" }),
);

export type ServiceRevisionLoadBalancer =
  typeof ServiceRevisionLoadBalancer.Type;

export const ServiceRevisionVpcLatticeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      targetGroupArn: Schema.optionalKey(Schema.String),
      productionListenerRule: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ServiceRevisionVpcLatticeConfiguration" }),
  );

export type ServiceRevisionVpcLatticeConfiguration =
  typeof ServiceRevisionVpcLatticeConfiguration.Type;

export const RuntimePlatformOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cpuArchitecture: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "RuntimePlatformOverride" }),
);

export type RuntimePlatformOverride = typeof RuntimePlatformOverride.Type;

export const NetworkInterface = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    attachmentId: Schema.optionalKey(Schema.String),
    privateIpv4Address: Schema.optionalKey(Schema.String),
    ipv6Address: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "NetworkInterface" }),
);

export type NetworkInterface = typeof NetworkInterface.Type;

export const EnvironmentFileType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("s3").annotate({ identifier: "EnvironmentFileType" }),
);

export type EnvironmentFileType = typeof EnvironmentFileType.Type;

export const FirelensConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("fluentd"),
    Schema.Literal("fluentbit"),
  ]).annotate({ identifier: "FirelensConfigurationType" }),
);

export type FirelensConfigurationType = typeof FirelensConfigurationType.Type;

export const FirelensConfigurationOptionsMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(Schema.String, Schema.String).check(
      Schema.isPropertyNames(Schema.String).annotate({
        identifier: "FirelensConfigurationOptionsMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type FirelensConfigurationOptionsMap =
  typeof FirelensConfigurationOptionsMap.Type;

export const UlimitName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("core"),
    Schema.Literal("cpu"),
    Schema.Literal("data"),
    Schema.Literal("fsize"),
    Schema.Literal("locks"),
    Schema.Literal("memlock"),
    Schema.Literal("msgqueue"),
    Schema.Literal("nice"),
    Schema.Literal("nofile"),
    Schema.Literal("nproc"),
    Schema.Literal("rss"),
    Schema.Literal("rtprio"),
    Schema.Literal("rttime"),
    Schema.Literal("sigpending"),
    Schema.Literal("stack"),
  ]).annotate({ identifier: "UlimitName" }),
);

export type UlimitName = typeof UlimitName.Type;

export const KernelCapabilities = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    add: Schema.optionalKey(Schema.Array(Schema.String)),
    drop: Schema.optionalKey(Schema.Array(Schema.String)),
  }).annotate({ identifier: "KernelCapabilities" }),
);

export type KernelCapabilities = typeof KernelCapabilities.Type;

export const Tmpfs = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    containerPath: Schema.String,
    size: Schema.Number.annotate({ format: "int32", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
    mountOptions: Schema.optionalKey(Schema.Array(Schema.String)),
  }).annotate({ identifier: "Tmpfs" }),
);

export type Tmpfs = typeof Tmpfs.Type;

export const ContainerCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("START"),
    Schema.Literal("COMPLETE"),
    Schema.Literal("SUCCESS"),
    Schema.Literal("HEALTHY"),
  ]).annotate({ identifier: "ContainerCondition" }),
);

export type ContainerCondition = typeof ContainerCondition.Type;

export const ApplicationProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("http"),
    Schema.Literal("http2"),
    Schema.Literal("grpc"),
  ]).annotate({ identifier: "ApplicationProtocol" }),
);

export type ApplicationProtocol = typeof ApplicationProtocol.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("GPU"),
    Schema.Literal("InferenceAccelerator"),
    Schema.Literal("NeuronDevice"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const Scope = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("task"), Schema.Literal("shared")]).annotate({
    identifier: "Scope",
  }),
);

export type Scope = typeof Scope.Type;

export const StringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "StringMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StringMap = typeof StringMap.Type;

export const EFSTransitEncryption = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
  ]).annotate({ identifier: "EFSTransitEncryption" }),
);

export type EFSTransitEncryption = typeof EFSTransitEncryption.Type;

export const FSxWindowsFileServerAuthorizationConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      credentialsParameter: Schema.String,
      domain: Schema.String,
    }).annotate({ identifier: "FSxWindowsFileServerAuthorizationConfig" }),
  );

export type FSxWindowsFileServerAuthorizationConfig =
  typeof FSxWindowsFileServerAuthorizationConfig.Type;

export const TaskManagedEBSVolumeTerminationPolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      deleteOnTermination: Schema.Boolean,
    }).annotate({ identifier: "TaskManagedEBSVolumeTerminationPolicy" }),
  );

export type TaskManagedEBSVolumeTerminationPolicy =
  typeof TaskManagedEBSVolumeTerminationPolicy.Type;

export const UpdateGatewayNetworkConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      inboundSecurityGroup: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "UpdateGatewayNetworkConfiguration" }),
  );

export type UpdateGatewayNetworkConfiguration =
  typeof UpdateGatewayNetworkConfiguration.Type;

export const VCpuCountRangeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    min: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
    max: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "VCpuCountRangeRequest" }),
);

export type VCpuCountRangeRequest = typeof VCpuCountRangeRequest.Type;

export const MemoryMiBRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    min: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
    max: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "MemoryMiBRequest" }),
);

export type MemoryMiBRequest = typeof MemoryMiBRequest.Type;

export const CpuManufacturer = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("intel"),
    Schema.Literal("amd"),
    Schema.Literal("amazon-web-services"),
  ]).annotate({ identifier: "CpuManufacturer" }),
);

export type CpuManufacturer = typeof CpuManufacturer.Type;

export const MemoryGiBPerVCpuRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    min: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    max: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "MemoryGiBPerVCpuRequest" }),
);

export type MemoryGiBPerVCpuRequest = typeof MemoryGiBPerVCpuRequest.Type;

export const ExcludedInstanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(30).annotate({
      expected: "a string with at most 30 code points",
    }),
    schemaPattern_2.annotate({ identifier: "ExcludedInstanceType" }),
  ),
);

export type ExcludedInstanceType = typeof ExcludedInstanceType.Type;

export const InstanceGeneration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("current"),
    Schema.Literal("previous"),
  ]).annotate({ identifier: "InstanceGeneration" }),
);

export type InstanceGeneration = typeof InstanceGeneration.Type;

export const BareMetal = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("included"),
    Schema.Literal("required"),
    Schema.Literal("excluded"),
  ]).annotate({ identifier: "BareMetal" }),
);

export type BareMetal = typeof BareMetal.Type;

export const BurstablePerformance = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("included"),
    Schema.Literal("required"),
    Schema.Literal("excluded"),
  ]).annotate({ identifier: "BurstablePerformance" }),
);

export type BurstablePerformance = typeof BurstablePerformance.Type;

export const NetworkInterfaceCountRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      min: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      max: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }).annotate({ identifier: "NetworkInterfaceCountRequest" }),
);

export type NetworkInterfaceCountRequest =
  typeof NetworkInterfaceCountRequest.Type;

export const LocalStorage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("included"),
    Schema.Literal("required"),
    Schema.Literal("excluded"),
  ]).annotate({ identifier: "LocalStorage" }),
);

export type LocalStorage = typeof LocalStorage.Type;

export const LocalStorageType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("hdd"), Schema.Literal("ssd")]).annotate({
    identifier: "LocalStorageType",
  }),
);

export type LocalStorageType = typeof LocalStorageType.Type;

export const TotalLocalStorageGBRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    min: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    max: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "TotalLocalStorageGBRequest" }),
);

export type TotalLocalStorageGBRequest = typeof TotalLocalStorageGBRequest.Type;

export const BaselineEbsBandwidthMbpsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      min: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      max: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }).annotate({ identifier: "BaselineEbsBandwidthMbpsRequest" }),
);

export type BaselineEbsBandwidthMbpsRequest =
  typeof BaselineEbsBandwidthMbpsRequest.Type;

export const AcceleratorType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("gpu"),
    Schema.Literal("fpga"),
    Schema.Literal("inference"),
  ]).annotate({ identifier: "AcceleratorType" }),
);

export type AcceleratorType = typeof AcceleratorType.Type;

export const AcceleratorCountRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    min: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    max: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "AcceleratorCountRequest" }),
);

export type AcceleratorCountRequest = typeof AcceleratorCountRequest.Type;

export const AcceleratorManufacturer = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("amazon-web-services"),
    Schema.Literal("amd"),
    Schema.Literal("nvidia"),
    Schema.Literal("xilinx"),
    Schema.Literal("habana"),
  ]).annotate({ identifier: "AcceleratorManufacturer" }),
);

export type AcceleratorManufacturer = typeof AcceleratorManufacturer.Type;

export const AcceleratorName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("a100"),
    Schema.Literal("inferentia"),
    Schema.Literal("k520"),
    Schema.Literal("k80"),
    Schema.Literal("m60"),
    Schema.Literal("radeon-pro-v520"),
    Schema.Literal("t4"),
    Schema.Literal("vu9p"),
    Schema.Literal("v100"),
    Schema.Literal("a10g"),
    Schema.Literal("h100"),
    Schema.Literal("t4g"),
  ]).annotate({ identifier: "AcceleratorName" }),
);

export type AcceleratorName = typeof AcceleratorName.Type;

export const AcceleratorTotalMemoryMiBRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      min: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      max: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }).annotate({ identifier: "AcceleratorTotalMemoryMiBRequest" }),
  );

export type AcceleratorTotalMemoryMiBRequest =
  typeof AcceleratorTotalMemoryMiBRequest.Type;

export const NetworkBandwidthGbpsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      min: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      max: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "NetworkBandwidthGbpsRequest" }),
);

export type NetworkBandwidthGbpsRequest =
  typeof NetworkBandwidthGbpsRequest.Type;

export const AllowedInstanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(30).annotate({
      expected: "a string with at most 30 code points",
    }),
    schemaPattern_2.annotate({ identifier: "AllowedInstanceType" }),
  ),
);

export type AllowedInstanceType = typeof AllowedInstanceType.Type;

export const CapacityReservationPreference = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("RESERVATIONS_ONLY"),
      Schema.Literal("RESERVATIONS_FIRST"),
      Schema.Literal("RESERVATIONS_EXCLUDED"),
    ]).annotate({ identifier: "CapacityReservationPreference" }),
);

export type CapacityReservationPreference =
  typeof CapacityReservationPreference.Type;

export const GatewayElbIpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ipv4"),
    Schema.Literal("dualstack"),
    Schema.Literal("dualstack-without-public-ipv4"),
  ]).annotate({ identifier: "GatewayElbIpAddressType" }),
);

export type GatewayElbIpAddressType = typeof GatewayElbIpAddressType.Type;

export const GatewayTestTrafficHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.String,
    values: Schema.Array(Schema.String),
  }).annotate({ identifier: "GatewayTestTrafficHeader" }),
);

export type GatewayTestTrafficHeader = typeof GatewayTestTrafficHeader.Type;

export const ThresholdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("COUNT"),
    Schema.Literal("BOUNDED_PERCENT"),
    Schema.Literal("UNBOUNDED_PERCENT"),
  ]).annotate({ identifier: "ThresholdType" }),
);

export type ThresholdType = typeof ThresholdType.Type;

export const ServiceConnectTlsCertificateAuthority =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      awsPcaAuthorityArn: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ServiceConnectTlsCertificateAuthority" }),
  );

export type ServiceConnectTlsCertificateAuthority =
  typeof ServiceConnectTlsCertificateAuthority.Type;

export const EBSResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("volume").annotate({ identifier: "EBSResourceType" }),
);

export type EBSResourceType = typeof EBSResourceType.Type;

export const InstanceHealthCheckType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CONTAINER_RUNTIME"),
    Schema.Literal("ACCELERATED_COMPUTE"),
    Schema.Literal("DAEMON"),
    Schema.Literal("AGENT_CONNECTIVITY"),
  ]).annotate({ identifier: "InstanceHealthCheckType" }),
);

export type InstanceHealthCheckType = typeof InstanceHealthCheckType.Type;

export const GatewayRouteLoadBalancerSecurityGroup =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      arn: Schema.optionalKey(Schema.String),
      ruleArns: Schema.optionalKey(Schema.Array(Schema.String)),
    }).annotate({ identifier: "GatewayRouteLoadBalancerSecurityGroup" }),
  );

export type GatewayRouteLoadBalancerSecurityGroup =
  typeof GatewayRouteLoadBalancerSecurityGroup.Type;

export const ManagedResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PROVISIONING"),
    Schema.Literal("ACTIVE"),
    Schema.Literal("DEPROVISIONING"),
    Schema.Literal("DELETED"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "ManagedResourceStatus" }),
);

export type ManagedResourceStatus = typeof ManagedResourceStatus.Type;

export const NvidiaMpsAllocation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    memory: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    maxComputePercent: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "NvidiaMpsAllocation" }),
);

export type NvidiaMpsAllocation = typeof NvidiaMpsAllocation.Type;

export const DeviceCgroupPermission = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("read"),
    Schema.Literal("write"),
    Schema.Literal("mknod"),
  ]).annotate({ identifier: "DeviceCgroupPermission" }),
);

export type DeviceCgroupPermission = typeof DeviceCgroupPermission.Type;

export const EFSAuthorizationConfigIAM = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
  ]).annotate({ identifier: "EFSAuthorizationConfigIAM" }),
);

export type EFSAuthorizationConfigIAM = typeof EFSAuthorizationConfigIAM.Type;

export const GatewayElbAccessLogS3Destination =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      bucket: Schema.String,
      prefix: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "GatewayElbAccessLogS3Destination" }),
  );

export type GatewayElbAccessLogS3Destination =
  typeof GatewayElbAccessLogS3Destination.Type;

export const GatewayConnectionAlbResources = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      acmCertificateArn: Schema.optionalKey(Schema.String),
      loadBalancerArn: Schema.optionalKey(Schema.String),
      loadBalancerSecurityGroupArns: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      listenerArn: Schema.optionalKey(Schema.String),
      listenerRuleArn: Schema.optionalKey(Schema.String),
      testListenerRuleArn: Schema.optionalKey(Schema.String),
      targetGroupArn: Schema.optionalKey(Schema.String),
      alternateTargetGroupArn: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "GatewayConnectionAlbResources" }),
);

export type GatewayConnectionAlbResources =
  typeof GatewayConnectionAlbResources.Type;

export const ServiceConnectTestTrafficHeaderMatchRules =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      exact: Schema.String,
    }).annotate({ identifier: "ServiceConnectTestTrafficHeaderMatchRules" }),
  );

export type ServiceConnectTestTrafficHeaderMatchRules =
  typeof ServiceConnectTestTrafficHeaderMatchRules.Type;

export const AssociateGatewayWithClusterResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      gatewayArn: Schema.optionalKey(Schema.String),
      clusterArn: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(GatewayClusterAssociationStatus),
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
    Schema.Struct({
      gateway: Schema.optionalKey(Schema.String),
      cluster: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(
        Schema.Array(GatewayClusterAssociationStatus).check(
          Schema.isMaxLength(3).annotate({
            expected: "a value with a length of at most 3",
          }),
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ListGatewayClusterAssociationsRequest =
  typeof ListGatewayClusterAssociationsRequest.Type;

export const GatewayClusterAssociationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      gatewayArn: Schema.optionalKey(Schema.String),
      clusterArn: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(GatewayClusterAssociationStatus),
    }).annotate({ identifier: "GatewayClusterAssociationSummary" }),
  );

export type GatewayClusterAssociationSummary =
  typeof GatewayClusterAssociationSummary.Type;

export const ContinueServiceDeploymentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      serviceDeploymentArn: Schema.String,
      hookId: Schema.String,
      action: Schema.optionalKey(DeploymentLifecycleHookAction),
    }),
  );

export type ContinueServiceDeploymentRequest =
  typeof ContinueServiceDeploymentRequest.Type;

export const DeploymentLifecycleHookTimeoutConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      timeoutInMinutes: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(20160).annotate({
            expected: "a value less than or equal to 20160",
          }),
        ),
      ),
      action: Schema.optionalKey(DeploymentLifecycleHookAction),
    }).annotate({ identifier: "DeploymentLifecycleHookTimeoutConfiguration" }),
  );

export type DeploymentLifecycleHookTimeoutConfiguration =
  typeof DeploymentLifecycleHookTimeoutConfiguration.Type;

export const PutClusterCapacityProvidersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      cluster: Schema.String,
      capacityProviders: Schema.Array(Schema.String),
      defaultCapacityProviderStrategy: Schema.Array(
        CapacityProviderStrategyItem,
      ),
    }),
  );

export type PutClusterCapacityProvidersRequest =
  typeof PutClusterCapacityProvidersRequest.Type;

export const CreateDaemonResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    daemonArn: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(DaemonStatus),
    createdAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    deploymentArn: Schema.optionalKey(Schema.String),
  }),
);

export type CreateDaemonResponse = typeof CreateDaemonResponse.Type;

export const DeleteDaemonResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    daemonArn: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(DaemonStatus),
    createdAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    updatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    deploymentArn: Schema.optionalKey(Schema.String),
  }),
);

export type DeleteDaemonResponse = typeof DeleteDaemonResponse.Type;

export const UpdateDaemonResponse = DeleteDaemonResponse;

export type UpdateDaemonResponse = typeof UpdateDaemonResponse.Type;

export const DaemonSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    daemonArn: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(DaemonStatus),
    createdAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    updatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "DaemonSummary" }),
);

export type DaemonSummary = typeof DaemonSummary.Type;

export const CreateGatewayResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    gatewayArn: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(GatewayStatus),
  }),
);

export type CreateGatewayResponse = typeof CreateGatewayResponse.Type;

export const DeleteGatewayResponse = CreateGatewayResponse;

export type DeleteGatewayResponse = typeof DeleteGatewayResponse.Type;

export const ListGatewaysRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    names: Schema.optionalKey(Schema.Array(Schema.String)),
    status: Schema.optionalKey(
      Schema.Array(GatewayStatus).check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListGatewaysRequest = typeof ListGatewaysRequest.Type;

export const UpdateGatewayResponse = CreateGatewayResponse;

export type UpdateGatewayResponse = typeof UpdateGatewayResponse.Type;

export const GatewaySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    gatewayArn: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(GatewayStatus),
    createdAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "GatewaySummary" }),
);

export type GatewaySummary = typeof GatewaySummary.Type;

export const DeleteAccountSettingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      name: SettingName,
      principalArn: Schema.optionalKey(Schema.String),
    }),
);

export type DeleteAccountSettingRequest =
  typeof DeleteAccountSettingRequest.Type;

export const ListAccountSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(SettingName),
    value: Schema.optionalKey(Schema.String),
    principalArn: Schema.optionalKey(Schema.String),
    effectiveSettings: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    nextToken: Schema.optionalKey(Schema.String),
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }),
);

export type ListAccountSettingsRequest = typeof ListAccountSettingsRequest.Type;

export const PutAccountSettingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: SettingName,
    value: Schema.String,
    principalArn: Schema.optionalKey(Schema.String),
  }),
);

export type PutAccountSettingRequest = typeof PutAccountSettingRequest.Type;

export const PutAccountSettingDefaultRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      name: SettingName,
      value: Schema.String,
    }),
);

export type PutAccountSettingDefaultRequest =
  typeof PutAccountSettingDefaultRequest.Type;

export const DescribeCapacityProvidersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      capacityProviders: Schema.optionalKey(Schema.Array(Schema.String)),
      cluster: Schema.optionalKey(Schema.String),
      include: Schema.optionalKey(Schema.Array(CapacityProviderField)),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeCapacityProvidersRequest =
  typeof DescribeCapacityProvidersRequest.Type;

export const DescribeClustersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clusters: Schema.optionalKey(Schema.Array(Schema.String)),
    include: Schema.optionalKey(Schema.Array(ClusterField)),
  }),
);

export type DescribeClustersRequest = typeof DescribeClustersRequest.Type;

export const DescribeContainerInstancesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      cluster: Schema.optionalKey(Schema.String),
      containerInstances: Schema.Array(Schema.String),
      include: Schema.optionalKey(Schema.Array(ContainerInstanceField)),
    }),
  );

export type DescribeContainerInstancesRequest =
  typeof DescribeContainerInstancesRequest.Type;

export const DescribeExpressGatewayServiceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      serviceArn: Schema.String,
      include: Schema.optionalKey(Schema.Array(ExpressGatewayServiceInclude)),
    }),
  );

export type DescribeExpressGatewayServiceRequest =
  typeof DescribeExpressGatewayServiceRequest.Type;

export const DescribeServicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cluster: Schema.optionalKey(Schema.String),
    services: Schema.Array(Schema.String),
    include: Schema.optionalKey(Schema.Array(ServiceField)),
  }),
);

export type DescribeServicesRequest = typeof DescribeServicesRequest.Type;

export const DescribeTaskDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      taskDefinition: Schema.String,
      include: Schema.optionalKey(Schema.Array(TaskDefinitionField)),
    }),
);

export type DescribeTaskDefinitionRequest =
  typeof DescribeTaskDefinitionRequest.Type;

export const DescribeTaskSetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cluster: Schema.String,
    service: Schema.String,
    taskSets: Schema.optionalKey(Schema.Array(Schema.String)),
    include: Schema.optionalKey(Schema.Array(TaskSetField)),
  }),
);

export type DescribeTaskSetsRequest = typeof DescribeTaskSetsRequest.Type;

export const DescribeTasksRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cluster: Schema.optionalKey(Schema.String),
    tasks: Schema.Array(Schema.String),
    include: Schema.optionalKey(Schema.Array(TaskField)),
  }),
);

export type DescribeTasksRequest = typeof DescribeTasksRequest.Type;

export const ExecuteCommandResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clusterArn: Schema.optionalKey(Schema.String),
    containerArn: Schema.optionalKey(Schema.String),
    containerName: Schema.optionalKey(Schema.String),
    interactive: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    session: Schema.optionalKey(Session),
    taskArn: Schema.optionalKey(Schema.String),
  }),
);

export type ExecuteCommandResponse = typeof ExecuteCommandResponse.Type;

export const GetTaskProtectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    protectedTasks: Schema.optionalKey(Schema.Array(ProtectedTask)),
    failures: Schema.optionalKey(Schema.Array(Failure)),
  }),
);

export type GetTaskProtectionResponse = typeof GetTaskProtectionResponse.Type;

export const UpdateTaskProtectionResponse = GetTaskProtectionResponse;

export type UpdateTaskProtectionResponse =
  typeof UpdateTaskProtectionResponse.Type;

export const ListAttributesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cluster: Schema.optionalKey(Schema.String),
    targetType: TargetType,
    attributeName: Schema.optionalKey(Schema.String),
    attributeValue: Schema.optionalKey(Schema.String),
    nextToken: Schema.optionalKey(Schema.String),
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }),
);

export type ListAttributesRequest = typeof ListAttributesRequest.Type;

export const Attribute = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.String,
    value: Schema.optionalKey(Schema.String),
    targetType: Schema.optionalKey(TargetType),
    targetId: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Attribute" }),
);

export type Attribute = typeof Attribute.Type;

export const ListContainerInstancesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      cluster: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      nextToken: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      status: Schema.optionalKey(ContainerInstanceStatus),
    }),
);

export type ListContainerInstancesRequest =
  typeof ListContainerInstancesRequest.Type;

export const UpdateContainerInstancesStateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      cluster: Schema.optionalKey(Schema.String),
      containerInstances: Schema.Array(Schema.String),
      status: ContainerInstanceStatus,
    }),
  );

export type UpdateContainerInstancesStateRequest =
  typeof UpdateContainerInstancesStateRequest.Type;

export const DaemonDeploymentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    daemonDeploymentArn: Schema.optionalKey(Schema.String),
    daemonArn: Schema.optionalKey(Schema.String),
    clusterArn: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(DaemonDeploymentStatus),
    statusReason: Schema.optionalKey(Schema.String),
    targetDaemonRevisionArn: Schema.optionalKey(Schema.String),
    createdAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    startedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    stoppedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    finishedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "DaemonDeploymentSummary" }),
);

export type DaemonDeploymentSummary = typeof DaemonDeploymentSummary.Type;

export const ListDaemonDeploymentsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      daemonArn: Schema.String,
      status: Schema.optionalKey(Schema.Array(DaemonDeploymentStatus)),
      createdAt: Schema.optionalKey(CreatedAt),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListDaemonDeploymentsRequest =
  typeof ListDaemonDeploymentsRequest.Type;

export const ListDaemonTaskDefinitionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      familyPrefix: Schema.optionalKey(Schema.String),
      family: Schema.optionalKey(Schema.String),
      revision: Schema.optionalKey(DaemonTaskDefinitionRevisionFilter),
      status: Schema.optionalKey(DaemonTaskDefinitionStatusFilter),
      sort: Schema.optionalKey(SortOrder),
      nextToken: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }),
  );

export type ListDaemonTaskDefinitionsRequest =
  typeof ListDaemonTaskDefinitionsRequest.Type;

export const ListGatewayRoutesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    gateway: Schema.optionalKey(Schema.String),
    cluster: Schema.optionalKey(Schema.String),
    service: Schema.optionalKey(Schema.String),
    serviceContainerPortName: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(
      Schema.Array(GatewayRouteStatus).check(
        Schema.isMaxLength(7).annotate({
          expected: "a value with a length of at most 7",
        }),
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListGatewayRoutesRequest = typeof ListGatewayRoutesRequest.Type;

export const GatewayRouteSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    gatewayRouteArn: Schema.optionalKey(Schema.String),
    gatewayArn: Schema.optionalKey(Schema.String),
    clusterArn: Schema.optionalKey(Schema.String),
    serviceArn: Schema.optionalKey(Schema.String),
    serviceContainerPortName: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(GatewayRouteStatus),
  }).annotate({ identifier: "GatewayRouteSummary" }),
);

export type GatewayRouteSummary = typeof GatewayRouteSummary.Type;

export const ListServiceDeploymentsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      service: Schema.String,
      cluster: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.Array(ServiceDeploymentStatus)),
      createdAt: Schema.optionalKey(CreatedAt),
      nextToken: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }),
);

export type ListServiceDeploymentsRequest =
  typeof ListServiceDeploymentsRequest.Type;

export const ServiceDeploymentBrief = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    serviceDeploymentArn: Schema.optionalKey(Schema.String),
    serviceArn: Schema.optionalKey(Schema.String),
    clusterArn: Schema.optionalKey(Schema.String),
    startedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    createdAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    finishedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    targetServiceRevisionArn: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(ServiceDeploymentStatus),
    statusReason: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ServiceDeploymentBrief" }),
);

export type ServiceDeploymentBrief = typeof ServiceDeploymentBrief.Type;

export const ListServicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cluster: Schema.optionalKey(Schema.String),
    nextToken: Schema.optionalKey(Schema.String),
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    launchType: Schema.optionalKey(LaunchType),
    schedulingStrategy: Schema.optionalKey(SchedulingStrategy),
    resourceManagementType: Schema.optionalKey(ResourceManagementType),
  }),
);

export type ListServicesRequest = typeof ListServicesRequest.Type;

export const ListTaskDefinitionFamiliesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      familyPrefix: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(TaskDefinitionFamilyStatus),
      nextToken: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }),
  );

export type ListTaskDefinitionFamiliesRequest =
  typeof ListTaskDefinitionFamiliesRequest.Type;

export const ListTaskDefinitionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    familyPrefix: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(TaskDefinitionStatus),
    sort: Schema.optionalKey(SortOrder),
    nextToken: Schema.optionalKey(Schema.String),
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }),
);

export type ListTaskDefinitionsRequest = typeof ListTaskDefinitionsRequest.Type;

export const ListTasksRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cluster: Schema.optionalKey(Schema.String),
    containerInstance: Schema.optionalKey(Schema.String),
    family: Schema.optionalKey(Schema.String),
    nextToken: Schema.optionalKey(Schema.String),
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    startedBy: Schema.optionalKey(Schema.String),
    serviceName: Schema.optionalKey(Schema.String),
    desiredStatus: Schema.optionalKey(DesiredStatus),
    launchType: Schema.optionalKey(LaunchType),
    daemonName: Schema.optionalKey(Schema.String),
  }),
);

export type ListTasksRequest = typeof ListTasksRequest.Type;

export const StopServiceDeploymentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      serviceDeploymentArn: Schema.String,
      stopType: Schema.optionalKey(StopServiceDeploymentStopType),
    }),
);

export type StopServiceDeploymentRequest =
  typeof StopServiceDeploymentRequest.Type;

export const SubmitAttachmentStateChangesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      cluster: Schema.optionalKey(Schema.String),
      attachments: Schema.Array(AttachmentStateChange),
    }),
  );

export type SubmitAttachmentStateChangesRequest =
  typeof SubmitAttachmentStateChangesRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: Schema.String,
    tagKeys: Schema.Array(TagKey),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    key: Schema.optionalKey(TagKey),
    value: Schema.optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ClusterSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(ClusterSettingName),
    value: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ClusterSetting" }),
);

export type ClusterSetting = typeof ClusterSetting.Type;

export const Attachment = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(Schema.String),
    type: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(Schema.String),
    details: Schema.optionalKey(Schema.Array(KeyValuePair)),
  }).annotate({ identifier: "Attachment" }),
);

export type Attachment = typeof Attachment.Type;

export const DaemonDeploymentConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      drainPercent: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      alarms: Schema.optionalKey(DaemonAlarmConfiguration),
      bakeTimeInMinutes: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }).annotate({ identifier: "DaemonDeploymentConfiguration" }),
);

export type DaemonDeploymentConfiguration =
  typeof DaemonDeploymentConfiguration.Type;

export const ExpressGatewayContainer = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    image: Schema.String,
    containerPort: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    awsLogsConfiguration: Schema.optionalKey(
      ExpressGatewayServiceAwsLogsConfiguration,
    ),
    repositoryCredentials: Schema.optionalKey(
      ExpressGatewayRepositoryCredentials,
    ),
    command: Schema.optionalKey(Schema.Array(Schema.String)),
    environment: Schema.optionalKey(
      Schema.Array(KeyValuePair).annotate({ format: "password" }),
    ),
    secrets: Schema.optionalKey(Schema.Array(Secret)),
  }).annotate({ identifier: "ExpressGatewayContainer" }),
);

export type ExpressGatewayContainer = typeof ExpressGatewayContainer.Type;

export const ExpressGatewayScalingTarget = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      minTaskCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      maxTaskCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      autoScalingMetric: Schema.optionalKey(ExpressGatewayServiceScalingMetric),
      autoScalingTargetValue: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }).annotate({ identifier: "ExpressGatewayScalingTarget" }),
);

export type ExpressGatewayScalingTarget =
  typeof ExpressGatewayScalingTarget.Type;

export const LoadBalancer = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    targetGroupArn: Schema.optionalKey(Schema.String),
    loadBalancerName: Schema.optionalKey(Schema.String),
    containerName: Schema.optionalKey(Schema.String),
    containerPort: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    advancedConfiguration: Schema.optionalKey(AdvancedConfiguration),
  }).annotate({ identifier: "LoadBalancer" }),
);

export type LoadBalancer = typeof LoadBalancer.Type;

export const PlacementConstraint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: Schema.optionalKey(PlacementConstraintType),
    expression: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "PlacementConstraint" }),
);

export type PlacementConstraint = typeof PlacementConstraint.Type;

export const PlacementStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: Schema.optionalKey(PlacementStrategyType),
    field: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "PlacementStrategy" }),
);

export type PlacementStrategy = typeof PlacementStrategy.Type;

export const DeploymentController = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: DeploymentControllerType,
  }).annotate({ identifier: "DeploymentController" }),
);

export type DeploymentController = typeof DeploymentController.Type;

export const VpcLatticeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    roleArn: Schema.String,
    targetGroupArn: Schema.String,
    portName: Schema.String,
    advancedConfiguration: Schema.optionalKey(VpcLatticeAdvancedConfiguration),
  }).annotate({ identifier: "VpcLatticeConfiguration" }),
);

export type VpcLatticeConfiguration = typeof VpcLatticeConfiguration.Type;

export const Scale = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    value: Schema.optionalKey(
      Schema.Number.annotate({ format: "double", default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    unit: Schema.optionalKey(ScaleUnit),
  }).annotate({ identifier: "Scale" }),
);

export type Scale = typeof Scale.Type;

export const Setting = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(SettingName),
    value: Schema.optionalKey(Schema.String),
    principalArn: Schema.optionalKey(Schema.String),
    type: Schema.optionalKey(SettingType),
  }).annotate({ identifier: "Setting" }),
);

export type Setting = typeof Setting.Type;

export const DaemonRevision = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    daemonRevisionArn: Schema.optionalKey(Schema.String),
    clusterArn: Schema.optionalKey(Schema.String),
    daemonArn: Schema.optionalKey(Schema.String),
    daemonTaskDefinitionArn: Schema.optionalKey(Schema.String),
    createdAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    containerImages: Schema.optionalKey(Schema.Array(DaemonContainerImage)),
    propagateTags: Schema.optionalKey(DaemonPropagateTags),
    enableECSManagedTags: Schema.optionalKey(Schema.Boolean),
    enableExecuteCommand: Schema.optionalKey(Schema.Boolean),
    critical: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "DaemonRevision" }),
);

export type DaemonRevision = typeof DaemonRevision.Type;

export const DaemonTaskDefinitionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      arn: Schema.optionalKey(Schema.String),
      registeredAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      registeredBy: Schema.optionalKey(Schema.String),
      deleteRequestedAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      status: Schema.optionalKey(DaemonTaskDefinitionStatus),
    }).annotate({ identifier: "DaemonTaskDefinitionSummary" }),
);

export type DaemonTaskDefinitionSummary =
  typeof DaemonTaskDefinitionSummary.Type;

export const GatewayConnectorFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    accessTypes: Schema.optionalKey(
      Schema.Array(AccessType).check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
  }).annotate({ identifier: "GatewayConnectorFilters" }),
);

export type GatewayConnectorFilters = typeof GatewayConnectorFilters.Type;

export const IngressPathSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    accessType: AccessType,
    endpoint: Schema.String,
  }).annotate({ identifier: "IngressPathSummary" }),
);

export type IngressPathSummary = typeof IngressPathSummary.Type;

export const PlatformDevice = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.String,
    type: PlatformDeviceType,
  }).annotate({ identifier: "PlatformDevice" }),
);

export type PlatformDevice = typeof PlatformDevice.Type;

export const DaemonVolume = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(Schema.String),
    host: Schema.optionalKey(HostVolumeProperties),
  }).annotate({ identifier: "DaemonVolume" }),
);

export type DaemonVolume = typeof DaemonVolume.Type;

export const TaskDefinitionPlacementConstraint =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      type: Schema.optionalKey(TaskDefinitionPlacementConstraintType),
      expression: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "TaskDefinitionPlacementConstraint" }),
  );

export type TaskDefinitionPlacementConstraint =
  typeof TaskDefinitionPlacementConstraint.Type;

export const ProxyConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: Schema.optionalKey(ProxyConfigurationType),
    containerName: Schema.String,
    properties: Schema.optionalKey(Schema.Array(KeyValuePair)),
  }).annotate({ identifier: "ProxyConfiguration" }),
);

export type ProxyConfiguration = typeof ProxyConfiguration.Type;

export const RuntimePlatform = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cpuArchitecture: Schema.optionalKey(CPUArchitecture),
    operatingSystemFamily: Schema.optionalKey(OSFamily),
  }).annotate({ identifier: "RuntimePlatform" }),
);

export type RuntimePlatform = typeof RuntimePlatform.Type;

export const NetworkBinding = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    bindIP: Schema.optionalKey(Schema.String),
    containerPort: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    hostPort: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    protocol: Schema.optionalKey(TransportProtocol),
    containerPortRange: Schema.optionalKey(Schema.String),
    hostPortRange: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "NetworkBinding" }),
);

export type NetworkBinding = typeof NetworkBinding.Type;

export const ManagedAgentStateChange = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    containerName: Schema.String,
    managedAgentName: ManagedAgentName,
    status: Schema.String,
    reason: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ManagedAgentStateChange" }),
);

export type ManagedAgentStateChange = typeof ManagedAgentStateChange.Type;

export const ManagedAgent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    lastStartedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    name: Schema.optionalKey(ManagedAgentName),
    reason: Schema.optionalKey(Schema.String),
    lastStatus: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ManagedAgent" }),
);

export type ManagedAgent = typeof ManagedAgent.Type;

export const ManagedScaling = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    status: Schema.optionalKey(ManagedScalingStatus),
    targetCapacity: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    minimumScalingStepSize: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    maximumScalingStepSize: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    instanceWarmupPeriod: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
  }).annotate({ identifier: "ManagedScaling" }),
);

export type ManagedScaling = typeof ManagedScaling.Type;

export const AutoRepairConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    actionsStatus: Schema.optionalKey(AutoRepairActionsStatus),
  }).annotate({ identifier: "AutoRepairConfiguration" }),
);

export type AutoRepairConfiguration = typeof AutoRepairConfiguration.Type;

export const ExecuteCommandConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      kmsKeyId: Schema.optionalKey(Schema.String),
      logging: Schema.optionalKey(ExecuteCommandLogging),
      logConfiguration: Schema.optionalKey(ExecuteCommandLogConfiguration),
    }).annotate({ identifier: "ExecuteCommandConfiguration" }),
);

export type ExecuteCommandConfiguration =
  typeof ExecuteCommandConfiguration.Type;

export const ExpressGatewayServiceStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      statusCode: Schema.optionalKey(ExpressGatewayServiceStatusCode),
      statusReason: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ExpressGatewayServiceStatus" }),
);

export type ExpressGatewayServiceStatus =
  typeof ExpressGatewayServiceStatus.Type;

export const DeploymentEarlySuccessCriteria = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      enable: Schema.Boolean.annotate({ default: false }),
      healthyPercent: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      sourceServiceRevisionCleanup: Schema.optionalKey(ServiceRevisionCleanup),
    }).annotate({ identifier: "DeploymentEarlySuccessCriteria" }),
);

export type DeploymentEarlySuccessCriteria =
  typeof DeploymentEarlySuccessCriteria.Type;

export const AwsVpcConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    subnets: Schema.Array(Schema.String),
    securityGroups: Schema.optionalKey(Schema.Array(Schema.String)),
    assignPublicIp: Schema.optionalKey(AssignPublicIp),
  }).annotate({ identifier: "AwsVpcConfiguration" }),
);

export type AwsVpcConfiguration = typeof AwsVpcConfiguration.Type;

export const LogConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logDriver: LogDriver,
    options: Schema.optionalKey(LogConfigurationOptionsMap),
    secretOptions: Schema.optionalKey(Schema.Array(Secret)),
  }).annotate({ identifier: "LogConfiguration" }),
);

export type LogConfiguration = typeof LogConfiguration.Type;

export const ServiceConnectAccessLogConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      format: ServiceConnectAccessLoggingFormat,
      includeQueryParameters: Schema.optionalKey(
        ServiceConnectIncludeQueryParameters,
      ),
    }).annotate({ identifier: "ServiceConnectAccessLogConfiguration" }),
  );

export type ServiceConnectAccessLogConfiguration =
  typeof ServiceConnectAccessLogConfiguration.Type;

export const ServiceConnectContainerConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union(
      [
        Schema.Struct({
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
    Schema.Struct({
      healthCheckProtocol: Schema.optionalKey(
        GatewayConnectorHealthCheckProtocol,
      ),
      healthCheckPort: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      healthCheckPath: Schema.optionalKey(Schema.String),
      healthCheckTimeoutSeconds: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      healthCheckIntervalSeconds: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      healthyThresholdCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      unhealthyThresholdCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      matcher: Schema.optionalKey(GatewayConnectorHealthCheckMatcher),
    }).annotate({ identifier: "GatewayConnectorHealthCheck" }),
);

export type GatewayConnectorHealthCheck =
  typeof GatewayConnectorHealthCheck.Type;

export const MetricConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    metricNames: Schema.Array(MetricName).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
    resolutionSeconds: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(20).annotate({
        expected: "a value greater than or equal to 20",
      }),
      Schema.isLessThanOrEqualTo(60).annotate({
        expected: "a value less than or equal to 60",
      }),
    ),
  }).annotate({ identifier: "MetricConfiguration" }),
);

export type MetricConfiguration = typeof MetricConfiguration.Type;

export const GpuDevice = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    gpuId: Schema.optionalKey(Schema.String),
    sharingMode: Schema.optionalKey(GpuSharingMode),
    totalMemoryInMiB: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    remainingMemoryInMiB: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    containerCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "GpuDevice" }),
);

export type GpuDevice = typeof GpuDevice.Type;

export const DaemonRevisionDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arn: Schema.optionalKey(Schema.String),
    capacityProviders: Schema.optionalKey(Schema.Array(DaemonCapacityProvider)),
    totalRunningCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    totalWithoutDaemonCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "DaemonRevisionDetail" }),
);

export type DaemonRevisionDetail = typeof DaemonRevisionDetail.Type;

export const DaemonDeploymentRevisionDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      arn: Schema.optionalKey(Schema.String),
      capacityProviders: Schema.optionalKey(
        Schema.Array(DaemonDeploymentCapacityProvider),
      ),
      totalRunningInstanceCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      totalWithoutDaemonInstanceCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      totalDrainingInstanceCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }).annotate({ identifier: "DaemonDeploymentRevisionDetail" }),
);

export type DaemonDeploymentRevisionDetail =
  typeof DaemonDeploymentRevisionDetail.Type;

export const DaemonCircuitBreaker = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    failureCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    status: Schema.optionalKey(DaemonDeploymentRollbackMonitorsStatus),
    threshold: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "DaemonCircuitBreaker" }),
);

export type DaemonCircuitBreaker = typeof DaemonCircuitBreaker.Type;

export const DaemonDeploymentAlarms = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    status: Schema.optionalKey(DaemonDeploymentRollbackMonitorsStatus),
    alarmNames: Schema.optionalKey(Schema.Array(Schema.String)),
    triggeredAlarmNames: Schema.optionalKey(Schema.Array(Schema.String)),
  }).annotate({ identifier: "DaemonDeploymentAlarms" }),
);

export type DaemonDeploymentAlarms = typeof DaemonDeploymentAlarms.Type;

export const GatewayResourceFailure = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arn: Schema.optionalKey(Schema.String),
    errors: Schema.optionalKey(
      Schema.Array(GatewayOperationError).check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
  }).annotate({ identifier: "GatewayResourceFailure" }),
);

export type GatewayResourceFailure = typeof GatewayResourceFailure.Type;

export const GatewayInfrastructureResources = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union(
      [
        Schema.Struct({
          hostSharedAlb: Schema.Array(ElbGatewayResources).check(
            Schema.isMaxLength(20).annotate({
              expected: "a value with a length of at most 20",
            }),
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
    Schema.Struct({
      hookId: Schema.optionalKey(Schema.String),
      targetType: Schema.optionalKey(DeploymentLifecycleHookTargetType),
      targetArn: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(DeploymentLifecycleHookStatus),
      expiresAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      timeoutAction: Schema.optionalKey(DeploymentLifecycleHookAction),
    }).annotate({ identifier: "DeploymentLifecycleHookDetail" }),
);

export type DeploymentLifecycleHookDetail =
  typeof DeploymentLifecycleHookDetail.Type;

export const ServiceDeploymentCircuitBreaker = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      status: Schema.optionalKey(ServiceDeploymentRollbackMonitorsStatus),
      failureCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      threshold: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }).annotate({ identifier: "ServiceDeploymentCircuitBreaker" }),
);

export type ServiceDeploymentCircuitBreaker =
  typeof ServiceDeploymentCircuitBreaker.Type;

export const ServiceDeploymentAlarms = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    status: Schema.optionalKey(ServiceDeploymentRollbackMonitorsStatus),
    alarmNames: Schema.optionalKey(Schema.Array(Schema.String)),
    triggeredAlarmNames: Schema.optionalKey(Schema.Array(Schema.String)),
  }).annotate({ identifier: "ServiceDeploymentAlarms" }),
);

export type ServiceDeploymentAlarms = typeof ServiceDeploymentAlarms.Type;

export const ResolvedConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    loadBalancers: Schema.optionalKey(
      Schema.Array(ServiceRevisionLoadBalancer),
    ),
    vpcLatticeConfigurations: Schema.optionalKey(
      Schema.Array(ServiceRevisionVpcLatticeConfiguration),
    ),
  }).annotate({ identifier: "ResolvedConfiguration" }),
);

export type ResolvedConfiguration = typeof ResolvedConfiguration.Type;

export const ServiceRevisionOverrides = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    runtimePlatform: Schema.optionalKey(RuntimePlatformOverride),
  }).annotate({ identifier: "ServiceRevisionOverrides" }),
);

export type ServiceRevisionOverrides = typeof ServiceRevisionOverrides.Type;

export const EnvironmentFile = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    value: Schema.String,
    type: EnvironmentFileType,
  }).annotate({ identifier: "EnvironmentFile" }),
);

export type EnvironmentFile = typeof EnvironmentFile.Type;

export const FirelensConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: FirelensConfigurationType,
    options: Schema.optionalKey(FirelensConfigurationOptionsMap),
  }).annotate({ identifier: "FirelensConfiguration" }),
);

export type FirelensConfiguration = typeof FirelensConfiguration.Type;

export const Ulimit = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: UlimitName,
    softLimit: Schema.Number.annotate({ format: "int32", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
    hardLimit: Schema.Number.annotate({ format: "int32", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  }).annotate({ identifier: "Ulimit" }),
);

export type Ulimit = typeof Ulimit.Type;

export const ContainerDependency = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    containerName: Schema.String,
    condition: ContainerCondition,
  }).annotate({ identifier: "ContainerDependency" }),
);

export type ContainerDependency = typeof ContainerDependency.Type;

export const PortMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    containerPort: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    hostPort: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    protocol: Schema.optionalKey(TransportProtocol),
    name: Schema.optionalKey(Schema.String),
    appProtocol: Schema.optionalKey(ApplicationProtocol),
    containerPortRange: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "PortMapping" }),
);

export type PortMapping = typeof PortMapping.Type;

export const DockerVolumeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    scope: Schema.optionalKey(Scope),
    autoprovision: Schema.optionalKey(Schema.Boolean),
    driver: Schema.optionalKey(Schema.String),
    driverOpts: Schema.optionalKey(StringMap),
    labels: Schema.optionalKey(StringMap),
  }).annotate({ identifier: "DockerVolumeConfiguration" }),
);

export type DockerVolumeConfiguration = typeof DockerVolumeConfiguration.Type;

export const FSxWindowsFileServerVolumeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      fileSystemId: Schema.String,
      rootDirectory: Schema.String,
      authorizationConfig: FSxWindowsFileServerAuthorizationConfig,
    }).annotate({ identifier: "FSxWindowsFileServerVolumeConfiguration" }),
  );

export type FSxWindowsFileServerVolumeConfiguration =
  typeof FSxWindowsFileServerVolumeConfiguration.Type;

export const InstanceRequirementsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      vCpuCount: VCpuCountRangeRequest,
      memoryMiB: MemoryMiBRequest,
      cpuManufacturers: Schema.optionalKey(Schema.Array(CpuManufacturer)),
      memoryGiBPerVCpu: Schema.optionalKey(MemoryGiBPerVCpuRequest),
      excludedInstanceTypes: Schema.optionalKey(
        Schema.Array(ExcludedInstanceType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(400).annotate({
            expected: "a value with a length of at most 400",
          }),
        ),
      ),
      instanceGenerations: Schema.optionalKey(Schema.Array(InstanceGeneration)),
      spotMaxPricePercentageOverLowestPrice: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      onDemandMaxPricePercentageOverLowestPrice: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      bareMetal: Schema.optionalKey(BareMetal),
      burstablePerformance: Schema.optionalKey(BurstablePerformance),
      requireHibernateSupport: Schema.optionalKey(Schema.Boolean),
      networkInterfaceCount: Schema.optionalKey(NetworkInterfaceCountRequest),
      localStorage: Schema.optionalKey(LocalStorage),
      localStorageTypes: Schema.optionalKey(Schema.Array(LocalStorageType)),
      totalLocalStorageGB: Schema.optionalKey(TotalLocalStorageGBRequest),
      baselineEbsBandwidthMbps: Schema.optionalKey(
        BaselineEbsBandwidthMbpsRequest,
      ),
      acceleratorTypes: Schema.optionalKey(Schema.Array(AcceleratorType)),
      acceleratorCount: Schema.optionalKey(AcceleratorCountRequest),
      acceleratorManufacturers: Schema.optionalKey(
        Schema.Array(AcceleratorManufacturer),
      ),
      acceleratorNames: Schema.optionalKey(Schema.Array(AcceleratorName)),
      acceleratorTotalMemoryMiB: Schema.optionalKey(
        AcceleratorTotalMemoryMiBRequest,
      ),
      networkBandwidthGbps: Schema.optionalKey(NetworkBandwidthGbpsRequest),
      allowedInstanceTypes: Schema.optionalKey(
        Schema.Array(AllowedInstanceType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(400).annotate({
            expected: "a value with a length of at most 400",
          }),
        ),
      ),
      maxSpotPriceAsPercentageOfOptimalOnDemandPrice: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }).annotate({ identifier: "InstanceRequirementsRequest" }),
);

export type InstanceRequirementsRequest =
  typeof InstanceRequirementsRequest.Type;

export const CapacityReservationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    reservationGroupArn: Schema.optionalKey(Schema.String),
    reservationPreference: Schema.optionalKey(CapacityReservationPreference),
  }).annotate({ identifier: "CapacityReservationRequest" }),
);

export type CapacityReservationRequest = typeof CapacityReservationRequest.Type;

export const GatewayElbNetworkConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      inboundSecurityGroup: Schema.optionalKey(Schema.String),
      subnets: Schema.optionalKey(Schema.Array(Schema.String)),
      ipAddressType: Schema.optionalKey(GatewayElbIpAddressType),
    }).annotate({ identifier: "GatewayElbNetworkConfiguration" }),
);

export type GatewayElbNetworkConfiguration =
  typeof GatewayElbNetworkConfiguration.Type;

export const GatewayAlbTestTrafficRules = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    header: Schema.optionalKey(GatewayTestTrafficHeader),
  }).annotate({ identifier: "GatewayAlbTestTrafficRules" }),
);

export type GatewayAlbTestTrafficRules = typeof GatewayAlbTestTrafficRules.Type;

export const ThresholdConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: ThresholdType,
    value: Schema.Number.annotate({ format: "int32", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  }).annotate({ identifier: "ThresholdConfiguration" }),
);

export type ThresholdConfiguration = typeof ThresholdConfiguration.Type;

export const ServiceConnectTlsConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      issuerCertificateAuthority: ServiceConnectTlsCertificateAuthority,
      kmsKey: Schema.optionalKey(Schema.String),
      roleArn: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ServiceConnectTlsConfiguration" }),
);

export type ServiceConnectTlsConfiguration =
  typeof ServiceConnectTlsConfiguration.Type;

export const InstanceHealthCheckResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: Schema.optionalKey(InstanceHealthCheckType),
    status: Schema.optionalKey(InstanceHealthCheckState),
    statusReason: Schema.optionalKey(Schema.String),
    lastUpdated: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    lastStatusChange: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "InstanceHealthCheckResult" }),
);

export type InstanceHealthCheckResult = typeof InstanceHealthCheckResult.Type;

export const GatewayRouteAlbResources = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    acmCertificateArn: Schema.optionalKey(Schema.String),
    loadBalancerArn: Schema.optionalKey(Schema.String),
    listenerArn: Schema.optionalKey(Schema.String),
    listenerRuleArn: Schema.optionalKey(Schema.String),
    testListenerRuleArns: Schema.optionalKey(Schema.Array(Schema.String)),
    loadBalancerSecurityGroups: Schema.optionalKey(
      Schema.Array(GatewayRouteLoadBalancerSecurityGroup),
    ),
    serviceSecurityGroupArn: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "GatewayRouteAlbResources" }),
);

export type GatewayRouteAlbResources = typeof GatewayRouteAlbResources.Type;

export const ManagedMetricAlarm = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arn: Schema.optionalKey(Schema.String),
    status: ManagedResourceStatus,
    statusReason: Schema.optionalKey(Schema.String),
    updatedAt: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "ManagedMetricAlarm" }),
);

export type ManagedMetricAlarm = typeof ManagedMetricAlarm.Type;

export const ManagedSecurityGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arn: Schema.optionalKey(Schema.String),
    status: ManagedResourceStatus,
    statusReason: Schema.optionalKey(Schema.String),
    updatedAt: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "ManagedSecurityGroup" }),
);

export type ManagedSecurityGroup = typeof ManagedSecurityGroup.Type;

export const ManagedLogGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arn: Schema.optionalKey(Schema.String),
    status: ManagedResourceStatus,
    statusReason: Schema.optionalKey(Schema.String),
    updatedAt: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    logGroupName: Schema.String,
  }).annotate({ identifier: "ManagedLogGroup" }),
);

export type ManagedLogGroup = typeof ManagedLogGroup.Type;

export const ManagedLoadBalancer = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arn: Schema.optionalKey(Schema.String),
    status: ManagedResourceStatus,
    statusReason: Schema.optionalKey(Schema.String),
    updatedAt: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    scheme: Schema.String,
    subnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
    securityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
  }).annotate({ identifier: "ManagedLoadBalancer" }),
);

export type ManagedLoadBalancer = typeof ManagedLoadBalancer.Type;

export const ManagedCertificate = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arn: Schema.optionalKey(Schema.String),
    status: ManagedResourceStatus,
    statusReason: Schema.optionalKey(Schema.String),
    updatedAt: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    domainName: Schema.String,
  }).annotate({ identifier: "ManagedCertificate" }),
);

export type ManagedCertificate = typeof ManagedCertificate.Type;

export const ManagedListener = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arn: Schema.optionalKey(Schema.String),
    status: ManagedResourceStatus,
    statusReason: Schema.optionalKey(Schema.String),
    updatedAt: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "ManagedListener" }),
);

export type ManagedListener = typeof ManagedListener.Type;

export const ManagedListenerRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arn: Schema.optionalKey(Schema.String),
    status: ManagedResourceStatus,
    statusReason: Schema.optionalKey(Schema.String),
    updatedAt: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "ManagedListenerRule" }),
);

export type ManagedListenerRule = typeof ManagedListenerRule.Type;

export const ManagedTargetGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arn: Schema.optionalKey(Schema.String),
    status: ManagedResourceStatus,
    statusReason: Schema.optionalKey(Schema.String),
    updatedAt: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    healthCheckPath: Schema.String,
    healthCheckPort: Schema.Number.annotate({
      format: "int32",
      default: 0,
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
    port: Schema.Number.annotate({ format: "int32", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  }).annotate({ identifier: "ManagedTargetGroup" }),
);

export type ManagedTargetGroup = typeof ManagedTargetGroup.Type;

export const ManagedScalableTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arn: Schema.optionalKey(Schema.String),
    status: ManagedResourceStatus,
    statusReason: Schema.optionalKey(Schema.String),
    updatedAt: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    minCapacity: Schema.Number.annotate({ format: "int32", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
    maxCapacity: Schema.Number.annotate({ format: "int32", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  }).annotate({ identifier: "ManagedScalableTarget" }),
);

export type ManagedScalableTarget = typeof ManagedScalableTarget.Type;

export const ManagedApplicationAutoScalingPolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      arn: Schema.optionalKey(Schema.String),
      status: ManagedResourceStatus,
      statusReason: Schema.optionalKey(Schema.String),
      updatedAt: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      policyType: Schema.String,
      targetValue: Schema.Number.annotate({
        format: "double",
        default: 0,
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
      metric: Schema.String,
    }).annotate({ identifier: "ManagedApplicationAutoScalingPolicy" }),
  );

export type ManagedApplicationAutoScalingPolicy =
  typeof ManagedApplicationAutoScalingPolicy.Type;

export const SharingStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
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
  Schema.Struct({
    hostPath: Schema.String,
    containerPath: Schema.optionalKey(Schema.String),
    permissions: Schema.optionalKey(Schema.Array(DeviceCgroupPermission)),
  }).annotate({ identifier: "Device" }),
);

export type Device = typeof Device.Type;

export const EFSAuthorizationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    accessPointId: Schema.optionalKey(Schema.String),
    iam: Schema.optionalKey(EFSAuthorizationConfigIAM),
  }).annotate({ identifier: "EFSAuthorizationConfig" }),
);

export type EFSAuthorizationConfig = typeof EFSAuthorizationConfig.Type;

export const GatewayElbAccessLogDestination = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union(
      [
        Schema.Struct({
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
  Schema.Union(
    [
      Schema.Struct({
        hostSharedAlb: Schema.Array(GatewayConnectionAlbResources).check(
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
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
    Schema.Struct({
      name: Schema.String,
      value: Schema.optionalKey(ServiceConnectTestTrafficHeaderMatchRules),
    }).annotate({ identifier: "ServiceConnectTestTrafficHeaderRules" }),
  );

export type ServiceConnectTestTrafficHeaderRules =
  typeof ServiceConnectTestTrafficHeaderRules.Type;

export const ListGatewayClusterAssociationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      gatewayClusterAssociations: Schema.optionalKey(
        Schema.Array(GatewayClusterAssociationSummary),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ListGatewayClusterAssociationsResponse =
  typeof ListGatewayClusterAssociationsResponse.Type;

export const DeploymentLifecycleHook = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    targetType: Schema.optionalKey(DeploymentLifecycleHookTargetType),
    hookTargetArn: Schema.optionalKey(Schema.String),
    roleArn: Schema.optionalKey(Schema.String),
    lifecycleStages: Schema.optionalKey(
      Schema.Array(DeploymentLifecycleHookStage),
    ),
    hookDetails: Schema.optionalKey(
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
    timeoutConfiguration: Schema.optionalKey(
      DeploymentLifecycleHookTimeoutConfiguration,
    ),
  }).annotate({ identifier: "DeploymentLifecycleHook" }),
);

export type DeploymentLifecycleHook = typeof DeploymentLifecycleHook.Type;

export const ListDaemonsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    daemonSummariesList: Schema.optionalKey(Schema.Array(DaemonSummary)),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListDaemonsResponse = typeof ListDaemonsResponse.Type;

export const ListGatewaysResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    gateways: Schema.optionalKey(Schema.Array(GatewaySummary)),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListGatewaysResponse = typeof ListGatewaysResponse.Type;

export const DeleteAttributesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cluster: Schema.optionalKey(Schema.String),
    attributes: Schema.Array(Attribute),
  }),
);

export type DeleteAttributesRequest = typeof DeleteAttributesRequest.Type;

export const DeleteAttributesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    attributes: Schema.optionalKey(Schema.Array(Attribute)),
  }),
);

export type DeleteAttributesResponse = typeof DeleteAttributesResponse.Type;

export const ListAttributesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    attributes: Schema.optionalKey(Schema.Array(Attribute)),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListAttributesResponse = typeof ListAttributesResponse.Type;

export const PutAttributesRequest = DeleteAttributesRequest;

export type PutAttributesRequest = typeof PutAttributesRequest.Type;

export const PutAttributesResponse = DeleteAttributesResponse;

export type PutAttributesResponse = typeof PutAttributesResponse.Type;

export const ListDaemonDeploymentsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      nextToken: Schema.optionalKey(Schema.String),
      daemonDeployments: Schema.optionalKey(
        Schema.Array(DaemonDeploymentSummary),
      ),
    }),
);

export type ListDaemonDeploymentsResponse =
  typeof ListDaemonDeploymentsResponse.Type;

export const ListGatewayRoutesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    gatewayRoutes: Schema.optionalKey(Schema.Array(GatewayRouteSummary)),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListGatewayRoutesResponse = typeof ListGatewayRoutesResponse.Type;

export const ListServiceDeploymentsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      serviceDeployments: Schema.optionalKey(
        Schema.Array(ServiceDeploymentBrief),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListServiceDeploymentsResponse =
  typeof ListServiceDeploymentsResponse.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: Schema.String,
    tags: Schema.Array(Tag).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const EBSTagSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceType: EBSResourceType,
    tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    propagateTags: Schema.optionalKey(PropagateTags),
  }).annotate({ identifier: "EBSTagSpecification" }),
);

export type EBSTagSpecification = typeof EBSTagSpecification.Type;

export const UpdateClusterSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      cluster: Schema.String,
      settings: Schema.Array(ClusterSetting),
    }),
);

export type UpdateClusterSettingsRequest =
  typeof UpdateClusterSettingsRequest.Type;

export const CreateDaemonRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    daemonName: Schema.String,
    clusterArn: Schema.optionalKey(Schema.String),
    daemonTaskDefinitionArn: Schema.String,
    capacityProviderArns: Schema.Array(Schema.String),
    deploymentConfiguration: Schema.optionalKey(DaemonDeploymentConfiguration),
    tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    propagateTags: Schema.optionalKey(DaemonPropagateTags),
    enableECSManagedTags: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    enableExecuteCommand: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    clientToken: Schema.optionalKey(Schema.String),
    critical: Schema.optionalKey(Schema.Boolean),
  }),
);

export type CreateDaemonRequest = typeof CreateDaemonRequest.Type;

export const UpdateDaemonRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    daemonArn: Schema.String,
    daemonTaskDefinitionArn: Schema.String,
    capacityProviderArns: Schema.Array(Schema.String),
    deploymentConfiguration: Schema.optionalKey(DaemonDeploymentConfiguration),
    propagateTags: Schema.optionalKey(DaemonPropagateTags),
    enableECSManagedTags: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    enableExecuteCommand: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    critical: Schema.optionalKey(Schema.Boolean),
  }),
);

export type UpdateDaemonRequest = typeof UpdateDaemonRequest.Type;

export const CreateExpressGatewayServiceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      executionRoleArn: Schema.optionalKey(Schema.String),
      infrastructureRoleArn: Schema.String,
      serviceName: Schema.optionalKey(Schema.String),
      cluster: Schema.optionalKey(Schema.String),
      healthCheckPath: Schema.optionalKey(Schema.String),
      primaryContainer: Schema.optionalKey(ExpressGatewayContainer),
      taskRoleArn: Schema.optionalKey(Schema.String),
      networkConfiguration: Schema.optionalKey(
        ExpressGatewayServiceNetworkConfiguration,
      ),
      cpu: Schema.optionalKey(Schema.String),
      memory: Schema.optionalKey(Schema.String),
      cpuArchitecture: Schema.optionalKey(ExpressCpuArchitecture),
      scalingTarget: Schema.optionalKey(ExpressGatewayScalingTarget),
      tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      taskDefinitionArn: Schema.optionalKey(Schema.String),
    }),
  );

export type CreateExpressGatewayServiceRequest =
  typeof CreateExpressGatewayServiceRequest.Type;

export const UpdateExpressGatewayServiceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      serviceArn: Schema.String,
      executionRoleArn: Schema.optionalKey(Schema.String),
      healthCheckPath: Schema.optionalKey(Schema.String),
      primaryContainer: Schema.optionalKey(ExpressGatewayContainer),
      taskRoleArn: Schema.optionalKey(Schema.String),
      networkConfiguration: Schema.optionalKey(
        ExpressGatewayServiceNetworkConfiguration,
      ),
      cpu: Schema.optionalKey(Schema.String),
      memory: Schema.optionalKey(Schema.String),
      cpuArchitecture: Schema.optionalKey(ExpressCpuArchitecture),
      scalingTarget: Schema.optionalKey(ExpressGatewayScalingTarget),
      taskDefinitionArn: Schema.optionalKey(Schema.String),
    }),
  );

export type UpdateExpressGatewayServiceRequest =
  typeof UpdateExpressGatewayServiceRequest.Type;

export const UpdateTaskSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cluster: Schema.String,
    service: Schema.String,
    taskSet: Schema.String,
    scale: Scale,
  }),
);

export type UpdateTaskSetRequest = typeof UpdateTaskSetRequest.Type;

export const DeleteAccountSettingResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      setting: Schema.optionalKey(Setting),
    }),
);

export type DeleteAccountSettingResponse =
  typeof DeleteAccountSettingResponse.Type;

export const ListAccountSettingsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      settings: Schema.optionalKey(Schema.Array(Setting)),
      nextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      daemonRevisions: Schema.optionalKey(Schema.Array(DaemonRevision)),
      failures: Schema.optionalKey(Schema.Array(Failure)),
    }),
);

export type DescribeDaemonRevisionsResponse =
  typeof DescribeDaemonRevisionsResponse.Type;

export const ListDaemonTaskDefinitionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      daemonTaskDefinitions: Schema.optionalKey(
        Schema.Array(DaemonTaskDefinitionSummary),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ListDaemonTaskDefinitionsResponse =
  typeof ListDaemonTaskDefinitionsResponse.Type;

export const ExpressGatewayServiceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      serviceRevisionArn: Schema.optionalKey(Schema.String),
      executionRoleArn: Schema.optionalKey(Schema.String),
      taskRoleArn: Schema.optionalKey(Schema.String),
      taskDefinitionArn: Schema.optionalKey(Schema.String),
      cpu: Schema.optionalKey(Schema.String),
      memory: Schema.optionalKey(Schema.String),
      cpuArchitecture: Schema.optionalKey(ExpressCpuArchitecture),
      networkConfiguration: Schema.optionalKey(
        ExpressGatewayServiceNetworkConfiguration,
      ),
      healthCheckPath: Schema.optionalKey(Schema.String),
      primaryContainer: Schema.optionalKey(ExpressGatewayContainer),
      scalingTarget: Schema.optionalKey(ExpressGatewayScalingTarget),
      ingressPaths: Schema.optionalKey(Schema.Array(IngressPathSummary)),
      createdAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "ExpressGatewayServiceConfiguration" }),
  );

export type ExpressGatewayServiceConfiguration =
  typeof ExpressGatewayServiceConfiguration.Type;

export const RegisterContainerInstanceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      cluster: Schema.optionalKey(Schema.String),
      instanceIdentityDocument: Schema.optionalKey(Schema.String),
      instanceIdentityDocumentSignature: Schema.optionalKey(Schema.String),
      totalResources: Schema.optionalKey(Schema.Array(Resource)),
      versionInfo: Schema.optionalKey(VersionInfo),
      containerInstanceArn: Schema.optionalKey(Schema.String),
      attributes: Schema.optionalKey(Schema.Array(Attribute)),
      platformDevices: Schema.optionalKey(Schema.Array(PlatformDevice)),
      tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
    }),
  );

export type RegisterContainerInstanceRequest =
  typeof RegisterContainerInstanceRequest.Type;

export const SubmitContainerStateChangeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      cluster: Schema.optionalKey(Schema.String),
      task: Schema.optionalKey(Schema.String),
      containerName: Schema.optionalKey(Schema.String),
      runtimeId: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      exitCode: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      reason: Schema.optionalKey(Schema.String),
      networkBindings: Schema.optionalKey(Schema.Array(NetworkBinding)),
    }),
  );

export type SubmitContainerStateChangeRequest =
  typeof SubmitContainerStateChangeRequest.Type;

export const ContainerStateChange = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    containerName: Schema.optionalKey(Schema.String),
    imageDigest: Schema.optionalKey(Schema.String),
    runtimeId: Schema.optionalKey(Schema.String),
    exitCode: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    networkBindings: Schema.optionalKey(Schema.Array(NetworkBinding)),
    reason: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ContainerStateChange" }),
);

export type ContainerStateChange = typeof ContainerStateChange.Type;

export const AutoScalingGroupProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    autoScalingGroupArn: Schema.String,
    managedScaling: Schema.optionalKey(ManagedScaling),
    managedTerminationProtection: Schema.optionalKey(
      ManagedTerminationProtection,
    ),
    managedDraining: Schema.optionalKey(ManagedDraining),
  }).annotate({ identifier: "AutoScalingGroupProvider" }),
);

export type AutoScalingGroupProvider = typeof AutoScalingGroupProvider.Type;

export const AutoScalingGroupProviderUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      managedScaling: Schema.optionalKey(ManagedScaling),
      managedTerminationProtection: Schema.optionalKey(
        ManagedTerminationProtection,
      ),
      managedDraining: Schema.optionalKey(ManagedDraining),
    }).annotate({ identifier: "AutoScalingGroupProviderUpdate" }),
);

export type AutoScalingGroupProviderUpdate =
  typeof AutoScalingGroupProviderUpdate.Type;

export const ClusterConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    executeCommandConfiguration: Schema.optionalKey(
      ExecuteCommandConfiguration,
    ),
    managedStorageConfiguration: Schema.optionalKey(
      ManagedStorageConfiguration,
    ),
  }).annotate({ identifier: "ClusterConfiguration" }),
);

export type ClusterConfiguration = typeof ClusterConfiguration.Type;

export const NetworkConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    awsvpcConfiguration: Schema.optionalKey(AwsVpcConfiguration),
  }).annotate({ identifier: "NetworkConfiguration" }),
);

export type NetworkConfiguration = typeof NetworkConfiguration.Type;

export const GatewayConnector = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    portName: Schema.String,
    healthCheck: Schema.optionalKey(GatewayConnectorHealthCheck),
    filters: Schema.optionalKey(GatewayConnectorFilters),
  }).annotate({ identifier: "GatewayConnector" }),
);

export type GatewayConnector = typeof GatewayConnector.Type;

export const MonitoringConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    metricConfigurations: Schema.optionalKey(
      Schema.Array(MetricConfiguration).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
  }).annotate({ identifier: "MonitoringConfiguration" }),
);

export type MonitoringConfiguration = typeof MonitoringConfiguration.Type;

export const DaemonDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    daemonArn: Schema.optionalKey(Schema.String),
    clusterArn: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(DaemonStatus),
    currentRevisions: Schema.optionalKey(Schema.Array(DaemonRevisionDetail)),
    deploymentArn: Schema.optionalKey(Schema.String),
    createdAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    updatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "DaemonDetail" }),
);

export type DaemonDetail = typeof DaemonDetail.Type;

export const DaemonDeployment = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    daemonDeploymentArn: Schema.optionalKey(Schema.String),
    clusterArn: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(DaemonDeploymentStatus),
    statusReason: Schema.optionalKey(Schema.String),
    targetDaemonRevision: Schema.optionalKey(DaemonDeploymentRevisionDetail),
    sourceDaemonRevisions: Schema.optionalKey(
      Schema.Array(DaemonDeploymentRevisionDetail),
    ),
    circuitBreaker: Schema.optionalKey(DaemonCircuitBreaker),
    alarms: Schema.optionalKey(DaemonDeploymentAlarms),
    rollback: Schema.optionalKey(DaemonRollback),
    deploymentConfiguration: Schema.optionalKey(DaemonDeploymentConfiguration),
    createdAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    startedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    stoppedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    finishedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "DaemonDeployment" }),
);

export type DaemonDeployment = typeof DaemonDeployment.Type;

export const GatewayResources = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    gatewayArn: Schema.optionalKey(Schema.String),
    resources: Schema.optionalKey(GatewayInfrastructureResources),
  }).annotate({ identifier: "GatewayResources" }),
);

export type GatewayResources = typeof GatewayResources.Type;

export const InstanceLaunchTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ec2InstanceProfileArn: Schema.String,
    networkConfiguration: ManagedInstancesNetworkConfiguration,
    storageConfiguration: Schema.optionalKey(
      ManagedInstancesStorageConfiguration,
    ),
    localStorageConfiguration: Schema.optionalKey(
      ManagedInstancesLocalStorageConfiguration,
    ),
    monitoring: Schema.optionalKey(ManagedInstancesMonitoringOptions),
    capacityOptionType: Schema.optionalKey(CapacityOptionType),
    instanceMetadataTagsPropagation: Schema.optionalKey(Schema.Boolean),
    instanceRequirements: Schema.optionalKey(InstanceRequirementsRequest),
    fipsEnabled: Schema.optionalKey(Schema.Boolean),
    capacityReservations: Schema.optionalKey(CapacityReservationRequest),
  }).annotate({ identifier: "InstanceLaunchTemplate" }),
);

export type InstanceLaunchTemplate = typeof InstanceLaunchTemplate.Type;

export const InstanceLaunchTemplateUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ec2InstanceProfileArn: Schema.optionalKey(Schema.String),
      networkConfiguration: Schema.optionalKey(
        ManagedInstancesNetworkConfiguration,
      ),
      storageConfiguration: Schema.optionalKey(
        ManagedInstancesStorageConfiguration,
      ),
      instanceMetadataTagsPropagation: Schema.optionalKey(Schema.Boolean),
      localStorageConfiguration: Schema.optionalKey(
        ManagedInstancesLocalStorageConfiguration,
      ),
      monitoring: Schema.optionalKey(ManagedInstancesMonitoringOptions),
      instanceRequirements: Schema.optionalKey(InstanceRequirementsRequest),
      capacityReservations: Schema.optionalKey(CapacityReservationRequest),
    }).annotate({ identifier: "InstanceLaunchTemplateUpdate" }),
);

export type InstanceLaunchTemplateUpdate =
  typeof InstanceLaunchTemplateUpdate.Type;

export const DeploymentCircuitBreaker = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    enable: Schema.Boolean.annotate({ default: false }),
    rollback: Schema.Boolean.annotate({ default: false }),
    resetOnHealthyTask: Schema.optionalKey(Schema.Boolean),
    thresholdConfiguration: Schema.optionalKey(ThresholdConfiguration),
  }).annotate({ identifier: "DeploymentCircuitBreaker" }),
);

export type DeploymentCircuitBreaker = typeof DeploymentCircuitBreaker.Type;

export const ContainerInstanceHealthStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      overallStatus: Schema.optionalKey(InstanceHealthCheckState),
      details: Schema.optionalKey(Schema.Array(InstanceHealthCheckResult)),
    }).annotate({ identifier: "ContainerInstanceHealthStatus" }),
);

export type ContainerInstanceHealthStatus =
  typeof ContainerInstanceHealthStatus.Type;

export const GatewayRouteResources = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
        hostSharedAlb: Schema.Array(GatewayRouteAlbResources),
      }).annotate({ title: "hostSharedAlb" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "GatewayRouteResources" }),
);

export type GatewayRouteResources = typeof GatewayRouteResources.Type;

export const ManagedIngressPath = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    accessType: AccessType,
    endpoint: Schema.String,
    loadBalancer: Schema.optionalKey(ManagedLoadBalancer),
    loadBalancerSecurityGroups: Schema.optionalKey(
      Schema.Array(ManagedSecurityGroup),
    ),
    certificate: Schema.optionalKey(ManagedCertificate),
    listener: Schema.optionalKey(ManagedListener),
    rule: Schema.optionalKey(ManagedListenerRule),
    targetGroups: Schema.optionalKey(Schema.Array(ManagedTargetGroup)),
  }).annotate({ identifier: "ManagedIngressPath" }),
);

export type ManagedIngressPath = typeof ManagedIngressPath.Type;

export const ManagedAutoScaling = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    scalableTarget: Schema.optionalKey(ManagedScalableTarget),
    applicationAutoScalingPolicies: Schema.optionalKey(
      Schema.Array(ManagedApplicationAutoScalingPolicy),
    ),
  }).annotate({ identifier: "ManagedAutoScaling" }),
);

export type ManagedAutoScaling = typeof ManagedAutoScaling.Type;

export const Container = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    containerArn: Schema.optionalKey(Schema.String),
    taskArn: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    image: Schema.optionalKey(Schema.String),
    imageDigest: Schema.optionalKey(Schema.String),
    runtimeId: Schema.optionalKey(Schema.String),
    lastStatus: Schema.optionalKey(Schema.String),
    exitCode: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    reason: Schema.optionalKey(Schema.String),
    networkBindings: Schema.optionalKey(Schema.Array(NetworkBinding)),
    networkInterfaces: Schema.optionalKey(Schema.Array(NetworkInterface)),
    healthStatus: Schema.optionalKey(HealthStatus),
    managedAgents: Schema.optionalKey(Schema.Array(ManagedAgent)),
    cpu: Schema.optionalKey(Schema.String),
    memory: Schema.optionalKey(Schema.String),
    memoryReservation: Schema.optionalKey(Schema.String),
    gpuIds: Schema.optionalKey(Schema.Array(Schema.String)),
    neuronDeviceIds: Schema.optionalKey(Schema.Array(Schema.String)),
    gpuSharingStrategy: Schema.optionalKey(SharingStrategy),
  }).annotate({ identifier: "Container" }),
);

export type Container = typeof Container.Type;

export const ResourceRequirement = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    value: Schema.optionalKey(Schema.String.annotate({ default: "" })),
    type: ResourceType,
    sharingStrategy: Schema.optionalKey(SharingStrategy),
  }).annotate({ identifier: "ResourceRequirement" }),
);

export type ResourceRequirement = typeof ResourceRequirement.Type;

export const DaemonLinuxParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    capabilities: Schema.optionalKey(KernelCapabilities),
    devices: Schema.optionalKey(Schema.Array(Device)),
    initProcessEnabled: Schema.optionalKey(Schema.Boolean),
    tmpfs: Schema.optionalKey(Schema.Array(Tmpfs)),
  }).annotate({ identifier: "DaemonLinuxParameters" }),
);

export type DaemonLinuxParameters = typeof DaemonLinuxParameters.Type;

export const LinuxParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    capabilities: Schema.optionalKey(KernelCapabilities),
    devices: Schema.optionalKey(Schema.Array(Device)),
    initProcessEnabled: Schema.optionalKey(Schema.Boolean),
    sharedMemorySize: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    tmpfs: Schema.optionalKey(Schema.Array(Tmpfs)),
    maxSwap: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    swappiness: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "LinuxParameters" }),
);

export type LinuxParameters = typeof LinuxParameters.Type;

export const EFSVolumeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    fileSystemId: Schema.String,
    rootDirectory: Schema.optionalKey(Schema.String),
    transitEncryption: Schema.optionalKey(EFSTransitEncryption),
    transitEncryptionPort: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    authorizationConfig: Schema.optionalKey(EFSAuthorizationConfig),
  }).annotate({ identifier: "EFSVolumeConfiguration" }),
);

export type EFSVolumeConfiguration = typeof EFSVolumeConfiguration.Type;

export const GatewayElbAccessLogConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      destination: Schema.optionalKey(GatewayElbAccessLogDestination),
    }).annotate({ identifier: "GatewayElbAccessLogConfiguration" }),
  );

export type GatewayElbAccessLogConfiguration =
  typeof GatewayElbAccessLogConfiguration.Type;

export const GatewayConnection = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    gatewayArn: Schema.optionalKey(Schema.String),
    gatewayRouteArn: Schema.optionalKey(Schema.String),
    portName: Schema.optionalKey(Schema.String),
    serviceUrl: Schema.optionalKey(Schema.String),
    accessType: Schema.optionalKey(AccessType),
    status: Schema.optionalKey(GatewayRouteStatus),
    resources: Schema.optionalKey(GatewayConnectionResources),
  }).annotate({ identifier: "GatewayConnection" }),
);

export type GatewayConnection = typeof GatewayConnection.Type;

export const ServiceConnectTestTrafficRules = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      header: ServiceConnectTestTrafficHeaderRules,
    }).annotate({ identifier: "ServiceConnectTestTrafficRules" }),
);

export type ServiceConnectTestTrafficRules =
  typeof ServiceConnectTestTrafficRules.Type;

export const ServiceManagedEBSVolumeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      encrypted: Schema.optionalKey(Schema.Boolean),
      kmsKeyId: Schema.optionalKey(Schema.String),
      volumeType: Schema.optionalKey(Schema.String),
      sizeInGiB: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      snapshotId: Schema.optionalKey(Schema.String),
      volumeInitializationRate: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      iops: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      throughput: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      tagSpecifications: Schema.optionalKey(Schema.Array(EBSTagSpecification)),
      roleArn: Schema.String,
      filesystemType: Schema.optionalKey(TaskFilesystemType),
    }).annotate({ identifier: "ServiceManagedEBSVolumeConfiguration" }),
  );

export type ServiceManagedEBSVolumeConfiguration =
  typeof ServiceManagedEBSVolumeConfiguration.Type;

export const TaskManagedEBSVolumeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      encrypted: Schema.optionalKey(Schema.Boolean),
      kmsKeyId: Schema.optionalKey(Schema.String),
      volumeType: Schema.optionalKey(Schema.String),
      sizeInGiB: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      snapshotId: Schema.optionalKey(Schema.String),
      volumeInitializationRate: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      iops: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      throughput: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      tagSpecifications: Schema.optionalKey(Schema.Array(EBSTagSpecification)),
      roleArn: Schema.String,
      terminationPolicy: Schema.optionalKey(
        TaskManagedEBSVolumeTerminationPolicy,
      ),
      filesystemType: Schema.optionalKey(TaskFilesystemType),
    }).annotate({ identifier: "TaskManagedEBSVolumeConfiguration" }),
  );

export type TaskManagedEBSVolumeConfiguration =
  typeof TaskManagedEBSVolumeConfiguration.Type;

export const ECSExpressGatewayService = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cluster: Schema.optionalKey(Schema.String),
    serviceName: Schema.optionalKey(Schema.String),
    serviceArn: Schema.optionalKey(Schema.String),
    infrastructureRoleArn: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(ExpressGatewayServiceStatus),
    currentDeployment: Schema.optionalKey(Schema.String),
    activeConfigurations: Schema.optionalKey(
      Schema.Array(ExpressGatewayServiceConfiguration),
    ),
    tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    createdAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    updatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "ECSExpressGatewayService" }),
);

export type ECSExpressGatewayService = typeof ECSExpressGatewayService.Type;

export const UpdatedExpressGatewayService = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      serviceArn: Schema.optionalKey(Schema.String),
      cluster: Schema.optionalKey(Schema.String),
      serviceName: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(ExpressGatewayServiceStatus),
      targetConfiguration: Schema.optionalKey(
        ExpressGatewayServiceConfiguration,
      ),
      createdAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      updatedAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "UpdatedExpressGatewayService" }),
);

export type UpdatedExpressGatewayService =
  typeof UpdatedExpressGatewayService.Type;

export const SubmitTaskStateChangeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      cluster: Schema.optionalKey(Schema.String),
      task: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      reason: Schema.optionalKey(Schema.String),
      containers: Schema.optionalKey(Schema.Array(ContainerStateChange)),
      attachments: Schema.optionalKey(Schema.Array(AttachmentStateChange)),
      managedAgents: Schema.optionalKey(Schema.Array(ManagedAgentStateChange)),
      pullStartedAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      pullStoppedAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      executionStoppedAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
);

export type SubmitTaskStateChangeRequest =
  typeof SubmitTaskStateChangeRequest.Type;

export const CreateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clusterName: Schema.optionalKey(Schema.String),
    tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    settings: Schema.optionalKey(Schema.Array(ClusterSetting)),
    configuration: Schema.optionalKey(ClusterConfiguration),
    capacityProviders: Schema.optionalKey(Schema.Array(Schema.String)),
    defaultCapacityProviderStrategy: Schema.optionalKey(
      Schema.Array(CapacityProviderStrategyItem),
    ),
    serviceConnectDefaults: Schema.optionalKey(
      ClusterServiceConnectDefaultsRequest,
    ),
  }),
);

export type CreateClusterRequest = typeof CreateClusterRequest.Type;

export const UpdateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cluster: Schema.String,
    settings: Schema.optionalKey(Schema.Array(ClusterSetting)),
    configuration: Schema.optionalKey(ClusterConfiguration),
    serviceConnectDefaults: Schema.optionalKey(
      ClusterServiceConnectDefaultsRequest,
    ),
  }),
);

export type UpdateClusterRequest = typeof UpdateClusterRequest.Type;

export const Cluster = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clusterArn: Schema.optionalKey(Schema.String),
    clusterName: Schema.optionalKey(Schema.String),
    configuration: Schema.optionalKey(ClusterConfiguration),
    status: Schema.optionalKey(Schema.String),
    registeredContainerInstancesCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    runningTasksCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    pendingTasksCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    activeServicesCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    statistics: Schema.optionalKey(Schema.Array(KeyValuePair)),
    tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    settings: Schema.optionalKey(Schema.Array(ClusterSetting)),
    capacityProviders: Schema.optionalKey(Schema.Array(Schema.String)),
    defaultCapacityProviderStrategy: Schema.optionalKey(
      Schema.Array(CapacityProviderStrategyItem),
    ),
    attachments: Schema.optionalKey(Schema.Array(Attachment)),
    attachmentsStatus: Schema.optionalKey(Schema.String),
    serviceConnectDefaults: Schema.optionalKey(ClusterServiceConnectDefaults),
  }).annotate({ identifier: "Cluster" }),
);

export type Cluster = typeof Cluster.Type;

export const CreateTaskSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    service: Schema.String,
    cluster: Schema.String,
    externalId: Schema.optionalKey(Schema.String),
    taskDefinition: Schema.String,
    networkConfiguration: Schema.optionalKey(NetworkConfiguration),
    loadBalancers: Schema.optionalKey(Schema.Array(LoadBalancer)),
    serviceRegistries: Schema.optionalKey(Schema.Array(ServiceRegistry)),
    launchType: Schema.optionalKey(LaunchType),
    capacityProviderStrategy: Schema.optionalKey(
      Schema.Array(CapacityProviderStrategyItem),
    ),
    platformVersion: Schema.optionalKey(Schema.String),
    scale: Schema.optionalKey(Scale),
    clientToken: Schema.optionalKey(Schema.String),
    tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
  }),
);

export type CreateTaskSetRequest = typeof CreateTaskSetRequest.Type;

export const TaskSet = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(Schema.String),
    taskSetArn: Schema.optionalKey(Schema.String),
    serviceArn: Schema.optionalKey(Schema.String),
    clusterArn: Schema.optionalKey(Schema.String),
    startedBy: Schema.optionalKey(Schema.String),
    externalId: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(Schema.String),
    taskDefinition: Schema.optionalKey(Schema.String),
    computedDesiredCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    pendingCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    runningCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    createdAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    updatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    launchType: Schema.optionalKey(LaunchType),
    capacityProviderStrategy: Schema.optionalKey(
      Schema.Array(CapacityProviderStrategyItem),
    ),
    platformVersion: Schema.optionalKey(Schema.String),
    platformFamily: Schema.optionalKey(Schema.String),
    networkConfiguration: Schema.optionalKey(NetworkConfiguration),
    loadBalancers: Schema.optionalKey(Schema.Array(LoadBalancer)),
    serviceRegistries: Schema.optionalKey(Schema.Array(ServiceRegistry)),
    scale: Schema.optionalKey(Scale),
    stabilityStatus: Schema.optionalKey(StabilityStatus),
    stabilityStatusAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    fargateEphemeralStorage: Schema.optionalKey(DeploymentEphemeralStorage),
  }).annotate({ identifier: "TaskSet" }),
);

export type TaskSet = typeof TaskSet.Type;

export const DescribeDaemonResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    daemon: Schema.optionalKey(DaemonDetail),
  }),
);

export type DescribeDaemonResponse = typeof DescribeDaemonResponse.Type;

export const DescribeDaemonDeploymentsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      failures: Schema.optionalKey(Schema.Array(Failure)),
      daemonDeployments: Schema.optionalKey(Schema.Array(DaemonDeployment)),
    }),
  );

export type DescribeDaemonDeploymentsResponse =
  typeof DescribeDaemonDeploymentsResponse.Type;

export const DescribeGatewayResourcesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      gatewayResources: Schema.optionalKey(GatewayResources),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeGatewayResourcesResponse =
  typeof DescribeGatewayResourcesResponse.Type;

export const CreateManagedInstancesProviderConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      infrastructureRoleArn: Schema.String,
      instanceLaunchTemplate: InstanceLaunchTemplate,
      propagateTags: Schema.optionalKey(PropagateMITags),
      infrastructureOptimization: Schema.optionalKey(
        InfrastructureOptimization,
      ),
      autoRepairConfiguration: Schema.optionalKey(AutoRepairConfiguration),
    }).annotate({ identifier: "CreateManagedInstancesProviderConfiguration" }),
  );

export type CreateManagedInstancesProviderConfiguration =
  typeof CreateManagedInstancesProviderConfiguration.Type;

export const ManagedInstancesProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    infrastructureRoleArn: Schema.optionalKey(Schema.String),
    instanceLaunchTemplate: Schema.optionalKey(InstanceLaunchTemplate),
    propagateTags: Schema.optionalKey(PropagateMITags),
    infrastructureOptimization: Schema.optionalKey(InfrastructureOptimization),
    autoRepairConfiguration: Schema.optionalKey(AutoRepairConfiguration),
  }).annotate({ identifier: "ManagedInstancesProvider" }),
);

export type ManagedInstancesProvider = typeof ManagedInstancesProvider.Type;

export const UpdateManagedInstancesProviderConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      infrastructureRoleArn: Schema.String,
      instanceLaunchTemplate: InstanceLaunchTemplateUpdate,
      propagateTags: Schema.optionalKey(PropagateMITags),
      infrastructureOptimization: Schema.optionalKey(
        InfrastructureOptimization,
      ),
      autoRepairConfiguration: Schema.optionalKey(AutoRepairConfiguration),
    }).annotate({ identifier: "UpdateManagedInstancesProviderConfiguration" }),
  );

export type UpdateManagedInstancesProviderConfiguration =
  typeof UpdateManagedInstancesProviderConfiguration.Type;

export const DeploymentConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deploymentCircuitBreaker: Schema.optionalKey(DeploymentCircuitBreaker),
    maximumPercent: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    minimumHealthyPercent: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    alarms: Schema.optionalKey(DeploymentAlarms),
    strategy: Schema.optionalKey(DeploymentStrategy),
    bakeTimeInMinutes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    lifecycleHooks: Schema.optionalKey(Schema.Array(DeploymentLifecycleHook)),
    linearConfiguration: Schema.optionalKey(LinearConfiguration),
    canaryConfiguration: Schema.optionalKey(CanaryConfiguration),
    earlySuccessCriteria: Schema.optionalKey(DeploymentEarlySuccessCriteria),
  }).annotate({ identifier: "DeploymentConfiguration" }),
);

export type DeploymentConfiguration = typeof DeploymentConfiguration.Type;

export const ContainerInstance = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    containerInstanceArn: Schema.optionalKey(Schema.String),
    ec2InstanceId: Schema.optionalKey(Schema.String),
    capacityProviderName: Schema.optionalKey(Schema.String),
    version: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    versionInfo: Schema.optionalKey(VersionInfo),
    remainingResources: Schema.optionalKey(Schema.Array(Resource)),
    registeredResources: Schema.optionalKey(Schema.Array(Resource)),
    status: Schema.optionalKey(Schema.String),
    statusReason: Schema.optionalKey(Schema.String),
    agentConnected: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    runningTasksCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    pendingTasksCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    agentUpdateStatus: Schema.optionalKey(AgentUpdateStatus),
    attributes: Schema.optionalKey(Schema.Array(Attribute)),
    registeredAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    attachments: Schema.optionalKey(Schema.Array(Attachment)),
    tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    healthStatus: Schema.optionalKey(ContainerInstanceHealthStatus),
    gpuDevices: Schema.optionalKey(Schema.Array(GpuDevice)),
  }).annotate({ identifier: "ContainerInstance" }),
);

export type ContainerInstance = typeof ContainerInstance.Type;

export const GatewayRoute = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    gatewayRouteArn: Schema.optionalKey(Schema.String),
    serviceArn: Schema.optionalKey(Schema.String),
    serviceContainerPortName: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(GatewayRouteStatus),
    serviceUrl: Schema.optionalKey(Schema.String),
    resources: Schema.optionalKey(GatewayRouteResources),
  }).annotate({ identifier: "GatewayRoute" }),
);

export type GatewayRoute = typeof GatewayRoute.Type;

export const ContainerOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(Schema.String),
    command: Schema.optionalKey(Schema.Array(Schema.String)),
    environment: Schema.optionalKey(
      Schema.Array(KeyValuePair).annotate({ format: "password" }),
    ),
    environmentFiles: Schema.optionalKey(Schema.Array(EnvironmentFile)),
    cpu: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    memory: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    memoryReservation: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    resourceRequirements: Schema.optionalKey(Schema.Array(ResourceRequirement)),
  }).annotate({ identifier: "ContainerOverride" }),
);

export type ContainerOverride = typeof ContainerOverride.Type;

export const DaemonContainerDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(Schema.String),
    image: Schema.String,
    memory: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    memoryReservation: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    repositoryCredentials: Schema.optionalKey(RepositoryCredentials),
    healthCheck: Schema.optionalKey(HealthCheck),
    cpu: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    essential: Schema.optionalKey(Schema.Boolean),
    entryPoint: Schema.optionalKey(Schema.Array(Schema.String)),
    command: Schema.optionalKey(Schema.Array(Schema.String)),
    workingDirectory: Schema.optionalKey(Schema.String),
    environmentFiles: Schema.optionalKey(Schema.Array(EnvironmentFile)),
    environment: Schema.optionalKey(
      Schema.Array(KeyValuePair).annotate({ format: "password" }),
    ),
    secrets: Schema.optionalKey(Schema.Array(Secret)),
    readonlyRootFilesystem: Schema.optionalKey(Schema.Boolean),
    mountPoints: Schema.optionalKey(Schema.Array(MountPoint)),
    logConfiguration: Schema.optionalKey(LogConfiguration),
    firelensConfiguration: Schema.optionalKey(FirelensConfiguration),
    privileged: Schema.optionalKey(Schema.Boolean),
    user: Schema.optionalKey(Schema.String),
    ulimits: Schema.optionalKey(Schema.Array(Ulimit)),
    linuxParameters: Schema.optionalKey(DaemonLinuxParameters),
    dependsOn: Schema.optionalKey(Schema.Array(ContainerDependency)),
    startTimeout: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    stopTimeout: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    systemControls: Schema.optionalKey(Schema.Array(SystemControl)),
    interactive: Schema.optionalKey(Schema.Boolean),
    pseudoTerminal: Schema.optionalKey(Schema.Boolean),
    restartPolicy: Schema.optionalKey(ContainerRestartPolicy),
  }).annotate({ identifier: "DaemonContainerDefinition" }),
);

export type DaemonContainerDefinition = typeof DaemonContainerDefinition.Type;

export const ContainerDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(Schema.String),
    image: Schema.optionalKey(Schema.String),
    repositoryCredentials: Schema.optionalKey(RepositoryCredentials),
    cpu: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    memory: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    memoryReservation: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    links: Schema.optionalKey(Schema.Array(Schema.String)),
    portMappings: Schema.optionalKey(Schema.Array(PortMapping)),
    essential: Schema.optionalKey(Schema.Boolean),
    restartPolicy: Schema.optionalKey(ContainerRestartPolicy),
    entryPoint: Schema.optionalKey(Schema.Array(Schema.String)),
    command: Schema.optionalKey(Schema.Array(Schema.String)),
    environment: Schema.optionalKey(
      Schema.Array(KeyValuePair).annotate({ format: "password" }),
    ),
    environmentFiles: Schema.optionalKey(Schema.Array(EnvironmentFile)),
    mountPoints: Schema.optionalKey(Schema.Array(MountPoint)),
    volumesFrom: Schema.optionalKey(Schema.Array(VolumeFrom)),
    linuxParameters: Schema.optionalKey(LinuxParameters),
    secrets: Schema.optionalKey(Schema.Array(Secret)),
    dependsOn: Schema.optionalKey(Schema.Array(ContainerDependency)),
    startTimeout: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    stopTimeout: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    versionConsistency: Schema.optionalKey(VersionConsistency),
    hostname: Schema.optionalKey(Schema.String),
    user: Schema.optionalKey(Schema.String),
    workingDirectory: Schema.optionalKey(Schema.String),
    disableNetworking: Schema.optionalKey(Schema.Boolean),
    privileged: Schema.optionalKey(Schema.Boolean),
    readonlyRootFilesystem: Schema.optionalKey(Schema.Boolean),
    dnsServers: Schema.optionalKey(Schema.Array(Schema.String)),
    dnsSearchDomains: Schema.optionalKey(Schema.Array(Schema.String)),
    extraHosts: Schema.optionalKey(Schema.Array(HostEntry)),
    dockerSecurityOptions: Schema.optionalKey(Schema.Array(Schema.String)),
    interactive: Schema.optionalKey(Schema.Boolean),
    pseudoTerminal: Schema.optionalKey(Schema.Boolean),
    dockerLabels: Schema.optionalKey(DockerLabelsMap),
    ulimits: Schema.optionalKey(Schema.Array(Ulimit)),
    logConfiguration: Schema.optionalKey(LogConfiguration),
    healthCheck: Schema.optionalKey(HealthCheck),
    systemControls: Schema.optionalKey(Schema.Array(SystemControl)),
    resourceRequirements: Schema.optionalKey(Schema.Array(ResourceRequirement)),
    firelensConfiguration: Schema.optionalKey(FirelensConfiguration),
    credentialSpecs: Schema.optionalKey(Schema.Array(Schema.String)),
  }).annotate({ identifier: "ContainerDefinition" }),
);

export type ContainerDefinition = typeof ContainerDefinition.Type;

export const Volume = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(Schema.String),
    host: Schema.optionalKey(HostVolumeProperties),
    dockerVolumeConfiguration: Schema.optionalKey(DockerVolumeConfiguration),
    efsVolumeConfiguration: Schema.optionalKey(EFSVolumeConfiguration),
    s3filesVolumeConfiguration: Schema.optionalKey(S3FilesVolumeConfiguration),
    fsxWindowsFileServerVolumeConfiguration: Schema.optionalKey(
      FSxWindowsFileServerVolumeConfiguration,
    ),
    configuredAtLaunch: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "Volume" }),
);

export type Volume = typeof Volume.Type;

export const HostSharedAlbConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    networkConfiguration: Schema.optionalKey(GatewayElbNetworkConfiguration),
    scheme: Schema.optionalKey(GatewayElbScheme),
    webACLArn: Schema.optionalKey(Schema.String),
    accessLogs: Schema.optionalKey(GatewayElbAccessLogConfiguration),
    port: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    protocol: Schema.optionalKey(GatewayAlbProtocol),
    maxAlbCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    httpDesync: Schema.optionalKey(GatewayAlbDesyncMitigationMode),
    testTrafficRules: Schema.optionalKey(GatewayAlbTestTrafficRules),
  }).annotate({ identifier: "HostSharedAlbConfiguration" }),
);

export type HostSharedAlbConfiguration = typeof HostSharedAlbConfiguration.Type;

export const UpdateGatewayAlbConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      networkConfiguration: Schema.optionalKey(
        UpdateGatewayNetworkConfiguration,
      ),
      maxAlbCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      webACLArn: Schema.optionalKey(Schema.String),
      accessLogs: Schema.optionalKey(GatewayElbAccessLogConfiguration),
      httpDesync: Schema.optionalKey(GatewayAlbDesyncMitigationMode),
      testTrafficRules: Schema.optionalKey(GatewayAlbTestTrafficRules),
    }).annotate({ identifier: "UpdateGatewayAlbConfiguration" }),
);

export type UpdateGatewayAlbConfiguration =
  typeof UpdateGatewayAlbConfiguration.Type;

export const DescribeGatewayAlbConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      networkConfiguration: Schema.optionalKey(GatewayElbNetworkConfiguration),
      scheme: Schema.optionalKey(GatewayElbScheme),
      accessLogs: Schema.optionalKey(GatewayElbAccessLogConfiguration),
      webACLArn: Schema.optionalKey(Schema.String),
      port: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      protocol: Schema.optionalKey(GatewayAlbProtocol),
      maxAlbCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      currentAlbCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      httpDesync: Schema.optionalKey(GatewayAlbDesyncMitigationMode),
      testTrafficRules: Schema.optionalKey(GatewayAlbTestTrafficRules),
    }).annotate({ identifier: "DescribeGatewayAlbConfiguration" }),
);

export type DescribeGatewayAlbConfiguration =
  typeof DescribeGatewayAlbConfiguration.Type;

export const ECSManagedResources = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ingressPaths: Schema.optionalKey(Schema.Array(ManagedIngressPath)),
    autoScaling: Schema.optionalKey(ManagedAutoScaling),
    metricAlarms: Schema.optionalKey(Schema.Array(ManagedMetricAlarm)),
    serviceSecurityGroups: Schema.optionalKey(
      Schema.Array(ManagedSecurityGroup),
    ),
    logGroups: Schema.optionalKey(Schema.Array(ManagedLogGroup)),
    gatewayConnections: Schema.optionalKey(
      Schema.Array(GatewayConnection).check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
  }).annotate({ identifier: "ECSManagedResources" }),
);

export type ECSManagedResources = typeof ECSManagedResources.Type;

export const ServiceConnectClientAlias = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    port: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    dnsName: Schema.optionalKey(Schema.String),
    testTrafficRules: Schema.optionalKey(ServiceConnectTestTrafficRules),
  }).annotate({ identifier: "ServiceConnectClientAlias" }),
);

export type ServiceConnectClientAlias = typeof ServiceConnectClientAlias.Type;

export const ServiceVolumeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.String,
    managedEBSVolume: Schema.optionalKey(ServiceManagedEBSVolumeConfiguration),
  }).annotate({ identifier: "ServiceVolumeConfiguration" }),
);

export type ServiceVolumeConfiguration = typeof ServiceVolumeConfiguration.Type;

export const TaskVolumeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.String,
    managedEBSVolume: Schema.optionalKey(TaskManagedEBSVolumeConfiguration),
  }).annotate({ identifier: "TaskVolumeConfiguration" }),
);

export type TaskVolumeConfiguration = typeof TaskVolumeConfiguration.Type;

export const CreateExpressGatewayServiceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      service: Schema.optionalKey(ECSExpressGatewayService),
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
    Schema.Struct({
      service: Schema.optionalKey(UpdatedExpressGatewayService),
    }),
  );

export type UpdateExpressGatewayServiceResponse =
  typeof UpdateExpressGatewayServiceResponse.Type;

export const CreateClusterResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cluster: Schema.optionalKey(Cluster),
  }),
);

export type CreateClusterResponse = typeof CreateClusterResponse.Type;

export const DeleteClusterResponse = CreateClusterResponse;

export type DeleteClusterResponse = typeof DeleteClusterResponse.Type;

export const DescribeClustersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clusters: Schema.optionalKey(Schema.Array(Cluster)),
    failures: Schema.optionalKey(Schema.Array(Failure)),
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
  Schema.Struct({
    taskSet: Schema.optionalKey(TaskSet),
  }),
);

export type CreateTaskSetResponse = typeof CreateTaskSetResponse.Type;

export const DeleteTaskSetResponse = CreateTaskSetResponse;

export type DeleteTaskSetResponse = typeof DeleteTaskSetResponse.Type;

export const DescribeTaskSetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    taskSets: Schema.optionalKey(Schema.Array(TaskSet)),
    failures: Schema.optionalKey(Schema.Array(Failure)),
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
    Schema.Struct({
      name: Schema.String,
      cluster: Schema.optionalKey(Schema.String),
      autoScalingGroupProvider: Schema.optionalKey(AutoScalingGroupProvider),
      managedInstancesProvider: Schema.optionalKey(
        CreateManagedInstancesProviderConfiguration,
      ),
      tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
    }),
);

export type CreateCapacityProviderRequest =
  typeof CreateCapacityProviderRequest.Type;

export const CapacityProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    capacityProviderArn: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    cluster: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(CapacityProviderStatus),
    autoScalingGroupProvider: Schema.optionalKey(AutoScalingGroupProvider),
    managedInstancesProvider: Schema.optionalKey(ManagedInstancesProvider),
    updateStatus: Schema.optionalKey(CapacityProviderUpdateStatus),
    updateStatusReason: Schema.optionalKey(Schema.String),
    tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    type: Schema.optionalKey(CapacityProviderType),
  }).annotate({ identifier: "CapacityProvider" }),
);

export type CapacityProvider = typeof CapacityProvider.Type;

export const UpdateCapacityProviderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      name: Schema.String,
      cluster: Schema.optionalKey(Schema.String),
      autoScalingGroupProvider: Schema.optionalKey(
        AutoScalingGroupProviderUpdate,
      ),
      managedInstancesProvider: Schema.optionalKey(
        UpdateManagedInstancesProviderConfiguration,
      ),
    }),
);

export type UpdateCapacityProviderRequest =
  typeof UpdateCapacityProviderRequest.Type;

export const ServiceDeployment = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    serviceDeploymentArn: Schema.optionalKey(Schema.String),
    serviceArn: Schema.optionalKey(Schema.String),
    clusterArn: Schema.optionalKey(Schema.String),
    createdAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    startedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    finishedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    stoppedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    updatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    sourceServiceRevisions: Schema.optionalKey(
      Schema.Array(ServiceRevisionSummary),
    ),
    targetServiceRevision: Schema.optionalKey(ServiceRevisionSummary),
    status: Schema.optionalKey(ServiceDeploymentStatus),
    statusReason: Schema.optionalKey(Schema.String),
    lifecycleStage: Schema.optionalKey(ServiceDeploymentLifecycleStage),
    lifecycleHookDetails: Schema.optionalKey(
      Schema.Array(DeploymentLifecycleHookDetail),
    ),
    deploymentConfiguration: Schema.optionalKey(DeploymentConfiguration),
    rollback: Schema.optionalKey(Rollback),
    deploymentCircuitBreaker: Schema.optionalKey(
      ServiceDeploymentCircuitBreaker,
    ),
    alarms: Schema.optionalKey(ServiceDeploymentAlarms),
  }).annotate({ identifier: "ServiceDeployment" }),
);

export type ServiceDeployment = typeof ServiceDeployment.Type;

export const DeregisterContainerInstanceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      containerInstance: Schema.optionalKey(ContainerInstance),
    }),
  );

export type DeregisterContainerInstanceResponse =
  typeof DeregisterContainerInstanceResponse.Type;

export const DescribeContainerInstancesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      containerInstances: Schema.optionalKey(Schema.Array(ContainerInstance)),
      failures: Schema.optionalKey(Schema.Array(Failure)),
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
    Schema.Struct({
      gatewayRoute: Schema.optionalKey(GatewayRoute),
    }),
);

export type DescribeGatewayRouteResponse =
  typeof DescribeGatewayRouteResponse.Type;

export const TaskOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    containerOverrides: Schema.optionalKey(Schema.Array(ContainerOverride)),
    cpu: Schema.optionalKey(Schema.String),
    inferenceAcceleratorOverrides: Schema.optionalKey(
      Schema.Array(InferenceAcceleratorOverride),
    ),
    executionRoleArn: Schema.optionalKey(Schema.String),
    memory: Schema.optionalKey(Schema.String),
    taskRoleArn: Schema.optionalKey(Schema.String),
    ephemeralStorage: Schema.optionalKey(EphemeralStorage),
  }).annotate({ identifier: "TaskOverride" }),
);

export type TaskOverride = typeof TaskOverride.Type;

export const RegisterDaemonTaskDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      family: Schema.String,
      taskRoleArn: Schema.optionalKey(Schema.String),
      executionRoleArn: Schema.optionalKey(Schema.String),
      containerDefinitions: Schema.Array(DaemonContainerDefinition),
      cpu: Schema.optionalKey(Schema.String),
      memory: Schema.optionalKey(Schema.String),
      volumes: Schema.optionalKey(Schema.Array(DaemonVolume)),
      tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      pidMode: Schema.optionalKey(DaemonPidMode),
      ipcMode: Schema.optionalKey(DaemonIpcMode),
    }),
  );

export type RegisterDaemonTaskDefinitionRequest =
  typeof RegisterDaemonTaskDefinitionRequest.Type;

export const DaemonTaskDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    daemonTaskDefinitionArn: Schema.optionalKey(Schema.String),
    family: Schema.optionalKey(Schema.String),
    revision: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    taskRoleArn: Schema.optionalKey(Schema.String),
    executionRoleArn: Schema.optionalKey(Schema.String),
    containerDefinitions: Schema.optionalKey(
      Schema.Array(DaemonContainerDefinition),
    ),
    volumes: Schema.optionalKey(Schema.Array(DaemonVolume)),
    cpu: Schema.optionalKey(Schema.String),
    memory: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(DaemonTaskDefinitionStatus),
    registeredAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    deleteRequestedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    registeredBy: Schema.optionalKey(Schema.String),
    pidMode: Schema.optionalKey(DaemonPidMode),
    ipcMode: Schema.optionalKey(DaemonIpcMode),
  }).annotate({ identifier: "DaemonTaskDefinition" }),
);

export type DaemonTaskDefinition = typeof DaemonTaskDefinition.Type;

export const RegisterTaskDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      family: Schema.String,
      taskRoleArn: Schema.optionalKey(Schema.String),
      executionRoleArn: Schema.optionalKey(Schema.String),
      networkMode: Schema.optionalKey(NetworkMode),
      containerDefinitions: Schema.Array(ContainerDefinition),
      volumes: Schema.optionalKey(Schema.Array(Volume)),
      placementConstraints: Schema.optionalKey(
        Schema.Array(TaskDefinitionPlacementConstraint),
      ),
      requiresCompatibilities: Schema.optionalKey(Schema.Array(Compatibility)),
      cpu: Schema.optionalKey(Schema.String),
      memory: Schema.optionalKey(Schema.String),
      tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      pidMode: Schema.optionalKey(PidMode),
      ipcMode: Schema.optionalKey(IpcMode),
      proxyConfiguration: Schema.optionalKey(ProxyConfiguration),
      inferenceAccelerators: Schema.optionalKey(
        Schema.Array(InferenceAccelerator),
      ),
      ephemeralStorage: Schema.optionalKey(EphemeralStorage),
      runtimePlatform: Schema.optionalKey(RuntimePlatform),
      enableFaultInjection: Schema.optionalKey(Schema.Boolean),
    }),
);

export type RegisterTaskDefinitionRequest =
  typeof RegisterTaskDefinitionRequest.Type;

export const TaskDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    taskDefinitionArn: Schema.optionalKey(Schema.String),
    containerDefinitions: Schema.optionalKey(Schema.Array(ContainerDefinition)),
    family: Schema.optionalKey(Schema.String),
    taskRoleArn: Schema.optionalKey(Schema.String),
    executionRoleArn: Schema.optionalKey(Schema.String),
    networkMode: Schema.optionalKey(NetworkMode),
    revision: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    volumes: Schema.optionalKey(Schema.Array(Volume)),
    status: Schema.optionalKey(TaskDefinitionStatus),
    requiresAttributes: Schema.optionalKey(Schema.Array(Attribute)),
    placementConstraints: Schema.optionalKey(
      Schema.Array(TaskDefinitionPlacementConstraint),
    ),
    compatibilities: Schema.optionalKey(Schema.Array(Compatibility)),
    runtimePlatform: Schema.optionalKey(RuntimePlatform),
    requiresCompatibilities: Schema.optionalKey(Schema.Array(Compatibility)),
    cpu: Schema.optionalKey(Schema.String),
    memory: Schema.optionalKey(Schema.String),
    inferenceAccelerators: Schema.optionalKey(
      Schema.Array(InferenceAccelerator),
    ),
    pidMode: Schema.optionalKey(PidMode),
    ipcMode: Schema.optionalKey(IpcMode),
    proxyConfiguration: Schema.optionalKey(ProxyConfiguration),
    registeredAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    deregisteredAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    deleteRequestedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    registeredBy: Schema.optionalKey(Schema.String),
    ephemeralStorage: Schema.optionalKey(EphemeralStorage),
    enableFaultInjection: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "TaskDefinition" }),
);

export type TaskDefinition = typeof TaskDefinition.Type;

export const GatewayConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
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
  Schema.Union(
    [
      Schema.Struct({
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
    Schema.Union(
      [
        Schema.Struct({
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
  Schema.Struct({
    portName: Schema.String,
    discoveryName: Schema.optionalKey(Schema.String),
    clientAliases: Schema.optionalKey(Schema.Array(ServiceConnectClientAlias)),
    ingressPortOverride: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    timeout: Schema.optionalKey(TimeoutConfiguration),
    tls: Schema.optionalKey(ServiceConnectTlsConfiguration),
  }).annotate({ identifier: "ServiceConnectService" }),
);

export type ServiceConnectService = typeof ServiceConnectService.Type;

export const CreateCapacityProviderResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      capacityProvider: Schema.optionalKey(CapacityProvider),
    }),
);

export type CreateCapacityProviderResponse =
  typeof CreateCapacityProviderResponse.Type;

export const DeleteCapacityProviderResponse = CreateCapacityProviderResponse;

export type DeleteCapacityProviderResponse =
  typeof DeleteCapacityProviderResponse.Type;

export const DescribeCapacityProvidersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      capacityProviders: Schema.optionalKey(Schema.Array(CapacityProvider)),
      failures: Schema.optionalKey(Schema.Array(Failure)),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeCapacityProvidersResponse =
  typeof DescribeCapacityProvidersResponse.Type;

export const UpdateCapacityProviderResponse = CreateCapacityProviderResponse;

export type UpdateCapacityProviderResponse =
  typeof UpdateCapacityProviderResponse.Type;

export const DescribeServiceDeploymentsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      serviceDeployments: Schema.optionalKey(Schema.Array(ServiceDeployment)),
      failures: Schema.optionalKey(Schema.Array(Failure)),
    }),
  );

export type DescribeServiceDeploymentsResponse =
  typeof DescribeServiceDeploymentsResponse.Type;

export const RunTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    capacityProviderStrategy: Schema.optionalKey(
      Schema.Array(CapacityProviderStrategyItem),
    ),
    cluster: Schema.optionalKey(Schema.String),
    count: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    enableECSManagedTags: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    enableExecuteCommand: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    group: Schema.optionalKey(Schema.String),
    launchType: Schema.optionalKey(LaunchType),
    networkConfiguration: Schema.optionalKey(NetworkConfiguration),
    overrides: Schema.optionalKey(TaskOverride),
    placementConstraints: Schema.optionalKey(Schema.Array(PlacementConstraint)),
    placementStrategy: Schema.optionalKey(Schema.Array(PlacementStrategy)),
    platformVersion: Schema.optionalKey(Schema.String),
    propagateTags: Schema.optionalKey(PropagateTags),
    referenceId: Schema.optionalKey(Schema.String),
    startedBy: Schema.optionalKey(Schema.String),
    tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    taskDefinition: Schema.String,
    clientToken: Schema.optionalKey(Schema.String),
    volumeConfigurations: Schema.optionalKey(
      Schema.Array(TaskVolumeConfiguration),
    ),
  }),
);

export type RunTaskRequest = typeof RunTaskRequest.Type;

export const StartTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cluster: Schema.optionalKey(Schema.String),
    containerInstances: Schema.Array(Schema.String),
    enableECSManagedTags: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    enableExecuteCommand: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    group: Schema.optionalKey(Schema.String),
    networkConfiguration: Schema.optionalKey(NetworkConfiguration),
    overrides: Schema.optionalKey(TaskOverride),
    propagateTags: Schema.optionalKey(PropagateTags),
    referenceId: Schema.optionalKey(Schema.String),
    startedBy: Schema.optionalKey(Schema.String),
    tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    taskDefinition: Schema.String,
    volumeConfigurations: Schema.optionalKey(
      Schema.Array(TaskVolumeConfiguration),
    ),
  }),
);

export type StartTaskRequest = typeof StartTaskRequest.Type;

export const Task = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    attachments: Schema.optionalKey(Schema.Array(Attachment)),
    attributes: Schema.optionalKey(Schema.Array(Attribute)),
    availabilityZone: Schema.optionalKey(Schema.String),
    capacityProviderName: Schema.optionalKey(Schema.String),
    clusterArn: Schema.optionalKey(Schema.String),
    connectivity: Schema.optionalKey(Connectivity),
    connectivityAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    containerInstanceArn: Schema.optionalKey(Schema.String),
    containers: Schema.optionalKey(Schema.Array(Container)),
    cpu: Schema.optionalKey(Schema.String),
    createdAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    desiredStatus: Schema.optionalKey(Schema.String),
    enableExecuteCommand: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    executionStoppedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    group: Schema.optionalKey(Schema.String),
    healthStatus: Schema.optionalKey(HealthStatus),
    inferenceAccelerators: Schema.optionalKey(
      Schema.Array(InferenceAccelerator),
    ),
    lastStatus: Schema.optionalKey(Schema.String),
    launchType: Schema.optionalKey(LaunchType),
    memory: Schema.optionalKey(Schema.String),
    overrides: Schema.optionalKey(TaskOverride),
    platformVersion: Schema.optionalKey(Schema.String),
    platformFamily: Schema.optionalKey(Schema.String),
    pullStartedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    pullStoppedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    startedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    startedBy: Schema.optionalKey(Schema.String),
    stopCode: Schema.optionalKey(TaskStopCode),
    stoppedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    stoppedReason: Schema.optionalKey(Schema.String),
    stoppingAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    taskArn: Schema.optionalKey(Schema.String),
    taskDefinitionArn: Schema.optionalKey(Schema.String),
    version: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    ephemeralStorage: Schema.optionalKey(EphemeralStorage),
    fargateEphemeralStorage: Schema.optionalKey(TaskEphemeralStorage),
  }).annotate({ identifier: "Task" }),
);

export type Task = typeof Task.Type;

export const DescribeDaemonTaskDefinitionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      daemonTaskDefinition: Schema.optionalKey(DaemonTaskDefinition),
    }),
  );

export type DescribeDaemonTaskDefinitionResponse =
  typeof DescribeDaemonTaskDefinitionResponse.Type;

export const DeleteTaskDefinitionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      taskDefinitions: Schema.optionalKey(Schema.Array(TaskDefinition)),
      failures: Schema.optionalKey(Schema.Array(Failure)),
    }),
);

export type DeleteTaskDefinitionsResponse =
  typeof DeleteTaskDefinitionsResponse.Type;

export const DeregisterTaskDefinitionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      taskDefinition: Schema.optionalKey(TaskDefinition),
    }),
  );

export type DeregisterTaskDefinitionResponse =
  typeof DeregisterTaskDefinitionResponse.Type;

export const DescribeTaskDefinitionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      taskDefinition: Schema.optionalKey(TaskDefinition),
      tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
    }),
);

export type DescribeTaskDefinitionResponse =
  typeof DescribeTaskDefinitionResponse.Type;

export const RegisterTaskDefinitionResponse = DescribeTaskDefinitionResponse;

export type RegisterTaskDefinitionResponse =
  typeof RegisterTaskDefinitionResponse.Type;

export const CreateGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.String,
    infrastructureRoleArn: Schema.String,
    clientToken: Schema.optionalKey(Schema.String),
    deletionProtection: Schema.optionalKey(Schema.Boolean),
    configuration: GatewayConfiguration,
    tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    propagateTags: Schema.optionalKey(PropagateGatewayTags),
  }),
);

export type CreateGatewayRequest = typeof CreateGatewayRequest.Type;

export const UpdateGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    gateway: Schema.String,
    infrastructureRoleArn: Schema.optionalKey(Schema.String),
    deletionProtection: Schema.optionalKey(Schema.Boolean),
    configuration: Schema.optionalKey(UpdateGatewayConfiguration),
    propagateTags: Schema.optionalKey(PropagateGatewayTags),
  }),
);

export type UpdateGatewayRequest = typeof UpdateGatewayRequest.Type;

export const Gateway = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    gatewayArn: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(GatewayStatus),
    statusReason: Schema.optionalKey(Schema.String),
    failures: Schema.optionalKey(
      Schema.Array(GatewayResourceFailure).check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
    ),
    infrastructureRoleArn: Schema.optionalKey(Schema.String),
    deletionProtection: Schema.optionalKey(Schema.Boolean),
    configuration: Schema.optionalKey(DescribeGatewayConfiguration),
    accessType: Schema.optionalKey(AccessType),
    propagateTags: Schema.optionalKey(PropagateGatewayTags),
    tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    createdAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    updatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "Gateway" }),
);

export type Gateway = typeof Gateway.Type;

export const ServiceConnectConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      enabled: Schema.Boolean.annotate({ default: false }),
      namespace: Schema.optionalKey(Schema.String),
      services: Schema.optionalKey(Schema.Array(ServiceConnectService)),
      logConfiguration: Schema.optionalKey(LogConfiguration),
      accessLogConfiguration: Schema.optionalKey(
        ServiceConnectAccessLogConfiguration,
      ),
      containerConfigurations: Schema.optionalKey(
        Schema.Array(ServiceConnectContainerConfiguration).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(10).annotate({
            expected: "a value with a length of at most 10",
          }),
        ),
      ),
    }).annotate({ identifier: "ServiceConnectConfiguration" }),
);

export type ServiceConnectConfiguration =
  typeof ServiceConnectConfiguration.Type;

export const DescribeTasksResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tasks: Schema.optionalKey(Schema.Array(Task)),
    failures: Schema.optionalKey(Schema.Array(Failure)),
  }),
);

export type DescribeTasksResponse = typeof DescribeTasksResponse.Type;

export const RunTaskResponse = DescribeTasksResponse;

export type RunTaskResponse = typeof RunTaskResponse.Type;

export const StartTaskResponse = DescribeTasksResponse;

export type StartTaskResponse = typeof StartTaskResponse.Type;

export const StopTaskResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    task: Schema.optionalKey(Task),
  }),
);

export type StopTaskResponse = typeof StopTaskResponse.Type;

export const DescribeGatewayResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    gateway: Schema.optionalKey(Gateway),
  }),
);

export type DescribeGatewayResponse = typeof DescribeGatewayResponse.Type;

export const CreateServiceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cluster: Schema.optionalKey(Schema.String),
    serviceName: Schema.String,
    taskDefinition: Schema.optionalKey(Schema.String),
    availabilityZoneRebalancing: Schema.optionalKey(
      AvailabilityZoneRebalancing,
    ),
    loadBalancers: Schema.optionalKey(Schema.Array(LoadBalancer)),
    serviceRegistries: Schema.optionalKey(Schema.Array(ServiceRegistry)),
    desiredCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    clientToken: Schema.optionalKey(Schema.String),
    launchType: Schema.optionalKey(LaunchType),
    capacityProviderStrategy: Schema.optionalKey(
      Schema.Array(CapacityProviderStrategyItem),
    ),
    platformVersion: Schema.optionalKey(Schema.String),
    role: Schema.optionalKey(Schema.String),
    deploymentConfiguration: Schema.optionalKey(DeploymentConfiguration),
    placementConstraints: Schema.optionalKey(Schema.Array(PlacementConstraint)),
    placementStrategy: Schema.optionalKey(Schema.Array(PlacementStrategy)),
    networkConfiguration: Schema.optionalKey(NetworkConfiguration),
    healthCheckGracePeriodSeconds: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    schedulingStrategy: Schema.optionalKey(SchedulingStrategy),
    deploymentController: Schema.optionalKey(DeploymentController),
    tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    enableECSManagedTags: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    propagateTags: Schema.optionalKey(PropagateTags),
    enableExecuteCommand: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    serviceConnectConfiguration: Schema.optionalKey(
      ServiceConnectConfiguration,
    ),
    volumeConfigurations: Schema.optionalKey(
      Schema.Array(ServiceVolumeConfiguration),
    ),
    vpcLatticeConfigurations: Schema.optionalKey(
      Schema.Array(VpcLatticeConfiguration),
    ),
    gatewayConnectors: Schema.optionalKey(
      Schema.Array(GatewayConnector).check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    monitoring: Schema.optionalKey(MonitoringConfiguration),
  }),
);

export type CreateServiceRequest = typeof CreateServiceRequest.Type;

export const UpdateServiceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cluster: Schema.optionalKey(Schema.String),
    service: Schema.String,
    desiredCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    taskDefinition: Schema.optionalKey(Schema.String),
    capacityProviderStrategy: Schema.optionalKey(
      Schema.Array(CapacityProviderStrategyItem),
    ),
    deploymentConfiguration: Schema.optionalKey(DeploymentConfiguration),
    availabilityZoneRebalancing: Schema.optionalKey(
      AvailabilityZoneRebalancing,
    ),
    networkConfiguration: Schema.optionalKey(NetworkConfiguration),
    placementConstraints: Schema.optionalKey(Schema.Array(PlacementConstraint)),
    placementStrategy: Schema.optionalKey(Schema.Array(PlacementStrategy)),
    platformVersion: Schema.optionalKey(Schema.String),
    forceNewDeployment: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    healthCheckGracePeriodSeconds: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    deploymentController: Schema.optionalKey(DeploymentController),
    enableExecuteCommand: Schema.optionalKey(Schema.Boolean),
    enableECSManagedTags: Schema.optionalKey(Schema.Boolean),
    loadBalancers: Schema.optionalKey(Schema.Array(LoadBalancer)),
    propagateTags: Schema.optionalKey(PropagateTags),
    serviceRegistries: Schema.optionalKey(Schema.Array(ServiceRegistry)),
    serviceConnectConfiguration: Schema.optionalKey(
      ServiceConnectConfiguration,
    ),
    volumeConfigurations: Schema.optionalKey(
      Schema.Array(ServiceVolumeConfiguration),
    ),
    vpcLatticeConfigurations: Schema.optionalKey(
      Schema.Array(VpcLatticeConfiguration),
    ),
    gatewayConnectors: Schema.optionalKey(
      Schema.Array(GatewayConnector).check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    monitoring: Schema.optionalKey(MonitoringConfiguration),
  }),
);

export type UpdateServiceRequest = typeof UpdateServiceRequest.Type;

export const ServiceRevision = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    serviceRevisionArn: Schema.optionalKey(Schema.String),
    serviceArn: Schema.optionalKey(Schema.String),
    clusterArn: Schema.optionalKey(Schema.String),
    taskDefinition: Schema.optionalKey(Schema.String),
    capacityProviderStrategy: Schema.optionalKey(
      Schema.Array(CapacityProviderStrategyItem),
    ),
    launchType: Schema.optionalKey(LaunchType),
    platformVersion: Schema.optionalKey(Schema.String),
    platformFamily: Schema.optionalKey(Schema.String),
    loadBalancers: Schema.optionalKey(Schema.Array(LoadBalancer)),
    serviceRegistries: Schema.optionalKey(Schema.Array(ServiceRegistry)),
    networkConfiguration: Schema.optionalKey(NetworkConfiguration),
    containerImages: Schema.optionalKey(Schema.Array(ContainerImage)),
    guardDutyEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    serviceConnectConfiguration: Schema.optionalKey(
      ServiceConnectConfiguration,
    ),
    volumeConfigurations: Schema.optionalKey(
      Schema.Array(ServiceVolumeConfiguration),
    ),
    fargateEphemeralStorage: Schema.optionalKey(DeploymentEphemeralStorage),
    createdAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    vpcLatticeConfigurations: Schema.optionalKey(
      Schema.Array(VpcLatticeConfiguration),
    ),
    resolvedConfiguration: Schema.optionalKey(ResolvedConfiguration),
    ecsManagedResources: Schema.optionalKey(ECSManagedResources),
    overrides: Schema.optionalKey(ServiceRevisionOverrides),
    gatewayConnectors: Schema.optionalKey(
      Schema.Array(GatewayConnector).check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    monitoring: Schema.optionalKey(MonitoringConfiguration),
  }).annotate({ identifier: "ServiceRevision" }),
);

export type ServiceRevision = typeof ServiceRevision.Type;

export const Deployment = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(Schema.String),
    taskDefinition: Schema.optionalKey(Schema.String),
    desiredCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    pendingCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    runningCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    failedTasks: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    createdAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    updatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    capacityProviderStrategy: Schema.optionalKey(
      Schema.Array(CapacityProviderStrategyItem),
    ),
    launchType: Schema.optionalKey(LaunchType),
    platformVersion: Schema.optionalKey(Schema.String),
    platformFamily: Schema.optionalKey(Schema.String),
    networkConfiguration: Schema.optionalKey(NetworkConfiguration),
    rolloutState: Schema.optionalKey(DeploymentRolloutState),
    rolloutStateReason: Schema.optionalKey(Schema.String),
    serviceConnectConfiguration: Schema.optionalKey(
      ServiceConnectConfiguration,
    ),
    serviceConnectResources: Schema.optionalKey(
      Schema.Array(ServiceConnectServiceResource),
    ),
    volumeConfigurations: Schema.optionalKey(
      Schema.Array(ServiceVolumeConfiguration),
    ),
    fargateEphemeralStorage: Schema.optionalKey(DeploymentEphemeralStorage),
    vpcLatticeConfigurations: Schema.optionalKey(
      Schema.Array(VpcLatticeConfiguration),
    ),
  }).annotate({ identifier: "Deployment" }),
);

export type Deployment = typeof Deployment.Type;

export const DescribeServiceRevisionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      serviceRevisions: Schema.optionalKey(Schema.Array(ServiceRevision)),
      failures: Schema.optionalKey(Schema.Array(Failure)),
    }),
  );

export type DescribeServiceRevisionsResponse =
  typeof DescribeServiceRevisionsResponse.Type;

export const Service = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    serviceArn: Schema.optionalKey(Schema.String),
    serviceName: Schema.optionalKey(Schema.String),
    clusterArn: Schema.optionalKey(Schema.String),
    loadBalancers: Schema.optionalKey(Schema.Array(LoadBalancer)),
    serviceRegistries: Schema.optionalKey(Schema.Array(ServiceRegistry)),
    status: Schema.optionalKey(Schema.String),
    desiredCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    runningCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    pendingCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    launchType: Schema.optionalKey(LaunchType),
    capacityProviderStrategy: Schema.optionalKey(
      Schema.Array(CapacityProviderStrategyItem),
    ),
    platformVersion: Schema.optionalKey(Schema.String),
    platformFamily: Schema.optionalKey(Schema.String),
    taskDefinition: Schema.optionalKey(Schema.String),
    deploymentConfiguration: Schema.optionalKey(DeploymentConfiguration),
    taskSets: Schema.optionalKey(Schema.Array(TaskSet)),
    deployments: Schema.optionalKey(Schema.Array(Deployment)),
    roleArn: Schema.optionalKey(Schema.String),
    events: Schema.optionalKey(Schema.Array(ServiceEvent)),
    createdAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    currentServiceDeployment: Schema.optionalKey(Schema.String),
    currentServiceRevisions: Schema.optionalKey(
      Schema.Array(ServiceCurrentRevisionSummary),
    ),
    placementConstraints: Schema.optionalKey(Schema.Array(PlacementConstraint)),
    placementStrategy: Schema.optionalKey(Schema.Array(PlacementStrategy)),
    networkConfiguration: Schema.optionalKey(NetworkConfiguration),
    healthCheckGracePeriodSeconds: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    schedulingStrategy: Schema.optionalKey(SchedulingStrategy),
    deploymentController: Schema.optionalKey(DeploymentController),
    tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    createdBy: Schema.optionalKey(Schema.String),
    enableECSManagedTags: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    propagateTags: Schema.optionalKey(PropagateTags),
    enableExecuteCommand: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    availabilityZoneRebalancing: Schema.optionalKey(
      AvailabilityZoneRebalancing,
    ),
    resourceManagementType: Schema.optionalKey(ResourceManagementType),
  }).annotate({ identifier: "Service" }),
);

export type Service = typeof Service.Type;

export const CreateServiceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    service: Schema.optionalKey(Service),
  }),
);

export type CreateServiceResponse = typeof CreateServiceResponse.Type;

export const DeleteServiceResponse = CreateServiceResponse;

export type DeleteServiceResponse = typeof DeleteServiceResponse.Type;

export const DescribeServicesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    services: Schema.optionalKey(Schema.Array(Service)),
    failures: Schema.optionalKey(Schema.Array(Failure)),
  }),
);

export type DescribeServicesResponse = typeof DescribeServicesResponse.Type;

export const UpdateServiceResponse = CreateServiceResponse;

export type UpdateServiceResponse = typeof UpdateServiceResponse.Type;
