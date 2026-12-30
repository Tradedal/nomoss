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
  new globalThis.RegExp(
    "^([0-2]\\d{3})-(0[0-9]|1[0-2])-([0-2]\\d|3[01])T([01]\\d|2[0-4]):([0-5]\\d):([0-6]\\d)((\\.\\d{3})?)Z$",
    "u",
  ),
);

const AggregationType = Schema.Struct({
  Name: Schema.String.annotate({
    description:
      "Fleet Indexing aggregation type names such as Statistics, Percentiles and Cardinality",
  }),
  Values: Schema.Array(Schema.String).annotate({
    description: "Fleet Indexing aggregation type values",
  }),
}).annotate({
  description: "Aggregation types supported by Fleet Indexing",
  identifier: "AggregationType",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The tag's key" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "The tag's value" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  MetricName: Schema.String.annotate({
    description: "The name of the fleet metric",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of a fleet metric",
    }),
  ),
  QueryString: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Fleet Indexing query used by a fleet metric",
    }),
  ),
  Period: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The period of metric emission in seconds",
    }).check(Schema.isInt()),
  ),
  AggregationField: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The aggregation field to perform aggregation and metric emission",
    }),
  ),
  QueryVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The version of a Fleet Indexing query used by a fleet metric",
    }),
  ),
  IndexName: Schema.optionalKey(
    Schema.String.annotate({ description: "The index name of a fleet metric" }),
  ),
  Unit: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unit of data points emitted by a fleet metric",
    }),
  ),
  AggregationType: Schema.optionalKey(AggregationType),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

const Iso8601UTC = Schema.String.annotate({
  description:
    "The datetime value in ISO 8601 format. The timezone is always UTC. (YYYY-MM-DDThh:mm:ss.sssZ)",
}).check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^([0-2]\\d{3})-(0[0-9]|1[0-2])-([0-2]\\d|3[01])T([01]\\d|2[0-4]):([0-5]\\d):([0-6]\\d)((\\.\\d{3})?)Z$",
    identifier: "iso8601UTC",
  }),
);

export type AWSFleetMetricProps = typeof AWSFleetMetricPropsSchema.Type;

export const AWSFleetMetricResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "iot",
    resource: "fleetmetric",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["MetricName"]],
    },
    primaryIdentifier: ["/properties/MetricName"],
  },
);

export const AWSFleetMetricPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFleetMetricResourceSchema,
);

export type AWSFleetMetricOutputs = typeof AWSFleetMetricOutputsSchema.Type;

export const AWSFleetMetricOutputsSchema = Schema.Struct({
  MetricArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Number (ARN) of a fleet metric metric",
    }),
  ),
  CreationDate: Schema.optionalKey(Iso8601UTC),
  LastModifiedDate: Schema.optionalKey(Iso8601UTC),
  Version: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The version of a fleet metric",
    }).check(Schema.isFinite()),
  ),
  MetricName: Schema.String.annotate({
    description: "The name of the fleet metric",
  }),
});

export type AWSFleetMetricRequest = typeof AWSFleetMetricRequestSchema.Type;

export const AWSFleetMetricRequestSchema = ResourceInputProperties;

/**
 * The AWSFleetMetricResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFleetMetricResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iot"),
  resource: Schema.tag("fleetmetric"),
});

/**
 * The AWSFleetMetricResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFleetMetricResource<
  Props = AWSFleetMetricProps,
> extends ResourceDeclaration<
  typeof AWSFleetMetricResourceTypeSchema.Type,
  Props
> {
  /**
   * The MetricArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MetricArn() {
    return this.readOutput(
      "MetricArn",
      Schema.requiredKey(AWSFleetMetricOutputsSchema.fields.MetricArn),
    );
  }
  /**
   * The CreationDate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationDate() {
    return this.readOutput(
      "CreationDate",
      Schema.requiredKey(AWSFleetMetricOutputsSchema.fields.CreationDate),
    );
  }
  /**
   * The LastModifiedDate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedDate() {
    return this.readOutput(
      "LastModifiedDate",
      Schema.requiredKey(AWSFleetMetricOutputsSchema.fields.LastModifiedDate),
    );
  }
  /**
   * The Version getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Version() {
    return this.readOutput(
      "Version",
      Schema.requiredKey(AWSFleetMetricOutputsSchema.fields.Version),
    );
  }
  /**
   * The MetricName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MetricName() {
    return this.readOutput(
      "MetricName",
      AWSFleetMetricOutputsSchema.fields.MetricName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFleetMetricOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSFleetMetricOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFleetMetricDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFleetMetricDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFleetMetricResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFleetMetricResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFleetMetricResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFleetMetricResource(fields);
}

/**
 * The AWSFleetMetric function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFleetMetric = Effect.fn("AWSFleetMetric")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFleetMetricProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFleetMetricPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSFleetMetricResourceTypeSchema,
    {
      propsSchema: AWSFleetMetricPropsSchema,
      requestSchema: AWSFleetMetricRequestSchema,
      outputsSchema: AWSFleetMetricOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSFleetMetricResource = createAWSFleetMetricDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
