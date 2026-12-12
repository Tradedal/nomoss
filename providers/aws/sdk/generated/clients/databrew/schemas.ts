// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9-]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[1-5][0-9][0-9]$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[<>0-9A-Za-z_.,:)(!= ]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z_]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z_][A-Z\\\\d_]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^:[A-Za-z0-9_]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(Z|[-+](\\d|\\d{2}|\\d{2}:?\\d{2}))$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_\\.#@\\-]+$", "u")),
);

export const BatchDeleteRecipeVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      RecipeVersions: Schema_Array(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(16)),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    }),
);

export type BatchDeleteRecipeVersionRequest =
  typeof BatchDeleteRecipeVersionRequest.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ValidationException = ConflictException;

export type ValidationException = typeof ValidationException.Type;

export const CreateDatasetResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
    }),
);

export type CreateDatasetResponseContent =
  typeof CreateDatasetResponseContent.Type;

export const AccessDeniedException = ConflictException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ServiceQuotaExceededException = ConflictException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const CreateProfileJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(240),
      ),
    }),
);

export type CreateProfileJobResponseContent =
  typeof CreateProfileJobResponseContent.Type;

export const CreateProjectResponseContent = CreateDatasetResponseContent;

export type CreateProjectResponseContent =
  typeof CreateProjectResponseContent.Type;

export const InternalServerException = ConflictException;

export type InternalServerException = typeof InternalServerException.Type;

export const CreateRecipeResponseContent = CreateDatasetResponseContent;

export type CreateRecipeResponseContent =
  typeof CreateRecipeResponseContent.Type;

export const CreateRecipeJobResponseContent = CreateProfileJobResponseContent;

export type CreateRecipeJobResponseContent =
  typeof CreateRecipeJobResponseContent.Type;

export const CreateRulesetResponseContent = CreateDatasetResponseContent;

export type CreateRulesetResponseContent =
  typeof CreateRulesetResponseContent.Type;

export const CreateScheduleResponseContent = CreateDatasetResponseContent;

export type CreateScheduleResponseContent =
  typeof CreateScheduleResponseContent.Type;

export const DeleteDatasetRequest = CreateDatasetResponseContent;

export type DeleteDatasetRequest = typeof DeleteDatasetRequest.Type;

export const DeleteDatasetResponseContent = CreateDatasetResponseContent;

export type DeleteDatasetResponseContent =
  typeof DeleteDatasetResponseContent.Type;

export const DeleteJobRequest = CreateProfileJobResponseContent;

export type DeleteJobRequest = typeof DeleteJobRequest.Type;

export const DeleteJobResponseContent = CreateProfileJobResponseContent;

export type DeleteJobResponseContent = typeof DeleteJobResponseContent.Type;

export const DeleteProjectRequest = CreateDatasetResponseContent;

export type DeleteProjectRequest = typeof DeleteProjectRequest.Type;

export const DeleteProjectResponseContent = CreateDatasetResponseContent;

export type DeleteProjectResponseContent =
  typeof DeleteProjectResponseContent.Type;

export const DeleteRecipeVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    RecipeVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(16),
    ),
  }),
);

export type DeleteRecipeVersionRequest = typeof DeleteRecipeVersionRequest.Type;

export const DeleteRecipeVersionResponseContent = DeleteRecipeVersionRequest;

export type DeleteRecipeVersionResponseContent =
  typeof DeleteRecipeVersionResponseContent.Type;

export const DeleteRulesetRequest = CreateDatasetResponseContent;

export type DeleteRulesetRequest = typeof DeleteRulesetRequest.Type;

export const DeleteRulesetResponseContent = CreateDatasetResponseContent;

export type DeleteRulesetResponseContent =
  typeof DeleteRulesetResponseContent.Type;

export const DeleteScheduleRequest = CreateDatasetResponseContent;

export type DeleteScheduleRequest = typeof DeleteScheduleRequest.Type;

export const DeleteScheduleResponseContent = CreateDatasetResponseContent;

export type DeleteScheduleResponseContent =
  typeof DeleteScheduleResponseContent.Type;

export const DescribeDatasetRequest = CreateDatasetResponseContent;

export type DescribeDatasetRequest = typeof DescribeDatasetRequest.Type;

export const DescribeJobRequest = CreateProfileJobResponseContent;

export type DescribeJobRequest = typeof DescribeJobRequest.Type;

export const DescribeJobRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(240),
    ),
    RunId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
  }),
);

export type DescribeJobRunRequest = typeof DescribeJobRunRequest.Type;

export const DescribeProjectRequest = CreateDatasetResponseContent;

export type DescribeProjectRequest = typeof DescribeProjectRequest.Type;

export const DescribeRecipeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    RecipeVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(16)),
      ),
    ),
  }),
);

export type DescribeRecipeRequest = typeof DescribeRecipeRequest.Type;

