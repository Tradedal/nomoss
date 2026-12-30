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
  new globalThis.RegExp("[a-zA-Z0-9:_-]+", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The tag's key." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "The tag's value." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  MetricName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the custom metric. This will be used in the metric report submitted from the device/thing. Shouldn't begin with aws: . Cannot be updated once defined.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
  DisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Field represents a friendly name in the console for the custom metric; it doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. Can be updated once defined.",
    }).check(Schema.isMaxCodePoints(128)),
  ),
  MetricType: Schema.Literals([
    "string-list",
    "ip-address-list",
    "number-list",
    "number",
  ]).annotate({
    description:
      "The type of the custom metric. Types include string-list, ip-address-list, number-list, and number.",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSCustomMetricProps = typeof AWSCustomMetricPropsSchema.Type;

export const AWSCustomMetricResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iot",
    resource: "custommetric",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["MetricName"], ["MetricType"]],
    },
    primaryIdentifier: ["/properties/MetricName"],
  });

export const AWSCustomMetricPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCustomMetricResourceSchema,
);

export type AWSCustomMetricOutputs = typeof AWSCustomMetricOutputsSchema.Type;

export const AWSCustomMetricOutputsSchema = Schema.Struct({
  MetricArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Number (ARN) of the custom metric.",
    }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
  ),
  MetricName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the custom metric. This will be used in the metric report submitted from the device/thing. Shouldn't begin with aws: . Cannot be updated once defined.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
});

export type AWSCustomMetricRequest = typeof AWSCustomMetricRequestSchema.Type;

export const AWSCustomMetricRequestSchema = ResourceInputProperties;

/**
 * The AWSCustomMetricResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCustomMetricResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iot"),
  resource: Schema.tag("custommetric"),
});

/**
 * The AWSCustomMetricResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCustomMetricResource<
  Props = AWSCustomMetricProps,
> extends ResourceDeclaration<
  typeof AWSCustomMetricResourceTypeSchema.Type,
  Props
> {
  /**
   * The MetricArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MetricArn() {
    return this.readOutput(
      "MetricArn",
      Schema.requiredKey(AWSCustomMetricOutputsSchema.fields.MetricArn),
    );
  }
  /**
   * The MetricName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MetricName() {
    return this.readOutput(
      "MetricName",
      Schema.requiredKey(AWSCustomMetricOutputsSchema.fields.MetricName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCustomMetricOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCustomMetricOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCustomMetricDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCustomMetricDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCustomMetricResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCustomMetricResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCustomMetricResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCustomMetricResource(fields);
}

/**
 * The AWSCustomMetric function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCustomMetric = Effect.fn("AWSCustomMetric")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCustomMetricProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSCustomMetricPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCustomMetricResourceTypeSchema,
    {
      propsSchema: AWSCustomMetricPropsSchema,
      requestSchema: AWSCustomMetricRequestSchema,
      outputsSchema: AWSCustomMetricOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCustomMetricResource = createAWSCustomMetricDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
