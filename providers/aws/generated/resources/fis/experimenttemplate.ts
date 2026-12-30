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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(".{1,128}", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(".{1,64}", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[\\S]{1,64}", "u"),
);

const ExperimentTemplateDescription = Schema.String.annotate({
  description: "A description for the experiment template.",
}).check(
  Schema.isMaxCodePoints(512).annotate({
    expected: "a string with at most 512 code points",
    identifier: "ExperimentTemplateDescription",
  }),
);

const ResourceType = Schema.String.annotate({
  description:
    "The AWS resource type. The resource type must be supported for the specified action.",
}).check(
  Schema.isMaxCodePoints(64).annotate({
    expected: "a string with at most 64 code points",
    identifier: "ResourceType",
  }),
);

const ResourceArn = Schema.String.check(
  Schema.isMinCodePoints(20),
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "ResourceArn",
  }),
);

const ResourceArnList = Schema.Array(ResourceArn).annotate({
  description: "The Amazon Resource Names (ARNs) of the target resources.",
  identifier: "ResourceArnList",
});

const ExperimentTemplateTargetFilterPath = Schema.String.annotate({
  description: "The attribute path for the filter.",
}).check(
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "ExperimentTemplateTargetFilterPath",
  }),
);

const ExperimentTemplateTargetFilterValue = Schema.String.check(
  Schema.isMaxCodePoints(128).annotate({
    expected: "a string with at most 128 code points",
    identifier: "ExperimentTemplateTargetFilterValue",
  }),
);

const ExperimentTemplateTargetFilterValues = Schema.Array(
  ExperimentTemplateTargetFilterValue,
).annotate({
  description: "The attribute values for the filter.",
  identifier: "ExperimentTemplateTargetFilterValues",
});

const ExperimentTemplateTargetFilter = Schema.Struct({
  Path: ExperimentTemplateTargetFilterPath,
  Values: ExperimentTemplateTargetFilterValues,
}).annotate({
  description:
    "Describes a filter used for the target resource input in an experiment template.",
  identifier: "ExperimentTemplateTargetFilter",
});

const ExperimentTemplateTargetFilterList = Schema.Array(
  ExperimentTemplateTargetFilter,
).annotate({ identifier: "ExperimentTemplateTargetFilterList" });

const ExperimentTemplateTargetSelectionMode = Schema.String.annotate({
  description:
    "Scopes the identified resources to a specific number of the resources at random, or a percentage of the resources.",
}).check(
  Schema.isMaxCodePoints(64).annotate({
    expected: "a string with at most 64 code points",
    identifier: "ExperimentTemplateTargetSelectionMode",
  }),
);

const ExperimentTemplateTarget = Schema.Struct({
  ResourceType: ResourceType,
  ResourceArns: Schema.optionalKey(ResourceArnList),
  ResourceTags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String.check(Schema.isMaxCodePoints(256)),
    ),
  ),
  Parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_2),
      Schema.String.check(Schema.isMaxCodePoints(1024)),
    ),
  ),
  Filters: Schema.optionalKey(ExperimentTemplateTargetFilterList),
  SelectionMode: ExperimentTemplateTargetSelectionMode,
}).annotate({
  description: "Specifies a target for an experiment.",
  identifier: "ExperimentTemplateTarget",
});

const ExperimentTemplateTargetMap = Schema.Record(
  Schema.String.check(resourcePattern_2),
  ExperimentTemplateTarget,
).annotate({
  description: "The targets for the experiment.",
  identifier: "ExperimentTemplateTargetMap",
});

const ActionId = Schema.String.annotate({
  description: "The ID of the action.",
}).check(
  Schema.isMaxCodePoints(64).annotate({
    expected: "a string with at most 64 code points",
    identifier: "ActionId",
  }),
);

const ExperimentTemplateActionItemDescription = Schema.String.annotate({
  description: "A description for the action.",
}).check(
  Schema.isMaxCodePoints(512).annotate({
    expected: "a string with at most 512 code points",
    identifier: "ExperimentTemplateActionItemDescription",
  }),
);

const ExperimentTemplateActionItemParameter = Schema.String.check(
  Schema.isMaxCodePoints(1024).annotate({
    expected: "a string with at most 1024 code points",
    identifier: "ExperimentTemplateActionItemParameter",
  }),
);

const ExperimentTemplateActionItemTarget = Schema.String.check(
  Schema.isMaxCodePoints(64).annotate({
    expected: "a string with at most 64 code points",
    identifier: "ExperimentTemplateActionItemTarget",
  }),
);