export const DescribeRulesetRequest = CreateDatasetResponseContent;

export type DescribeRulesetRequest = typeof DescribeRulesetRequest.Type;

export const DescribeScheduleRequest = CreateDatasetResponseContent;

export type DescribeScheduleRequest = typeof DescribeScheduleRequest.Type;

export const ListDatasetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
  }),
);

export type ListDatasetsRequest = typeof ListDatasetsRequest.Type;

export const ListJobRunsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(240),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
  }),
);

export type ListJobRunsRequest = typeof ListJobRunsRequest.Type;

export const ListJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    ProjectName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
  }),
);

export type ListJobsRequest = typeof ListJobsRequest.Type;

export const ListProjectsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListProjectsRequest = typeof ListProjectsRequest.Type;

export const ListRecipeVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
  }),
);

export type ListRecipeVersionsRequest = typeof ListRecipeVersionsRequest.Type;

export const ListRecipesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    RecipeVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(16)),
      ),
    ),
  }),
);

export type ListRecipesRequest = typeof ListRecipesRequest.Type;

export const ListRulesetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TargetArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
  }),
);

export type ListRulesetsRequest = typeof ListRulesetsRequest.Type;

export const ListSchedulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(240)),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
  }),
);

export type ListSchedulesRequest = typeof ListSchedulesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PublishRecipeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
  }),
);

export type PublishRecipeRequest = typeof PublishRecipeRequest.Type;

export const PublishRecipeResponseContent = CreateDatasetResponseContent;

export type PublishRecipeResponseContent =
  typeof PublishRecipeResponseContent.Type;

export const SendProjectSessionActionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Result: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      ActionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type SendProjectSessionActionResponseContent =
  typeof SendProjectSessionActionResponseContent.Type;

export const StartJobRunRequest = CreateProfileJobResponseContent;

export type StartJobRunRequest = typeof StartJobRunRequest.Type;

export const StartJobRunResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RunId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
  }),
);

export type StartJobRunResponseContent = typeof StartJobRunResponseContent.Type;

export const StartProjectSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    AssumeControl: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type StartProjectSessionRequest = typeof StartProjectSessionRequest.Type;

export const StartProjectSessionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      ClientSessionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type StartProjectSessionResponseContent =
  typeof StartProjectSessionResponseContent.Type;

export const StopJobRunRequest = DescribeJobRunRequest;

export type StopJobRunRequest = typeof StopJobRunRequest.Type;

export const StopJobRunResponseContent = StartJobRunResponseContent;

export type StopJobRunResponseContent = typeof StopJobRunResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    TagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateDatasetResponseContent = CreateDatasetResponseContent;

export type UpdateDatasetResponseContent =
  typeof UpdateDatasetResponseContent.Type;

export const UpdateProfileJobResponseContent = CreateProfileJobResponseContent;

export type UpdateProfileJobResponseContent =
  typeof UpdateProfileJobResponseContent.Type;

export const UpdateProjectResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LastModifiedDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
    }),
);

export type UpdateProjectResponseContent =
  typeof UpdateProjectResponseContent.Type;

export const UpdateRecipeResponseContent = CreateDatasetResponseContent;

export type UpdateRecipeResponseContent =
  typeof UpdateRecipeResponseContent.Type;

export const UpdateRecipeJobResponseContent = CreateProfileJobResponseContent;

export type UpdateRecipeJobResponseContent =
  typeof UpdateRecipeJobResponseContent.Type;

export const UpdateRulesetResponseContent = CreateDatasetResponseContent;

export type UpdateRulesetResponseContent =
  typeof UpdateRulesetResponseContent.Type;

export const UpdateScheduleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobNames: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(240),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    ),
    CronExpression: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
  }),
);

export type UpdateScheduleRequest = typeof UpdateScheduleRequest.Type;

export const UpdateScheduleResponseContent = CreateDatasetResponseContent;

export type UpdateScheduleResponseContent =
  typeof UpdateScheduleResponseContent.Type;

export const RecipeVersionErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    ErrorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RecipeVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(16)),
      ),
    ),
  }).annotate({ identifier: "RecipeVersionErrorDetail" }),
);

export type RecipeVersionErrorDetail = typeof RecipeVersionErrorDetail.Type;

export const InputFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputFormat" }),
);

export type InputFormat = typeof InputFormat.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const EncryptionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionMode" }),
);

export type EncryptionMode = typeof EncryptionMode.Type;

export const LogSubscription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LogSubscription" }),
);

export type LogSubscription = typeof LogSubscription.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Bucket: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
    ),
    Key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1280),
        ),
      ),
    ),
    BucketOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = typeof S3Location.Type;

export const RecipeReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    RecipeVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(16)),
      ),
    ),
  }).annotate({ identifier: "RecipeReference" }),
);

