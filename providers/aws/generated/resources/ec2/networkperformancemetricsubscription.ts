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

const ResourceInputProperties = Schema.Struct({
  Source: Schema.String.annotate({
    description:
      "The starting Region or Availability Zone for metric to subscribe to.",
  }),
  Destination: Schema.String.annotate({
    description:
      "The target Region or Availability Zone for the metric to subscribe to.",
  }),
  Metric: Schema.String.annotate({
    description: "The metric type to subscribe to.",
  }),
  Statistic: Schema.String.annotate({
    description: "The statistic to subscribe to.",
  }),
});

export type AWSNetworkPerformanceMetricSubscriptionProps =
  typeof AWSNetworkPerformanceMetricSubscriptionPropsSchema.Type;

export const AWSNetworkPerformanceMetricSubscriptionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "networkperformancemetricsubscription",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Source"], ["Destination"], ["Metric"], ["Statistic"]],
    },
    primaryIdentifier: [
      "/properties/Source",
      "/properties/Destination",
      "/properties/Metric",
      "/properties/Statistic",
    ],
  });

export const AWSNetworkPerformanceMetricSubscriptionPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSNetworkPerformanceMetricSubscriptionResourceSchema,
  );

export type AWSNetworkPerformanceMetricSubscriptionOutputs =
  typeof AWSNetworkPerformanceMetricSubscriptionOutputsSchema.Type;

export const AWSNetworkPerformanceMetricSubscriptionOutputsSchema =
  Schema.Struct({
    Source: Schema.String.annotate({
      description:
        "The starting Region or Availability Zone for metric to subscribe to.",
    }),
    Destination: Schema.String.annotate({
      description:
        "The target Region or Availability Zone for the metric to subscribe to.",
    }),
    Metric: Schema.String.annotate({
      description: "The metric type to subscribe to.",
    }),
    Statistic: Schema.String.annotate({
      description: "The statistic to subscribe to.",
    }),
  });

export type AWSNetworkPerformanceMetricSubscriptionRequest =
  typeof AWSNetworkPerformanceMetricSubscriptionRequestSchema.Type;

export const AWSNetworkPerformanceMetricSubscriptionRequestSchema =
  ResourceInputProperties;

/**
 * The AWSNetworkPerformanceMetricSubscriptionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNetworkPerformanceMetricSubscriptionResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("ec2"),
    resource: Schema.tag("networkperformancemetricsubscription"),
  });

/**
 * The AWSNetworkPerformanceMetricSubscriptionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSNetworkPerformanceMetricSubscriptionResource<
  Props = AWSNetworkPerformanceMetricSubscriptionProps,
> extends ResourceDeclaration<
  typeof AWSNetworkPerformanceMetricSubscriptionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Source getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Source() {
    return this.readOutput(
      "Source",
      AWSNetworkPerformanceMetricSubscriptionOutputsSchema.fields.Source,
    );
  }
  /**
   * The Destination getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Destination() {
    return this.readOutput(
      "Destination",
      AWSNetworkPerformanceMetricSubscriptionOutputsSchema.fields.Destination,
    );
  }
  /**
   * The Metric getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Metric() {
    return this.readOutput(
      "Metric",
      AWSNetworkPerformanceMetricSubscriptionOutputsSchema.fields.Metric,
    );
  }
  /**
   * The Statistic getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Statistic() {
    return this.readOutput(
      "Statistic",
      AWSNetworkPerformanceMetricSubscriptionOutputsSchema.fields.Statistic,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSNetworkPerformanceMetricSubscriptionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSNetworkPerformanceMetricSubscriptionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSNetworkPerformanceMetricSubscriptionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSNetworkPerformanceMetricSubscriptionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSNetworkPerformanceMetricSubscriptionResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNetworkPerformanceMetricSubscriptionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSNetworkPerformanceMetricSubscriptionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSNetworkPerformanceMetricSubscriptionResource(fields);
}

/**
 * The AWSNetworkPerformanceMetricSubscription function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSNetworkPerformanceMetricSubscription = Effect.fn(
  "AWSNetworkPerformanceMetricSubscription",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSNetworkPerformanceMetricSubscriptionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSNetworkPerformanceMetricSubscriptionPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSNetworkPerformanceMetricSubscriptionResourceTypeSchema,
    {
      propsSchema: AWSNetworkPerformanceMetricSubscriptionPropsSchema,
      requestSchema: AWSNetworkPerformanceMetricSubscriptionRequestSchema,
      outputsSchema: AWSNetworkPerformanceMetricSubscriptionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSNetworkPerformanceMetricSubscriptionResource =
    createAWSNetworkPerformanceMetricSubscriptionDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
