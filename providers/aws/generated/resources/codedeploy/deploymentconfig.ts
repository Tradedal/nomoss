// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const MinimumHealthyHosts = Schema.Struct({
  Value: Schema.Int,
  Type: Schema.String,
}).annotate({ identifier: "MinimumHealthyHosts" });

const MinimumHealthyHostsPerZone = Schema.Struct({
  Value: Schema.Int,
  Type: Schema.String,
}).annotate({ identifier: "MinimumHealthyHostsPerZone" });

const ZonalConfig = Schema.Struct({
  FirstZoneMonitorDurationInSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(Schema.isInt()),
  ),
  MonitorDurationInSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(Schema.isInt()),
  ),
  MinimumHealthyHostsPerZone: Schema.optionalKey(MinimumHealthyHostsPerZone),
}).annotate({ identifier: "ZonalConfig" });

const TimeBasedLinear = Schema.Struct({
  LinearInterval: Schema.Int,
  LinearPercentage: Schema.Int,
}).annotate({ identifier: "TimeBasedLinear" });

const TimeBasedCanary = Schema.Struct({
  CanaryPercentage: Schema.Int,
  CanaryInterval: Schema.Int,
}).annotate({ identifier: "TimeBasedCanary" });

const TrafficRoutingConfig = Schema.Struct({
  Type: Schema.String,
  TimeBasedLinear: Schema.optionalKey(TimeBasedLinear),
  TimeBasedCanary: Schema.optionalKey(TimeBasedCanary),
}).annotate({ identifier: "TrafficRoutingConfig" });

const ResourceInputProperties = Schema.Struct({
  ComputePlatform: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The destination platform type for the deployment (Lambda, Server, or ECS).",
    }),
  ),
  DeploymentConfigName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A name for the deployment configuration. If you don't specify a name, AWS CloudFormation generates a unique physical ID and uses that ID for the deployment configuration name. For more information, see Name Type.",
    }),
  ),
  MinimumHealthyHosts: Schema.optionalKey(MinimumHealthyHosts),
  ZonalConfig: Schema.optionalKey(ZonalConfig),
  TrafficRoutingConfig: Schema.optionalKey(TrafficRoutingConfig),
});

export type AWSDeploymentConfigProps =
  typeof AWSDeploymentConfigPropsSchema.Type;

export const AWSDeploymentConfigResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "codedeploy",
    resource: "deploymentconfig",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["DeploymentConfigName"],
        ["MinimumHealthyHosts"],
        ["ComputePlatform"],
        ["ZonalConfig"],
        ["TrafficRoutingConfig"],
      ],
    },
    primaryIdentifier: ["/properties/DeploymentConfigName"],
  });

export const AWSDeploymentConfigPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDeploymentConfigResourceSchema,
);

export type AWSDeploymentConfigOutputs =
  typeof AWSDeploymentConfigOutputsSchema.Type;

export const AWSDeploymentConfigOutputsSchema = Schema.Struct({
  DeploymentConfigName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A name for the deployment configuration. If you don't specify a name, AWS CloudFormation generates a unique physical ID and uses that ID for the deployment configuration name. For more information, see Name Type.",
    }),
  ),
});

export type AWSDeploymentConfigRequest =
  typeof AWSDeploymentConfigRequestSchema.Type;

export const AWSDeploymentConfigRequestSchema = ResourceInputProperties;

/**
 * The AWSDeploymentConfigResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDeploymentConfigResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("codedeploy"),
  resource: Schema.tag("deploymentconfig"),
});

/**
 * The AWSDeploymentConfigResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDeploymentConfigResource<
  Props = AWSDeploymentConfigProps,
> extends ResourceDeclaration<
  typeof AWSDeploymentConfigResourceTypeSchema.Type,
  Props
> {
  /**
   * The DeploymentConfigName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DeploymentConfigName() {
    return this.readOutput(
      "DeploymentConfigName",
      Schema.requiredKey(
        AWSDeploymentConfigOutputsSchema.fields.DeploymentConfigName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDeploymentConfigOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDeploymentConfigOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDeploymentConfigDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDeploymentConfigDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDeploymentConfigResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDeploymentConfigResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDeploymentConfigResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDeploymentConfigResource(fields);
}

/**
 * The AWSDeploymentConfig function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDeploymentConfig = Effect.fn("AWSDeploymentConfig")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDeploymentConfigProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDeploymentConfigPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDeploymentConfigResourceTypeSchema,
      {
        propsSchema: AWSDeploymentConfigPropsSchema,
        requestSchema: AWSDeploymentConfigRequestSchema,
        outputsSchema: AWSDeploymentConfigOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDeploymentConfigResource =
      createAWSDeploymentConfigDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