export type RecipeReference = typeof RecipeReference.Type;

export const Source = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Source" }),
);

export type Source = typeof Source.Type;

export const JobType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobType" }),
);

export type JobType = typeof JobType.Type;

export const JobRunState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobRunState" }),
);

export type JobRunState = typeof JobRunState.Type;

export const SessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SessionStatus" }),
);

export type SessionStatus = typeof SessionStatus.Type;

export const JsonOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MultiLine: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "JsonOptions" }),
);

export type JsonOptions = typeof JsonOptions.Type;

export const ExcelOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SheetNames: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(31),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      ),
    ),
    SheetIndexes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(200).annotate({
              expected: "a value less than or equal to 200",
            }),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      ),
    ),
    HeaderRow: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ExcelOptions" }),
);

export type ExcelOptions = typeof ExcelOptions.Type;

export const CsvOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Delimiter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(1)),
      ),
    ),
    HeaderRow: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "CsvOptions" }),
);

export type CsvOptions = typeof CsvOptions.Type;

export const Metadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "Metadata" }),
);

export type Metadata = typeof Metadata.Type;

export const ColumnSelector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Regex: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "ColumnSelector" }),
);

export type ColumnSelector = typeof ColumnSelector.Type;

export const ValidationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationMode" }),
);

export type ValidationMode = typeof ValidationMode.Type;

export const SampleMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SampleMode" }),
);

export type SampleMode = typeof SampleMode.Type;

export const SampleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SampleType" }),
);

export type SampleType = typeof SampleType.Type;

export const ConditionExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Condition: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    TargetColumn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
  }).annotate({ identifier: "ConditionExpression" }),
);

export type ConditionExpression = typeof ConditionExpression.Type;

export const CompressionFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CompressionFormat" }),
);

export type CompressionFormat = typeof CompressionFormat.Type;

export const OutputFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OutputFormat" }),
);

export type OutputFormat = typeof OutputFormat.Type;

export const DatabaseOutputMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DatabaseOutputMode" }),
);

export type DatabaseOutputMode = typeof DatabaseOutputMode.Type;

export const ValuesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(128),
        schemaPattern_7,
      ),
    ).annotate({
      identifier: "ValuesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ValuesMap = typeof ValuesMap.Type;

export const AnalyticsMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyticsMode" }),
);

export type AnalyticsMode = typeof AnalyticsMode.Type;

export const OrderedBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OrderedBy" }),
);

export type OrderedBy = typeof OrderedBy.Type;

export const Order = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Order" }),
);

export type Order = typeof Order.Type;

export const AllowedStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Statistics: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
    ).check(Schema_isMinLength(1)),
  }).annotate({ identifier: "AllowedStatistics" }),
);

export type AllowedStatistics = typeof AllowedStatistics.Type;

export const ParameterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32768)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_8,
      ),
    ).annotate({
      identifier: "ParameterMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ParameterMap = typeof ParameterMap.Type;

export const CsvOutputOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Delimiter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(1)),
      ),
    ),
  }).annotate({ identifier: "CsvOutputOptions" }),
);

export type CsvOutputOptions = typeof CsvOutputOptions.Type;

export const ThresholdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ThresholdType" }),
);

export type ThresholdType = typeof ThresholdType.Type;

export const ThresholdUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ThresholdUnit" }),
);

export type ThresholdUnit = typeof ThresholdUnit.Type;

export const ParameterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ParameterType" }),
);

export type ParameterType = typeof ParameterType.Type;

export const DatetimeOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Format: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(100),
    ),
    TimezoneOffset: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(6),
          schemaPattern_9,
        ),
      ),
    ),
    LocaleCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_10,
        ),
      ),
    ),
  }).annotate({ identifier: "DatetimeOptions" }),
);

export type DatetimeOptions = typeof DatetimeOptions.Type;

export const BatchDeleteRecipeVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      Errors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RecipeVersionErrorDetail)),
      ),
    }),
  );

export type BatchDeleteRecipeVersionResponseContent =
  typeof BatchDeleteRecipeVersionResponseContent.Type;

export const CreateScheduleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobNames: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(240),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    ),
    CronExpression: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
  }),
);

export type CreateScheduleRequest = typeof CreateScheduleRequest.Type;

export const DescribeScheduleResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CreateDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CreatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      JobNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(240),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
        ),
      ),
      LastModifiedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LastModifiedDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ResourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      CronExpression: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
    }),
);

export type DescribeScheduleResponseContent =
  typeof DescribeScheduleResponseContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    Tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const RulesetItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
    CreatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreateDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    LastModifiedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    ResourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    RuleCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    TargetArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
  }).annotate({ identifier: "RulesetItem" }),
);

export type RulesetItem = typeof RulesetItem.Type;

export const Schedule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
    CreatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreateDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    JobNames: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(240),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    ),
    LastModifiedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ResourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    CronExpression: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
  }).annotate({ identifier: "Schedule" }),
);

