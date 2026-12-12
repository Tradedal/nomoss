// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\S.*|^$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^s3:\\/\\/([^/]+)(\\/.*)?$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws:iam::[0-9]+:((user\\/.+)|(root))$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/[a-zA-Z0-9-.]*\\.amazon(aws)?\\.com[/]?$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9-]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")),
);

export const EntityId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "EntityId" }),
  ),
);

export type EntityId = typeof EntityId.Type;

export const TaggableResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BatchPrediction"),
    Schema_Literal("DataSource"),
    Schema_Literal("Evaluation"),
    Schema_Literal("MLModel"),
  ]).annotate({ identifier: "TaggableResourceType" }),
);

export type TaggableResourceType = typeof TaggableResourceType.Type;

export const ErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "ErrorMessage" }),
  ),
);

export type ErrorMessage = typeof ErrorMessage.Type;

export const EntityName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_2.annotate({ identifier: "EntityName" }),
  ),
);

export type EntityName = typeof EntityName.Type;

export const S3Url = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "S3Url" }),
  ),
);

export type S3Url = typeof S3Url.Type;

export const RoleARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(110).annotate({ identifier: "RoleARN" }),
  ),
);

export type RoleARN = typeof RoleARN.Type;

export const MLModelType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("REGRESSION"),
    Schema_Literal("BINARY"),
    Schema_Literal("MULTICLASS"),
  ]).annotate({ identifier: "MLModelType" }),
);

export type MLModelType = typeof MLModelType.Type;

export const TrainingParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "TrainingParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TrainingParameters = typeof TrainingParameters.Type;

export const Recipe = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(131071).annotate({ identifier: "Recipe" }),
  ),
);

export type Recipe = typeof Recipe.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_4.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const BatchPredictionFilterVariable = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("CreatedAt"),
      Schema_Literal("LastUpdatedAt"),
      Schema_Literal("Status"),
      Schema_Literal("Name"),
      Schema_Literal("IAMUser"),
      Schema_Literal("MLModelId"),
      Schema_Literal("DataSourceId"),
      Schema_Literal("DataURI"),
    ]).annotate({ identifier: "BatchPredictionFilterVariable" }),
);

export type BatchPredictionFilterVariable =
  typeof BatchPredictionFilterVariable.Type;

export const ComparatorValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_2.annotate({ identifier: "ComparatorValue" }),
  ),
);

export type ComparatorValue = typeof ComparatorValue.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("asc"), Schema_Literal("dsc")]).annotate({
    identifier: "SortOrder",
  }),
);

export type SortOrder = typeof SortOrder.Type;

export const DataSourceFilterVariable = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CreatedAt"),
    Schema_Literal("LastUpdatedAt"),
    Schema_Literal("Status"),
    Schema_Literal("Name"),
    Schema_Literal("DataLocationS3"),
    Schema_Literal("IAMUser"),
  ]).annotate({ identifier: "DataSourceFilterVariable" }),
);

export type DataSourceFilterVariable = typeof DataSourceFilterVariable.Type;

export const EvaluationFilterVariable = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CreatedAt"),
    Schema_Literal("LastUpdatedAt"),
    Schema_Literal("Status"),
    Schema_Literal("Name"),
    Schema_Literal("IAMUser"),
    Schema_Literal("MLModelId"),
    Schema_Literal("DataSourceId"),
    Schema_Literal("DataURI"),
  ]).annotate({ identifier: "EvaluationFilterVariable" }),
);

export type EvaluationFilterVariable = typeof EvaluationFilterVariable.Type;

export const MLModelFilterVariable = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CreatedAt"),
    Schema_Literal("LastUpdatedAt"),
    Schema_Literal("Status"),
    Schema_Literal("Name"),
    Schema_Literal("IAMUser"),
    Schema_Literal("TrainingDataSourceId"),
    Schema_Literal("RealtimeEndpointStatus"),
    Schema_Literal("MLModelType"),
    Schema_Literal("Algorithm"),
    Schema_Literal("TrainingDataURI"),
  ]).annotate({ identifier: "MLModelFilterVariable" }),
);

export type MLModelFilterVariable = typeof MLModelFilterVariable.Type;

export const AwsUserArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_5.annotate({ identifier: "AwsUserArn" })),
);

export type AwsUserArn = typeof AwsUserArn.Type;

