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
  new globalThis.RegExp("^(?!aws:).*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[\\S\\s]*", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:[-a-zA-Z0-9/:_]+$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("(\\d{4}-\\d{2}-\\d{2})(T\\d{2}:\\d{2}:\\d{2}Z)?", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "(\\d{4}-\\d{2}-\\d{2})(T\\d{2}:\\d{2}:\\d{2}Z)?|(NOT_EVALUATED_YET)",
    "u",
  ),
);

const ResourceTag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key name for the tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description: "The value for the tag.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "ResourceTag",
});

const ResourceInputProperties = Schema.Struct({
  MonitorType: Schema.Literals(["DIMENSIONAL", "CUSTOM"]),
  MonitorName: Schema.String.annotate({
    description: "The name of the monitor.",
  }).check(Schema.isMaxCodePoints(1024), resourcePattern_2),
  MonitorDimension: Schema.optionalKey(
    Schema.Literals([
      "SERVICE",
      "LINKED_ACCOUNT",
      "TAG",
      "COST_CATEGORY",
    ]).annotate({ description: "The dimensions to evaluate" }),
  ),
  MonitorSpecification: Schema.optionalKey(Schema.String),
  ResourceTags: Schema.optionalKey(
    Schema.Array(ResourceTag)
      .annotate({ description: "Tags to assign to monitor." })
      .check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
});

const Arn = Schema.String.annotate({ description: "Monitor ARN" }).check(
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:[-a-zA-Z0-9/:_]+$",
    identifier: "Arn",
  }),
);

export type AWSAnomalyMonitorProps = typeof AWSAnomalyMonitorPropsSchema.Type;

export const AWSAnomalyMonitorResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ce",
    resource: "anomalymonitor",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["MonitorType"],
        ["MonitorDimension"],
        ["MonitorSpecification"],
        ["ResourceTags"],
      ],
    },
    primaryIdentifier: ["/properties/MonitorArn"],
  });

export const AWSAnomalyMonitorPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAnomalyMonitorResourceSchema,
);

export type AWSAnomalyMonitorOutputs =
  typeof AWSAnomalyMonitorOutputsSchema.Type;

export const AWSAnomalyMonitorOutputsSchema = Schema.Struct({
  MonitorArn: Schema.optionalKey(Arn),
  CreationDate: Schema.optionalKey(
    Schema.String.annotate({
      description: "The date when the monitor was created. ",
    }).check(Schema.isMaxCodePoints(40), resourcePattern_4),
  ),
  LastEvaluatedDate: Schema.optionalKey(
    Schema.String.annotate({
      description: "The date when the monitor last evaluated for anomalies.",
    }).check(Schema.isMaxCodePoints(40), resourcePattern_5),
  ),
  LastUpdatedDate: Schema.optionalKey(
    Schema.String.annotate({
      description: "The date when the monitor was last updated.",
    }).check(Schema.isMaxCodePoints(40), resourcePattern_4),
  ),
  DimensionalValueCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The value for evaluated dimensions.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
});

export type AWSAnomalyMonitorRequest =
  typeof AWSAnomalyMonitorRequestSchema.Type;

export const AWSAnomalyMonitorRequestSchema = ResourceInputProperties;

/**
 * The AWSAnomalyMonitorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAnomalyMonitorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ce"),
  resource: Schema.tag("anomalymonitor"),
});

/**
 * The AWSAnomalyMonitorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAnomalyMonitorResource<
  Props = AWSAnomalyMonitorProps,
> extends ResourceDeclaration<
  typeof AWSAnomalyMonitorResourceTypeSchema.Type,
  Props
> {
  /**
   * The MonitorArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MonitorArn() {
    return this.readOutput(
      "MonitorArn",
      Schema.requiredKey(AWSAnomalyMonitorOutputsSchema.fields.MonitorArn),
    );
  }
  /**
   * The CreationDate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationDate() {
    return this.readOutput(
      "CreationDate",
      Schema.requiredKey(AWSAnomalyMonitorOutputsSchema.fields.CreationDate),
    );
  }
  /**
   * The LastEvaluatedDate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastEvaluatedDate() {
    return this.readOutput(
      "LastEvaluatedDate",
      Schema.requiredKey(
        AWSAnomalyMonitorOutputsSchema.fields.LastEvaluatedDate,
      ),
    );
  }
  /**
   * The LastUpdatedDate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedDate() {
    return this.readOutput(
      "LastUpdatedDate",
      Schema.requiredKey(AWSAnomalyMonitorOutputsSchema.fields.LastUpdatedDate),
    );
  }
  /**
   * The DimensionalValueCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DimensionalValueCount() {
    return this.readOutput(
      "DimensionalValueCount",
      Schema.requiredKey(
        AWSAnomalyMonitorOutputsSchema.fields.DimensionalValueCount,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAnomalyMonitorOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAnomalyMonitorOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAnomalyMonitorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAnomalyMonitorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAnomalyMonitorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAnomalyMonitorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAnomalyMonitorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAnomalyMonitorResource(fields);
}

/**
 * The AWSAnomalyMonitor function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAnomalyMonitor = Effect.fn("AWSAnomalyMonitor")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAnomalyMonitorProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSAnomalyMonitorPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAnomalyMonitorResourceTypeSchema,
      {
        propsSchema: AWSAnomalyMonitorPropsSchema,
        requestSchema: AWSAnomalyMonitorRequestSchema,
        outputsSchema: AWSAnomalyMonitorOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAnomalyMonitorResource =
      createAWSAnomalyMonitorDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