export type Schedule = typeof Schedule.Type;

export const DataCatalogInputDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    DatabaseName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    TableName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    TempDirectory: Schema_optionalKey(optionalRestJsonMember(S3Location)),
  }).annotate({ identifier: "DataCatalogInputDefinition" }),
);

export type DataCatalogInputDefinition = typeof DataCatalogInputDefinition.Type;

export const DatabaseInputDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlueConnectionName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    DatabaseTableName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    TempDirectory: Schema_optionalKey(optionalRestJsonMember(S3Location)),
    QueryString: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10000),
        ),
      ),
    ),
  }).annotate({ identifier: "DatabaseInputDefinition" }),
);

export type DatabaseInputDefinition = typeof DatabaseInputDefinition.Type;

export const S3TableOutputOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Location: S3Location,
  }).annotate({ identifier: "S3TableOutputOptions" }),
);

export type S3TableOutputOptions = typeof S3TableOutputOptions.Type;

export const DatabaseTableOutputOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TempDirectory: Schema_optionalKey(optionalRestJsonMember(S3Location)),
    TableName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
  }).annotate({ identifier: "DatabaseTableOutputOptions" }),
);

export type DatabaseTableOutputOptions = typeof DatabaseTableOutputOptions.Type;

export const FormatOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Json: Schema_optionalKey(optionalRestJsonMember(JsonOptions)),
    Excel: Schema_optionalKey(optionalRestJsonMember(ExcelOptions)),
    Csv: Schema_optionalKey(optionalRestJsonMember(CsvOptions)),
  }).annotate({ identifier: "FormatOptions" }),
);

export type FormatOptions = typeof FormatOptions.Type;

export const ValidationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RulesetArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    ValidationMode: Schema_optionalKey(optionalRestJsonMember(ValidationMode)),
  }).annotate({ identifier: "ValidationConfiguration" }),
);

export type ValidationConfiguration = typeof ValidationConfiguration.Type;

export const JobSample = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Mode: Schema_optionalKey(optionalRestJsonMember(SampleMode)),
    Size: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "JobSample" }),
);

export type JobSample = typeof JobSample.Type;

export const Sample = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Size: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(5000).annotate({
            expected: "a value less than or equal to 5000",
          }),
        ),
      ),
    ),
    Type: SampleType,
  }).annotate({ identifier: "Sample" }),
);

export type Sample = typeof Sample.Type;

export const FilterExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Expression: Schema_String.check(
      Schema_isMinCodePoints(4),
      Schema_isMaxCodePoints(1024),
      schemaPattern_4,
    ),
    ValuesMap: ValuesMap,
  }).annotate({ identifier: "FilterExpression" }),
);

export type FilterExpression = typeof FilterExpression.Type;

export const ViewFrame = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartColumnIndex: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    ColumnRange: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
    HiddenColumns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
    ),
    StartRowIndex: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    RowRange: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Analytics: Schema_optionalKey(optionalRestJsonMember(AnalyticsMode)),
  }).annotate({ identifier: "ViewFrame" }),
);

export type ViewFrame = typeof ViewFrame.Type;

export const FilesLimit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxFiles: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    OrderedBy: Schema_optionalKey(optionalRestJsonMember(OrderedBy)),
    Order: Schema_optionalKey(optionalRestJsonMember(Order)),
  }).annotate({ identifier: "FilesLimit" }),
);

export type FilesLimit = typeof FilesLimit.Type;

export const EntityDetectorConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EntityTypes: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ).check(Schema_isMinLength(1)),
      AllowedStatistics: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AllowedStatistics).check(Schema_isMinLength(1)),
        ),
      ),
    }).annotate({ identifier: "EntityDetectorConfiguration" }),
);

export type EntityDetectorConfiguration =
  typeof EntityDetectorConfiguration.Type;

export const RecipeAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Operation: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
    Parameters: Schema_optionalKey(optionalRestJsonMember(ParameterMap)),
  }).annotate({ identifier: "RecipeAction" }),
);

export type RecipeAction = typeof RecipeAction.Type;

export const StatisticOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Statistic: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
    Parameters: ParameterMap,
  }).annotate({ identifier: "StatisticOverride" }),
);

export type StatisticOverride = typeof StatisticOverride.Type;

export const OutputFormatOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Csv: Schema_optionalKey(optionalRestJsonMember(CsvOutputOptions)),
  }).annotate({ identifier: "OutputFormatOptions" }),
);

export type OutputFormatOptions = typeof OutputFormatOptions.Type;

export const Threshold = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(ThresholdType)),
    Unit: Schema_optionalKey(optionalRestJsonMember(ThresholdUnit)),
  }).annotate({ identifier: "Threshold" }),
);

export type Threshold = typeof Threshold.Type;