export const EntityStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("INPROGRESS"),
    Schema_Literal("FAILED"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("DELETED"),
  ]).annotate({ identifier: "EntityStatus" }),
);

export type EntityStatus = typeof EntityStatus.Type;

export const Message = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(10240).annotate({ identifier: "Message" }),
  ),
);

export type Message = typeof Message.Type;

export const DataSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(131071).annotate({ identifier: "DataSchema" }),
  ),
);

export type DataSchema = typeof DataSchema.Type;

export const MLModelName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "MLModelName" }),
  ),
);

export type MLModelName = typeof MLModelName.Type;

export const Record1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "Record",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Record1 = typeof Record1.Type;

export const VipURL = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "VipURL" }),
  ),
);

export type VipURL = typeof VipURL.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_4.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const RDSSelectSqlQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(16777216).annotate({
      identifier: "RDSSelectSqlQuery",
    }),
  ),
);

export type RDSSelectSqlQuery = typeof RDSSelectSqlQuery.Type;

export const EDPResourceRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "EDPResourceRole" }),
  ),
);

export type EDPResourceRole = typeof EDPResourceRole.Type;

export const EDPServiceRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "EDPServiceRole" }),
  ),
);

export type EDPServiceRole = typeof EDPServiceRole.Type;

export const EDPSubnetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({ identifier: "EDPSubnetId" }),
  ),
);

export type EDPSubnetId = typeof EDPSubnetId.Type;

export const EDPSecurityGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({ identifier: "EDPSecurityGroupId" }),
  ),
);

export type EDPSecurityGroupId = typeof EDPSecurityGroupId.Type;

export const RedshiftSelectSqlQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(16777216).annotate({
      identifier: "RedshiftSelectSqlQuery",
    }),
  ),
);

export type RedshiftSelectSqlQuery = typeof RedshiftSelectSqlQuery.Type;

export const RealtimeEndpointStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NONE"),
    Schema_Literal("READY"),
    Schema_Literal("UPDATING"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "RealtimeEndpointStatus" }),
);

export type RealtimeEndpointStatus = typeof RealtimeEndpointStatus.Type;

export const Algorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("sgd").annotate({ identifier: "Algorithm" }),
);

export type Algorithm = typeof Algorithm.Type;

export const RedshiftDatabaseUsername = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({
      identifier: "RedshiftDatabaseUsername",
    }),
  ),
);

export type RedshiftDatabaseUsername = typeof RedshiftDatabaseUsername.Type;

export const RDSDatabaseUsername = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "RDSDatabaseUsername" }),
  ),
);

export type RDSDatabaseUsername = typeof RDSDatabaseUsername.Type;

export const EDPPipelineId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "EDPPipelineId" }),
  ),
);

export type EDPPipelineId = typeof EDPPipelineId.Type;

export const PerformanceMetricsProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, Schema_String).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "PerformanceMetricsProperties",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type PerformanceMetricsProperties =
  typeof PerformanceMetricsProperties.Type;

export const Label = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(Schema_isMinLength(1).annotate({ identifier: "Label" })),
);

export type Label = typeof Label.Type;

export const ScoreValuePerLabelMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "float", default: 0 }).check(
      Schema_isFinite(),
    ),
  ).check(
    Schema_isPropertyNames(Schema_String.check(Schema_isMinLength(1))).annotate(
      {
        identifier: "ScoreValuePerLabelMap",
        expected: "an object with property names matching the schema",
      },
    ),
  ),
);

export type ScoreValuePerLabelMap = typeof ScoreValuePerLabelMap.Type;

export const RDSInstanceIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(63),
    schemaPattern_7.annotate({ identifier: "RDSInstanceIdentifier" }),
  ),
);

export type RDSInstanceIdentifier = typeof RDSInstanceIdentifier.Type;

export const RDSDatabaseName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "RDSDatabaseName" }),
  ),
);

export type RDSDatabaseName = typeof RDSDatabaseName.Type;

export const RDSDatabasePassword = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(8),
    Schema_isMaxCodePoints(128).annotate({ identifier: "RDSDatabasePassword" }),
  ),
);

export type RDSDatabasePassword = typeof RDSDatabasePassword.Type;

export const RedshiftDatabaseName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_8.annotate({ identifier: "RedshiftDatabaseName" }),
  ),
);

export type RedshiftDatabaseName = typeof RedshiftDatabaseName.Type;

