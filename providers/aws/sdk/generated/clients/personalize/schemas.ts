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
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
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
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9\\-_]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:([a-z\\d-]+):personalize:.*:.*:.+$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:([a-z\\d-]+):iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z_]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws.*:kms:.*:[0-9]{12}:key\\/", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\p{ASCII}{0,1500}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(s3|http|https):\\/\\/.+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z_][A-Za-z\\d_]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^rate\\(\\d+ days?\\)$", "u")),
);

export const InvalidInputException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
  }),
);

export type InvalidInputException = typeof InvalidInputException.Type;

export const TooManyTagsException = InvalidInputException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const ResourceAlreadyExistsException = InvalidInputException;

export type ResourceAlreadyExistsException =
  typeof ResourceAlreadyExistsException.Type;

export const ResourceNotFoundException = InvalidInputException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const LimitExceededException = InvalidInputException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const ResourceInUseException = InvalidInputException;

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const InvalidNextTokenException = InvalidInputException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const TooManyTagKeysException = InvalidInputException;

export type TooManyTagKeysException = typeof TooManyTagKeysException.Type;

export const Name = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(63),
    schemaPattern.annotate({ identifier: "Name" }),
  ),
);

export type Name = typeof Name.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Arn.Type;

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "RoleArn" }),
  ),
);

export type RoleArn = typeof RoleArn.Type;

export const BatchInferenceJobMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BATCH_INFERENCE"),
    Schema_Literal("THEME_GENERATION"),
  ]).annotate({ identifier: "BatchInferenceJobMode" }),
);

export type BatchInferenceJobMode = typeof BatchInferenceJobMode.Type;

export const DatasetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_4.annotate({ identifier: "DatasetType" }),
  ),
);

export type DatasetType = typeof DatasetType.Type;

export const IngestionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BULK"),
    Schema_Literal("PUT"),
    Schema_Literal("ALL"),
  ]).annotate({ identifier: "IngestionMode" }),
);

export type IngestionMode = typeof IngestionMode.Type;

export const KmsKeyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048),
    schemaPattern_5.annotate({ identifier: "KmsKeyArn" }),
  ),
);

export type KmsKeyArn = typeof KmsKeyArn.Type;

export const Domain = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ECOMMERCE"),
    Schema_Literal("VIDEO_ON_DEMAND"),
  ]).annotate({ identifier: "Domain" }),
);

export type Domain = typeof Domain.Type;

export const ImportMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FULL"),
    Schema_Literal("INCREMENTAL"),
  ]).annotate({ identifier: "ImportMode" }),
);

export type ImportMode = typeof ImportMode.Type;

export const TrackingId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TrackingId" }),
  ),
);

export type TrackingId = typeof TrackingId.Type;

export const FilterExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2500).annotate({ identifier: "FilterExpression" }),
  ),
);

export type FilterExpression = typeof FilterExpression.Type;

export const AvroSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(20000).annotate({ identifier: "AvroSchema" }),
  ),
);

export type AvroSchema = typeof AvroSchema.Type;

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "EventType" }),
  ),
);

export type EventType = typeof EventType.Type;

export const TrainingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FULL"),
    Schema_Literal("UPDATE"),
    Schema_Literal("AUTOTRAIN"),
  ]).annotate({ identifier: "TrainingMode" }),
);

export type TrainingMode = typeof TrainingMode.Type;

export const Metrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
    ).annotate({
      identifier: "Metrics",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Metrics = typeof Metrics.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1500),
    schemaPattern_6.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const RecipeProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("SERVICE").annotate({ identifier: "RecipeProvider" }),
);

export type RecipeProvider = typeof RecipeProvider.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_7.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const MetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "MetricName" }),
  ),
);

export type MetricName = typeof MetricName.Type;

export const RankingInfluence = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(1).annotate({
        expected: "a value less than or equal to 1",
      }),
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_Union([Schema_Literal("POPULARITY"), Schema_Literal("FRESHNESS")]),
    ).annotate({
      identifier: "RankingInfluence",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RankingInfluence = typeof RankingInfluence.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_7.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_8.annotate({ identifier: "S3Location" }),
  ),
);

export type S3Location = typeof S3Location.Type;

export const MetricExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "MetricExpression" }),
  ),
);

export type MetricExpression = typeof MetricExpression.Type;

export const EventValueThreshold = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "EventValueThreshold" }),
  ),
);

export type EventValueThreshold = typeof EventValueThreshold.Type;

export const TrainingInputMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TrainingInputMode" }),
  ),
);

export type TrainingInputMode = typeof TrainingInputMode.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "Status" }),
  ),
);

export type Status = typeof Status.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof AccountId.Type;

export const RecipeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "RecipeType" }),
  ),
);

export type RecipeType = typeof RecipeType.Type;

export const TrainingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AUTOMATIC"),
    Schema_Literal("MANUAL"),
  ]).annotate({ identifier: "TrainingType" }),
);

export type TrainingType = typeof TrainingType.Type;

export const ParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1000).annotate({ identifier: "ParameterValue" }),
  ),
);

export type ParameterValue = typeof ParameterValue.Type;

export const ColumnName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(150),
    schemaPattern_9.annotate({ identifier: "ColumnName" }),
  ),
);

export type ColumnName = typeof ColumnName.Type;

export const ItemAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(150).annotate({ identifier: "ItemAttribute" }),
  ),
);

export type ItemAttribute = typeof ItemAttribute.Type;

export const ObjectiveSensitivity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("LOW"),
    Schema_Literal("MEDIUM"),
    Schema_Literal("HIGH"),
    Schema_Literal("OFF"),
  ]).annotate({ identifier: "ObjectiveSensitivity" }),
);

export type ObjectiveSensitivity = typeof ObjectiveSensitivity.Type;

export const SchedulingExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(16),
    schemaPattern_10.annotate({ identifier: "SchedulingExpression" }),
  ),
);

export type SchedulingExpression = typeof SchedulingExpression.Type;

export const DockerURI = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "DockerURI" }),
  ),
);

export type DockerURI = typeof DockerURI.Type;

export const HPOObjectiveType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "HPOObjectiveType" }),
  ),
);

export type HPOObjectiveType = typeof HPOObjectiveType.Type;

export const MetricRegex = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "MetricRegex" }),
  ),
);

export type MetricRegex = typeof MetricRegex.Type;

export const HPOResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "HPOResource" }),
  ),
);

export type HPOResource = typeof HPOResource.Type;

export const ParameterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "ParameterName" }),
  ),
);

export type ParameterName = typeof ParameterName.Type;

export const CategoricalValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1000).annotate({ identifier: "CategoricalValue" }),
  ),
);

export type CategoricalValue = typeof CategoricalValue.Type;

export const CreateBatchInferenceJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      batchInferenceJobArn: Schema_optionalKey(Arn),
    }),
);

export type CreateBatchInferenceJobResponse =
  typeof CreateBatchInferenceJobResponse.Type;

export const CreateBatchSegmentJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      batchSegmentJobArn: Schema_optionalKey(Arn),
    }),
);

export type CreateBatchSegmentJobResponse =
  typeof CreateBatchSegmentJobResponse.Type;

export const CreateCampaignResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    campaignArn: Schema_optionalKey(Arn),
  }),
);

export type CreateCampaignResponse = typeof CreateCampaignResponse.Type;

export const CreateDataDeletionJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      dataDeletionJobArn: Schema_optionalKey(Arn),
    }),
);

export type CreateDataDeletionJobResponse =
  typeof CreateDataDeletionJobResponse.Type;

export const CreateDatasetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasetArn: Schema_optionalKey(Arn),
  }),
);

export type CreateDatasetResponse = typeof CreateDatasetResponse.Type;

export const CreateDatasetExportJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datasetExportJobArn: Schema_optionalKey(Arn),
    }),
);

export type CreateDatasetExportJobResponse =
  typeof CreateDatasetExportJobResponse.Type;

export const CreateDatasetImportJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datasetImportJobArn: Schema_optionalKey(Arn),
    }),
);