export const ListRulesetsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Rulesets: Schema_Array(RulesetItem),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
    }),
);

export type ListRulesetsResponseContent =
  typeof ListRulesetsResponseContent.Type;

export const ListSchedulesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Schedules: Schema_Array(Schedule),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
    }),
);

export type ListSchedulesResponseContent =
  typeof ListSchedulesResponseContent.Type;

export const Input = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3InputDefinition: Schema_optionalKey(optionalRestJsonMember(S3Location)),
    DataCatalogInputDefinition: Schema_optionalKey(
      optionalRestJsonMember(DataCatalogInputDefinition),
    ),
    DatabaseInputDefinition: Schema_optionalKey(
      optionalRestJsonMember(DatabaseInputDefinition),
    ),
    Metadata: Schema_optionalKey(optionalRestJsonMember(Metadata)),
  }).annotate({ identifier: "Input" }),
);

export type Input = typeof Input.Type;

export const DataCatalogOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    DatabaseName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    TableName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    S3Options: Schema_optionalKey(optionalRestJsonMember(S3TableOutputOptions)),
    DatabaseOptions: Schema_optionalKey(
      optionalRestJsonMember(DatabaseTableOutputOptions),
    ),
    Overwrite: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "DataCatalogOutput" }),
);

export type DataCatalogOutput = typeof DataCatalogOutput.Type;

export const DatabaseOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlueConnectionName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    DatabaseOptions: DatabaseTableOutputOptions,
    DatabaseOutputMode: Schema_optionalKey(
      optionalRestJsonMember(DatabaseOutputMode),
    ),
  }).annotate({ identifier: "DatabaseOutput" }),
);

export type DatabaseOutput = typeof DatabaseOutput.Type;

export const CreateProjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    RecipeName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    Sample: Schema_optionalKey(optionalRestJsonMember(Sample)),
    RoleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateProjectRequest = typeof CreateProjectRequest.Type;

export const DescribeProjectResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CreateDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CreatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      DatasetName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      LastModifiedDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      RecipeName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      ResourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      Sample: Schema_optionalKey(optionalRestJsonMember(Sample)),
      RoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      SessionStatus: Schema_optionalKey(optionalRestJsonMember(SessionStatus)),
      OpenedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      OpenDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type DescribeProjectResponseContent =
  typeof DescribeProjectResponseContent.Type;

export const UpdateProjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Sample: Schema_optionalKey(optionalRestJsonMember(Sample)),
    RoleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
  }),
);

export type UpdateProjectRequest = typeof UpdateProjectRequest.Type;

export const Project = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
    CreateDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CreatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DatasetName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    LastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    RecipeName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    ResourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    Sample: Schema_optionalKey(optionalRestJsonMember(Sample)),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    RoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    OpenedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    OpenDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Project" }),
);

export type Project = typeof Project.Type;

export const DatasetParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    Type: ParameterType,
    DatetimeOptions: Schema_optionalKey(
      optionalRestJsonMember(DatetimeOptions),
    ),
    CreateColumn: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    Filter: Schema_optionalKey(optionalRestJsonMember(FilterExpression)),
  }).annotate({ identifier: "DatasetParameter" }),
);

export type DatasetParameter = typeof DatasetParameter.Type;

export const RecipeStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: RecipeAction,
    ConditionExpressions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ConditionExpression)),
    ),
  }).annotate({ identifier: "RecipeStep" }),
);

export type RecipeStep = typeof RecipeStep.Type;

export const StatisticsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IncludedStatistics: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ).check(Schema_isMinLength(1)),
      ),
    ),
    Overrides: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(StatisticOverride).check(Schema_isMinLength(1)),
      ),
    ),
  }).annotate({ identifier: "StatisticsConfiguration" }),
);

export type StatisticsConfiguration = typeof StatisticsConfiguration.Type;

export const Output = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CompressionFormat: Schema_optionalKey(
      optionalRestJsonMember(CompressionFormat),
    ),
    Format: Schema_optionalKey(optionalRestJsonMember(OutputFormat)),
    PartitionColumns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
    Location: S3Location,
    Overwrite: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    FormatOptions: Schema_optionalKey(
      optionalRestJsonMember(OutputFormatOptions),
    ),
    MaxOutputFiles: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(999).annotate({
            expected: "a value less than or equal to 999",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Output" }),
);

export type Output = typeof Output.Type;

export const Rule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    Disabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    CheckExpression: Schema_String.check(
      Schema_isMinCodePoints(4),
      Schema_isMaxCodePoints(1024),
      schemaPattern_4,
    ),
    SubstitutionMap: Schema_optionalKey(optionalRestJsonMember(ValuesMap)),
    Threshold: Schema_optionalKey(optionalRestJsonMember(Threshold)),
    ColumnSelectors: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ColumnSelector).check(Schema_isMinLength(1)),
      ),
    ),
  }).annotate({ identifier: "Rule" }),
);