export const RedshiftClusterIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(63),
    schemaPattern_7.annotate({ identifier: "RedshiftClusterIdentifier" }),
  ),
);

export type RedshiftClusterIdentifier = typeof RedshiftClusterIdentifier.Type;

export const RedshiftDatabasePassword = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(8),
    Schema_isMaxCodePoints(64).annotate({
      identifier: "RedshiftDatabasePassword",
    }),
  ),
);

export type RedshiftDatabasePassword = typeof RedshiftDatabasePassword.Type;

export const DetailsValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1).annotate({ identifier: "DetailsValue" }),
  ),
);

export type DetailsValue = typeof DetailsValue.Type;

export const CreateBatchPredictionOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BatchPredictionId: Schema_optionalKey(EntityId),
    }),
);

export type CreateBatchPredictionOutput =
  typeof CreateBatchPredictionOutput.Type;

export const CreateDataSourceFromRDSOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DataSourceId: Schema_optionalKey(EntityId),
    }),
);

export type CreateDataSourceFromRDSOutput =
  typeof CreateDataSourceFromRDSOutput.Type;

export const CreateDataSourceFromRedshiftOutput = CreateDataSourceFromRDSOutput;

export type CreateDataSourceFromRedshiftOutput =
  typeof CreateDataSourceFromRedshiftOutput.Type;

export const CreateDataSourceFromS3Output = CreateDataSourceFromRDSOutput;

export type CreateDataSourceFromS3Output =
  typeof CreateDataSourceFromS3Output.Type;

export const CreateEvaluationOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EvaluationId: Schema_optionalKey(EntityId),
  }),
);

export type CreateEvaluationOutput = typeof CreateEvaluationOutput.Type;

export const CreateMLModelOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MLModelId: Schema_optionalKey(EntityId),
  }),
);

export type CreateMLModelOutput = typeof CreateMLModelOutput.Type;

export const CreateRealtimeEndpointInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MLModelId: EntityId,
    }),
);

export type CreateRealtimeEndpointInput =
  typeof CreateRealtimeEndpointInput.Type;

export const DeleteBatchPredictionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BatchPredictionId: EntityId,
  }),
);

export type DeleteBatchPredictionInput = typeof DeleteBatchPredictionInput.Type;

export const DeleteBatchPredictionOutput = CreateBatchPredictionOutput;

export type DeleteBatchPredictionOutput =
  typeof DeleteBatchPredictionOutput.Type;

export const DeleteDataSourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataSourceId: EntityId,
  }),
);

export type DeleteDataSourceInput = typeof DeleteDataSourceInput.Type;

export const DeleteDataSourceOutput = CreateDataSourceFromRDSOutput;

export type DeleteDataSourceOutput = typeof DeleteDataSourceOutput.Type;

export const DeleteEvaluationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EvaluationId: EntityId,
  }),
);

export type DeleteEvaluationInput = typeof DeleteEvaluationInput.Type;

export const DeleteEvaluationOutput = CreateEvaluationOutput;

export type DeleteEvaluationOutput = typeof DeleteEvaluationOutput.Type;

export const DeleteMLModelInput = CreateRealtimeEndpointInput;

export type DeleteMLModelInput = typeof DeleteMLModelInput.Type;

export const DeleteMLModelOutput = CreateMLModelOutput;

export type DeleteMLModelOutput = typeof DeleteMLModelOutput.Type;

export const DeleteRealtimeEndpointInput = CreateRealtimeEndpointInput;

export type DeleteRealtimeEndpointInput =
  typeof DeleteRealtimeEndpointInput.Type;

export const GetBatchPredictionInput = DeleteBatchPredictionInput;

export type GetBatchPredictionInput = typeof GetBatchPredictionInput.Type;

export const GetDataSourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataSourceId: EntityId,
    Verbose: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type GetDataSourceInput = typeof GetDataSourceInput.Type;

export const GetEvaluationInput = DeleteEvaluationInput;

export type GetEvaluationInput = typeof GetEvaluationInput.Type;

export const GetMLModelInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MLModelId: EntityId,
    Verbose: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type GetMLModelInput = typeof GetMLModelInput.Type;

export const UpdateBatchPredictionOutput = CreateBatchPredictionOutput;

export type UpdateBatchPredictionOutput =
  typeof UpdateBatchPredictionOutput.Type;

export const UpdateDataSourceOutput = CreateDataSourceFromRDSOutput;

