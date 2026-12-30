// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const RealtimeMetricsSubscriptionConfig = Schema.Struct({
  RealtimeMetricsSubscriptionStatus: Schema.Literals([
    "Enabled",
    "Disabled",
  ]).annotate({
    description:
      "A flag that indicates whether additional CloudWatch metrics are enabled for a given CloudFront distribution.",
  }),
}).annotate({
  description:
    "A subscription configuration for additional CloudWatch metrics.",
  identifier: "RealtimeMetricsSubscriptionConfig",
});

const MonitoringSubscription = Schema.Struct({
  RealtimeMetricsSubscriptionConfig: Schema.optionalKey(
    RealtimeMetricsSubscriptionConfig,
  ),
}).annotate({
  description:
    "A monitoring subscription. This structure contains information about whether additional CloudWatch metrics are enabled for a given CloudFront distribution.",
  identifier: "MonitoringSubscription",
});

export type AWSMonitoringSubscriptionProps =
  typeof AWSMonitoringSubscriptionPropsSchema.Type;

export const AWSMonitoringSubscriptionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudfront",
    resource: "monitoringsubscription",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DistributionId"]],
    },
    primaryIdentifier: ["/properties/DistributionId"],
  });

export const AWSMonitoringSubscriptionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DistributionId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("cloudfront"),
            resource: Schema.Literal("distribution"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Id"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The ID of the distribution that you are enabling metrics for.",
      }),
    ]),
    MonitoringSubscription: MonitoringSubscription,
  }),
  AWSMonitoringSubscriptionResourceSchema,
);

export type AWSMonitoringSubscriptionOutputs =
  typeof AWSMonitoringSubscriptionOutputsSchema.Type;

export const AWSMonitoringSubscriptionOutputsSchema = Schema.Struct({
  DistributionId: Schema.String.annotate({
    description:
      "The ID of the distribution that you are enabling metrics for.",
  }),
});

export type AWSMonitoringSubscriptionRequest =
  typeof AWSMonitoringSubscriptionRequestSchema.Type;

export const AWSMonitoringSubscriptionRequestSchema = Schema.Struct({
  DistributionId: Schema.String.annotate({
    description:
      "The ID of the distribution that you are enabling metrics for.",
  }),
  MonitoringSubscription: MonitoringSubscription,
});

/**
 * The AWSMonitoringSubscriptionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMonitoringSubscriptionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudfront"),
  resource: Schema.tag("monitoringsubscription"),
});

/**
 * The AWSMonitoringSubscriptionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMonitoringSubscriptionResource<
  Props = AWSMonitoringSubscriptionProps,
> extends ResourceDeclaration<
  typeof AWSMonitoringSubscriptionResourceTypeSchema.Type,
  Props
> {
  /**
   * The DistributionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DistributionId() {
    return this.readOutput(
      "DistributionId",
      AWSMonitoringSubscriptionOutputsSchema.fields.DistributionId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSMonitoringSubscriptionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSMonitoringSubscriptionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSMonitoringSubscriptionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMonitoringSubscriptionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMonitoringSubscriptionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMonitoringSubscriptionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMonitoringSubscriptionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMonitoringSubscriptionResource(fields);
}

/**
 * The AWSMonitoringSubscription function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMonitoringSubscription = Effect.fn("AWSMonitoringSubscription")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSMonitoringSubscriptionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSMonitoringSubscriptionPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSMonitoringSubscriptionResourceTypeSchema,
      {
        propsSchema: AWSMonitoringSubscriptionPropsSchema,
        requestSchema: AWSMonitoringSubscriptionRequestSchema,
        outputsSchema: AWSMonitoringSubscriptionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSMonitoringSubscriptionResource =
      createAWSMonitoringSubscriptionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