export type Rule = typeof Rule.Type;

export const ListProjectsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Projects: Schema_Array(Project),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
    }),
);

export type ListProjectsResponseContent =
  typeof ListProjectsResponseContent.Type;

export const PathParametersMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, DatasetParameter).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ).annotate({
      identifier: "PathParametersMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PathParametersMap = typeof PathParametersMap.Type;

export const CreateRecipeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    Steps: Schema_Array(RecipeStep),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateRecipeRequest = typeof CreateRecipeRequest.Type;

export const DescribeRecipeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CreatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreateDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LastModifiedDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ProjectName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      PublishedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PublishedDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      Steps: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RecipeStep)),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      ResourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      RecipeVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(16),
          ),
        ),
      ),
    }),
);

export type DescribeRecipeResponseContent =
  typeof DescribeRecipeResponseContent.Type;

export const SendProjectSessionActionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Preview: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      RecipeStep: Schema_optionalKey(optionalRestJsonMember(RecipeStep)),
      StepIndex: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      ClientSessionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      ViewFrame: Schema_optionalKey(optionalRestJsonMember(ViewFrame)),
    }),
);

export type SendProjectSessionActionRequest =
  typeof SendProjectSessionActionRequest.Type;

export const UpdateRecipeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    Steps: Schema_optionalKey(optionalRestJsonMember(Schema_Array(RecipeStep))),
  }),
);

export type UpdateRecipeRequest = typeof UpdateRecipeRequest.Type;

export const Recipe = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreateDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ProjectName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    PublishedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PublishedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    ResourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    Steps: Schema_optionalKey(optionalRestJsonMember(Schema_Array(RecipeStep))),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    RecipeVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(16)),
      ),
    ),
  }).annotate({ identifier: "Recipe" }),
);

export type Recipe = typeof Recipe.Type;

export const ColumnStatisticsConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Selectors: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ColumnSelector).check(Schema_isMinLength(1)),
        ),
      ),
      Statistics: StatisticsConfiguration,
    }).annotate({ identifier: "ColumnStatisticsConfiguration" }),
);

export type ColumnStatisticsConfiguration =
  typeof ColumnStatisticsConfiguration.Type;

export const CreateRecipeJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    EncryptionKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    EncryptionMode: Schema_optionalKey(optionalRestJsonMember(EncryptionMode)),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(240),
    ),
    LogSubscription: Schema_optionalKey(
      optionalRestJsonMember(LogSubscription),
    ),
    MaxCapacity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    MaxRetries: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Outputs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Output).check(Schema_isMinLength(1))),
    ),
    DataCatalogOutputs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DataCatalogOutput).check(Schema_isMinLength(1)),
      ),
    ),
    DatabaseOutputs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DatabaseOutput).check(Schema_isMinLength(1)),
      ),
    ),
    ProjectName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    RecipeReference: Schema_optionalKey(
      optionalRestJsonMember(RecipeReference),
    ),
    RoleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    Timeout: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }),
);

export type CreateRecipeJobRequest = typeof CreateRecipeJobRequest.Type;

export const UpdateRecipeJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EncryptionKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    EncryptionMode: Schema_optionalKey(optionalRestJsonMember(EncryptionMode)),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(240),
    ),
    LogSubscription: Schema_optionalKey(
      optionalRestJsonMember(LogSubscription),
    ),
    MaxCapacity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    MaxRetries: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Outputs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Output).check(Schema_isMinLength(1))),
    ),
    DataCatalogOutputs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DataCatalogOutput).check(Schema_isMinLength(1)),
      ),
    ),
    DatabaseOutputs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DatabaseOutput).check(Schema_isMinLength(1)),
      ),
    ),
    RoleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    Timeout: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }),
);

export type UpdateRecipeJobRequest = typeof UpdateRecipeJobRequest.Type;

export const JobRun = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Attempt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    CompletedOn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DatasetName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    ErrorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ExecutionTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    JobName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(240)),
      ),
    ),
    RunId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(JobRunState)),
    LogSubscription: Schema_optionalKey(
      optionalRestJsonMember(LogSubscription),
    ),
    LogGroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    Outputs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Output).check(Schema_isMinLength(1))),
    ),
    DataCatalogOutputs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DataCatalogOutput).check(Schema_isMinLength(1)),
      ),
    ),
    DatabaseOutputs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DatabaseOutput).check(Schema_isMinLength(1)),
      ),
    ),
    RecipeReference: Schema_optionalKey(
      optionalRestJsonMember(RecipeReference),
    ),
    StartedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    StartedOn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    JobSample: Schema_optionalKey(optionalRestJsonMember(JobSample)),
    ValidationConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ValidationConfiguration).check(Schema_isMinLength(1)),
      ),
    ),
  }).annotate({ identifier: "JobRun" }),
);