export type UpdateDataSourceOutput = typeof UpdateDataSourceOutput.Type;

export const UpdateEvaluationOutput = CreateEvaluationOutput;

export type UpdateEvaluationOutput = typeof UpdateEvaluationOutput.Type;

export const UpdateMLModelOutput = CreateMLModelOutput;

export type UpdateMLModelOutput = typeof UpdateMLModelOutput.Type;

export const AddTagsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceId: Schema_optionalKey(EntityId),
    ResourceType: Schema_optionalKey(TaggableResourceType),
  }),
);

export type AddTagsOutput = typeof AddTagsOutput.Type;

export const DeleteTagsOutput = AddTagsOutput;

export type DeleteTagsOutput = typeof DeleteTagsOutput.Type;

export const DescribeTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceId: EntityId,
    ResourceType: TaggableResourceType,
  }),
);

export type DescribeTagsInput = typeof DescribeTagsInput.Type;

export const InvalidInputException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(ErrorMessage),
    code: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }),
);

export type InvalidInputException = typeof InvalidInputException.Type;

export const InvalidTagException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(ErrorMessage),
  }),
);

export type InvalidTagException = typeof InvalidTagException.Type;

export const TagLimitExceededException = InvalidTagException;

export type TagLimitExceededException = typeof TagLimitExceededException.Type;

export const ResourceNotFoundException = InvalidInputException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const InternalServerException = InvalidInputException;

export type InternalServerException = typeof InternalServerException.Type;

export const IdempotentParameterMismatchException = InvalidInputException;

export type IdempotentParameterMismatchException =
  typeof IdempotentParameterMismatchException.Type;

export const PredictorNotMountedException = InvalidTagException;

export type PredictorNotMountedException =
  typeof PredictorNotMountedException.Type;

export const LimitExceededException = InvalidInputException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const CreateEvaluationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EvaluationId: EntityId,
    EvaluationName: Schema_optionalKey(EntityName),
    MLModelId: EntityId,
    EvaluationDataSourceId: EntityId,
  }),
);

export type CreateEvaluationInput = typeof CreateEvaluationInput.Type;

export const UpdateBatchPredictionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BatchPredictionId: EntityId,
    BatchPredictionName: EntityName,
  }),
);

export type UpdateBatchPredictionInput = typeof UpdateBatchPredictionInput.Type;

export const UpdateDataSourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataSourceId: EntityId,
    DataSourceName: EntityName,
  }),
);

export type UpdateDataSourceInput = typeof UpdateDataSourceInput.Type;

export const UpdateEvaluationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EvaluationId: EntityId,
    EvaluationName: EntityName,
  }),
);

export type UpdateEvaluationInput = typeof UpdateEvaluationInput.Type;

export const UpdateMLModelInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MLModelId: EntityId,
    MLModelName: Schema_optionalKey(EntityName),
    ScoreThreshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }),
);

export type UpdateMLModelInput = typeof UpdateMLModelInput.Type;

export const CreateBatchPredictionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BatchPredictionId: EntityId,
    BatchPredictionName: Schema_optionalKey(EntityName),
    MLModelId: EntityId,
    BatchPredictionDataSourceId: EntityId,
    OutputUri: S3Url,
  }),
);

export type CreateBatchPredictionInput = typeof CreateBatchPredictionInput.Type;

export const CreateMLModelInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MLModelId: EntityId,
    MLModelName: Schema_optionalKey(EntityName),
    MLModelType: MLModelType,
    Parameters: Schema_optionalKey(TrainingParameters),
    TrainingDataSourceId: EntityId,
    Recipe: Schema_optionalKey(Recipe),
    RecipeUri: Schema_optionalKey(S3Url),
  }),
);

export type CreateMLModelInput = typeof CreateMLModelInput.Type;

export const DeleteTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(100),
    ),
    ResourceId: EntityId,
    ResourceType: TaggableResourceType,
  }),
);

export type DeleteTagsInput = typeof DeleteTagsInput.Type;

export const DescribeBatchPredictionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FilterVariable: Schema_optionalKey(BatchPredictionFilterVariable),
      EQ: Schema_optionalKey(ComparatorValue),
      GT: Schema_optionalKey(ComparatorValue),
      LT: Schema_optionalKey(ComparatorValue),
      GE: Schema_optionalKey(ComparatorValue),
      LE: Schema_optionalKey(ComparatorValue),
      NE: Schema_optionalKey(ComparatorValue),
      Prefix: Schema_optionalKey(ComparatorValue),
      SortOrder: Schema_optionalKey(SortOrder),
      NextToken: Schema_optionalKey(Schema_String),
      Limit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type DescribeBatchPredictionsInput =
  typeof DescribeBatchPredictionsInput.Type;