export type CreateDatasetImportJobResponse =
  typeof CreateDatasetImportJobResponse.Type;

export const CreateFilterResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filterArn: Schema_optionalKey(Arn),
  }),
);

export type CreateFilterResponse = typeof CreateFilterResponse.Type;

export const CreateMetricAttributionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      metricAttributionArn: Schema_optionalKey(Arn),
    }),
);

export type CreateMetricAttributionResponse =
  typeof CreateMetricAttributionResponse.Type;

export const CreateRecommenderResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recommenderArn: Schema_optionalKey(Arn),
  }),
);

export type CreateRecommenderResponse = typeof CreateRecommenderResponse.Type;

export const CreateSchemaResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    schemaArn: Schema_optionalKey(Arn),
  }),
);

export type CreateSchemaResponse = typeof CreateSchemaResponse.Type;

export const CreateSolutionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    solutionArn: Schema_optionalKey(Arn),
  }),
);

export type CreateSolutionResponse = typeof CreateSolutionResponse.Type;

export const CreateSolutionVersionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      solutionVersionArn: Schema_optionalKey(Arn),
    }),
);

export type CreateSolutionVersionResponse =
  typeof CreateSolutionVersionResponse.Type;

export const DeleteCampaignRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    campaignArn: Arn,
  }),
);

export type DeleteCampaignRequest = typeof DeleteCampaignRequest.Type;

export const DeleteDatasetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasetArn: Arn,
  }),
);

export type DeleteDatasetRequest = typeof DeleteDatasetRequest.Type;

export const DeleteDatasetGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasetGroupArn: Arn,
  }),
);

export type DeleteDatasetGroupRequest = typeof DeleteDatasetGroupRequest.Type;

export const DeleteEventTrackerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventTrackerArn: Arn,
  }),
);

export type DeleteEventTrackerRequest = typeof DeleteEventTrackerRequest.Type;

export const DeleteFilterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filterArn: Arn,
  }),
);

export type DeleteFilterRequest = typeof DeleteFilterRequest.Type;

export const DeleteMetricAttributionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      metricAttributionArn: Arn,
    }),
);

export type DeleteMetricAttributionRequest =
  typeof DeleteMetricAttributionRequest.Type;

export const DeleteRecommenderRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recommenderArn: Arn,
  }),
);

export type DeleteRecommenderRequest = typeof DeleteRecommenderRequest.Type;

export const DeleteSchemaRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    schemaArn: Arn,
  }),
);

export type DeleteSchemaRequest = typeof DeleteSchemaRequest.Type;

export const DeleteSolutionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    solutionArn: Arn,
  }),
);

export type DeleteSolutionRequest = typeof DeleteSolutionRequest.Type;

export const DescribeAlgorithmRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    algorithmArn: Arn,
  }),
);

export type DescribeAlgorithmRequest = typeof DescribeAlgorithmRequest.Type;

export const DescribeBatchInferenceJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      batchInferenceJobArn: Arn,
    }),
  );

export type DescribeBatchInferenceJobRequest =
  typeof DescribeBatchInferenceJobRequest.Type;

export const DescribeBatchSegmentJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      batchSegmentJobArn: Arn,
    }),
);

export type DescribeBatchSegmentJobRequest =
  typeof DescribeBatchSegmentJobRequest.Type;

export const DescribeCampaignRequest = DeleteCampaignRequest;

export type DescribeCampaignRequest = typeof DescribeCampaignRequest.Type;

export const DescribeDataDeletionJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      dataDeletionJobArn: Arn,
    }),
);

export type DescribeDataDeletionJobRequest =
  typeof DescribeDataDeletionJobRequest.Type;

export const DescribeDatasetRequest = DeleteDatasetRequest;

export type DescribeDatasetRequest = typeof DescribeDatasetRequest.Type;

export const DescribeDatasetExportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datasetExportJobArn: Arn,
    }),
);

export type DescribeDatasetExportJobRequest =
  typeof DescribeDatasetExportJobRequest.Type;

export const DescribeDatasetGroupRequest = DeleteDatasetGroupRequest;

export type DescribeDatasetGroupRequest =
  typeof DescribeDatasetGroupRequest.Type;

export const DescribeDatasetImportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datasetImportJobArn: Arn,
    }),
);

export type DescribeDatasetImportJobRequest =
  typeof DescribeDatasetImportJobRequest.Type;

export const DescribeEventTrackerRequest = DeleteEventTrackerRequest;

export type DescribeEventTrackerRequest =
  typeof DescribeEventTrackerRequest.Type;

export const DescribeFeatureTransformationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      featureTransformationArn: Arn,
    }),
  );

export type DescribeFeatureTransformationRequest =
  typeof DescribeFeatureTransformationRequest.Type;

export const DescribeFilterRequest = DeleteFilterRequest;

export type DescribeFilterRequest = typeof DescribeFilterRequest.Type;

export const DescribeMetricAttributionRequest = DeleteMetricAttributionRequest;

export type DescribeMetricAttributionRequest =
  typeof DescribeMetricAttributionRequest.Type;

export const DescribeRecipeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recipeArn: Arn,
  }),
);

export type DescribeRecipeRequest = typeof DescribeRecipeRequest.Type;

export const DescribeRecommenderRequest = DeleteRecommenderRequest;

export type DescribeRecommenderRequest = typeof DescribeRecommenderRequest.Type;

export const DescribeSchemaRequest = DeleteSchemaRequest;

export type DescribeSchemaRequest = typeof DescribeSchemaRequest.Type;

export const DescribeSolutionRequest = DeleteSolutionRequest;

export type DescribeSolutionRequest = typeof DescribeSolutionRequest.Type;

export const DescribeSolutionVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      solutionVersionArn: Arn,
    }),
);

export type DescribeSolutionVersionRequest =
  typeof DescribeSolutionVersionRequest.Type;

export const GetSolutionMetricsRequest = DescribeSolutionVersionRequest;

export type GetSolutionMetricsRequest = typeof GetSolutionMetricsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Arn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const StartRecommenderRequest = DeleteRecommenderRequest;

export type StartRecommenderRequest = typeof StartRecommenderRequest.Type;

export const StartRecommenderResponse = CreateRecommenderResponse;

export type StartRecommenderResponse = typeof StartRecommenderResponse.Type;

export const StopRecommenderRequest = DeleteRecommenderRequest;

export type StopRecommenderRequest = typeof StopRecommenderRequest.Type;

export const StopRecommenderResponse = CreateRecommenderResponse;

export type StopRecommenderResponse = typeof StopRecommenderResponse.Type;

export const StopSolutionVersionCreationRequest =
  DescribeSolutionVersionRequest;

export type StopSolutionVersionCreationRequest =
  typeof StopSolutionVersionCreationRequest.Type;

export const UpdateCampaignResponse = CreateCampaignResponse;

export type UpdateCampaignResponse = typeof UpdateCampaignResponse.Type;

export const UpdateDatasetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasetArn: Arn,
    schemaArn: Arn,
  }),
);

export type UpdateDatasetRequest = typeof UpdateDatasetRequest.Type;

export const UpdateDatasetResponse = CreateDatasetResponse;

export type UpdateDatasetResponse = typeof UpdateDatasetResponse.Type;

export const UpdateMetricAttributionResponse = CreateMetricAttributionResponse;

export type UpdateMetricAttributionResponse =
  typeof UpdateMetricAttributionResponse.Type;

export const UpdateRecommenderResponse = CreateRecommenderResponse;

export type UpdateRecommenderResponse = typeof UpdateRecommenderResponse.Type;

export const UpdateSolutionResponse = CreateSolutionResponse;

export type UpdateSolutionResponse = typeof UpdateSolutionResponse.Type;

export const AutoMLResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bestRecipeArn: Schema_optionalKey(Arn),
  }).annotate({ identifier: "AutoMLResult" }),
);

export type AutoMLResult = typeof AutoMLResult.Type;