export type JobRun = typeof JobRun.Type;

export const Job = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
    CreatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreateDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DatasetName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    EncryptionKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    EncryptionMode: Schema_optionalKey(optionalRestJsonMember(EncryptionMode)),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(240),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(JobType)),
    LastModifiedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LogSubscription: Schema_optionalKey(
      optionalRestJsonMember(LogSubscription),
    ),
    MaxCapacity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    MaxRetries: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Outputs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Output).check(Schema_isMinLength(1))),
    ),
    DataCatalogOutputs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DataCatalogOutput).check(Schema_isMinLength(1)),
      ),
    ),
    DatabaseOutputs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DatabaseOutput).check(Schema_isMinLength(1)),
      ),
    ),
    ProjectName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    RecipeReference: Schema_optionalKey(
      optionalRestJsonMember(RecipeReference),
    ),
    ResourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    RoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    Timeout: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    JobSample: Schema_optionalKey(optionalRestJsonMember(JobSample)),
    ValidationConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ValidationConfiguration).check(Schema_isMinLength(1)),
      ),
    ),
  }).annotate({ identifier: "Job" }),
);

export type Job = typeof Job.Type;

export const CreateRulesetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    TargetArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    Rules: Schema_Array(Rule).check(Schema_isMinLength(1)),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateRulesetRequest = typeof CreateRulesetRequest.Type;

export const DescribeRulesetResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      TargetArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      Rules: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Rule).check(Schema_isMinLength(1))),
      ),
      CreateDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CreatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LastModifiedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LastModifiedDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ResourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type DescribeRulesetResponseContent =
  typeof DescribeRulesetResponseContent.Type;

export const UpdateRulesetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Rules: Schema_Array(Rule).check(Schema_isMinLength(1)),
  }),
);

export type UpdateRulesetRequest = typeof UpdateRulesetRequest.Type;

export const PathOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LastModifiedDateCondition: Schema_optionalKey(
      optionalRestJsonMember(FilterExpression),
    ),
    FilesLimit: Schema_optionalKey(optionalRestJsonMember(FilesLimit)),
    Parameters: Schema_optionalKey(optionalRestJsonMember(PathParametersMap)),
  }).annotate({ identifier: "PathOptions" }),
);

export type PathOptions = typeof PathOptions.Type;

export const ListRecipeVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
      Recipes: Schema_Array(Recipe),
    }),
  );

export type ListRecipeVersionsResponseContent =
  typeof ListRecipeVersionsResponseContent.Type;

export const ListRecipesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Recipes: Schema_Array(Recipe),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
  }),
);

export type ListRecipesResponseContent = typeof ListRecipesResponseContent.Type;

export const ProfileConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetStatisticsConfiguration: Schema_optionalKey(
      optionalRestJsonMember(StatisticsConfiguration),
    ),
    ProfileColumns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ColumnSelector).check(Schema_isMinLength(1)),
      ),
    ),
    ColumnStatisticsConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ColumnStatisticsConfiguration).check(
          Schema_isMinLength(1),
        ),
      ),
    ),
    EntityDetectorConfiguration: Schema_optionalKey(
      optionalRestJsonMember(EntityDetectorConfiguration),
    ),
  }).annotate({ identifier: "ProfileConfiguration" }),
);

export type ProfileConfiguration = typeof ProfileConfiguration.Type;

export const ListJobRunsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobRuns: Schema_Array(JobRun),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
  }),
);

export type ListJobRunsResponseContent = typeof ListJobRunsResponseContent.Type;

export const ListJobsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Jobs: Schema_Array(Job),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
  }),
);

export type ListJobsResponseContent = typeof ListJobsResponseContent.Type;

export const CreateDatasetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    Format: Schema_optionalKey(optionalRestJsonMember(InputFormat)),
    FormatOptions: Schema_optionalKey(optionalRestJsonMember(FormatOptions)),
    Input: Input,
    PathOptions: Schema_optionalKey(optionalRestJsonMember(PathOptions)),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateDatasetRequest = typeof CreateDatasetRequest.Type;

export const DescribeDatasetResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CreatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreateDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      Format: Schema_optionalKey(optionalRestJsonMember(InputFormat)),
      FormatOptions: Schema_optionalKey(optionalRestJsonMember(FormatOptions)),
      Input: Input,
      LastModifiedDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Source: Schema_optionalKey(optionalRestJsonMember(Source)),
      PathOptions: Schema_optionalKey(optionalRestJsonMember(PathOptions)),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      ResourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
);

export type DescribeDatasetResponseContent =
  typeof DescribeDatasetResponseContent.Type;

export const UpdateDatasetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    Format: Schema_optionalKey(optionalRestJsonMember(InputFormat)),
    FormatOptions: Schema_optionalKey(optionalRestJsonMember(FormatOptions)),
    Input: Input,
    PathOptions: Schema_optionalKey(optionalRestJsonMember(PathOptions)),
  }),
);

