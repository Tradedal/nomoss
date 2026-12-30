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

const MetricCharacteristics = Schema.Struct({
  PeriodicSpikes: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "MetricCharacteristics" });

const Range = Schema.Struct({
  EndTime: Schema.String,
  StartTime: Schema.String,
}).annotate({ identifier: "Range" });

const Configuration = Schema.Struct({
  MetricTimeZone: Schema.optionalKey(Schema.String),
  ExcludedTimeRanges: Schema.optionalKey(Schema.Array(Range)),
}).annotate({ identifier: "Configuration" });

const Dimension = Schema.Struct({
  Value: Schema.String,
  Name: Schema.String,
}).annotate({ identifier: "Dimension" });

const Metric = Schema.Struct({
  MetricName: Schema.String,
  Dimensions: Schema.optionalKey(Schema.Array(Dimension)),
  Namespace: Schema.String,
}).annotate({ identifier: "Metric" });

const MetricStat = Schema.Struct({
  Period: Schema.Int,
  Metric: Metric,
  Stat: Schema.String,
  Unit: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MetricStat" });

const MetricDataQuery = Schema.Struct({
  AccountId: Schema.optionalKey(Schema.String),
  ReturnData: Schema.optionalKey(Schema.Boolean),
  Expression: Schema.optionalKey(Schema.String),
  MetricStat: Schema.optionalKey(MetricStat),
  Label: Schema.optionalKey(Schema.String),
  Period: Schema.optionalKey(Schema.Int),
  Id: Schema.String,
}).annotate({ identifier: "MetricDataQuery" });

const MetricMathAnomalyDetector = Schema.Struct({
  MetricDataQueries: Schema.optionalKey(Schema.Array(MetricDataQuery)),
}).annotate({ identifier: "MetricMathAnomalyDetector" });

const SingleMetricAnomalyDetector = Schema.Struct({
  MetricName: Schema.optionalKey(Schema.String),
  Dimensions: Schema.optionalKey(Schema.Array(Dimension)),
  AccountId: Schema.optionalKey(Schema.String),
  Stat: Schema.optionalKey(Schema.String),
  Namespace: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SingleMetricAnomalyDetector" });

const ResourceInputProperties = Schema.Struct({
  MetricCharacteristics: Schema.optionalKey(MetricCharacteristics),
  MetricName: Schema.optionalKey(Schema.String),
  Stat: Schema.optionalKey(Schema.String),
  Configuration: Schema.optionalKey(Configuration),
  MetricMathAnomalyDetector: Schema.optionalKey(MetricMathAnomalyDetector),
  Dimensions: Schema.optionalKey(Schema.Array(Dimension)),
  Namespace: Schema.optionalKey(Schema.String),
  SingleMetricAnomalyDetector: Schema.optionalKey(SingleMetricAnomalyDetector),
});

export type AWSAnomalyDetectorProps = typeof AWSAnomalyDetectorPropsSchema.Type;

export const AWSAnomalyDetectorResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudwatch",
    resource: "anomalydetector",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["Dimensions"],
        ["MetricCharacteristics"],
        ["MetricName"],
        ["Namespace"],
        ["SingleMetricAnomalyDetector"],
        ["MetricMathAnomalyDetector"],
        ["Stat"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSAnomalyDetectorPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAnomalyDetectorResourceSchema,
);

export type AWSAnomalyDetectorOutputs =
  typeof AWSAnomalyDetectorOutputsSchema.Type;

export const AWSAnomalyDetectorOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSAnomalyDetectorRequest =
  typeof AWSAnomalyDetectorRequestSchema.Type;

export const AWSAnomalyDetectorRequestSchema = ResourceInputProperties;

/**
 * The AWSAnomalyDetectorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAnomalyDetectorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudwatch"),
  resource: Schema.tag("anomalydetector"),
});

/**
 * The AWSAnomalyDetectorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAnomalyDetectorResource<
  Props = AWSAnomalyDetectorProps,
> extends ResourceDeclaration<
  typeof AWSAnomalyDetectorResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSAnomalyDetectorOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAnomalyDetectorOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAnomalyDetectorOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAnomalyDetectorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAnomalyDetectorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAnomalyDetectorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAnomalyDetectorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAnomalyDetectorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAnomalyDetectorResource(fields);
}

/**
 * The AWSAnomalyDetector function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAnomalyDetector = Effect.fn("AWSAnomalyDetector")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAnomalyDetectorProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSAnomalyDetectorPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAnomalyDetectorResourceTypeSchema,
      {
        propsSchema: AWSAnomalyDetectorPropsSchema,
        requestSchema: AWSAnomalyDetectorRequestSchema,
        outputsSchema: AWSAnomalyDetectorOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAnomalyDetectorResource =
      createAWSAnomalyDetectorDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
