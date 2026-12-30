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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("(^(?!_{2}))(^[a-zA-Z0-9_]+$)", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[\\w\\.-]{1,255}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]*$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9.\\-_]*$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9!_.*'()/{}:-]*$", "u"),
);

const DatasetContentVersionValue = Schema.Struct({
  DatasetName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
}).annotate({ identifier: "DatasetContentVersionValue" });

const OutputFileUriValue = Schema.Struct({
  FileName: Schema.String.check(resourcePattern_2),
}).annotate({ identifier: "OutputFileUriValue" });

const Variable = Schema.Struct({
  VariableName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  DatasetContentVersionValue: Schema.optionalKey(DatasetContentVersionValue),
  StringValue: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  DoubleValue: Schema.optionalKey(Schema.Finite),
  OutputFileUriValue: Schema.optionalKey(OutputFileUriValue),
}).annotate({ identifier: "Variable" });

const ResourceConfiguration = Schema.Struct({
  VolumeSizeInGB: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(50),
  ),
  ComputeType: Schema.Literals(["ACU_1", "ACU_2"]),
}).annotate({ identifier: "ResourceConfiguration" });

const ContainerAction = Schema.Struct({
  Variables: Schema.optionalKey(
    Schema.Array(Variable).check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  ),
  ExecutionRoleArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
  ),
  Image: Schema.String.check(Schema.isMaxCodePoints(255)),
  ResourceConfiguration: ResourceConfiguration,
}).annotate({ identifier: "ContainerAction" });

const DeltaTime = Schema.Struct({
  OffsetSeconds: Schema.Int,
  TimeExpression: Schema.String,
}).annotate({ identifier: "DeltaTime" });

const Filter = Schema.Struct({
  DeltaTime: Schema.optionalKey(DeltaTime),
}).annotate({ identifier: "Filter" });

const QueryAction = Schema.Struct({
  Filters: Schema.optionalKey(
    Schema.Array(Filter).check(Schema.isMinLength(0), Schema.isMaxLength(1)),
  ),
  SqlQuery: Schema.String,
}).annotate({ identifier: "QueryAction" });

const Action = Schema.Struct({
  ActionName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
  ContainerAction: Schema.optionalKey(ContainerAction),
  QueryAction: Schema.optionalKey(QueryAction),
}).annotate({ identifier: "Action" });

const ResourceInputItems = Schema.Array(Action).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(1),
);

const DeltaTimeSessionWindowConfiguration = Schema.Struct({
  TimeoutInMinutes: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(60),
  ),
}).annotate({ identifier: "DeltaTimeSessionWindowConfiguration" });

const LateDataRuleConfiguration = Schema.Struct({
  DeltaTimeSessionWindowConfiguration: Schema.optionalKey(
    DeltaTimeSessionWindowConfiguration,
  ),
}).annotate({ identifier: "LateDataRuleConfiguration" });

const LateDataRule = Schema.Struct({
  RuleConfiguration: LateDataRuleConfiguration,
  RuleName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
}).annotate({ identifier: "LateDataRule" });

const ResourceInputItems_1 = Schema.Array(LateDataRule).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(1),
);

const IotEventsDestinationConfiguration = Schema.Struct({
  InputName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  RoleArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
  ),
}).annotate({ identifier: "IotEventsDestinationConfiguration" });

const GlueConfiguration = Schema.Struct({
  DatabaseName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(150),
  ),
  TableName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(150),
  ),
}).annotate({ identifier: "GlueConfiguration" });

const S3DestinationConfiguration = Schema.Struct({
  GlueConfiguration: Schema.optionalKey(GlueConfiguration),
  Bucket: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("s3"),
          resource: Schema.Literal("bucket"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["BucketName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(255),
      resourcePattern_5,
    ),
  ]),
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_6,
  ),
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
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
    ),
  ]),
}).annotate({ identifier: "S3DestinationConfiguration" });

const DatasetContentDeliveryRuleDestination = Schema.Struct({
  IotEventsDestinationConfiguration: Schema.optionalKey(
    IotEventsDestinationConfiguration,
  ),
  S3DestinationConfiguration: Schema.optionalKey(S3DestinationConfiguration),
}).annotate({ identifier: "DatasetContentDeliveryRuleDestination" });

