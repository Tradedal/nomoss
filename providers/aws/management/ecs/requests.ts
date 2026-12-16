import * as ECS from "@nomoss/aws-sdk/ecs/schemas";
import { Schema } from "effect";
import { resourceRequest } from "../resourceRequest.js";

import { declaredTag } from "./tags.js";

const logConfiguration = resourceRequest(
  ECS.LogConfiguration.pipe(
    Schema.fieldsAssign({
      secretOptions: Schema.optionalKey(
        Schema.Array(resourceRequest(ECS.Secret)),
      ),
    }),
  ),
);

const linux = resourceRequest(
  ECS.LinuxParameters.pipe(
    Schema.fieldsAssign({
      capabilities: Schema.optionalKey(resourceRequest(ECS.KernelCapabilities)),
      devices: Schema.optionalKey(Schema.Array(resourceRequest(ECS.Device))),
      tmpfs: Schema.optionalKey(Schema.Array(resourceRequest(ECS.Tmpfs))),
    }),
  ),
);

const container = resourceRequest(
  ECS.ContainerDefinition.pipe(
    Schema.fieldsAssign({
      repositoryCredentials: Schema.optionalKey(
        resourceRequest(ECS.RepositoryCredentials),
      ),
      portMappings: Schema.optionalKey(
        Schema.Array(resourceRequest(ECS.PortMapping)),
      ),
      restartPolicy: Schema.optionalKey(
        resourceRequest(ECS.ContainerRestartPolicy),
      ),
      environment: Schema.optionalKey(
        Schema.Array(resourceRequest(ECS.KeyValuePair)),
      ),
      environmentFiles: Schema.optionalKey(
        Schema.Array(resourceRequest(ECS.EnvironmentFile)),
      ),
      mountPoints: Schema.optionalKey(
        Schema.Array(resourceRequest(ECS.MountPoint)),
      ),
      volumesFrom: Schema.optionalKey(
        Schema.Array(resourceRequest(ECS.VolumeFrom)),
      ),
      linuxParameters: Schema.optionalKey(linux),
      secrets: Schema.optionalKey(Schema.Array(resourceRequest(ECS.Secret))),
      dependsOn: Schema.optionalKey(
        Schema.Array(resourceRequest(ECS.ContainerDependency)),
      ),
      extraHosts: Schema.optionalKey(
        Schema.Array(resourceRequest(ECS.HostEntry)),
      ),
      ulimits: Schema.optionalKey(Schema.Array(resourceRequest(ECS.Ulimit))),
      logConfiguration: Schema.optionalKey(logConfiguration),
      healthCheck: Schema.optionalKey(resourceRequest(ECS.HealthCheck)),
      systemControls: Schema.optionalKey(
        Schema.Array(resourceRequest(ECS.SystemControl)),
      ),
      resourceRequirements: Schema.optionalKey(
        Schema.Array(resourceRequest(ECS.ResourceRequirement)),
      ),
      firelensConfiguration: Schema.optionalKey(
        resourceRequest(ECS.FirelensConfiguration),
      ),
    }),
  ),
);

const efs = resourceRequest(
  ECS.EFSVolumeConfiguration.pipe(
    Schema.fieldsAssign({
      authorizationConfig: Schema.optionalKey(
        resourceRequest(ECS.EFSAuthorizationConfig, { iam: "IAM" }),
      ),
    }),
  ),
  { fileSystemId: "FilesystemId" },
);

const fsx = resourceRequest(
  ECS.FSxWindowsFileServerVolumeConfiguration.pipe(
    Schema.fieldsAssign({
      authorizationConfig: resourceRequest(
        ECS.FSxWindowsFileServerAuthorizationConfig,
      ),
    }),
  ),
);

const volume = resourceRequest(
  ECS.Volume.pipe(
    Schema.fieldsAssign({
      host: Schema.optionalKey(resourceRequest(ECS.HostVolumeProperties)),
      dockerVolumeConfiguration: Schema.optionalKey(
        resourceRequest(ECS.DockerVolumeConfiguration),
      ),
      efsVolumeConfiguration: Schema.optionalKey(efs),
      s3filesVolumeConfiguration: Schema.optionalKey(
        resourceRequest(ECS.S3FilesVolumeConfiguration),
      ),
      fsxWindowsFileServerVolumeConfiguration: Schema.optionalKey(fsx),
    }),
  ),
  {
    efsVolumeConfiguration: "EFSVolumeConfiguration",
    s3filesVolumeConfiguration: "S3FilesVolumeConfiguration",
    fsxWindowsFileServerVolumeConfiguration:
      "FSxWindowsFileServerVolumeConfiguration",
  },
);