export const DescribeDataSourcesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FilterVariable: Schema_optionalKey(DataSourceFilterVariable),
    EQ: Schema_optionalKey(ComparatorValue),
    GT: Schema_optionalKey(ComparatorValue),
    LT: Schema_optionalKey(ComparatorValue),
    GE: Schema_optionalKey(ComparatorValue),
    LE: Schema_optionalKey(ComparatorValue),
    NE: Schema_optionalKey(ComparatorValue),
    Prefix: Schema_optionalKey(ComparatorValue),
    SortOrder: Schema_optionalKey(SortOrder),
    NextToken: Schema_optionalKey(Schema_String),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type DescribeDataSourcesInput = typeof DescribeDataSourcesInput.Type;

export const DescribeEvaluationsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FilterVariable: Schema_optionalKey(EvaluationFilterVariable),
    EQ: Schema_optionalKey(ComparatorValue),
    GT: Schema_optionalKey(ComparatorValue),
    LT: Schema_optionalKey(ComparatorValue),
    GE: Schema_optionalKey(ComparatorValue),
    LE: Schema_optionalKey(ComparatorValue),
    NE: Schema_optionalKey(ComparatorValue),
    Prefix: Schema_optionalKey(ComparatorValue),
    SortOrder: Schema_optionalKey(SortOrder),
    NextToken: Schema_optionalKey(Schema_String),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type DescribeEvaluationsInput = typeof DescribeEvaluationsInput.Type;

export const DescribeMLModelsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FilterVariable: Schema_optionalKey(MLModelFilterVariable),
    EQ: Schema_optionalKey(ComparatorValue),
    GT: Schema_optionalKey(ComparatorValue),
    LT: Schema_optionalKey(ComparatorValue),
    GE: Schema_optionalKey(ComparatorValue),
    LE: Schema_optionalKey(ComparatorValue),
    NE: Schema_optionalKey(ComparatorValue),
    Prefix: Schema_optionalKey(ComparatorValue),
    SortOrder: Schema_optionalKey(SortOrder),
    NextToken: Schema_optionalKey(Schema_String),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type DescribeMLModelsInput = typeof DescribeMLModelsInput.Type;

export const GetBatchPredictionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BatchPredictionId: Schema_optionalKey(EntityId),
    MLModelId: Schema_optionalKey(EntityId),
    BatchPredictionDataSourceId: Schema_optionalKey(EntityId),
    InputDataLocationS3: Schema_optionalKey(S3Url),
    CreatedByIamUser: Schema_optionalKey(AwsUserArn),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Name: Schema_optionalKey(EntityName),
    Status: Schema_optionalKey(EntityStatus),
    OutputUri: Schema_optionalKey(S3Url),
    LogUri: Schema_optionalKey(Schema_String),
    Message: Schema_optionalKey(Message),
    ComputeTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    FinishedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StartedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TotalRecordCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    InvalidRecordCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }),
);

export type GetBatchPredictionOutput = typeof GetBatchPredictionOutput.Type;

export const BatchPrediction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BatchPredictionId: Schema_optionalKey(EntityId),
    MLModelId: Schema_optionalKey(EntityId),
    BatchPredictionDataSourceId: Schema_optionalKey(EntityId),
    InputDataLocationS3: Schema_optionalKey(S3Url),
    CreatedByIamUser: Schema_optionalKey(AwsUserArn),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Name: Schema_optionalKey(EntityName),
    Status: Schema_optionalKey(EntityStatus),
    OutputUri: Schema_optionalKey(S3Url),
    Message: Schema_optionalKey(Message),
    ComputeTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    FinishedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StartedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TotalRecordCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    InvalidRecordCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "BatchPrediction" }),
);

export type BatchPrediction = typeof BatchPrediction.Type;

export const S3DataSpec = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataLocationS3: S3Url,
    DataRearrangement: Schema_optionalKey(Schema_String),
    DataSchema: Schema_optionalKey(DataSchema),
    DataSchemaLocationS3: Schema_optionalKey(S3Url),
  }).annotate({ identifier: "S3DataSpec" }),
);

