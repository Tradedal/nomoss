// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isInt as Schema_isInt,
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
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      "u",
    ),
  ),
);

export const InvalidRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
  }),
);

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const PipelineDeletedException = InvalidRequestException;

export type PipelineDeletedException = typeof PipelineDeletedException.Type;

export const PipelineNotFoundException = InvalidRequestException;

export type PipelineNotFoundException = typeof PipelineNotFoundException.Type;

export const InternalServiceError = InvalidRequestException;

export type InternalServiceError = typeof InternalServiceError.Type;

export const TaskNotFoundException = InvalidRequestException;

export type TaskNotFoundException = typeof TaskNotFoundException.Type;

export const ReportTaskProgressOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    canceled: Schema_Boolean.annotate({ default: false }),
  }),
);

export type ReportTaskProgressOutput = typeof ReportTaskProgressOutput.Type;

export const ReportTaskRunnerHeartbeatOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      terminate: Schema_Boolean.annotate({ default: false }),
    }),
);

export type ReportTaskRunnerHeartbeatOutput =
  typeof ReportTaskRunnerHeartbeatOutput.Type;

export const Id = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern.annotate({ identifier: "id" }),
  ),
);

export type Id = typeof Id.Type;

export const String1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern.annotate({ identifier: "string" }),
  ),
);

export type String1 = typeof String1.Type;

export const LongString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(20971520),
    schemaPattern.annotate({ identifier: "longString" }),
  ),
);

export type LongString = typeof LongString.Type;

export const TaskId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern.annotate({ identifier: "taskId" }),
  ),
);

export type TaskId = typeof TaskId.Type;

export const TaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FINISHED"),
    Schema_Literal("FAILED"),
    Schema_Literal("FALSE"),
  ]).annotate({ identifier: "TaskStatus" }),
);

export type TaskStatus = typeof TaskStatus.Type;

export const FieldNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "fieldNameString" }),
  ),
);

export type FieldNameString = typeof FieldNameString.Type;

export const FieldStringValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(10240),
    schemaPattern.annotate({ identifier: "fieldStringValue" }),
  ),
);

export type FieldStringValue = typeof FieldStringValue.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "tagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "tagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ValidationMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(10000),
    schemaPattern.annotate({ identifier: "validationMessage" }),
  ),
);

export type ValidationMessage = typeof ValidationMessage.Type;

export const AttributeNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "attributeNameString" }),
  ),
);

export type AttributeNameString = typeof AttributeNameString.Type;

export const AttributeValueString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(10240),
    schemaPattern.annotate({ identifier: "attributeValueString" }),
  ),
);

export type AttributeValueString = typeof AttributeValueString.Type;

export const OperatorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EQ"),
    Schema_Literal("REF_EQ"),
    Schema_Literal("LE"),
    Schema_Literal("GE"),
    Schema_Literal("BETWEEN"),
  ]).annotate({ identifier: "OperatorType" }),
);

export type OperatorType = typeof OperatorType.Type;

export const CreatePipelineOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pipelineId: Id,
  }),
);

export type CreatePipelineOutput = typeof CreatePipelineOutput.Type;

export const DeactivatePipelineInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pipelineId: Id,
    cancelActive: Schema_optionalKey(Schema_Boolean),
  }),
);

export type DeactivatePipelineInput = typeof DeactivatePipelineInput.Type;

export const DeletePipelineInput = CreatePipelineOutput;

export type DeletePipelineInput = typeof DeletePipelineInput.Type;

export const DescribePipelinesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pipelineIds: Schema_Array(Id),
  }),
);

export type DescribePipelinesInput = typeof DescribePipelinesInput.Type;

export const PipelineIdName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(Id),
    name: Schema_optionalKey(Id),
  }).annotate({ identifier: "PipelineIdName" }),
);

export type PipelineIdName = typeof PipelineIdName.Type;

export const DescribeObjectsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pipelineId: Id,
    objectIds: Schema_Array(Id),
    evaluateExpressions: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    marker: Schema_optionalKey(String1),
  }),
);

export type DescribeObjectsInput = typeof DescribeObjectsInput.Type;

export const GetPipelineDefinitionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pipelineId: Id,
    version: Schema_optionalKey(String1),
  }),
);

export type GetPipelineDefinitionInput = typeof GetPipelineDefinitionInput.Type;