const ExperimentTemplateActionItemStartAfter = Schema.String.check(
  Schema.isMaxCodePoints(64).annotate({
    expected: "a string with at most 64 code points",
    identifier: "ExperimentTemplateActionItemStartAfter",
  }),
);

const ExperimentTemplateActionItemStartAfterList = Schema.Array(
  ExperimentTemplateActionItemStartAfter,
).annotate({
  description:
    "The names of the actions that must be completed before the current action starts.",
  identifier: "ExperimentTemplateActionItemStartAfterList",
});

const ExperimentTemplateAction = Schema.Struct({
  ActionId: ActionId,
  Description: Schema.optionalKey(ExperimentTemplateActionItemDescription),
  Parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_2),
      ExperimentTemplateActionItemParameter,
    ).annotate({
      description: "The parameters for the action, if applicable.",
    }),
  ),
  Targets: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_2),
      ExperimentTemplateActionItemTarget,
    ).annotate({ description: "One or more targets for the action." }),
  ),
  StartAfter: Schema.optionalKey(ExperimentTemplateActionItemStartAfterList),
}).annotate({
  description: "Specifies an action for the experiment template.",
  identifier: "ExperimentTemplateAction",
});

const ExperimentTemplateActionMap = Schema.Record(
  Schema.String.check(resourcePattern_3),
  ExperimentTemplateAction,
).annotate({
  description: "The actions for the experiment.",
  identifier: "ExperimentTemplateActionMap",
});

const StopConditionSource = Schema.String.check(
  Schema.isMaxCodePoints(64).annotate({
    expected: "a string with at most 64 code points",
    identifier: "StopConditionSource",
  }),
);

const StopConditionValue = Schema.String.check(
  Schema.isMinCodePoints(20),
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "StopConditionValue",
  }),
);

const ExperimentTemplateStopCondition = Schema.Struct({
  Source: StopConditionSource,
  Value: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("cloudwatch"),
            resource: Schema.Literal("compositealarm"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      StopConditionValue,
    ]),
  ),
}).annotate({ identifier: "ExperimentTemplateStopCondition" });

const ExperimentTemplateStopConditionList = Schema.Array(
  ExperimentTemplateStopCondition,
).annotate({
  description: "One or more stop conditions.",
  identifier: "ExperimentTemplateStopConditionList",
});

const ResourceInputProperties = Schema.Struct({
  BucketName: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(63),
  ),
  Prefix: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(700)),
  ),
});

const ExperimentTemplateLogConfiguration = Schema.Struct({
  CloudWatchLogsConfiguration: Schema.optionalKey(
    Schema.Struct({
      LogGroupArn: Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("logs"),
              resource: Schema.Literal("loggroup"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Arn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.check(
          Schema.isMinCodePoints(20),
          Schema.isMaxCodePoints(2048),
        ),
      ]),
    }),
  ),
  S3Configuration: Schema.optionalKey(ResourceInputProperties),
  LogSchemaVersion: Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
}).annotate({ identifier: "ExperimentTemplateLogConfiguration" });

const RoleArn = Schema.String.annotate({
  description:
    "The Amazon Resource Name (ARN) of an IAM role that grants the AWS FIS service permission to perform service actions on your behalf.",
}).check(
  Schema.isMaxCodePoints(1224).annotate({
    expected: "a string with at most 1224 code points",
    identifier: "RoleArn",
  }),
);

const ExperimentTemplateExperimentOptions = Schema.Struct({
  AccountTargeting: Schema.optionalKey(
    Schema.Literals(["multi-account", "single-account"]).annotate({
      description: "The account targeting setting for the experiment template.",
    }),
  ),
  EmptyTargetResolutionMode: Schema.optionalKey(
    Schema.Literals(["fail", "skip"]).annotate({
      description:
        "The target resolution failure mode for the experiment template.",
    }),
  ),
}).annotate({ identifier: "ExperimentTemplateExperimentOptions" });

const CloudWatchDashboard = Schema.Struct({
  DashboardIdentifier: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
}).annotate({ identifier: "CloudWatchDashboard" });