export const CreateDatasetGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasetGroupArn: Schema_optionalKey(Arn),
    domain: Schema_optionalKey(Domain),
  }),
);

export type CreateDatasetGroupResponse = typeof CreateDatasetGroupResponse.Type;

export const DatasetSchemaSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Name),
    schemaArn: Schema_optionalKey(Arn),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    domain: Schema_optionalKey(Domain),
  }).annotate({ identifier: "DatasetSchemaSummary" }),
);

export type DatasetSchemaSummary = typeof DatasetSchemaSummary.Type;

export const CreateEventTrackerResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventTrackerArn: Schema_optionalKey(Arn),
    trackingId: Schema_optionalKey(TrackingId),
  }),
);

export type CreateEventTrackerResponse = typeof CreateEventTrackerResponse.Type;

export const CreateSchemaRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Name,
    schema: AvroSchema,
    domain: Schema_optionalKey(Domain),
  }),
);

export type CreateSchemaRequest = typeof CreateSchemaRequest.Type;

export const DatasetSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Name),
    schemaArn: Schema_optionalKey(Arn),
    schema: Schema_optionalKey(AvroSchema),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    domain: Schema_optionalKey(Domain),
  }).annotate({ identifier: "DatasetSchema" }),
);

export type DatasetSchema = typeof DatasetSchema.Type;

export const EventParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventType: Schema_optionalKey(EventType),
    eventValueThreshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    weight: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
    ),
  }).annotate({ identifier: "EventParameters" }),
);

export type EventParameters = typeof EventParameters.Type;

export const GetSolutionMetricsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    solutionVersionArn: Schema_optionalKey(Arn),
    metrics: Schema_optionalKey(Metrics),
  }),
);

export type GetSolutionMetricsResponse = typeof GetSolutionMetricsResponse.Type;

export const ListBatchInferenceJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      solutionVersionArn: Schema_optionalKey(Arn),
      nextToken: Schema_optionalKey(NextToken),
      maxResults: Schema_optionalKey(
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

export type ListBatchInferenceJobsRequest =
  typeof ListBatchInferenceJobsRequest.Type;

export const ListBatchSegmentJobsRequest = ListBatchInferenceJobsRequest;

export type ListBatchSegmentJobsRequest =
  typeof ListBatchSegmentJobsRequest.Type;

export const ListCampaignsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    solutionArn: Schema_optionalKey(Arn),
    nextToken: Schema_optionalKey(NextToken),
    maxResults: Schema_optionalKey(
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

export type ListCampaignsRequest = typeof ListCampaignsRequest.Type;

export const ListDataDeletionJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datasetGroupArn: Schema_optionalKey(Arn),
      nextToken: Schema_optionalKey(NextToken),
      maxResults: Schema_optionalKey(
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

export type ListDataDeletionJobsRequest =
  typeof ListDataDeletionJobsRequest.Type;

export const ListDatasetExportJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datasetArn: Schema_optionalKey(Arn),
      nextToken: Schema_optionalKey(NextToken),
      maxResults: Schema_optionalKey(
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

export type ListDatasetExportJobsRequest =
  typeof ListDatasetExportJobsRequest.Type;

export const ListDatasetGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(NextToken),
    maxResults: Schema_optionalKey(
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

export type ListDatasetGroupsRequest = typeof ListDatasetGroupsRequest.Type;

export const ListDatasetImportJobsRequest = ListDatasetExportJobsRequest;

export type ListDatasetImportJobsRequest =
  typeof ListDatasetImportJobsRequest.Type;

export const ListDatasetsRequest = ListDataDeletionJobsRequest;

export type ListDatasetsRequest = typeof ListDatasetsRequest.Type;

export const ListEventTrackersRequest = ListDataDeletionJobsRequest;

export type ListEventTrackersRequest = typeof ListEventTrackersRequest.Type;

export const ListFiltersRequest = ListDataDeletionJobsRequest;

export type ListFiltersRequest = typeof ListFiltersRequest.Type;

export const ListMetricAttributionMetricsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      metricAttributionArn: Schema_optionalKey(Arn),
      nextToken: Schema_optionalKey(NextToken),
      maxResults: Schema_optionalKey(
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

export type ListMetricAttributionMetricsRequest =
  typeof ListMetricAttributionMetricsRequest.Type;

export const ListMetricAttributionsRequest = ListDataDeletionJobsRequest;

export type ListMetricAttributionsRequest =
  typeof ListMetricAttributionsRequest.Type;

export const ListRecommendersRequest = ListDataDeletionJobsRequest;

export type ListRecommendersRequest = typeof ListRecommendersRequest.Type;

export const ListSchemasRequest = ListDatasetGroupsRequest;

export type ListSchemasRequest = typeof ListSchemasRequest.Type;

export const ListSolutionVersionsRequest = ListCampaignsRequest;

export type ListSolutionVersionsRequest =
  typeof ListSolutionVersionsRequest.Type;

export const ListSolutionsRequest = ListDataDeletionJobsRequest;

export type ListSolutionsRequest = typeof ListSolutionsRequest.Type;

export const ListRecipesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recipeProvider: Schema_optionalKey(RecipeProvider),
    nextToken: Schema_optionalKey(NextToken),
    maxResults: Schema_optionalKey(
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
    domain: Schema_optionalKey(Domain),
  }),
);

export type ListRecipesRequest = typeof ListRecipesRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Arn,
    tagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const AutoMLConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    metricName: Schema_optionalKey(MetricName),
    recipeList: Schema_optionalKey(
      Schema_Array(Arn).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
    ),
  }).annotate({ identifier: "AutoMLConfig" }),
);

export type AutoMLConfig = typeof AutoMLConfig.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tagKey: TagKey,
    tagValue: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const DataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataLocation: Schema_optionalKey(S3Location),
  }).annotate({ identifier: "DataSource" }),
);

export type DataSource = typeof DataSource.Type;

export const S3DataConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    path: S3Location,
    kmsKeyArn: Schema_optionalKey(KmsKeyArn),
  }).annotate({ identifier: "S3DataConfig" }),
);

export type S3DataConfig = typeof S3DataConfig.Type;

export const MetricAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventType: EventType,
    metricName: MetricName,
    expression: MetricExpression,
  }).annotate({ identifier: "MetricAttribute" }),
);

export type MetricAttribute = typeof MetricAttribute.Type;

export const DatasetGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Name),
    datasetGroupArn: Schema_optionalKey(Arn),
    status: Schema_optionalKey(Status),
    roleArn: Schema_optionalKey(RoleArn),
    kmsKeyArn: Schema_optionalKey(KmsKeyArn),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    failureReason: Schema_optionalKey(Schema_String),
    domain: Schema_optionalKey(Domain),
  }).annotate({ identifier: "DatasetGroup" }),
);

export type DatasetGroup = typeof DatasetGroup.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Name),
    filterArn: Schema_optionalKey(Arn),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    datasetGroupArn: Schema_optionalKey(Arn),
    failureReason: Schema_optionalKey(Schema_String),
    filterExpression: Schema_optionalKey(FilterExpression),
    status: Schema_optionalKey(Status),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const BatchInferenceJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    batchInferenceJobArn: Schema_optionalKey(Arn),
    jobName: Schema_optionalKey(Name),
    status: Schema_optionalKey(Status),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    failureReason: Schema_optionalKey(Schema_String),
    solutionVersionArn: Schema_optionalKey(Arn),
    batchInferenceJobMode: Schema_optionalKey(BatchInferenceJobMode),
  }).annotate({ identifier: "BatchInferenceJobSummary" }),
);

export type BatchInferenceJobSummary = typeof BatchInferenceJobSummary.Type;

export const BatchSegmentJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    batchSegmentJobArn: Schema_optionalKey(Arn),
    jobName: Schema_optionalKey(Name),
    status: Schema_optionalKey(Status),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    failureReason: Schema_optionalKey(Schema_String),
    solutionVersionArn: Schema_optionalKey(Arn),
  }).annotate({ identifier: "BatchSegmentJobSummary" }),
);