export const ListPipelinesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    marker: Schema_optionalKey(String1),
  }),
);

export type ListPipelinesInput = typeof ListPipelinesInput.Type;

export const QueryObjectsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ids: Schema_optionalKey(Schema_Array(Id)),
    marker: Schema_optionalKey(String1),
    hasMoreResults: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type QueryObjectsOutput = typeof QueryObjectsOutput.Type;

export const RemoveTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pipelineId: Id,
    tagKeys: Schema_Array(String1),
  }),
);

export type RemoveTagsInput = typeof RemoveTagsInput.Type;

export const ReportTaskRunnerHeartbeatInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      taskrunnerId: Id,
      workerGroup: Schema_optionalKey(String1),
      hostname: Schema_optionalKey(Id),
    }),
);

export type ReportTaskRunnerHeartbeatInput =
  typeof ReportTaskRunnerHeartbeatInput.Type;

export const SetStatusInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pipelineId: Id,
    objectIds: Schema_Array(Id),
    status: String1,
  }),
);

export type SetStatusInput = typeof SetStatusInput.Type;

export const InstanceIdentity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    document: Schema_optionalKey(String1),
    signature: Schema_optionalKey(String1),
  }).annotate({ identifier: "InstanceIdentity" }),
);

export type InstanceIdentity = typeof InstanceIdentity.Type;

export const EvaluateExpressionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pipelineId: Id,
    objectId: Id,
    expression: LongString,
  }),
);

export type EvaluateExpressionInput = typeof EvaluateExpressionInput.Type;

export const EvaluateExpressionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    evaluatedExpression: LongString,
  }),
);

export type EvaluateExpressionOutput = typeof EvaluateExpressionOutput.Type;

export const SetTaskStatusInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskId: TaskId,
    taskStatus: TaskStatus,
    errorId: Schema_optionalKey(String1),
    errorMessage: Schema_optionalKey(Schema_String),
    errorStackTrace: Schema_optionalKey(String1),
  }),
);

export type SetTaskStatusInput = typeof SetTaskStatusInput.Type;

export const ParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: FieldNameString,
    stringValue: FieldStringValue,
  }).annotate({ identifier: "ParameterValue" }),
);

export type ParameterValue = typeof ParameterValue.Type;

export const Field = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: FieldNameString,
    stringValue: Schema_optionalKey(FieldStringValue),
    refValue: Schema_optionalKey(FieldNameString),
  }).annotate({ identifier: "Field" }),
);

export type Field = typeof Field.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: TagKey,
    value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ValidationError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(Id),
    errors: Schema_optionalKey(Schema_Array(ValidationMessage)),
  }).annotate({ identifier: "ValidationError" }),
);

export type ValidationError = typeof ValidationError.Type;

export const ValidationWarning = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(Id),
    warnings: Schema_optionalKey(Schema_Array(ValidationMessage)),
  }).annotate({ identifier: "ValidationWarning" }),
);

export type ValidationWarning = typeof ValidationWarning.Type;

export const ParameterAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: AttributeNameString,
    stringValue: AttributeValueString,
  }).annotate({ identifier: "ParameterAttribute" }),
);

export type ParameterAttribute = typeof ParameterAttribute.Type;

export const Operator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(OperatorType),
    values: Schema_optionalKey(Schema_Array(String1)),
  }).annotate({ identifier: "Operator" }),
);

export type Operator = typeof Operator.Type;

export const ListPipelinesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pipelineIdList: Schema_Array(PipelineIdName),
    marker: Schema_optionalKey(String1),
    hasMoreResults: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type ListPipelinesOutput = typeof ListPipelinesOutput.Type;

export const PollForTaskInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workerGroup: String1,
    hostname: Schema_optionalKey(Id),
    instanceIdentity: Schema_optionalKey(InstanceIdentity),
  }),
);

export type PollForTaskInput = typeof PollForTaskInput.Type;

export const ActivatePipelineInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pipelineId: Id,
    parameterValues: Schema_optionalKey(Schema_Array(ParameterValue)),
    startTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type ActivatePipelineInput = typeof ActivatePipelineInput.Type;

export const ReportTaskProgressInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskId: TaskId,
    fields: Schema_optionalKey(Schema_Array(Field)),
  }),
);

export type ReportTaskProgressInput = typeof ReportTaskProgressInput.Type;