const ExperimentTemplateExperimentReportConfiguration = Schema.Struct({
  Outputs: Schema.Struct({
    ExperimentReportS3Configuration: Schema.Struct({
      BucketName: Schema.String.check(
        Schema.isMinCodePoints(3),
        Schema.isMaxCodePoints(63),
      ),
      Prefix: Schema.optionalKey(
        Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
      ),
    }),
  }),
  DataSources: Schema.optionalKey(
    Schema.Struct({
      CloudWatchDashboards: Schema.optionalKey(
        Schema.Array(CloudWatchDashboard),
      ),
    }),
  ),
  PreExperimentDuration: Schema.optionalKey(Schema.String),
  PostExperimentDuration: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ExperimentTemplateExperimentReportConfiguration" });

const ExperimentTemplateId = Schema.String.annotate({
  identifier: "ExperimentTemplateId",
});

const ExperimentTemplateStopCondition_1 = Schema.Struct({
  Source: StopConditionSource,
  Value: Schema.optionalKey(StopConditionValue),
}).annotate({ identifier: "ExperimentTemplateStopCondition_1" });

const ExperimentTemplateStopConditionList_1 = Schema.Array(
  ExperimentTemplateStopCondition_1,
).annotate({
  description: "One or more stop conditions.",
  identifier: "ExperimentTemplateStopConditionList_1",
});

const ExperimentTemplateLogConfiguration_1 = Schema.Struct({
  CloudWatchLogsConfiguration: Schema.optionalKey(
    Schema.Struct({
      LogGroupArn: Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
      ),
    }),
  ),
  S3Configuration: Schema.optionalKey(ResourceInputProperties),
  LogSchemaVersion: Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
}).annotate({ identifier: "ExperimentTemplateLogConfiguration_1" });

export type AWSExperimentTemplateProps =
  typeof AWSExperimentTemplatePropsSchema.Type;

export const AWSExperimentTemplateResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "fis",
    resource: "experimenttemplate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ExperimentOptions", "AccountTargeting"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSExperimentTemplatePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: ExperimentTemplateDescription,
    Targets: ExperimentTemplateTargetMap,
    Actions: Schema.optionalKey(ExperimentTemplateActionMap),
    StopConditions: ExperimentTemplateStopConditionList,
    LogConfiguration: Schema.optionalKey(ExperimentTemplateLogConfiguration),
    RoleArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("role"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      RoleArn,
    ]),
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(256)),
          ResourceOutputSchema(
            Schema.String.check(Schema.isMaxCodePoints(256)),
          ).annotate({ expected: "ResourceOutput" }),
        ]),
      ),
    ),
    ExperimentOptions: Schema.optionalKey(ExperimentTemplateExperimentOptions),
    ExperimentReportConfiguration: Schema.optionalKey(
      ExperimentTemplateExperimentReportConfiguration,
    ),
  }),
  AWSExperimentTemplateResourceSchema,
);

export type AWSExperimentTemplateOutputs =
  typeof AWSExperimentTemplateOutputsSchema.Type;

export const AWSExperimentTemplateOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(ExperimentTemplateId),
});

export type AWSExperimentTemplateRequest =
  typeof AWSExperimentTemplateRequestSchema.Type;

export const AWSExperimentTemplateRequestSchema = Schema.Struct({
  Description: ExperimentTemplateDescription,
  Targets: ExperimentTemplateTargetMap,
  Actions: Schema.optionalKey(ExperimentTemplateActionMap),
  StopConditions: ExperimentTemplateStopConditionList_1,
  LogConfiguration: Schema.optionalKey(ExperimentTemplateLogConfiguration_1),
  RoleArn: RoleArn,
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String.check(Schema.isMaxCodePoints(256)),
    ),
  ),
  ExperimentOptions: Schema.optionalKey(ExperimentTemplateExperimentOptions),
  ExperimentReportConfiguration: Schema.optionalKey(
    ExperimentTemplateExperimentReportConfiguration,
  ),
});

/**
 * The AWSExperimentTemplateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSExperimentTemplateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("fis"),
  resource: Schema.tag("experimenttemplate"),
});

/**
 * The AWSExperimentTemplateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSExperimentTemplateResource<
  Props = AWSExperimentTemplateProps,
> extends ResourceDeclaration<
  typeof AWSExperimentTemplateResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSExperimentTemplateOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSExperimentTemplateOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSExperimentTemplateOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSExperimentTemplateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSExperimentTemplateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSExperimentTemplateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSExperimentTemplateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSExperimentTemplateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSExperimentTemplateResource(fields);
}

/**
 * The AWSExperimentTemplate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSExperimentTemplate = Effect.fn("AWSExperimentTemplate")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSExperimentTemplateProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSExperimentTemplatePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSExperimentTemplateResourceTypeSchema,
      {
        propsSchema: AWSExperimentTemplatePropsSchema,
        requestSchema: AWSExperimentTemplateRequestSchema,
        outputsSchema: AWSExperimentTemplateOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSExperimentTemplateResource =
      createAWSExperimentTemplateDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