export type BatchSegmentJobSummary = typeof BatchSegmentJobSummary.Type;

export const CampaignSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Name),
    campaignArn: Schema_optionalKey(Arn),
    status: Schema_optionalKey(Status),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    failureReason: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "CampaignSummary" }),
);

export type CampaignSummary = typeof CampaignSummary.Type;

export const DataDeletionJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataDeletionJobArn: Schema_optionalKey(Arn),
    datasetGroupArn: Schema_optionalKey(Arn),
    jobName: Schema_optionalKey(Name),
    status: Schema_optionalKey(Status),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    failureReason: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "DataDeletionJobSummary" }),
);

export type DataDeletionJobSummary = typeof DataDeletionJobSummary.Type;

export const DatasetExportJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasetExportJobArn: Schema_optionalKey(Arn),
    jobName: Schema_optionalKey(Name),
    status: Schema_optionalKey(Status),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    failureReason: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "DatasetExportJobSummary" }),
);

export type DatasetExportJobSummary = typeof DatasetExportJobSummary.Type;

export const DatasetGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Name),
    datasetGroupArn: Schema_optionalKey(Arn),
    status: Schema_optionalKey(Status),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    failureReason: Schema_optionalKey(Schema_String),
    domain: Schema_optionalKey(Domain),
  }).annotate({ identifier: "DatasetGroupSummary" }),
);

export type DatasetGroupSummary = typeof DatasetGroupSummary.Type;

export const DatasetImportJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasetImportJobArn: Schema_optionalKey(Arn),
    jobName: Schema_optionalKey(Name),
    status: Schema_optionalKey(Status),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    failureReason: Schema_optionalKey(Schema_String),
    importMode: Schema_optionalKey(ImportMode),
  }).annotate({ identifier: "DatasetImportJobSummary" }),
);

export type DatasetImportJobSummary = typeof DatasetImportJobSummary.Type;

export const DatasetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Name),
    datasetArn: Schema_optionalKey(Arn),
    datasetType: Schema_optionalKey(DatasetType),
    status: Schema_optionalKey(Status),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DatasetSummary" }),
);

export type DatasetSummary = typeof DatasetSummary.Type;

export const EventTrackerSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Name),
    eventTrackerArn: Schema_optionalKey(Arn),
    status: Schema_optionalKey(Status),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "EventTrackerSummary" }),
);

export type EventTrackerSummary = typeof EventTrackerSummary.Type;

export const FilterSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Name),
    filterArn: Schema_optionalKey(Arn),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    datasetGroupArn: Schema_optionalKey(Arn),
    failureReason: Schema_optionalKey(Schema_String),
    status: Schema_optionalKey(Status),
  }).annotate({ identifier: "FilterSummary" }),
);

export type FilterSummary = typeof FilterSummary.Type;

export const MetricAttributionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Name),
    metricAttributionArn: Schema_optionalKey(Arn),
    status: Schema_optionalKey(Status),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    failureReason: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "MetricAttributionSummary" }),
);

export type MetricAttributionSummary = typeof MetricAttributionSummary.Type;

export const RecipeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Name),
    recipeArn: Schema_optionalKey(Arn),
    status: Schema_optionalKey(Status),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    domain: Schema_optionalKey(Domain),
  }).annotate({ identifier: "RecipeSummary" }),
);

export type RecipeSummary = typeof RecipeSummary.Type;

export const SolutionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Name),
    solutionArn: Schema_optionalKey(Arn),
    status: Schema_optionalKey(Status),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    recipeArn: Schema_optionalKey(Arn),
  }).annotate({ identifier: "SolutionSummary" }),
);

export type SolutionSummary = typeof SolutionSummary.Type;

export const DatasetUpdateSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    schemaArn: Schema_optionalKey(Arn),
    status: Schema_optionalKey(Status),
    failureReason: Schema_optionalKey(Schema_String),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DatasetUpdateSummary" }),
);

export type DatasetUpdateSummary = typeof DatasetUpdateSummary.Type;

export const EventTracker = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Name),
    eventTrackerArn: Schema_optionalKey(Arn),
    accountId: Schema_optionalKey(AccountId),
    trackingId: Schema_optionalKey(TrackingId),
    datasetGroupArn: Schema_optionalKey(Arn),
    status: Schema_optionalKey(Status),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "EventTracker" }),
);

export type EventTracker = typeof EventTracker.Type;

export const Recipe = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Name),
    recipeArn: Schema_optionalKey(Arn),
    algorithmArn: Schema_optionalKey(Arn),
    featureTransformationArn: Schema_optionalKey(Arn),
    status: Schema_optionalKey(Status),
    description: Schema_optionalKey(Schema_String),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    recipeType: Schema_optionalKey(RecipeType),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Recipe" }),
);

export type Recipe = typeof Recipe.Type;

export const SolutionVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    solutionVersionArn: Schema_optionalKey(Arn),
    status: Schema_optionalKey(Status),
    trainingMode: Schema_optionalKey(TrainingMode),
    trainingType: Schema_optionalKey(TrainingType),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    failureReason: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "SolutionVersionSummary" }),
);

export type SolutionVersionSummary = typeof SolutionVersionSummary.Type;

export const HyperParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ParameterValue).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
    ).annotate({
      identifier: "HyperParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type HyperParameters = typeof HyperParameters.Type;

export const FeatureTransformationParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, ParameterValue).check(
      Schema_isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      Schema_isMaxProperties(100).annotate({
        expected: "a value with at most 100 entries",
      }),
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ).annotate({
        identifier: "FeatureTransformationParameters",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type FeatureTransformationParameters =
  typeof FeatureTransformationParameters.Type;

export const ResourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ParameterValue).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
    ).annotate({
      identifier: "ResourceConfig",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ResourceConfig = typeof ResourceConfig.Type;

export const FeaturizationParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ParameterValue).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
    ).annotate({
      identifier: "FeaturizationParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FeaturizationParameters = typeof FeaturizationParameters.Type;

export const FieldsForThemeGeneration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    itemName: ColumnName,
  }).annotate({ identifier: "FieldsForThemeGeneration" }),
);

export type FieldsForThemeGeneration = typeof FieldsForThemeGeneration.Type;

export const ExcludedDatasetColumns = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(ColumnName).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(3).annotate({
      expected: "a value with at most 3 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_4,
      ),
    ).annotate({
      identifier: "ExcludedDatasetColumns",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ExcludedDatasetColumns = typeof ExcludedDatasetColumns.Type;

export const IncludedDatasetColumns = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(ColumnName).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(3).annotate({
      expected: "a value with at most 3 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_4,
      ),
    ).annotate({
      identifier: "IncludedDatasetColumns",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type IncludedDatasetColumns = typeof IncludedDatasetColumns.Type;

export const OptimizationObjective = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    itemAttribute: Schema_optionalKey(ItemAttribute),
    objectiveSensitivity: Schema_optionalKey(ObjectiveSensitivity),
  }).annotate({ identifier: "OptimizationObjective" }),
);

export type OptimizationObjective = typeof OptimizationObjective.Type;

export const AutoTrainingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    schedulingExpression: Schema_optionalKey(SchedulingExpression),
  }).annotate({ identifier: "AutoTrainingConfig" }),
);

export type AutoTrainingConfig = typeof AutoTrainingConfig.Type;

export const AlgorithmImage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Name),
    dockerURI: DockerURI,
  }).annotate({ identifier: "AlgorithmImage" }),
);

export type AlgorithmImage = typeof AlgorithmImage.Type;

export const HPOObjective = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(HPOObjectiveType),
    metricName: Schema_optionalKey(MetricName),
    metricRegex: Schema_optionalKey(MetricRegex),
  }).annotate({ identifier: "HPOObjective" }),
);

export type HPOObjective = typeof HPOObjective.Type;

export const HPOResourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxNumberOfTrainingJobs: Schema_optionalKey(HPOResource),
    maxParallelTrainingJobs: Schema_optionalKey(HPOResource),
  }).annotate({ identifier: "HPOResourceConfig" }),
);

