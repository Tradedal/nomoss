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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[^\\s]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:.+:medialive:.+:cloudwatch-alarm-template:.+$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(aws-)?[0-9]{7}$", "u"),
);

const CloudWatchAlarmTemplateComparisonOperator = Schema.Literals([
  "GreaterThanOrEqualToThreshold",
  "GreaterThanThreshold",
  "LessThanThreshold",
  "LessThanOrEqualToThreshold",
]).annotate({
  description:
    "The comparison operator used to compare the specified statistic and the threshold.",
  identifier: "CloudWatchAlarmTemplateComparisonOperator",
});

const CloudWatchAlarmTemplateStatistic = Schema.Literals([
  "SampleCount",
  "Average",
  "Sum",
  "Minimum",
  "Maximum",
]).annotate({
  description: "The statistic to apply to the alarm's metric data.",
  identifier: "CloudWatchAlarmTemplateStatistic",
});

const TagMap = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String,
    ResourceOutputSchema(Schema.String).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).annotate({
  description: "Represents the tags associated with a resource.",
  identifier: "TagMap",
});

const CloudWatchAlarmTemplateTargetResourceType = Schema.Literals([
  "CLOUDFRONT_DISTRIBUTION",
  "MEDIALIVE_MULTIPLEX",
  "MEDIALIVE_CHANNEL",
  "MEDIALIVE_INPUT_DEVICE",
  "MEDIAPACKAGE_CHANNEL",
  "MEDIAPACKAGE_ORIGIN_ENDPOINT",
  "MEDIACONNECT_FLOW",
  "MEDIATAILOR_PLAYBACK_CONFIGURATION",
  "S3_BUCKET",
]).annotate({
  description:
    "The resource type this template should dynamically generate cloudwatch metric alarms for.",
  identifier: "CloudWatchAlarmTemplateTargetResourceType",
});

const CloudWatchAlarmTemplateTreatMissingData = Schema.Literals([
  "notBreaching",
  "breaching",
  "ignore",
  "missing",
]).annotate({
  description:
    "Specifies how missing data points are treated when evaluating the alarm's condition.",
  identifier: "CloudWatchAlarmTemplateTreatMissingData",
});

const TagMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String,
).annotate({
  description: "Represents the tags associated with a resource.",
  identifier: "TagMap_1",
});

export type AWSCloudWatchAlarmTemplateProps =
  typeof AWSCloudWatchAlarmTemplatePropsSchema.Type;

export const AWSCloudWatchAlarmTemplateResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "medialive",
    resource: "cloudwatchalarmtemplate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Tags"]],
    },
    primaryIdentifier: ["/properties/Identifier"],
  });

export const AWSCloudWatchAlarmTemplatePropsSchema = annotateResourceSchema(
  Schema.Struct({
    ComparisonOperator: CloudWatchAlarmTemplateComparisonOperator,
    DatapointsToAlarm: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The number of datapoints within the evaluation period that must be breaching to trigger the alarm.",
      }).check(Schema.isFinite(), Schema.isGreaterThanOrEqualTo(1)),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "A resource's optional description.",
      }).check(Schema.isMaxCodePoints(1024)),
    ),
    EvaluationPeriods: Schema.Number.annotate({
      description:
        "The number of periods over which data is compared to the specified threshold.",
    }).check(Schema.isFinite(), Schema.isGreaterThanOrEqualTo(1)),
    GroupIdentifier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A cloudwatch alarm template group's identifier. Can be either be its id or current name.",
      }).check(resourcePattern_2),
    ),
    MetricName: Schema.String.annotate({
      description:
        "The name of the metric associated with the alarm. Must be compatible with targetResourceType.",
    }).check(Schema.isMaxCodePoints(64)),
    Name: Schema.String.annotate({
      description:
        "A resource's name. Names must be unique within the scope of a resource type in a specific region.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_2,
    ),
    Period: Schema.Number.annotate({
      description:
        "The period, in seconds, over which the specified statistic is applied.",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(10),
      Schema.isLessThanOrEqualTo(86400),
    ),
    Statistic: CloudWatchAlarmTemplateStatistic,
    Tags: Schema.optionalKey(TagMap),
    TargetResourceType: CloudWatchAlarmTemplateTargetResourceType,
    Threshold: Schema.Number.annotate({
      description:
        "The threshold value to compare with the specified statistic.",
    }).check(Schema.isFinite()),
    TreatMissingData: CloudWatchAlarmTemplateTreatMissingData,
  }),
  AWSCloudWatchAlarmTemplateResourceSchema,
);

export type AWSCloudWatchAlarmTemplateOutputs =
  typeof AWSCloudWatchAlarmTemplateOutputsSchema.Type;

export const AWSCloudWatchAlarmTemplateOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "A cloudwatch alarm template's ARN (Amazon Resource Name)",
    }).check(resourcePattern_3),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A cloudwatch alarm template's id. AWS provided templates have ids that start with `aws-`",
    }).check(
      Schema.isMinCodePoints(7),
      Schema.isMaxCodePoints(11),
      resourcePattern_4,
    ),
  ),
  GroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A cloudwatch alarm template group's id. AWS provided template groups have ids that start with `aws-`",
    }).check(
      Schema.isMinCodePoints(7),
      Schema.isMaxCodePoints(11),
      resourcePattern_4,
    ),
  ),
  Identifier: Schema.optionalKey(Schema.String),
  ModifiedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
});

export type AWSCloudWatchAlarmTemplateRequest =
  typeof AWSCloudWatchAlarmTemplateRequestSchema.Type;

export const AWSCloudWatchAlarmTemplateRequestSchema = Schema.Struct({
  ComparisonOperator: CloudWatchAlarmTemplateComparisonOperator,
  DatapointsToAlarm: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of datapoints within the evaluation period that must be breaching to trigger the alarm.",
    }).check(Schema.isFinite(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A resource's optional description.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  EvaluationPeriods: Schema.Number.annotate({
    description:
      "The number of periods over which data is compared to the specified threshold.",
  }).check(Schema.isFinite(), Schema.isGreaterThanOrEqualTo(1)),
  GroupIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A cloudwatch alarm template group's identifier. Can be either be its id or current name.",
    }).check(resourcePattern_2),
  ),
  MetricName: Schema.String.annotate({
    description:
      "The name of the metric associated with the alarm. Must be compatible with targetResourceType.",
  }).check(Schema.isMaxCodePoints(64)),
  Name: Schema.String.annotate({
    description:
      "A resource's name. Names must be unique within the scope of a resource type in a specific region.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_2,
  ),
  Period: Schema.Number.annotate({
    description:
      "The period, in seconds, over which the specified statistic is applied.",
  }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(10),
    Schema.isLessThanOrEqualTo(86400),
  ),
  Statistic: CloudWatchAlarmTemplateStatistic,
  Tags: Schema.optionalKey(TagMap_1),
  TargetResourceType: CloudWatchAlarmTemplateTargetResourceType,
  Threshold: Schema.Number.annotate({
    description: "The threshold value to compare with the specified statistic.",
  }).check(Schema.isFinite()),
  TreatMissingData: CloudWatchAlarmTemplateTreatMissingData,
});

/**
 * The AWSCloudWatchAlarmTemplateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCloudWatchAlarmTemplateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("medialive"),
  resource: Schema.tag("cloudwatchalarmtemplate"),
});

/**
 * The AWSCloudWatchAlarmTemplateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCloudWatchAlarmTemplateResource<
  Props = AWSCloudWatchAlarmTemplateProps,
> extends ResourceDeclaration<
  typeof AWSCloudWatchAlarmTemplateResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSCloudWatchAlarmTemplateOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(
        AWSCloudWatchAlarmTemplateOutputsSchema.fields.CreatedAt,
      ),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSCloudWatchAlarmTemplateOutputsSchema.fields.Id),
    );
  }
  /**
   * The GroupId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GroupId() {
    return this.readOutput(
      "GroupId",
      Schema.requiredKey(
        AWSCloudWatchAlarmTemplateOutputsSchema.fields.GroupId,
      ),
    );
  }
  /**
   * The Identifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Identifier() {
    return this.readOutput(
      "Identifier",
      Schema.requiredKey(
        AWSCloudWatchAlarmTemplateOutputsSchema.fields.Identifier,
      ),
    );
  }
  /**
   * The ModifiedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModifiedAt() {
    return this.readOutput(
      "ModifiedAt",
      Schema.requiredKey(
        AWSCloudWatchAlarmTemplateOutputsSchema.fields.ModifiedAt,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSCloudWatchAlarmTemplateOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSCloudWatchAlarmTemplateOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSCloudWatchAlarmTemplateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCloudWatchAlarmTemplateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCloudWatchAlarmTemplateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCloudWatchAlarmTemplateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCloudWatchAlarmTemplateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCloudWatchAlarmTemplateResource(fields);
}

/**
 * The AWSCloudWatchAlarmTemplate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCloudWatchAlarmTemplate = Effect.fn(
  "AWSCloudWatchAlarmTemplate",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCloudWatchAlarmTemplateProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSCloudWatchAlarmTemplatePropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCloudWatchAlarmTemplateResourceTypeSchema,
    {
      propsSchema: AWSCloudWatchAlarmTemplatePropsSchema,
      requestSchema: AWSCloudWatchAlarmTemplateRequestSchema,
      outputsSchema: AWSCloudWatchAlarmTemplateOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCloudWatchAlarmTemplateResource =
    createAWSCloudWatchAlarmTemplateDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