const proxy = resourceRequest(
  ECS.ProxyConfiguration.pipe(
    Schema.fieldsAssign({
      properties: Schema.optionalKey(
        Schema.Array(resourceRequest(ECS.KeyValuePair)),
      ),
    }),
  ),
  { properties: "ProxyConfigurationProperties" },
);

/**
 * RegisterTaskDefinition takes the container and volume settings in SDK
 * spelling. The declaration uses CloudFormation names even for nested
 * structures, while log options and Docker labels retain user-defined keys.
 *
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (fieldsAssign and encodeKeys)
 * @see ../../../../refs/aws-api-models/models/ecs/service/2014-11-13/ecs-2014-11-13.json (RegisterTaskDefinitionRequest)
 */
export const registration = resourceRequest(
  ECS.RegisterTaskDefinitionRequest.pipe(
    Schema.fieldsAssign({
      containerDefinitions: Schema.Array(container),
      volumes: Schema.optionalKey(Schema.Array(volume)),
      placementConstraints: Schema.optionalKey(
        Schema.Array(resourceRequest(ECS.TaskDefinitionPlacementConstraint)),
      ),
      tags: Schema.optionalKey(Schema.Array(declaredTag)),
      proxyConfiguration: Schema.optionalKey(proxy),
      inferenceAccelerators: Schema.optionalKey(
        Schema.Array(resourceRequest(ECS.InferenceAccelerator)),
      ),
      ephemeralStorage: Schema.optionalKey(
        resourceRequest(ECS.EphemeralStorage),
      ),
      runtimePlatform: Schema.optionalKey(resourceRequest(ECS.RuntimePlatform)),
    }),
  ),
);

const network = resourceRequest(
  ECS.NetworkConfiguration.pipe(
    Schema.fieldsAssign({
      awsvpcConfiguration: Schema.optionalKey(
        resourceRequest(ECS.AwsVpcConfiguration),
      ),
    }),
  ),
);

const loadBalancer = resourceRequest(
  ECS.LoadBalancer.pipe(
    Schema.fieldsAssign({
      advancedConfiguration: Schema.optionalKey(
        resourceRequest(ECS.AdvancedConfiguration),
      ),
    }),
  ),
);

const hook = resourceRequest(
  ECS.DeploymentLifecycleHook.pipe(
    Schema.fieldsAssign({
      timeoutConfiguration: Schema.optionalKey(
        resourceRequest(ECS.DeploymentLifecycleHookTimeoutConfiguration),
      ),
    }),
  ),
);

const breaker = resourceRequest(
  ECS.DeploymentCircuitBreaker.pipe(
    Schema.fieldsAssign({
      thresholdConfiguration: Schema.optionalKey(
        resourceRequest(ECS.ThresholdConfiguration),
      ),
    }),
  ),
);

const deployment = resourceRequest(
  ECS.DeploymentConfiguration.pipe(
    Schema.fieldsAssign({
      deploymentCircuitBreaker: Schema.optionalKey(breaker),
      alarms: Schema.optionalKey(resourceRequest(ECS.DeploymentAlarms)),
      lifecycleHooks: Schema.optionalKey(Schema.Array(hook)),
      linearConfiguration: Schema.optionalKey(
        resourceRequest(ECS.LinearConfiguration),
      ),
      canaryConfiguration: Schema.optionalKey(
        resourceRequest(ECS.CanaryConfiguration),
      ),
    }),
  ),
);

const header = resourceRequest(
  ECS.ServiceConnectTestTrafficHeaderRules.pipe(
    Schema.fieldsAssign({
      value: Schema.optionalKey(
        resourceRequest(ECS.ServiceConnectTestTrafficHeaderMatchRules),
      ),
    }),
  ),
);

const testTraffic = resourceRequest(
  ECS.ServiceConnectTestTrafficRules.pipe(Schema.fieldsAssign({ header })),
);