export type HPOResourceConfig = typeof HPOResourceConfig.Type;

export const DefaultIntegerHyperParameterRange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(ParameterName),
      minValue: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(-1000000).annotate({
            expected: "a value greater than or equal to -1000000",
          }),
        ),
      ),
      maxValue: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isLessThanOrEqualTo(1000000).annotate({
            expected: "a value less than or equal to 1000000",
          }),
        ),
      ),
      isTunable: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "DefaultIntegerHyperParameterRange" }),
  );

export type DefaultIntegerHyperParameterRange =
  typeof DefaultIntegerHyperParameterRange.Type;

export const DefaultContinuousHyperParameterRange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(ParameterName),
      minValue: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-1000000).annotate({
            expected: "a value greater than or equal to -1000000",
          }),
        ),
      ),
      maxValue: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-1000000).annotate({
            expected: "a value greater than or equal to -1000000",
          }),
        ),
      ),
      isTunable: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "DefaultContinuousHyperParameterRange" }),
  );

export type DefaultContinuousHyperParameterRange =
  typeof DefaultContinuousHyperParameterRange.Type;

export const IntegerHyperParameterRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(ParameterName),
    minValue: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(-1000000).annotate({
          expected: "a value greater than or equal to -1000000",
        }),
      ),
    ),
    maxValue: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    ),
  }).annotate({ identifier: "IntegerHyperParameterRange" }),
);

export type IntegerHyperParameterRange = typeof IntegerHyperParameterRange.Type;

export const ContinuousHyperParameterRange = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(ParameterName),
      minValue: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-1000000).annotate({
            expected: "a value greater than or equal to -1000000",
          }),
        ),
      ),
      maxValue: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-1000000).annotate({
            expected: "a value greater than or equal to -1000000",
          }),
        ),
      ),
    }).annotate({ identifier: "ContinuousHyperParameterRange" }),
);

export type ContinuousHyperParameterRange =
  typeof ContinuousHyperParameterRange.Type;

export const DefaultCategoricalHyperParameterRange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(ParameterName),
      values: Schema_optionalKey(
        Schema_Array(CategoricalValue).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
      isTunable: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "DefaultCategoricalHyperParameterRange" }),
  );

export type DefaultCategoricalHyperParameterRange =
  typeof DefaultCategoricalHyperParameterRange.Type;

export const CategoricalHyperParameterRange = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(ParameterName),
      values: Schema_optionalKey(
        Schema_Array(CategoricalValue).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    }).annotate({ identifier: "CategoricalHyperParameterRange" }),
);

export type CategoricalHyperParameterRange =
  typeof CategoricalHyperParameterRange.Type;

export const ListSchemasResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    schemas: Schema_optionalKey(
      Schema_Array(DatasetSchemaSummary).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListSchemasResponse = typeof ListSchemasResponse.Type;

export const DescribeSchemaResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    schema: Schema_optionalKey(DatasetSchema),
  }),
);

export type DescribeSchemaResponse = typeof DescribeSchemaResponse.Type;

export const EventsConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventParametersList: Schema_optionalKey(
      Schema_Array(EventParameters).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
  }).annotate({ identifier: "EventsConfig" }),
);

export type EventsConfig = typeof EventsConfig.Type;

export const CreateDatasetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Name,
    schemaArn: Arn,
    datasetGroupArn: Arn,
    datasetType: DatasetType,
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateDatasetRequest = typeof CreateDatasetRequest.Type;

export const CreateDatasetGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Name,
    roleArn: Schema_optionalKey(RoleArn),
    kmsKeyArn: Schema_optionalKey(KmsKeyArn),
    domain: Schema_optionalKey(Domain),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateDatasetGroupRequest = typeof CreateDatasetGroupRequest.Type;

export const CreateEventTrackerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Name,
    datasetGroupArn: Arn,
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateEventTrackerRequest = typeof CreateEventTrackerRequest.Type;

export const CreateFilterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Name,
    datasetGroupArn: Arn,
    filterExpression: FilterExpression,
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateFilterRequest = typeof CreateFilterRequest.Type;

export const CreateSolutionVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(Name),
      solutionArn: Arn,
      trainingMode: Schema_optionalKey(TrainingMode),
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type CreateSolutionVersionRequest =
  typeof CreateSolutionVersionRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Arn,
    tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateDataDeletionJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobName: Name,
      datasetGroupArn: Arn,
      dataSource: DataSource,
      roleArn: RoleArn,
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type CreateDataDeletionJobRequest =
  typeof CreateDataDeletionJobRequest.Type;

export const CreateDatasetImportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobName: Name,
      datasetArn: Arn,
      dataSource: DataSource,
      roleArn: Schema_optionalKey(RoleArn),
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
      importMode: Schema_optionalKey(ImportMode),
      publishAttributionMetricsToS3: Schema_optionalKey(Schema_Boolean),
    }),
);

export type CreateDatasetImportJobRequest =
  typeof CreateDatasetImportJobRequest.Type;

export const DataDeletionJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobName: Schema_optionalKey(Name),
    dataDeletionJobArn: Schema_optionalKey(Arn),
    datasetGroupArn: Schema_optionalKey(Arn),
    dataSource: Schema_optionalKey(DataSource),
    roleArn: Schema_optionalKey(RoleArn),
    status: Schema_optionalKey(Status),
    numDeleted: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    failureReason: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "DataDeletionJob" }),
);

export type DataDeletionJob = typeof DataDeletionJob.Type;

export const DatasetImportJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobName: Schema_optionalKey(Name),
    datasetImportJobArn: Schema_optionalKey(Arn),
    datasetArn: Schema_optionalKey(Arn),
    dataSource: Schema_optionalKey(DataSource),
    roleArn: Schema_optionalKey(Arn),
    status: Schema_optionalKey(Status),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    failureReason: Schema_optionalKey(Schema_String),
    importMode: Schema_optionalKey(ImportMode),
    publishAttributionMetricsToS3: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "DatasetImportJob" }),
);

export type DatasetImportJob = typeof DatasetImportJob.Type;

export const BatchInferenceJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3DataSource: S3DataConfig,
  }).annotate({ identifier: "BatchInferenceJobInput" }),
);

export type BatchInferenceJobInput = typeof BatchInferenceJobInput.Type;

export const BatchInferenceJobOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3DataDestination: S3DataConfig,
  }).annotate({ identifier: "BatchInferenceJobOutput" }),
);

export type BatchInferenceJobOutput = typeof BatchInferenceJobOutput.Type;

export const BatchSegmentJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3DataSource: S3DataConfig,
  }).annotate({ identifier: "BatchSegmentJobInput" }),
);

export type BatchSegmentJobInput = typeof BatchSegmentJobInput.Type;

export const BatchSegmentJobOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3DataDestination: S3DataConfig,
  }).annotate({ identifier: "BatchSegmentJobOutput" }),
);

export type BatchSegmentJobOutput = typeof BatchSegmentJobOutput.Type;

export const DatasetExportJobOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3DataDestination: S3DataConfig,
  }).annotate({ identifier: "DatasetExportJobOutput" }),
);

export type DatasetExportJobOutput = typeof DatasetExportJobOutput.Type;

export const MetricAttributionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3DataDestination: Schema_optionalKey(S3DataConfig),
    roleArn: RoleArn,
  }).annotate({ identifier: "MetricAttributionOutput" }),
);

export type MetricAttributionOutput = typeof MetricAttributionOutput.Type;

export const ListMetricAttributionMetricsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      metrics: Schema_optionalKey(
        Schema_Array(MetricAttribute).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
      nextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListMetricAttributionMetricsResponse =
  typeof ListMetricAttributionMetricsResponse.Type;

export const DescribeDatasetGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datasetGroup: Schema_optionalKey(DatasetGroup),
    }),
);

export type DescribeDatasetGroupResponse =
  typeof DescribeDatasetGroupResponse.Type;