export const PipelineObject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Id,
    name: Id,
    fields: Schema_Array(Field),
  }).annotate({ identifier: "PipelineObject" }),
);

export type PipelineObject = typeof PipelineObject.Type;

export const AddTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pipelineId: Id,
    tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(10),
    ),
  }),
);

export type AddTagsInput = typeof AddTagsInput.Type;

export const CreatePipelineInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Id,
    uniqueId: Id,
    description: Schema_optionalKey(String1),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
    ),
  }),
);

export type CreatePipelineInput = typeof CreatePipelineInput.Type;

export const PipelineDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pipelineId: Id,
    name: Id,
    fields: Schema_Array(Field),
    description: Schema_optionalKey(String1),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
    ),
  }).annotate({ identifier: "PipelineDescription" }),
);

export type PipelineDescription = typeof PipelineDescription.Type;

export const PutPipelineDefinitionOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      validationErrors: Schema_optionalKey(Schema_Array(ValidationError)),
      validationWarnings: Schema_optionalKey(Schema_Array(ValidationWarning)),
      errored: Schema_Boolean.annotate({ default: false }),
    }),
);

export type PutPipelineDefinitionOutput =
  typeof PutPipelineDefinitionOutput.Type;

export const ValidatePipelineDefinitionOutput = PutPipelineDefinitionOutput;

export type ValidatePipelineDefinitionOutput =
  typeof ValidatePipelineDefinitionOutput.Type;

export const ParameterObject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: FieldNameString,
    attributes: Schema_Array(ParameterAttribute),
  }).annotate({ identifier: "ParameterObject" }),
);

export type ParameterObject = typeof ParameterObject.Type;

export const Selector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fieldName: Schema_optionalKey(String1),
    operator: Schema_optionalKey(Operator),
  }).annotate({ identifier: "Selector" }),
);

export type Selector = typeof Selector.Type;

export const DescribeObjectsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pipelineObjects: Schema_Array(PipelineObject),
    marker: Schema_optionalKey(String1),
    hasMoreResults: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type DescribeObjectsOutput = typeof DescribeObjectsOutput.Type;

export const PipelineObjectMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, PipelineObject).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern,
      ),
    ).annotate({
      identifier: "PipelineObjectMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PipelineObjectMap = typeof PipelineObjectMap.Type;

export const DescribePipelinesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pipelineDescriptionList: Schema_Array(PipelineDescription),
  }),
);

export type DescribePipelinesOutput = typeof DescribePipelinesOutput.Type;

export const GetPipelineDefinitionOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      pipelineObjects: Schema_optionalKey(Schema_Array(PipelineObject)),
      parameterObjects: Schema_optionalKey(Schema_Array(ParameterObject)),
      parameterValues: Schema_optionalKey(Schema_Array(ParameterValue)),
    }),
);

export type GetPipelineDefinitionOutput =
  typeof GetPipelineDefinitionOutput.Type;

export const PutPipelineDefinitionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pipelineId: Id,
    pipelineObjects: Schema_Array(PipelineObject),
    parameterObjects: Schema_optionalKey(Schema_Array(ParameterObject)),
    parameterValues: Schema_optionalKey(Schema_Array(ParameterValue)),
  }),
);

export type PutPipelineDefinitionInput = typeof PutPipelineDefinitionInput.Type;

export const ValidatePipelineDefinitionInput = PutPipelineDefinitionInput;

export type ValidatePipelineDefinitionInput =
  typeof ValidatePipelineDefinitionInput.Type;

export const Query = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    selectors: Schema_optionalKey(Schema_Array(Selector)),
  }).annotate({ identifier: "Query" }),
);

export type Query = typeof Query.Type;

export const TaskObject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskId: Schema_optionalKey(TaskId),
    pipelineId: Schema_optionalKey(Id),
    attemptId: Schema_optionalKey(Id),
    objects: Schema_optionalKey(PipelineObjectMap),
  }).annotate({ identifier: "TaskObject" }),
);

export type TaskObject = typeof TaskObject.Type;

export const QueryObjectsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pipelineId: Id,
    query: Schema_optionalKey(Query),
    sphere: String1,
    marker: Schema_optionalKey(String1),
    limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }),
);

export type QueryObjectsInput = typeof QueryObjectsInput.Type;

export const PollForTaskOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskObject: Schema_optionalKey(TaskObject),
  }),
);

export type PollForTaskOutput = typeof PollForTaskOutput.Type;
