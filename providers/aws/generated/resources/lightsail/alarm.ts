// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("\\w[\\w\\-]*\\w", "u"),
);

const ResourceInputProperties = Schema.Struct({
  AlarmName: Schema.String.annotate({
    description:
      "The name for the alarm. Specify the name of an existing alarm to update, and overwrite the previous configuration of the alarm.",
  }).check(resourcePattern_1),
  MonitoredResourceName: Schema.String.annotate({
    description: "The name of the Lightsail resource that the alarm monitors.",
  }),
  MetricName: Schema.String.annotate({
    description: "The name of the metric to associate with the alarm.",
  }),
  ComparisonOperator: Schema.String.annotate({
    description:
      "The arithmetic operation to use when comparing the specified statistic to the threshold. The specified statistic value is used as the first operand.",
  }),
  ContactProtocols: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The contact protocols to use for the alarm, such as Email, SMS (text messaging), or both.",
      })
      .check(Schema.isUnique()),
  ),
  DatapointsToAlarm: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The number of data points that must be not within the specified threshold to trigger the alarm. If you are setting an "M out of N" alarm, this value (datapointsToAlarm) is the M.',
    }).check(Schema.isInt()),
  ),
  EvaluationPeriods: Schema.Number.annotate({
    description:
      'The number of most recent periods over which data is compared to the specified threshold. If you are setting an "M out of N" alarm, this value (evaluationPeriods) is the N.',
  }).check(Schema.isInt()),
  NotificationEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the alarm is enabled. Notifications are enabled by default if you don't specify this parameter.",
    }),
  ),
  NotificationTriggers: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description: "The alarm states that trigger a notification.",
      })
      .check(Schema.isUnique()),
  ),
  Threshold: Schema.Number.annotate({
    description: "The value against which the specified statistic is compared.",
  }).check(Schema.isFinite()),
  TreatMissingData: Schema.optionalKey(
    Schema.String.annotate({
      description: "Sets how this alarm will handle missing data points.",
    }),
  ),
});

export type AWSAlarmProps = typeof AWSAlarmPropsSchema.Type;

export const AWSAlarmResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "lightsail",
  resource: "alarm",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AlarmName"], ["MonitoredResourceName"], ["MetricName"]],
  },
  primaryIdentifier: ["/properties/AlarmName"],
});

export const AWSAlarmPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAlarmResourceSchema,
);

export type AWSAlarmOutputs = typeof AWSAlarmOutputsSchema.Type;

export const AWSAlarmOutputsSchema = Schema.Struct({
  AlarmArn: Schema.optionalKey(Schema.String),
  State: Schema.optionalKey(
    Schema.String.annotate({ description: "The current state of the alarm." }),
  ),
  AlarmName: Schema.String.annotate({
    description:
      "The name for the alarm. Specify the name of an existing alarm to update, and overwrite the previous configuration of the alarm.",
  }).check(resourcePattern_1),
});

export type AWSAlarmRequest = typeof AWSAlarmRequestSchema.Type;

export const AWSAlarmRequestSchema = ResourceInputProperties;

/**
 * The AWSAlarmResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAlarmResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lightsail"),
  resource: Schema.tag("alarm"),
});

/**
 * The AWSAlarmResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAlarmResource<
  Props = AWSAlarmProps,
> extends ResourceDeclaration<typeof AWSAlarmResourceTypeSchema.Type, Props> {
  /**
   * The AlarmArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AlarmArn() {
    return this.readOutput(
      "AlarmArn",
      Schema.requiredKey(AWSAlarmOutputsSchema.fields.AlarmArn),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSAlarmOutputsSchema.fields.State),
    );
  }
  /**
   * The AlarmName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AlarmName() {
    return this.readOutput("AlarmName", AWSAlarmOutputsSchema.fields.AlarmName);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAlarmOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSAlarmOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAlarmDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAlarmDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSAlarmResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAlarmResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAlarmResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAlarmResource(fields);
}

/**
 * The AWSAlarm function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAlarm = Effect.fn("AWSAlarm")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAlarmProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAlarmPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSAlarmResourceTypeSchema, {
    propsSchema: AWSAlarmPropsSchema,
    requestSchema: AWSAlarmRequestSchema,
    outputsSchema: AWSAlarmOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSAlarmResource = createAWSAlarmDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