export const DescribeFilterResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filter: Schema_optionalKey(Filter),
  }),
);

export type DescribeFilterResponse = typeof DescribeFilterResponse.Type;

export const ListBatchInferenceJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      batchInferenceJobs: Schema_optionalKey(
        Schema_Array(BatchInferenceJobSummary).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
      nextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListBatchInferenceJobsResponse =
  typeof ListBatchInferenceJobsResponse.Type;

export const ListBatchSegmentJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      batchSegmentJobs: Schema_optionalKey(
        Schema_Array(BatchSegmentJobSummary).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
      nextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListBatchSegmentJobsResponse =
  typeof ListBatchSegmentJobsResponse.Type;

export const ListCampaignsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    campaigns: Schema_optionalKey(
      Schema_Array(CampaignSummary).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListCampaignsResponse = typeof ListCampaignsResponse.Type;

export const ListDataDeletionJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      dataDeletionJobs: Schema_optionalKey(
        Schema_Array(DataDeletionJobSummary).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
      nextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListDataDeletionJobsResponse =
  typeof ListDataDeletionJobsResponse.Type;

export const ListDatasetExportJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datasetExportJobs: Schema_optionalKey(
        Schema_Array(DatasetExportJobSummary).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
      nextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListDatasetExportJobsResponse =
  typeof ListDatasetExportJobsResponse.Type;

export const ListDatasetGroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasetGroups: Schema_optionalKey(
      Schema_Array(DatasetGroupSummary).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListDatasetGroupsResponse = typeof ListDatasetGroupsResponse.Type;

export const ListDatasetImportJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datasetImportJobs: Schema_optionalKey(
        Schema_Array(DatasetImportJobSummary).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
      nextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListDatasetImportJobsResponse =
  typeof ListDatasetImportJobsResponse.Type;

export const ListDatasetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasets: Schema_optionalKey(
      Schema_Array(DatasetSummary).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListDatasetsResponse = typeof ListDatasetsResponse.Type;

export const ListEventTrackersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventTrackers: Schema_optionalKey(
      Schema_Array(EventTrackerSummary).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListEventTrackersResponse = typeof ListEventTrackersResponse.Type;

export const ListFiltersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filters: Schema_optionalKey(
      Schema_Array(FilterSummary).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListFiltersResponse = typeof ListFiltersResponse.Type;

export const ListMetricAttributionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      metricAttributions: Schema_optionalKey(
        Schema_Array(MetricAttributionSummary).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
      nextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListMetricAttributionsResponse =
  typeof ListMetricAttributionsResponse.Type;

export const ListRecipesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recipes: Schema_optionalKey(
      Schema_Array(RecipeSummary).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListRecipesResponse = typeof ListRecipesResponse.Type;

export const ListSolutionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    solutions: Schema_optionalKey(
      Schema_Array(SolutionSummary).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListSolutionsResponse = typeof ListSolutionsResponse.Type;

export const Dataset = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Name),
    datasetArn: Schema_optionalKey(Arn),
    datasetGroupArn: Schema_optionalKey(Arn),
    datasetType: Schema_optionalKey(DatasetType),
    schemaArn: Schema_optionalKey(Arn),
    status: Schema_optionalKey(Status),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    latestDatasetUpdate: Schema_optionalKey(DatasetUpdateSummary),
    trackingId: Schema_optionalKey(TrackingId),
  }).annotate({ identifier: "Dataset" }),
);

export type Dataset = typeof Dataset.Type;

export const DescribeEventTrackerResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      eventTracker: Schema_optionalKey(EventTracker),
    }),
);

export type DescribeEventTrackerResponse =
  typeof DescribeEventTrackerResponse.Type;

export const DescribeRecipeResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recipe: Schema_optionalKey(Recipe),
  }),
);

export type DescribeRecipeResponse = typeof DescribeRecipeResponse.Type;

export const ListSolutionVersionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      solutionVersions: Schema_optionalKey(
        Schema_Array(SolutionVersionSummary).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
      nextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListSolutionVersionsResponse =
  typeof ListSolutionVersionsResponse.Type;

export const BatchInferenceJobConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    itemExplorationConfig: Schema_optionalKey(HyperParameters),
    rankingInfluence: Schema_optionalKey(RankingInfluence),
  }).annotate({ identifier: "BatchInferenceJobConfig" }),
);

export type BatchInferenceJobConfig = typeof BatchInferenceJobConfig.Type;

export const CampaignConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    itemExplorationConfig: Schema_optionalKey(HyperParameters),
    enableMetadataWithRecommendations: Schema_optionalKey(Schema_Boolean),
    syncWithLatestSolutionVersion: Schema_optionalKey(Schema_Boolean),
    rankingInfluence: Schema_optionalKey(RankingInfluence),
  }).annotate({ identifier: "CampaignConfig" }),
);

export type CampaignConfig = typeof CampaignConfig.Type;

export const TunedHPOParams = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    algorithmHyperParameters: Schema_optionalKey(HyperParameters),
  }).annotate({ identifier: "TunedHPOParams" }),
);

export type TunedHPOParams = typeof TunedHPOParams.Type;

export const FeatureTransformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Name),
    featureTransformationArn: Schema_optionalKey(Arn),
    defaultParameters: Schema_optionalKey(FeaturizationParameters),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    status: Schema_optionalKey(Status),
  }).annotate({ identifier: "FeatureTransformation" }),
);

export type FeatureTransformation = typeof FeatureTransformation.Type;

export const ThemeGenerationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fieldsForThemeGeneration: FieldsForThemeGeneration,
  }).annotate({ identifier: "ThemeGenerationConfig" }),
);

export type ThemeGenerationConfig = typeof ThemeGenerationConfig.Type;

export const TrainingDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    excludedDatasetColumns: Schema_optionalKey(ExcludedDatasetColumns),
    includedDatasetColumns: Schema_optionalKey(IncludedDatasetColumns),
  }).annotate({ identifier: "TrainingDataConfig" }),
);

export type TrainingDataConfig = typeof TrainingDataConfig.Type;

export const DefaultHyperParameterRanges = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      integerHyperParameterRanges: Schema_optionalKey(
        Schema_Array(DefaultIntegerHyperParameterRange).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
      continuousHyperParameterRanges: Schema_optionalKey(
        Schema_Array(DefaultContinuousHyperParameterRange).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
      categoricalHyperParameterRanges: Schema_optionalKey(
        Schema_Array(DefaultCategoricalHyperParameterRange).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    }).annotate({ identifier: "DefaultHyperParameterRanges" }),
);

export type DefaultHyperParameterRanges =
  typeof DefaultHyperParameterRanges.Type;

export const HyperParameterRanges = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    integerHyperParameterRanges: Schema_optionalKey(
      Schema_Array(IntegerHyperParameterRange).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
    continuousHyperParameterRanges: Schema_optionalKey(
      Schema_Array(ContinuousHyperParameterRange).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
    categoricalHyperParameterRanges: Schema_optionalKey(
      Schema_Array(CategoricalHyperParameterRange).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
  }).annotate({ identifier: "HyperParameterRanges" }),
);

export type HyperParameterRanges = typeof HyperParameterRanges.Type;

export const SolutionUpdateConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    autoTrainingConfig: Schema_optionalKey(AutoTrainingConfig),
    eventsConfig: Schema_optionalKey(EventsConfig),
  }).annotate({ identifier: "SolutionUpdateConfig" }),
);

export type SolutionUpdateConfig = typeof SolutionUpdateConfig.Type;

export const DescribeDataDeletionJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      dataDeletionJob: Schema_optionalKey(DataDeletionJob),
    }),
);

export type DescribeDataDeletionJobResponse =
  typeof DescribeDataDeletionJobResponse.Type;

export const DescribeDatasetImportJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      datasetImportJob: Schema_optionalKey(DatasetImportJob),
    }),
  );

export type DescribeDatasetImportJobResponse =
  typeof DescribeDatasetImportJobResponse.Type;

