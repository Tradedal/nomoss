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
    "^arn:(aws|aws-us-gov|aws-cn):aps:[a-z0-9-]+:[0-9]+:workspace\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn):aps:[a-z0-9-]+:[0-9]+:anomalydetector\\/[a-zA-Z0-9-]+\\/[0-9A-Za-z][-.0-9A-Z_a-z]*$",
    "u",
  ),
);

const Label = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description:
    "A key-value pair to provide meta-data and multi-dimensional data analysis for filtering and aggregation.",
  identifier: "Label",
});

const MissingDataAction = Schema.Union(
  [
    Schema.Union([
      Schema.Null,
      Schema.String,
      Schema.Finite,
      Schema.Boolean,
      Schema.Struct({
        MarkAsAnomaly: Schema.Boolean,
        Skip: Schema.optionalKey(Schema.Boolean),
      }),
      Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
    ]),
    Schema.Union([
      Schema.Null,
      Schema.String,
      Schema.Finite,
      Schema.Boolean,
      Schema.Struct({
        MarkAsAnomaly: Schema.optionalKey(Schema.Boolean),
        Skip: Schema.Boolean,
      }),
      Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
    ]),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "MissingDataAction" });

const IgnoreNearExpected = Schema.Union(
  [
    Schema.Union([
      Schema.Null,
      Schema.String,
      Schema.Finite,
      Schema.Boolean,
      Schema.Struct({
        Amount: Schema.Finite,
        Ratio: Schema.optionalKey(Schema.Finite),
      }),
      Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
    ]),
    Schema.Union([
      Schema.Null,
      Schema.String,
      Schema.Finite,
      Schema.Boolean,
      Schema.Struct({
        Amount: Schema.optionalKey(Schema.Finite),
        Ratio: Schema.Finite,
      }),
      Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
    ]),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "IgnoreNearExpected" });

const RandomCutForestConfiguration = Schema.Struct({
  Query: Schema.String.check(Schema.isMinLength(1)),
  ShingleSize: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(2),
      Schema.isLessThanOrEqualTo(1024),
    ),
  ),
  SampleSize: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(256),
      Schema.isLessThanOrEqualTo(1024),
    ),
  ),
  IgnoreNearExpectedFromAbove: Schema.optionalKey(IgnoreNearExpected),
  IgnoreNearExpectedFromBelow: Schema.optionalKey(IgnoreNearExpected),
}).annotate({ identifier: "RandomCutForestConfiguration" });

const AnomalyDetectorConfiguration = Schema.Struct({
  RandomCutForest: RandomCutForestConfiguration,
}).annotate({ identifier: "AnomalyDetectorConfiguration" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description:
    "A key-value pair to associate a tag level security for the resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Workspace: Schema.String.annotate({
    description:
      "Required to identify a specific APS Workspace associated with this Anomaly Detector.",
  }).check(resourcePattern_1),
  Alias: Schema.String.annotate({
    description: "The AnomalyDetector alias.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  EvaluationIntervalInSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The AnomalyDetector period of detection and metric generation.",
    }).check(Schema.isInt()),
  ),
  Labels: Schema.optionalKey(
    Schema.Array(Label)
      .annotate({
        description: "An array of key-value pairs to provide meta-data.",
      })
      .check(Schema.isUnique()),
  ),
  MissingDataAction: Schema.optionalKey(MissingDataAction),
  Configuration: AnomalyDetectorConfiguration,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSAnomalyDetectorProps = typeof AWSAnomalyDetectorPropsSchema.Type;

export const AWSAnomalyDetectorResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "aps",
    resource: "anomalydetector",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Alias"], ["Workspace"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSAnomalyDetectorPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAnomalyDetectorResourceSchema,
);

export type AWSAnomalyDetectorOutputs =
  typeof AWSAnomalyDetectorOutputsSchema.Type;

export const AWSAnomalyDetectorOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The AnomalyDetector ARN." }).check(
      resourcePattern_2,
    ),
  ),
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
  service: Schema.tag("aps"),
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
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSAnomalyDetectorOutputsSchema.fields.Arn),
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