export type S3DataSpec = typeof S3DataSpec.Type;

export const PredictInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MLModelId: EntityId,
    Record: Record1,
    PredictEndpoint: VipURL,
  }),
);

export type PredictInput = typeof PredictInput.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(TagKey),
    Value: Schema_optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const RealtimeEndpointInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PeakRequestsPerSecond: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndpointUrl: Schema_optionalKey(VipURL),
    EndpointStatus: Schema_optionalKey(RealtimeEndpointStatus),
  }).annotate({ identifier: "RealtimeEndpointInfo" }),
);

export type RealtimeEndpointInfo = typeof RealtimeEndpointInfo.Type;

export const PerformanceMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Properties: Schema_optionalKey(PerformanceMetricsProperties),
  }).annotate({ identifier: "PerformanceMetrics" }),
);

export type PerformanceMetrics = typeof PerformanceMetrics.Type;

export const RDSDatabase = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceIdentifier: RDSInstanceIdentifier,
    DatabaseName: RDSDatabaseName,
  }).annotate({ identifier: "RDSDatabase" }),
);

export type RDSDatabase = typeof RDSDatabase.Type;

export const RDSDatabaseCredentials = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Username: RDSDatabaseUsername,
    Password: RDSDatabasePassword,
  }).annotate({ identifier: "RDSDatabaseCredentials" }),
);

export type RDSDatabaseCredentials = typeof RDSDatabaseCredentials.Type;

export const RedshiftDatabase = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatabaseName: RedshiftDatabaseName,
    ClusterIdentifier: RedshiftClusterIdentifier,
  }).annotate({ identifier: "RedshiftDatabase" }),
);

export type RedshiftDatabase = typeof RedshiftDatabase.Type;

export const RedshiftDatabaseCredentials = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Username: RedshiftDatabaseUsername,
      Password: RedshiftDatabasePassword,
    }).annotate({ identifier: "RedshiftDatabaseCredentials" }),
);

export type RedshiftDatabaseCredentials =
  typeof RedshiftDatabaseCredentials.Type;

export const DetailsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, DetailsValue).check(
    Schema_isPropertyNames(
      Schema_Union([
        Schema_Literal("PredictiveModelType"),
        Schema_Literal("Algorithm"),
      ]),
    ).annotate({
      identifier: "DetailsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DetailsMap = typeof DetailsMap.Type;

export const DescribeBatchPredictionsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Results: Schema_optionalKey(Schema_Array(BatchPrediction)),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeBatchPredictionsOutput =
  typeof DescribeBatchPredictionsOutput.Type;

export const CreateDataSourceFromS3Input = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DataSourceId: EntityId,
      DataSourceName: Schema_optionalKey(EntityName),
      DataSpec: S3DataSpec,
      ComputeStatistics: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
);

export type CreateDataSourceFromS3Input =
  typeof CreateDataSourceFromS3Input.Type;

export const AddTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(100),
    ),
    ResourceId: EntityId,
    ResourceType: TaggableResourceType,
  }),
);

export type AddTagsInput = typeof AddTagsInput.Type;

export const DescribeTagsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceId: Schema_optionalKey(EntityId),
    ResourceType: Schema_optionalKey(TaggableResourceType),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
    ),
  }),
);

export type DescribeTagsOutput = typeof DescribeTagsOutput.Type;

export const CreateRealtimeEndpointOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MLModelId: Schema_optionalKey(EntityId),
      RealtimeEndpointInfo: Schema_optionalKey(RealtimeEndpointInfo),
    }),
);

export type CreateRealtimeEndpointOutput =
  typeof CreateRealtimeEndpointOutput.Type;

export const DeleteRealtimeEndpointOutput = CreateRealtimeEndpointOutput;

export type DeleteRealtimeEndpointOutput =
  typeof DeleteRealtimeEndpointOutput.Type;

export const GetMLModelOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MLModelId: Schema_optionalKey(EntityId),
    TrainingDataSourceId: Schema_optionalKey(EntityId),
    CreatedByIamUser: Schema_optionalKey(AwsUserArn),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Name: Schema_optionalKey(MLModelName),
    Status: Schema_optionalKey(EntityStatus),
    SizeInBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    EndpointInfo: Schema_optionalKey(RealtimeEndpointInfo),
    TrainingParameters: Schema_optionalKey(TrainingParameters),
    InputDataLocationS3: Schema_optionalKey(S3Url),
    MLModelType: Schema_optionalKey(MLModelType),
    ScoreThreshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    ScoreThresholdLastUpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LogUri: Schema_optionalKey(Schema_String),
    Message: Schema_optionalKey(Message),
    ComputeTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    FinishedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StartedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Recipe: Schema_optionalKey(Recipe),
    Schema: Schema_optionalKey(DataSchema),
  }),
);