const DatasetContentDeliveryRule = Schema.Struct({
  Destination: DatasetContentDeliveryRuleDestination,
  EntryName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DatasetContentDeliveryRule" });

const TriggeringDataset = Schema.Struct({
  DatasetName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
}).annotate({ identifier: "TriggeringDataset" });

const Schedule = Schema.Struct({ ScheduleExpression: Schema.String }).annotate({
  identifier: "Schedule",
});

const Trigger = Schema.Struct({
  TriggeringDataset: Schema.optionalKey(TriggeringDataset),
  Schedule: Schema.optionalKey(Schedule),
}).annotate({ identifier: "Trigger" });

const ResourceInputItems_2 = Schema.Array(Trigger).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(5),
);

const VersioningConfiguration = Schema.Struct({
  Unlimited: Schema.optionalKey(Schema.Boolean),
  MaxVersions: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
}).annotate({ identifier: "VersioningConfiguration" });

const RetentionPeriod = Schema.Struct({
  NumberOfDays: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  Unlimited: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "RetentionPeriod" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_3 = Schema.Array(Tag).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(50),
);

const S3DestinationConfiguration_1 = Schema.Struct({
  GlueConfiguration: Schema.optionalKey(GlueConfiguration),
  Bucket: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(255),
    resourcePattern_5,
  ),
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_6,
  ),
  RoleArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
  ),
}).annotate({ identifier: "S3DestinationConfiguration_1" });

const DatasetContentDeliveryRuleDestination_1 = Schema.Struct({
  IotEventsDestinationConfiguration: Schema.optionalKey(
    IotEventsDestinationConfiguration,
  ),
  S3DestinationConfiguration: Schema.optionalKey(S3DestinationConfiguration_1),
}).annotate({ identifier: "DatasetContentDeliveryRuleDestination_1" });

const DatasetContentDeliveryRule_1 = Schema.Struct({
  Destination: DatasetContentDeliveryRuleDestination_1,
  EntryName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DatasetContentDeliveryRule_1" });

export type AWSDatasetProps = typeof AWSDatasetPropsSchema.Type;

export const AWSDatasetResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iotanalytics",
  resource: "dataset",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DatasetName"]],
  },
  primaryIdentifier: ["/properties/DatasetName"],
});

export const AWSDatasetPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Actions: ResourceInputItems,
    LateDataRules: Schema.optionalKey(ResourceInputItems_1),
    DatasetName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        resourcePattern_1,
      ),
    ),
    ContentDeliveryRules: Schema.optionalKey(
      Schema.Array(DatasetContentDeliveryRule).check(
        Schema.isMinLength(0),
        Schema.isMaxLength(20),
      ),
    ),
    Triggers: Schema.optionalKey(ResourceInputItems_2),
    VersioningConfiguration: Schema.optionalKey(VersioningConfiguration),
    RetentionPeriod: Schema.optionalKey(RetentionPeriod),
    Tags: Schema.optionalKey(ResourceInputItems_3),
  }),
  AWSDatasetResourceSchema,
);

export type AWSDatasetOutputs = typeof AWSDatasetOutputsSchema.Type;

export const AWSDatasetOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  DatasetName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
});

export type AWSDatasetRequest = typeof AWSDatasetRequestSchema.Type;

export const AWSDatasetRequestSchema = Schema.Struct({
  Actions: ResourceInputItems,
  LateDataRules: Schema.optionalKey(ResourceInputItems_1),
  DatasetName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
  ContentDeliveryRules: Schema.optionalKey(
    Schema.Array(DatasetContentDeliveryRule_1).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(20),
    ),
  ),
  Triggers: Schema.optionalKey(ResourceInputItems_2),
  VersioningConfiguration: Schema.optionalKey(VersioningConfiguration),
  RetentionPeriod: Schema.optionalKey(RetentionPeriod),
  Tags: Schema.optionalKey(ResourceInputItems_3),
});

/**
 * The AWSDatasetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDatasetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotanalytics"),
  resource: Schema.tag("dataset"),
});

/**
 * The AWSDatasetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDatasetResource<
  Props = AWSDatasetProps,
> extends ResourceDeclaration<typeof AWSDatasetResourceTypeSchema.Type, Props> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDatasetOutputsSchema.fields.Id),
    );
  }
  /**
   * The DatasetName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DatasetName() {
    return this.readOutput(
      "DatasetName",
      Schema.requiredKey(AWSDatasetOutputsSchema.fields.DatasetName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDatasetOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSDatasetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDatasetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDatasetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDatasetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDatasetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDatasetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDatasetResource(fields);
}

/**
 * The AWSDataset function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataset = Effect.fn("AWSDataset")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDatasetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDatasetPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDatasetResourceTypeSchema,
    {
      propsSchema: AWSDatasetPropsSchema,
      requestSchema: AWSDatasetRequestSchema,
      outputsSchema: AWSDatasetOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDatasetResource = createAWSDatasetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
