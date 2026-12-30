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

const Alarm = Schema.Struct({
  AlarmName: Schema.String.annotate({
    description: "The name of the CloudWatch alarm.",
  }),
}).annotate({ identifier: "Alarm" });

const AutoRollbackConfig = Schema.Struct({
  Alarms: Schema.Array(Alarm)
    .annotate({
      description:
        "List of CloudWatch alarms to monitor during the deployment. If any alarm goes off, the deployment is rolled back.",
    })
    .check(Schema.isUnique()),
}).annotate({ identifier: "AutoRollbackConfig" });

const CapacitySize = Schema.Struct({
  Type: Schema.String.annotate({
    description:
      "Specifies whether the `Value` is an instance count or a capacity unit.",
  }),
  Value: Schema.Number.annotate({
    description:
      "The value representing either the number of instances or the number of capacity units.",
  }).check(Schema.isInt()),
}).annotate({ identifier: "CapacitySize" });

const TrafficRoutingConfig = Schema.Struct({
  CanarySize: Schema.optionalKey(CapacitySize),
  LinearStepSize: Schema.optionalKey(CapacitySize),
  Type: Schema.String.annotate({
    description:
      "Specifies the type of traffic routing (e.g., 'AllAtOnce', 'Canary', 'Linear').",
  }),
  WaitIntervalInSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specifies the wait interval between traffic shifts, in seconds.",
    }).check(Schema.isInt()),
  ),
}).annotate({ identifier: "TrafficRoutingConfig" });

const BlueGreenUpdatePolicy = Schema.Struct({
  MaximumExecutionTimeoutInSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum time allowed for the blue/green update, in seconds.",
    }).check(Schema.isInt()),
  ),
  TerminationWaitInSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The wait time before terminating the old endpoint during a blue/green deployment.",
    }).check(Schema.isInt()),
  ),
  TrafficRoutingConfiguration: TrafficRoutingConfig,
}).annotate({ identifier: "BlueGreenUpdatePolicy" });

const RollingUpdatePolicy = Schema.Struct({
  MaximumBatchSize: CapacitySize,
  MaximumExecutionTimeoutInSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum time allowed for the rolling update, in seconds.",
    }).check(Schema.isInt()),
  ),
  RollbackMaximumBatchSize: Schema.optionalKey(CapacitySize),
  WaitIntervalInSeconds: Schema.Number.annotate({
    description:
      "The time to wait between steps during the rolling update, in seconds.",
  }).check(Schema.isInt()),
}).annotate({ identifier: "RollingUpdatePolicy" });

const DeploymentConfig = Schema.Struct({
  AutoRollbackConfiguration: Schema.optionalKey(AutoRollbackConfig),
  BlueGreenUpdatePolicy: Schema.optionalKey(BlueGreenUpdatePolicy),
  RollingUpdatePolicy: Schema.optionalKey(RollingUpdatePolicy),
}).annotate({ identifier: "DeploymentConfig" });

const VariantProperty = Schema.Struct({
  VariantPropertyType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of variant property (e.g., 'DesiredInstanceCount', 'DesiredWeight', 'DataCaptureConfig').",
    }),
  ),
}).annotate({ identifier: "VariantProperty" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The key of the tag." }),
  Value: Schema.String.annotate({ description: "The value of the tag." }),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  DeploymentConfig: Schema.optionalKey(DeploymentConfig),
  EndpointConfigName: Schema.String.annotate({
    description:
      "The name of the endpoint configuration for the SageMaker endpoint. This is a required property.",
  }),
  ExcludeRetainedVariantProperties: Schema.optionalKey(
    Schema.Array(VariantProperty).annotate({
      description:
        "Specifies a list of variant properties that you want to exclude when updating an endpoint.",
    }),
  ),
  RetainAllVariantProperties: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When set to true, retains all variant properties for an endpoint when it is updated.",
    }),
  ),
  RetainDeploymentConfig: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When set to true, retains the deployment configuration during endpoint updates.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "An array of key-value pairs to apply to this resource.",
    }),
  ),
});

export type AWSEndpointProps = typeof AWSEndpointPropsSchema.Type;

export const AWSEndpointResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "sagemaker",
  resource: "endpoint",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["EndpointName"]],
  },
  primaryIdentifier: ["/properties/EndpointArn"],
});

export const AWSEndpointPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEndpointResourceSchema,
);

export type AWSEndpointOutputs = typeof AWSEndpointOutputsSchema.Type;

export const AWSEndpointOutputsSchema = Schema.Struct({
  EndpointArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the endpoint.",
    }),
  ),
  EndpointName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the SageMaker endpoint. This name must be unique within an AWS Region.",
    }),
  ),
});

export type AWSEndpointRequest = typeof AWSEndpointRequestSchema.Type;

export const AWSEndpointRequestSchema = ResourceInputProperties;

/**
 * The AWSEndpointResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEndpointResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("endpoint"),
});

/**
 * The AWSEndpointResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEndpointResource<
  Props = AWSEndpointProps,
> extends ResourceDeclaration<
  typeof AWSEndpointResourceTypeSchema.Type,
  Props
> {
  /**
   * The EndpointArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EndpointArn() {
    return this.readOutput(
      "EndpointArn",
      Schema.requiredKey(AWSEndpointOutputsSchema.fields.EndpointArn),
    );
  }
  /**
   * The EndpointName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EndpointName() {
    return this.readOutput(
      "EndpointName",
      Schema.requiredKey(AWSEndpointOutputsSchema.fields.EndpointName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEndpointOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEndpointOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEndpointDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEndpointDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEndpointResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEndpointResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEndpointResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEndpointResource(fields);
}

/**
 * The AWSEndpoint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEndpoint = Effect.fn("AWSEndpoint")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEndpointProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSEndpointPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEndpointResourceTypeSchema,
    {
      propsSchema: AWSEndpointPropsSchema,
      requestSchema: AWSEndpointRequestSchema,
      outputsSchema: AWSEndpointOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEndpointResource = createAWSEndpointDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