export type GetMLModelOutput = typeof GetMLModelOutput.Type;

export const MLModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MLModelId: Schema_optionalKey(EntityId),
    TrainingDataSourceId: Schema_optionalKey(EntityId),
    CreatedByIamUser: Schema_optionalKey(AwsUserArn),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Name: Schema_optionalKey(MLModelName),
    Status: Schema_optionalKey(EntityStatus),
    SizeInBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    EndpointInfo: Schema_optionalKey(RealtimeEndpointInfo),
    TrainingParameters: Schema_optionalKey(TrainingParameters),
    InputDataLocationS3: Schema_optionalKey(S3Url),
    Algorithm: Schema_optionalKey(Algorithm),
    MLModelType: Schema_optionalKey(MLModelType),
    ScoreThreshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    ScoreThresholdLastUpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Message: Schema_optionalKey(Message),
    ComputeTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    FinishedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StartedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "MLModel" }),
);

export type MLModel = typeof MLModel.Type;

export const GetEvaluationOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EvaluationId: Schema_optionalKey(EntityId),
    MLModelId: Schema_optionalKey(EntityId),
    EvaluationDataSourceId: Schema_optionalKey(EntityId),
    InputDataLocationS3: Schema_optionalKey(S3Url),
    CreatedByIamUser: Schema_optionalKey(AwsUserArn),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Name: Schema_optionalKey(EntityName),
    Status: Schema_optionalKey(EntityStatus),
    PerformanceMetrics: Schema_optionalKey(PerformanceMetrics),
    LogUri: Schema_optionalKey(Schema_String),
    Message: Schema_optionalKey(Message),
    ComputeTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    FinishedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StartedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetEvaluationOutput = typeof GetEvaluationOutput.Type;

export const Evaluation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EvaluationId: Schema_optionalKey(EntityId),
    MLModelId: Schema_optionalKey(EntityId),
    EvaluationDataSourceId: Schema_optionalKey(EntityId),
    InputDataLocationS3: Schema_optionalKey(S3Url),
    CreatedByIamUser: Schema_optionalKey(AwsUserArn),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Name: Schema_optionalKey(EntityName),
    Status: Schema_optionalKey(EntityStatus),
    PerformanceMetrics: Schema_optionalKey(PerformanceMetrics),
    Message: Schema_optionalKey(Message),
    ComputeTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    FinishedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StartedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Evaluation" }),
);

export type Evaluation = typeof Evaluation.Type;

export const RDSMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Database: Schema_optionalKey(RDSDatabase),
    DatabaseUserName: Schema_optionalKey(RDSDatabaseUsername),
    SelectSqlQuery: Schema_optionalKey(RDSSelectSqlQuery),
    ResourceRole: Schema_optionalKey(EDPResourceRole),
    ServiceRole: Schema_optionalKey(EDPServiceRole),
    DataPipelineId: Schema_optionalKey(EDPPipelineId),
  }).annotate({ identifier: "RDSMetadata" }),
);

export type RDSMetadata = typeof RDSMetadata.Type;

export const RDSDataSpec = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatabaseInformation: RDSDatabase,
    SelectSqlQuery: RDSSelectSqlQuery,
    DatabaseCredentials: RDSDatabaseCredentials,
    S3StagingLocation: S3Url,
    DataRearrangement: Schema_optionalKey(Schema_String),
    DataSchema: Schema_optionalKey(DataSchema),
    DataSchemaUri: Schema_optionalKey(S3Url),
    ResourceRole: EDPResourceRole,
    ServiceRole: EDPServiceRole,
    SubnetId: EDPSubnetId,
    SecurityGroupIds: Schema_Array(EDPSecurityGroupId),
  }).annotate({ identifier: "RDSDataSpec" }),
);

export type RDSDataSpec = typeof RDSDataSpec.Type;

