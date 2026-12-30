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

const TagFilter = Schema.Struct({
  Values: Schema.optionalKey(Schema.Array(Schema.String)),
  Key: Schema.String,
}).annotate({ identifier: "TagFilter" });

const ApplicationSource = Schema.Struct({
  CloudFormationStackARN: Schema.optionalKey(Schema.String),
  TagFilters: Schema.optionalKey(Schema.Array(TagFilter)),
}).annotate({ identifier: "ApplicationSource" });

const PredefinedScalingMetricSpecification = Schema.Struct({
  ResourceLabel: Schema.optionalKey(Schema.String),
  PredefinedScalingMetricType: Schema.String,
}).annotate({ identifier: "PredefinedScalingMetricSpecification" });

const MetricDimension = Schema.Struct({
  Value: Schema.String,
  Name: Schema.String,
}).annotate({ identifier: "MetricDimension" });

const CustomizedScalingMetricSpecification = Schema.Struct({
  MetricName: Schema.String,
  Statistic: Schema.String,
  Dimensions: Schema.optionalKey(Schema.Array(MetricDimension)),
  Unit: Schema.optionalKey(Schema.String),
  Namespace: Schema.String,
}).annotate({ identifier: "CustomizedScalingMetricSpecification" });

const TargetTrackingConfiguration = Schema.Struct({
  ScaleOutCooldown: Schema.optionalKey(Schema.Int),
  TargetValue: Schema.Finite,
  PredefinedScalingMetricSpecification: Schema.optionalKey(
    PredefinedScalingMetricSpecification,
  ),
  DisableScaleIn: Schema.optionalKey(Schema.Boolean),
  ScaleInCooldown: Schema.optionalKey(Schema.Int),
  EstimatedInstanceWarmup: Schema.optionalKey(Schema.Int),
  CustomizedScalingMetricSpecification: Schema.optionalKey(
    CustomizedScalingMetricSpecification,
  ),
}).annotate({ identifier: "TargetTrackingConfiguration" });

const CustomizedLoadMetricSpecification = Schema.Struct({
  MetricName: Schema.String,
  Statistic: Schema.String,
  Dimensions: Schema.optionalKey(Schema.Array(MetricDimension)),
  Unit: Schema.optionalKey(Schema.String),
  Namespace: Schema.String,
}).annotate({ identifier: "CustomizedLoadMetricSpecification" });

const PredefinedLoadMetricSpecification = Schema.Struct({
  PredefinedLoadMetricType: Schema.String,
  ResourceLabel: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PredefinedLoadMetricSpecification" });

const ScalingInstruction = Schema.Struct({
  DisableDynamicScaling: Schema.optionalKey(Schema.Boolean),
  ServiceNamespace: Schema.String,
  PredictiveScalingMaxCapacityBehavior: Schema.optionalKey(Schema.String),
  ScalableDimension: Schema.String,
  ScalingPolicyUpdateBehavior: Schema.optionalKey(Schema.String),
  MinCapacity: Schema.Int,
  TargetTrackingConfigurations: Schema.Array(TargetTrackingConfiguration),
  PredictiveScalingMaxCapacityBuffer: Schema.optionalKey(Schema.Int),
  CustomizedLoadMetricSpecification: Schema.optionalKey(
    CustomizedLoadMetricSpecification,
  ),
  PredefinedLoadMetricSpecification: Schema.optionalKey(
    PredefinedLoadMetricSpecification,
  ),
  ResourceId: Schema.String,
  ScheduledActionBufferTime: Schema.optionalKey(Schema.Int),
  MaxCapacity: Schema.Int,
  PredictiveScalingMode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ScalingInstruction" });

const ResourceInputProperties = Schema.Struct({
  ApplicationSource: ApplicationSource,
  ScalingInstructions: Schema.Array(ScalingInstruction),
});

export type AWSScalingPlanProps = typeof AWSScalingPlanPropsSchema.Type;

export const AWSScalingPlanResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "autoscalingplans",
    resource: "scalingplan",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  },
);

export const AWSScalingPlanPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSScalingPlanResourceSchema,
);

export type AWSScalingPlanOutputs = typeof AWSScalingPlanOutputsSchema.Type;

export const AWSScalingPlanOutputsSchema = Schema.Struct({
  ScalingPlanVersion: Schema.optionalKey(Schema.String),
  ScalingPlanName: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
});

export type AWSScalingPlanRequest = typeof AWSScalingPlanRequestSchema.Type;

export const AWSScalingPlanRequestSchema = ResourceInputProperties;

/**
 * The AWSScalingPlanResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSScalingPlanResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("autoscalingplans"),
  resource: Schema.tag("scalingplan"),
});

/**
 * The AWSScalingPlanResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSScalingPlanResource<
  Props = AWSScalingPlanProps,
> extends ResourceDeclaration<
  typeof AWSScalingPlanResourceTypeSchema.Type,
  Props
> {
  /**
   * The ScalingPlanVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ScalingPlanVersion() {
    return this.readOutput(
      "ScalingPlanVersion",
      Schema.requiredKey(AWSScalingPlanOutputsSchema.fields.ScalingPlanVersion),
    );
  }
  /**
   * The ScalingPlanName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ScalingPlanName() {
    return this.readOutput(
      "ScalingPlanName",
      Schema.requiredKey(AWSScalingPlanOutputsSchema.fields.ScalingPlanName),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSScalingPlanOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSScalingPlanOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSScalingPlanOutputsSchema.fields, name);
  }
}

/**
 * The createAWSScalingPlanDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSScalingPlanDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSScalingPlanResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSScalingPlanResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSScalingPlanResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSScalingPlanResource(fields);
}

/**
 * The AWSScalingPlan function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSScalingPlan = Effect.fn("AWSScalingPlan")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSScalingPlanProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSScalingPlanPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSScalingPlanResourceTypeSchema,
    {
      propsSchema: AWSScalingPlanPropsSchema,
      requestSchema: AWSScalingPlanRequestSchema,
      outputsSchema: AWSScalingPlanOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSScalingPlanResource = createAWSScalingPlanDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