export type UpdateDatasetRequest = typeof UpdateDatasetRequest.Type;

export const Dataset = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
    CreatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreateDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    Format: Schema_optionalKey(optionalRestJsonMember(InputFormat)),
    FormatOptions: Schema_optionalKey(optionalRestJsonMember(FormatOptions)),
    Input: Input,
    LastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Source: Schema_optionalKey(optionalRestJsonMember(Source)),
    PathOptions: Schema_optionalKey(optionalRestJsonMember(PathOptions)),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    ResourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "Dataset" }),
);

export type Dataset = typeof Dataset.Type;

export const CreateProfileJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    EncryptionKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    EncryptionMode: Schema_optionalKey(optionalRestJsonMember(EncryptionMode)),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(240),
    ),
    LogSubscription: Schema_optionalKey(
      optionalRestJsonMember(LogSubscription),
    ),
    MaxCapacity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    MaxRetries: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    OutputLocation: S3Location,
    Configuration: Schema_optionalKey(
      optionalRestJsonMember(ProfileConfiguration),
    ),
    ValidationConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ValidationConfiguration).check(Schema_isMinLength(1)),
      ),
    ),
    RoleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    Timeout: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    JobSample: Schema_optionalKey(optionalRestJsonMember(JobSample)),
  }),
);

export type CreateProfileJobRequest = typeof CreateProfileJobRequest.Type;

export const DescribeJobResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreateDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CreatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DatasetName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    EncryptionKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    EncryptionMode: Schema_optionalKey(optionalRestJsonMember(EncryptionMode)),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(240),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(JobType)),
    LastModifiedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LogSubscription: Schema_optionalKey(
      optionalRestJsonMember(LogSubscription),
    ),
    MaxCapacity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    MaxRetries: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Outputs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Output).check(Schema_isMinLength(1))),
    ),
    DataCatalogOutputs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DataCatalogOutput).check(Schema_isMinLength(1)),
      ),
    ),
    DatabaseOutputs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DatabaseOutput).check(Schema_isMinLength(1)),
      ),
    ),
    ProjectName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    ProfileConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ProfileConfiguration),
    ),
    ValidationConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ValidationConfiguration).check(Schema_isMinLength(1)),
      ),
    ),
    RecipeReference: Schema_optionalKey(
      optionalRestJsonMember(RecipeReference),
    ),
    ResourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    RoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    Timeout: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    JobSample: Schema_optionalKey(optionalRestJsonMember(JobSample)),
  }),
);

export type DescribeJobResponseContent = typeof DescribeJobResponseContent.Type;

export const DescribeJobRunResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Attempt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      CompletedOn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      DatasetName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      ErrorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ExecutionTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      JobName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(240),
      ),
      ProfileConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ProfileConfiguration),
      ),
      ValidationConfigurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ValidationConfiguration).check(Schema_isMinLength(1)),
        ),
      ),
      RunId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      State: Schema_optionalKey(optionalRestJsonMember(JobRunState)),
      LogSubscription: Schema_optionalKey(
        optionalRestJsonMember(LogSubscription),
      ),
      LogGroupName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
      Outputs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Output).check(Schema_isMinLength(1)),
        ),
      ),
      DataCatalogOutputs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DataCatalogOutput).check(Schema_isMinLength(1)),
        ),
      ),
      DatabaseOutputs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DatabaseOutput).check(Schema_isMinLength(1)),
        ),
      ),
      RecipeReference: Schema_optionalKey(
        optionalRestJsonMember(RecipeReference),
      ),
      StartedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      StartedOn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      JobSample: Schema_optionalKey(optionalRestJsonMember(JobSample)),
    }),
);

export type DescribeJobRunResponseContent =
  typeof DescribeJobRunResponseContent.Type;

export const UpdateProfileJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Configuration: Schema_optionalKey(
      optionalRestJsonMember(ProfileConfiguration),
    ),
    EncryptionKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    EncryptionMode: Schema_optionalKey(optionalRestJsonMember(EncryptionMode)),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(240),
    ),
    LogSubscription: Schema_optionalKey(
      optionalRestJsonMember(LogSubscription),
    ),
    MaxCapacity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    MaxRetries: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    OutputLocation: S3Location,
    ValidationConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ValidationConfiguration).check(Schema_isMinLength(1)),
      ),
    ),
    RoleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    Timeout: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    JobSample: Schema_optionalKey(optionalRestJsonMember(JobSample)),
  }),
);

export type UpdateProfileJobRequest = typeof UpdateProfileJobRequest.Type;

export const ListDatasetsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Datasets: Schema_Array(Dataset),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
    }),
);

export type ListDatasetsResponseContent =
  typeof ListDatasetsResponseContent.Type;