export const CreateBatchSegmentJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobName: Name,
      solutionVersionArn: Arn,
      filterArn: Schema_optionalKey(Arn),
      numResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      jobInput: BatchSegmentJobInput,
      jobOutput: BatchSegmentJobOutput,
      roleArn: RoleArn,
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type CreateBatchSegmentJobRequest =
  typeof CreateBatchSegmentJobRequest.Type;

export const BatchSegmentJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobName: Schema_optionalKey(Name),
    batchSegmentJobArn: Schema_optionalKey(Arn),
    filterArn: Schema_optionalKey(Arn),
    failureReason: Schema_optionalKey(Schema_String),
    solutionVersionArn: Schema_optionalKey(Arn),
    numResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    jobInput: Schema_optionalKey(BatchSegmentJobInput),
    jobOutput: Schema_optionalKey(BatchSegmentJobOutput),
    roleArn: Schema_optionalKey(RoleArn),
    status: Schema_optionalKey(Status),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "BatchSegmentJob" }),
);

export type BatchSegmentJob = typeof BatchSegmentJob.Type;

export const CreateDatasetExportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobName: Name,
      datasetArn: Arn,
      ingestionMode: Schema_optionalKey(IngestionMode),
      roleArn: RoleArn,
      jobOutput: DatasetExportJobOutput,
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type CreateDatasetExportJobRequest =
  typeof CreateDatasetExportJobRequest.Type;

export const DatasetExportJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobName: Schema_optionalKey(Name),
    datasetExportJobArn: Schema_optionalKey(Arn),
    datasetArn: Schema_optionalKey(Arn),
    ingestionMode: Schema_optionalKey(IngestionMode),
    roleArn: Schema_optionalKey(Arn),
    status: Schema_optionalKey(Status),
    jobOutput: Schema_optionalKey(DatasetExportJobOutput),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    failureReason: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "DatasetExportJob" }),
);

export type DatasetExportJob = typeof DatasetExportJob.Type;

export const CreateMetricAttributionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Name,
      datasetGroupArn: Arn,
      metrics: Schema_Array(MetricAttribute).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
      metricsOutputConfig: MetricAttributionOutput,
    }),
);

export type CreateMetricAttributionRequest =
  typeof CreateMetricAttributionRequest.Type;

export const UpdateMetricAttributionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      addMetrics: Schema_optionalKey(
        Schema_Array(MetricAttribute).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
      removeMetrics: Schema_optionalKey(
        Schema_Array(MetricName).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
      metricsOutputConfig: Schema_optionalKey(MetricAttributionOutput),
      metricAttributionArn: Schema_optionalKey(Arn),
    }),
);

export type UpdateMetricAttributionRequest =
  typeof UpdateMetricAttributionRequest.Type;

export const MetricAttribution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Name),
    metricAttributionArn: Schema_optionalKey(Arn),
    datasetGroupArn: Schema_optionalKey(Arn),
    metricsOutputConfig: Schema_optionalKey(MetricAttributionOutput),
    status: Schema_optionalKey(Status),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    failureReason: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "MetricAttribution" }),
);

export type MetricAttribution = typeof MetricAttribution.Type;

export const DescribeDatasetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataset: Schema_optionalKey(Dataset),
  }),
);

export type DescribeDatasetResponse = typeof DescribeDatasetResponse.Type;

export const CreateCampaignRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Name,
    solutionVersionArn: Arn,
    minProvisionedTPS: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    campaignConfig: Schema_optionalKey(CampaignConfig),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateCampaignRequest = typeof CreateCampaignRequest.Type;

export const UpdateCampaignRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    campaignArn: Arn,
    solutionVersionArn: Schema_optionalKey(Arn),
    minProvisionedTPS: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    campaignConfig: Schema_optionalKey(CampaignConfig),
  }),
);

export type UpdateCampaignRequest = typeof UpdateCampaignRequest.Type;

export const CampaignUpdateSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    solutionVersionArn: Schema_optionalKey(Arn),
    minProvisionedTPS: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    campaignConfig: Schema_optionalKey(CampaignConfig),
    status: Schema_optionalKey(Status),
    failureReason: Schema_optionalKey(Schema_String),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "CampaignUpdateSummary" }),
);

export type CampaignUpdateSummary = typeof CampaignUpdateSummary.Type;

export const DescribeFeatureTransformationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      featureTransformation: Schema_optionalKey(FeatureTransformation),
    }),
  );

export type DescribeFeatureTransformationResponse =
  typeof DescribeFeatureTransformationResponse.Type;

export const CreateBatchInferenceJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobName: Name,
      solutionVersionArn: Arn,
      filterArn: Schema_optionalKey(Arn),
      numResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      jobInput: BatchInferenceJobInput,
      jobOutput: BatchInferenceJobOutput,
      roleArn: RoleArn,
      batchInferenceJobConfig: Schema_optionalKey(BatchInferenceJobConfig),
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
      batchInferenceJobMode: Schema_optionalKey(BatchInferenceJobMode),
      themeGenerationConfig: Schema_optionalKey(ThemeGenerationConfig),
    }),
);

export type CreateBatchInferenceJobRequest =
  typeof CreateBatchInferenceJobRequest.Type;

export const BatchInferenceJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobName: Schema_optionalKey(Name),
    batchInferenceJobArn: Schema_optionalKey(Arn),
    filterArn: Schema_optionalKey(Arn),
    failureReason: Schema_optionalKey(Schema_String),
    solutionVersionArn: Schema_optionalKey(Arn),
    numResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    jobInput: Schema_optionalKey(BatchInferenceJobInput),
    jobOutput: Schema_optionalKey(BatchInferenceJobOutput),
    batchInferenceJobConfig: Schema_optionalKey(BatchInferenceJobConfig),
    roleArn: Schema_optionalKey(RoleArn),
    batchInferenceJobMode: Schema_optionalKey(BatchInferenceJobMode),
    themeGenerationConfig: Schema_optionalKey(ThemeGenerationConfig),
    status: Schema_optionalKey(Status),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "BatchInferenceJob" }),
);

export type BatchInferenceJob = typeof BatchInferenceJob.Type;

export const RecommenderConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    itemExplorationConfig: Schema_optionalKey(HyperParameters),
    minRecommendationRequestsPerSecond: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    trainingDataConfig: Schema_optionalKey(TrainingDataConfig),
    enableMetadataWithRecommendations: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "RecommenderConfig" }),
);

export type RecommenderConfig = typeof RecommenderConfig.Type;

export const Algorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Name),
    algorithmArn: Schema_optionalKey(Arn),
    algorithmImage: Schema_optionalKey(AlgorithmImage),
    defaultHyperParameters: Schema_optionalKey(HyperParameters),
    defaultHyperParameterRanges: Schema_optionalKey(
      DefaultHyperParameterRanges,
    ),
    defaultResourceConfig: Schema_optionalKey(ResourceConfig),
    trainingInputMode: Schema_optionalKey(TrainingInputMode),
    roleArn: Schema_optionalKey(Arn),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Algorithm" }),
);

export type Algorithm = typeof Algorithm.Type;

export const HPOConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    hpoObjective: Schema_optionalKey(HPOObjective),
    hpoResourceConfig: Schema_optionalKey(HPOResourceConfig),
    algorithmHyperParameterRanges: Schema_optionalKey(HyperParameterRanges),
  }).annotate({ identifier: "HPOConfig" }),
);

export type HPOConfig = typeof HPOConfig.Type;

export const UpdateSolutionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    solutionArn: Arn,
    performAutoTraining: Schema_optionalKey(Schema_Boolean),
    performIncrementalUpdate: Schema_optionalKey(Schema_Boolean),
    solutionUpdateConfig: Schema_optionalKey(SolutionUpdateConfig),
  }),
);

export type UpdateSolutionRequest = typeof UpdateSolutionRequest.Type;