export const RedshiftMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RedshiftDatabase: Schema_optionalKey(RedshiftDatabase),
    DatabaseUserName: Schema_optionalKey(RedshiftDatabaseUsername),
    SelectSqlQuery: Schema_optionalKey(RedshiftSelectSqlQuery),
  }).annotate({ identifier: "RedshiftMetadata" }),
);

export type RedshiftMetadata = typeof RedshiftMetadata.Type;

export const RedshiftDataSpec = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatabaseInformation: RedshiftDatabase,
    SelectSqlQuery: RedshiftSelectSqlQuery,
    DatabaseCredentials: RedshiftDatabaseCredentials,
    S3StagingLocation: S3Url,
    DataRearrangement: Schema_optionalKey(Schema_String),
    DataSchema: Schema_optionalKey(DataSchema),
    DataSchemaUri: Schema_optionalKey(S3Url),
  }).annotate({ identifier: "RedshiftDataSpec" }),
);

export type RedshiftDataSpec = typeof RedshiftDataSpec.Type;

export const Prediction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    predictedLabel: Schema_optionalKey(Label),
    predictedValue: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    predictedScores: Schema_optionalKey(ScoreValuePerLabelMap),
    details: Schema_optionalKey(DetailsMap),
  }).annotate({ identifier: "Prediction" }),
);

export type Prediction = typeof Prediction.Type;

export const DescribeMLModelsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Results: Schema_optionalKey(Schema_Array(MLModel)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeMLModelsOutput = typeof DescribeMLModelsOutput.Type;

export const DescribeEvaluationsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Results: Schema_optionalKey(Schema_Array(Evaluation)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeEvaluationsOutput = typeof DescribeEvaluationsOutput.Type;

export const CreateDataSourceFromRDSInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DataSourceId: EntityId,
      DataSourceName: Schema_optionalKey(EntityName),
      RDSData: RDSDataSpec,
      RoleARN: RoleARN,
      ComputeStatistics: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
);

export type CreateDataSourceFromRDSInput =
  typeof CreateDataSourceFromRDSInput.Type;

export const GetDataSourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataSourceId: Schema_optionalKey(EntityId),
    DataLocationS3: Schema_optionalKey(S3Url),
    DataRearrangement: Schema_optionalKey(Schema_String),
    CreatedByIamUser: Schema_optionalKey(AwsUserArn),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DataSizeInBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    NumberOfFiles: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    Name: Schema_optionalKey(EntityName),
    Status: Schema_optionalKey(EntityStatus),
    LogUri: Schema_optionalKey(Schema_String),
    Message: Schema_optionalKey(Message),
    RedshiftMetadata: Schema_optionalKey(RedshiftMetadata),
    RDSMetadata: Schema_optionalKey(RDSMetadata),
    RoleARN: Schema_optionalKey(RoleARN),
    ComputeStatistics: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    ComputeTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    FinishedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StartedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DataSourceSchema: Schema_optionalKey(DataSchema),
  }),
);

export type GetDataSourceOutput = typeof GetDataSourceOutput.Type;

export const DataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataSourceId: Schema_optionalKey(EntityId),
    DataLocationS3: Schema_optionalKey(S3Url),
    DataRearrangement: Schema_optionalKey(Schema_String),
    CreatedByIamUser: Schema_optionalKey(AwsUserArn),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DataSizeInBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    NumberOfFiles: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    Name: Schema_optionalKey(EntityName),
    Status: Schema_optionalKey(EntityStatus),
    Message: Schema_optionalKey(Message),
    RedshiftMetadata: Schema_optionalKey(RedshiftMetadata),
    RDSMetadata: Schema_optionalKey(RDSMetadata),
    RoleARN: Schema_optionalKey(RoleARN),
    ComputeStatistics: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    ComputeTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    FinishedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StartedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DataSource" }),
);

export type DataSource = typeof DataSource.Type;

export const CreateDataSourceFromRedshiftInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataSourceId: EntityId,
      DataSourceName: Schema_optionalKey(EntityName),
      DataSpec: RedshiftDataSpec,
      RoleARN: RoleARN,
      ComputeStatistics: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type CreateDataSourceFromRedshiftInput =
  typeof CreateDataSourceFromRedshiftInput.Type;

export const PredictOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Prediction: Schema_optionalKey(Prediction),
  }),
);

export type PredictOutput = typeof PredictOutput.Type;

export const DescribeDataSourcesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Results: Schema_optionalKey(Schema_Array(DataSource)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeDataSourcesOutput = typeof DescribeDataSourcesOutput.Type;