const alias = resourceRequest(
  ECS.ServiceConnectClientAlias.pipe(
    Schema.fieldsAssign({
      testTrafficRules: Schema.optionalKey(testTraffic),
    }),
  ),
);

const tls = resourceRequest(
  ECS.ServiceConnectTlsConfiguration.pipe(
    Schema.fieldsAssign({
      issuerCertificateAuthority: resourceRequest(
        ECS.ServiceConnectTlsCertificateAuthority,
      ),
    }),
  ),
);

const connectService = resourceRequest(
  ECS.ServiceConnectService.pipe(
    Schema.fieldsAssign({
      clientAliases: Schema.optionalKey(Schema.Array(alias)),
      timeout: Schema.optionalKey(resourceRequest(ECS.TimeoutConfiguration)),
      tls: Schema.optionalKey(tls),
    }),
  ),
);

const connect = resourceRequest(
  ECS.ServiceConnectConfiguration.pipe(
    Schema.fieldsAssign({
      services: Schema.optionalKey(Schema.Array(connectService)),
      logConfiguration: Schema.optionalKey(logConfiguration),
      accessLogConfiguration: Schema.optionalKey(
        resourceRequest(ECS.ServiceConnectAccessLogConfiguration),
      ),
    }),
  ),
);

const ebsTags = resourceRequest(
  ECS.EBSTagSpecification.pipe(
    Schema.fieldsAssign({
      tags: Schema.optionalKey(Schema.Array(declaredTag)),
    }),
  ),
);

const ebs = resourceRequest(
  ECS.ServiceManagedEBSVolumeConfiguration.pipe(
    Schema.fieldsAssign({
      tagSpecifications: Schema.optionalKey(Schema.Array(ebsTags)),
    }),
  ),
);

const serviceVolume = resourceRequest(
  ECS.ServiceVolumeConfiguration.pipe(
    Schema.fieldsAssign({
      managedEBSVolume: Schema.optionalKey(ebs),
    }),
  ),
);

const monitoring = resourceRequest(
  ECS.MonitoringConfiguration.pipe(
    Schema.fieldsAssign({
      metricConfigurations: Schema.optionalKey(
        Schema.Array(resourceRequest(ECS.MetricConfiguration)),
      ),
    }),
  ),
);

/**
 * The service declaration calls an ordered list of placement strategies
 * PlacementStrategies. Both ECS writes accept that list under placementStrategy.
 *
 * @see ../../../../refs/aws-api-models/models/ecs/service/2014-11-13/ecs-2014-11-13.json (CreateServiceRequest and UpdateServiceRequest)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (fieldsAssign and encodeKeys)
 */
export const serviceRequest = resourceRequest(
  ECS.CreateServiceRequest.pipe(
    Schema.fieldsAssign({
      loadBalancers: Schema.optionalKey(Schema.Array(loadBalancer)),
      serviceRegistries: Schema.optionalKey(
        Schema.Array(resourceRequest(ECS.ServiceRegistry)),
      ),
      capacityProviderStrategy: Schema.optionalKey(
        Schema.Array(resourceRequest(ECS.CapacityProviderStrategyItem)),
      ),
      deploymentConfiguration: Schema.optionalKey(deployment),
      placementConstraints: Schema.optionalKey(
        Schema.Array(resourceRequest(ECS.PlacementConstraint)),
      ),
      placementStrategy: Schema.optionalKey(
        Schema.Array(resourceRequest(ECS.PlacementStrategy)),
      ),
      networkConfiguration: Schema.optionalKey(network),
      deploymentController: Schema.optionalKey(
        resourceRequest(ECS.DeploymentController),
      ),
      tags: Schema.optionalKey(Schema.Array(declaredTag)),
      serviceConnectConfiguration: Schema.optionalKey(connect),
      volumeConfigurations: Schema.optionalKey(Schema.Array(serviceVolume)),
      vpcLatticeConfigurations: Schema.optionalKey(
        Schema.Array(resourceRequest(ECS.VpcLatticeConfiguration)),
      ),
      monitoring: Schema.optionalKey(monitoring),
    }),
  ),
  { placementStrategy: "PlacementStrategies" },
);