export const SolutionUpdateSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    solutionUpdateConfig: Schema_optionalKey(SolutionUpdateConfig),
    status: Schema_optionalKey(Status),
    performAutoTraining: Schema_optionalKey(Schema_Boolean),
    performIncrementalUpdate: Schema_optionalKey(Schema_Boolean),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    failureReason: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "SolutionUpdateSummary" }),
);

export type SolutionUpdateSummary = typeof SolutionUpdateSummary.Type;

export const DescribeBatchSegmentJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      batchSegmentJob: Schema_optionalKey(BatchSegmentJob),
    }),
);

export type DescribeBatchSegmentJobResponse =
  typeof DescribeBatchSegmentJobResponse.Type;

export const DescribeDatasetExportJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      datasetExportJob: Schema_optionalKey(DatasetExportJob),
    }),
  );

export type DescribeDatasetExportJobResponse =
  typeof DescribeDatasetExportJobResponse.Type;

export const DescribeMetricAttributionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      metricAttribution: Schema_optionalKey(MetricAttribution),
    }),
  );

export type DescribeMetricAttributionResponse =
  typeof DescribeMetricAttributionResponse.Type;

export const Campaign = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Name),
    campaignArn: Schema_optionalKey(Arn),
    solutionVersionArn: Schema_optionalKey(Arn),
    minProvisionedTPS: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    campaignConfig: Schema_optionalKey(CampaignConfig),
    status: Schema_optionalKey(Status),
    failureReason: Schema_optionalKey(Schema_String),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    latestCampaignUpdate: Schema_optionalKey(CampaignUpdateSummary),
  }).annotate({ identifier: "Campaign" }),
);

export type Campaign = typeof Campaign.Type;

export const DescribeBatchInferenceJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      batchInferenceJob: Schema_optionalKey(BatchInferenceJob),
    }),
  );

export type DescribeBatchInferenceJobResponse =
  typeof DescribeBatchInferenceJobResponse.Type;

export const CreateRecommenderRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Name,
    datasetGroupArn: Arn,
    recipeArn: Arn,
    recommenderConfig: Schema_optionalKey(RecommenderConfig),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateRecommenderRequest = typeof CreateRecommenderRequest.Type;

export const UpdateRecommenderRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recommenderArn: Arn,
    recommenderConfig: RecommenderConfig,
  }),
);

export type UpdateRecommenderRequest = typeof UpdateRecommenderRequest.Type;

export const RecommenderSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Name),
    recommenderArn: Schema_optionalKey(Arn),
    datasetGroupArn: Schema_optionalKey(Arn),
    recipeArn: Schema_optionalKey(Arn),
    recommenderConfig: Schema_optionalKey(RecommenderConfig),
    status: Schema_optionalKey(Status),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "RecommenderSummary" }),
);

export type RecommenderSummary = typeof RecommenderSummary.Type;

export const RecommenderUpdateSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recommenderConfig: Schema_optionalKey(RecommenderConfig),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    status: Schema_optionalKey(Status),
    failureReason: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "RecommenderUpdateSummary" }),
);

export type RecommenderUpdateSummary = typeof RecommenderUpdateSummary.Type;

export const DescribeAlgorithmResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    algorithm: Schema_optionalKey(Algorithm),
  }),
);

export type DescribeAlgorithmResponse = typeof DescribeAlgorithmResponse.Type;

export const SolutionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventValueThreshold: Schema_optionalKey(EventValueThreshold),
    hpoConfig: Schema_optionalKey(HPOConfig),
    algorithmHyperParameters: Schema_optionalKey(HyperParameters),
    featureTransformationParameters: Schema_optionalKey(
      FeatureTransformationParameters,
    ),
    autoMLConfig: Schema_optionalKey(AutoMLConfig),
    eventsConfig: Schema_optionalKey(EventsConfig),
    optimizationObjective: Schema_optionalKey(OptimizationObjective),
    trainingDataConfig: Schema_optionalKey(TrainingDataConfig),
    autoTrainingConfig: Schema_optionalKey(AutoTrainingConfig),
  }).annotate({ identifier: "SolutionConfig" }),
);

export type SolutionConfig = typeof SolutionConfig.Type;

export const DescribeCampaignResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    campaign: Schema_optionalKey(Campaign),
  }),
);

export type DescribeCampaignResponse = typeof DescribeCampaignResponse.Type;

export const ListRecommendersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recommenders: Schema_optionalKey(
      Schema_Array(RecommenderSummary).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListRecommendersResponse = typeof ListRecommendersResponse.Type;

export const Recommender = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recommenderArn: Schema_optionalKey(Arn),
    datasetGroupArn: Schema_optionalKey(Arn),
    name: Schema_optionalKey(Name),
    recipeArn: Schema_optionalKey(Arn),
    recommenderConfig: Schema_optionalKey(RecommenderConfig),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    status: Schema_optionalKey(Status),
    failureReason: Schema_optionalKey(Schema_String),
    latestRecommenderUpdate: Schema_optionalKey(RecommenderUpdateSummary),
    modelMetrics: Schema_optionalKey(Metrics),
  }).annotate({ identifier: "Recommender" }),
);

export type Recommender = typeof Recommender.Type;

export const CreateSolutionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Name,
    performHPO: Schema_optionalKey(Schema_Boolean),
    performAutoML: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    performAutoTraining: Schema_optionalKey(Schema_Boolean),
    performIncrementalUpdate: Schema_optionalKey(Schema_Boolean),
    recipeArn: Schema_optionalKey(Arn),
    datasetGroupArn: Arn,
    eventType: Schema_optionalKey(EventType),
    solutionConfig: Schema_optionalKey(SolutionConfig),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateSolutionRequest = typeof CreateSolutionRequest.Type;

export const Solution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Name),
    solutionArn: Schema_optionalKey(Arn),
    performHPO: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    performAutoML: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    performAutoTraining: Schema_optionalKey(Schema_Boolean),
    performIncrementalUpdate: Schema_optionalKey(Schema_Boolean),
    recipeArn: Schema_optionalKey(Arn),
    datasetGroupArn: Schema_optionalKey(Arn),
    eventType: Schema_optionalKey(EventType),
    solutionConfig: Schema_optionalKey(SolutionConfig),
    autoMLResult: Schema_optionalKey(AutoMLResult),
    status: Schema_optionalKey(Status),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    latestSolutionVersion: Schema_optionalKey(SolutionVersionSummary),
    latestSolutionUpdate: Schema_optionalKey(SolutionUpdateSummary),
  }).annotate({ identifier: "Solution" }),
);

export type Solution = typeof Solution.Type;

export const SolutionVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Name),
    solutionVersionArn: Schema_optionalKey(Arn),
    solutionArn: Schema_optionalKey(Arn),
    performHPO: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    performAutoML: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    performIncrementalUpdate: Schema_optionalKey(Schema_Boolean),
    recipeArn: Schema_optionalKey(Arn),
    eventType: Schema_optionalKey(EventType),
    datasetGroupArn: Schema_optionalKey(Arn),
    solutionConfig: Schema_optionalKey(SolutionConfig),
    trainingHours: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    trainingMode: Schema_optionalKey(TrainingMode),
    tunedHPOParams: Schema_optionalKey(TunedHPOParams),
    status: Schema_optionalKey(Status),
    failureReason: Schema_optionalKey(Schema_String),
    creationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    trainingType: Schema_optionalKey(TrainingType),
  }).annotate({ identifier: "SolutionVersion" }),
);

export type SolutionVersion = typeof SolutionVersion.Type;

export const DescribeRecommenderResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      recommender: Schema_optionalKey(Recommender),
    }),
);

export type DescribeRecommenderResponse =
  typeof DescribeRecommenderResponse.Type;

export const DescribeSolutionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    solution: Schema_optionalKey(Solution),
  }),
);

export type DescribeSolutionResponse = typeof DescribeSolutionResponse.Type;

export const DescribeSolutionVersionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      solutionVersion: Schema_optionalKey(SolutionVersion),
    }),
);

export type DescribeSolutionVersionResponse =
  typeof DescribeSolutionVersionResponse.Type;
