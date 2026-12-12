// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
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
  isUnique as Schema_isUnique,
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
  Uint8Array as Schema_Uint8Array,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^t-[a-z0-9]{10}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^g-[a-z0-9]{10}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:iam::\\d{12}:(role|role\\/service-role)(\\/[\\w+=,.@-]+)+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:kms:[a-zA-Z0-9-]*:[0-9]{12}:key\\/[a-zA-Z0-9-]{36}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?!g-)[a-z][a-z0-9]*(-[a-z0-9]+)*$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^gs-[a-z0-9]{10}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?!gs-)[a-z][a-z0-9]*(-[a-z0-9]+)*$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^vpc-[a-z0-9]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^subnet-[a-z0-9]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^sg-[a-z0-9]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^vpce-[0-9a-f]{17}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(Any|Byte|Short|Int|Long|Float|Double|String|Bool|Boolean|Float\\[\\]|Double\\[\\])$",
      "u",
    ),
  ),
);

export const CancelExportTaskInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskIdentifier: Schema_String.check(schemaPattern),
  }),
);

export type CancelExportTaskInput = {
  readonly taskIdentifier: typeof Schema_String.Type;
};

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type InternalServerException = {
  readonly message: typeof Schema_String.Type;
};

export const ResourceNotFoundException = InternalServerException;

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
};

export const ThrottlingException = InternalServerException;

export type ThrottlingException = {
  readonly message: typeof Schema_String.Type;
};

export const CancelImportTaskInput = CancelExportTaskInput;

export type CancelImportTaskInput = {
  readonly taskIdentifier: typeof Schema_String.Type;
};

export const CancelQueryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    graphIdentifier: Schema_String.check(schemaPattern_2),
    queryId: Schema_String,
  }),
);

export type CancelQueryInput = {
  readonly graphIdentifier: typeof Schema_String.Type;
  readonly queryId: typeof Schema_String.Type;
};

export const AccessDeniedException = InternalServerException;

export type AccessDeniedException = {
  readonly message: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
      resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      serviceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      quotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ServiceQuotaExceededException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId?: typeof Schema_String.Type;
  readonly resourceType?: typeof Schema_String.Type;
  readonly serviceCode?: typeof Schema_String.Type;
  readonly quotaCode?: typeof Schema_String.Type;
};

export const CreatePrivateGraphEndpointInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      graphIdentifier: Schema_String.check(schemaPattern_2),
      vpcId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
      subnetIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_9)).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(6),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      vpcSecurityGroupIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_10)).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
    }),
);

export type CreatePrivateGraphEndpointInput = {
  readonly graphIdentifier: typeof Schema_String.Type;
  readonly vpcId?: typeof Schema_String.Type;
  readonly subnetIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly vpcSecurityGroupIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const DeleteGraphInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    graphIdentifier: Schema_String.check(schemaPattern_2),
    skipSnapshot: Schema_Boolean,
  }),
);

export type DeleteGraphInput = {
  readonly graphIdentifier: typeof Schema_String.Type;
  readonly skipSnapshot: typeof Schema_Boolean.Type;
};

export const DeleteGraphSnapshotInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    snapshotIdentifier: Schema_String.check(schemaPattern_6),
  }),
);

export type DeleteGraphSnapshotInput = {
  readonly snapshotIdentifier: typeof Schema_String.Type;
};

export const DeletePrivateGraphEndpointInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      graphIdentifier: Schema_String.check(schemaPattern_2),
      vpcId: Schema_String.check(schemaPattern_8),
    }),
);

export type DeletePrivateGraphEndpointInput = {
  readonly graphIdentifier: typeof Schema_String.Type;
  readonly vpcId: typeof Schema_String.Type;
};

export const ExecuteQueryOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    payload: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
  }),
);

export type ExecuteQueryOutput = {
  readonly payload: typeof Schema_Uint8Array.Type;
};

export const GetExportTaskInput = CancelExportTaskInput;

export type GetExportTaskInput = {
  readonly taskIdentifier: typeof Schema_String.Type;
};

export const GetGraphInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    graphIdentifier: Schema_String.check(schemaPattern_2),
  }),
);

export type GetGraphInput = {
  readonly graphIdentifier: typeof Schema_String.Type;
};

export const GetGraphSnapshotInput = DeleteGraphSnapshotInput;

export type GetGraphSnapshotInput = {
  readonly snapshotIdentifier: typeof Schema_String.Type;
};

export const GetImportTaskInput = CancelExportTaskInput;

export type GetImportTaskInput = {
  readonly taskIdentifier: typeof Schema_String.Type;
};

export const GetPrivateGraphEndpointInput = DeletePrivateGraphEndpointInput;

export type GetPrivateGraphEndpointInput = {
  readonly graphIdentifier: typeof Schema_String.Type;
  readonly vpcId: typeof Schema_String.Type;
};

export const GetQueryInput = CancelQueryInput;

export type GetQueryInput = {
  readonly graphIdentifier: typeof Schema_String.Type;
  readonly queryId: typeof Schema_String.Type;
};

export const ListExportTasksInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    graphIdentifier: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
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

export type ListExportTasksInput = {
  readonly graphIdentifier?: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListGraphSnapshotsInput = ListExportTasksInput;

export type ListGraphSnapshotsInput = {
  readonly graphIdentifier?: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListGraphsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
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

export type ListGraphsInput = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListImportTasksInput = ListExportTasksInput;

export type ListImportTasksInput = {
  readonly graphIdentifier?: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListPrivateGraphEndpointsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      graphIdentifier: Schema_String.check(schemaPattern_2),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8192),
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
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

export type ListPrivateGraphEndpointsInput = {
  readonly graphIdentifier: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_12,
    ),
  }),
);

export type ListTagsForResourceInput = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const ResetGraphInput = DeleteGraphInput;

export type ResetGraphInput = {
  readonly graphIdentifier: typeof Schema_String.Type;
  readonly skipSnapshot: typeof Schema_Boolean.Type;
};

export const StartGraphInput = GetGraphInput;

export type StartGraphInput = {
  readonly graphIdentifier: typeof Schema_String.Type;
};

export const StopGraphInput = GetGraphInput;

export type StopGraphInput = {
  readonly graphIdentifier: typeof Schema_String.Type;
};

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_12,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_13,
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceInput = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateGraphInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    graphIdentifier: Schema_String.check(schemaPattern_2),
    publicConnectivity: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    provisionedMemory: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(16).annotate({
            expected: "a value greater than or equal to 16",
          }),
          Schema_isLessThanOrEqualTo(24576).annotate({
            expected: "a value less than or equal to 24576",
          }),
        ),
      ),
    ),
    deletionProtection: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type UpdateGraphInput = {
  readonly graphIdentifier: typeof Schema_String.Type;
  readonly publicConnectivity?: typeof Schema_Boolean.Type;
  readonly provisionedMemory?: typeof Schema_Number.Type;
  readonly deletionProtection?: typeof Schema_Boolean.Type;
};

export const ExportTaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExportTaskStatus" }),
);

export type ExportTaskStatus = typeof Schema_String.Type;

export const ExportFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExportFormat" }),
);

export type ExportFormat = typeof Schema_String.Type;

export const ParquetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ParquetType" }),
);

export type ParquetType = typeof Schema_String.Type;

export const ConflictExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConflictExceptionReason" }),
);

export type ConflictExceptionReason = typeof Schema_String.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof Schema_String.Type;

export const Format = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Format" }),
);

export type Format = typeof Schema_String.Type;

export const ImportTaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImportTaskStatus" }),
);

export type ImportTaskStatus = typeof Schema_String.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_13,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const VectorSearchConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dimension: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(65536).annotate({
        expected: "a value less than or equal to 65536",
      }),
    ),
  }).annotate({ identifier: "VectorSearchConfiguration" }),
);

export type VectorSearchConfiguration = {
  readonly dimension: typeof Schema_Number.Type;
};

export const GraphStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GraphStatus" }),
);

export type GraphStatus = typeof Schema_String.Type;

export const SnapshotStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SnapshotStatus" }),
);

export type SnapshotStatus = typeof Schema_String.Type;

export const BlankNodeHandling = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BlankNodeHandling" }),
);

export type BlankNodeHandling = typeof Schema_String.Type;

export const PrivateGraphEndpointStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PrivateGraphEndpointStatus" }),
);

export type PrivateGraphEndpointStatus = typeof Schema_String.Type;

export const QueryLanguage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueryLanguage" }),
);

export type QueryLanguage = typeof Schema_String.Type;

export const DocumentValuedMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "DocumentValuedMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DocumentValuedMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const PlanCacheType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PlanCacheType" }),
);

export type PlanCacheType = typeof Schema_String.Type;

export const ExplainMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExplainMode" }),
);

export type ExplainMode = typeof Schema_String.Type;

export const UnprocessableExceptionReason = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "UnprocessableExceptionReason" }),
);

export type UnprocessableExceptionReason = typeof Schema_String.Type;

export const ExportTaskDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    timeElapsedSeconds: Schema_Number.check(Schema_isFinite()),
    progressPercentage: Schema_Number.check(Schema_isFinite()),
    numVerticesWritten: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numEdgesWritten: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ExportTaskDetails" }),
);

export type ExportTaskDetails = {
  readonly startTime: typeof Schema_Number.Type;
  readonly timeElapsedSeconds: typeof Schema_Number.Type;
  readonly progressPercentage: typeof Schema_Number.Type;
  readonly numVerticesWritten?: typeof Schema_Number.Type;
  readonly numEdgesWritten?: typeof Schema_Number.Type;
};

export const GraphSummaryMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GraphSummaryMode" }),
);

export type GraphSummaryMode = typeof Schema_String.Type;

export const ImportTaskDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_String,
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    timeElapsedSeconds: Schema_Number.check(Schema_isFinite()),
    progressPercentage: Schema_Number.check(Schema_isFinite()),
    errorCount: Schema_Number.check(Schema_isFinite()),
    errorDetails: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    statementCount: Schema_Number.check(Schema_isFinite()),
    dictionaryEntryCount: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "ImportTaskDetails" }),
);

export type ImportTaskDetails = {
  readonly status: typeof Schema_String.Type;
  readonly startTime: typeof Schema_Number.Type;
  readonly timeElapsedSeconds: typeof Schema_Number.Type;
  readonly progressPercentage: typeof Schema_Number.Type;
  readonly errorCount: typeof Schema_Number.Type;
  readonly errorDetails?: typeof Schema_String.Type;
  readonly statementCount: typeof Schema_Number.Type;
  readonly dictionaryEntryCount: typeof Schema_Number.Type;
};

export const QueryState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueryState" }),
);

export type QueryState = typeof Schema_String.Type;

export const QueryStateInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueryStateInput" }),
);

export type QueryStateInput = typeof Schema_String.Type;

export const NeptuneImportOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3ExportPath: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    s3ExportKmsKeyId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    preserveDefaultVertexLabels: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    preserveEdgeIds: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "NeptuneImportOptions" }),
);

export type NeptuneImportOptions = {
  readonly s3ExportPath: typeof Schema_String.Type;
  readonly s3ExportKmsKeyId: typeof Schema_String.Type;
  readonly preserveDefaultVertexLabels?: typeof Schema_Boolean.Type;
  readonly preserveEdgeIds?: typeof Schema_Boolean.Type;
};

export const LongValuedMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Number.check(Schema_isFinite())).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "LongValuedMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LongValuedMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Number.Type>
>;

export const NodeStructure = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    count: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nodeProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    distinctOutgoingEdgeLabels: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "NodeStructure" }),
);

export type NodeStructure = {
  readonly count?: typeof Schema_Number.Type;
  readonly nodeProperties?: ReadonlyArray<typeof Schema_String.Type>;
  readonly distinctOutgoingEdgeLabels?: ReadonlyArray<
    typeof Schema_String.Type
  >;
};

export const EdgeStructure = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    count: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    edgeProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "EdgeStructure" }),
);

export type EdgeStructure = {
  readonly count?: typeof Schema_Number.Type;
  readonly edgeProperties?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ExportFilterPropertyAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      outputType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
      ),
      sourcePropertyName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      multiValueHandling: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_suspend(
            (): Schema_Codec<MultiValueHandlingType> => MultiValueHandlingType,
          ).annotate({ default: "PICK_FIRST" }),
        ),
      ),
    }).annotate({ identifier: "ExportFilterPropertyAttributes" }),
);

export type ExportFilterPropertyAttributes = {
  readonly outputType?: typeof Schema_String.Type;
  readonly sourcePropertyName?: typeof Schema_String.Type;
  readonly multiValueHandling?: MultiValueHandlingType;
};

export const MultiValueHandlingType: Schema_Codec<MultiValueHandlingType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "MultiValueHandlingType" }),
  );

export type MultiValueHandlingType = typeof Schema_String.Type;

export const CancelExportTaskResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      graphId: Schema_String.check(schemaPattern_2),
      roleArn: Schema_String.check(schemaPattern_3),
      taskId: Schema_String.check(schemaPattern),
      status: ExportTaskStatus,
      format: ExportFormat,
      destination: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
      ),
      kmsKeyIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      parquetType: Schema_optionalKey(optionalRestJsonMember(ParquetType)),
      statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CancelExportTaskResponseContent = {
  readonly graphId: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly taskId: typeof Schema_String.Type;
  readonly status: ExportTaskStatus;
  readonly format: ExportFormat;
  readonly destination: typeof Schema_String.Type;
  readonly kmsKeyIdentifier: typeof Schema_String.Type;
  readonly parquetType?: ParquetType;
  readonly statusReason?: typeof Schema_String.Type;
};

export const ExportTaskSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    graphId: Schema_String.check(schemaPattern_2),
    roleArn: Schema_String.check(schemaPattern_3),
    taskId: Schema_String.check(schemaPattern),
    status: ExportTaskStatus,
    format: ExportFormat,
    destination: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    kmsKeyIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_4,
    ),
    parquetType: Schema_optionalKey(optionalRestJsonMember(ParquetType)),
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ExportTaskSummary" }),
);

export type ExportTaskSummary = {
  readonly graphId: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly taskId: typeof Schema_String.Type;
  readonly status: ExportTaskStatus;
  readonly format: ExportFormat;
  readonly destination: typeof Schema_String.Type;
  readonly kmsKeyIdentifier: typeof Schema_String.Type;
  readonly parquetType?: ParquetType;
  readonly statusReason?: typeof Schema_String.Type;
};

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: Schema_optionalKey(optionalRestJsonMember(ConflictExceptionReason)),
  }),
);

export type ConflictException = {
  readonly message: typeof Schema_String.Type;
  readonly reason?: ConflictExceptionReason;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: Schema_optionalKey(
      optionalRestJsonMember(ValidationExceptionReason),
    ),
  }),
);

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
  readonly reason?: ValidationExceptionReason;
};

export const CancelImportTaskResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      graphId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      taskId: Schema_String.check(schemaPattern),
      source: Schema_String,
      format: Schema_optionalKey(optionalRestJsonMember(Format)),
      parquetType: Schema_optionalKey(optionalRestJsonMember(ParquetType)),
      roleArn: Schema_String.check(schemaPattern_3),
      status: ImportTaskStatus,
    }),
);

export type CancelImportTaskResponseContent = {
  readonly graphId?: typeof Schema_String.Type;
  readonly taskId: typeof Schema_String.Type;
  readonly source: typeof Schema_String.Type;
  readonly format?: Format;
  readonly parquetType?: ParquetType;
  readonly roleArn: typeof Schema_String.Type;
  readonly status: ImportTaskStatus;
};

export const ImportTaskSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    graphId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    taskId: Schema_String.check(schemaPattern),
    source: Schema_String,
    format: Schema_optionalKey(optionalRestJsonMember(Format)),
    parquetType: Schema_optionalKey(optionalRestJsonMember(ParquetType)),
    roleArn: Schema_String.check(schemaPattern_3),
    status: ImportTaskStatus,
  }).annotate({ identifier: "ImportTaskSummary" }),
);

export type ImportTaskSummary = {
  readonly graphId?: typeof Schema_String.Type;
  readonly taskId: typeof Schema_String.Type;
  readonly source: typeof Schema_String.Type;
  readonly format?: Format;
  readonly parquetType?: ParquetType;
  readonly roleArn: typeof Schema_String.Type;
  readonly status: ImportTaskStatus;
};

export const CreateGraphSnapshotInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    graphIdentifier: Schema_String.check(schemaPattern_2),
    snapshotName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern_7,
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateGraphSnapshotInput = {
  readonly graphIdentifier: typeof Schema_String.Type;
  readonly snapshotName: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: TagMap;
};

export const RestoreGraphFromSnapshotInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      snapshotIdentifier: Schema_String.check(schemaPattern_6),
      graphName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_5,
      ),
      provisionedMemory: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(16).annotate({
              expected: "a value greater than or equal to 16",
            }),
            Schema_isLessThanOrEqualTo(24576).annotate({
              expected: "a value less than or equal to 24576",
            }),
          ),
        ),
      ),
      deletionProtection: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      replicaCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(2).annotate({
              expected: "a value less than or equal to 2",
            }),
          ),
        ),
      ),
      publicConnectivity: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
);

export type RestoreGraphFromSnapshotInput = {
  readonly snapshotIdentifier: typeof Schema_String.Type;
  readonly graphName: typeof Schema_String.Type;
  readonly provisionedMemory?: typeof Schema_Number.Type;
  readonly deletionProtection?: typeof Schema_Boolean.Type;
  readonly tags?: TagMap;
  readonly replicaCount?: typeof Schema_Number.Type;
  readonly publicConnectivity?: typeof Schema_Boolean.Type;
};

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_12,
    ),
    tags: TagMap,
  }),
);

export type TagResourceInput = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: TagMap;
};

export const CreateGraphInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    graphName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern_5,
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    publicConnectivity: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    kmsKeyIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_4,
        ),
      ),
    ),
    vectorSearchConfiguration: Schema_optionalKey(
      optionalRestJsonMember(VectorSearchConfiguration),
    ),
    replicaCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2).annotate({
            expected: "a value less than or equal to 2",
          }),
        ),
      ),
    ),
    deletionProtection: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    provisionedMemory: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(16).annotate({
        expected: "a value greater than or equal to 16",
      }),
      Schema_isLessThanOrEqualTo(24576).annotate({
        expected: "a value less than or equal to 24576",
      }),
    ),
  }),
);

export type CreateGraphInput = {
  readonly graphName: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly publicConnectivity?: typeof Schema_Boolean.Type;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
  readonly vectorSearchConfiguration?: VectorSearchConfiguration;
  readonly replicaCount?: typeof Schema_Number.Type;
  readonly deletionProtection?: typeof Schema_Boolean.Type;
  readonly provisionedMemory: typeof Schema_Number.Type;
};

export const CreateGraphResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern_2),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern_5,
    ),
    arn: Schema_String,
    status: Schema_optionalKey(optionalRestJsonMember(GraphStatus)),
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    provisionedMemory: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(16).annotate({
            expected: "a value greater than or equal to 16",
          }),
          Schema_isLessThanOrEqualTo(24576).annotate({
            expected: "a value less than or equal to 24576",
          }),
        ),
      ),
    ),
    endpoint: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    publicConnectivity: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    vectorSearchConfiguration: Schema_optionalKey(
      optionalRestJsonMember(VectorSearchConfiguration),
    ),
    replicaCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2).annotate({
            expected: "a value less than or equal to 2",
          }),
        ),
      ),
    ),
    kmsKeyIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_4,
        ),
      ),
    ),
    sourceSnapshotId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    deletionProtection: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    buildNumber: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateGraphResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly status?: GraphStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly createTime?: typeof Schema_Number.Type;
  readonly provisionedMemory?: typeof Schema_Number.Type;
  readonly endpoint?: typeof Schema_String.Type;
  readonly publicConnectivity?: typeof Schema_Boolean.Type;
  readonly vectorSearchConfiguration?: VectorSearchConfiguration;
  readonly replicaCount?: typeof Schema_Number.Type;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
  readonly sourceSnapshotId?: typeof Schema_String.Type;
  readonly deletionProtection?: typeof Schema_Boolean.Type;
  readonly buildNumber?: typeof Schema_String.Type;
};

export const DeleteGraphResponseContent = CreateGraphResponseContent;

export type DeleteGraphResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly status?: GraphStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly createTime?: typeof Schema_Number.Type;
  readonly provisionedMemory?: typeof Schema_Number.Type;
  readonly endpoint?: typeof Schema_String.Type;
  readonly publicConnectivity?: typeof Schema_Boolean.Type;
  readonly vectorSearchConfiguration?: VectorSearchConfiguration;
  readonly replicaCount?: typeof Schema_Number.Type;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
  readonly sourceSnapshotId?: typeof Schema_String.Type;
  readonly deletionProtection?: typeof Schema_Boolean.Type;
  readonly buildNumber?: typeof Schema_String.Type;
};

export const GetGraphResponseContent = CreateGraphResponseContent;

export type GetGraphResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly status?: GraphStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly createTime?: typeof Schema_Number.Type;
  readonly provisionedMemory?: typeof Schema_Number.Type;
  readonly endpoint?: typeof Schema_String.Type;
  readonly publicConnectivity?: typeof Schema_Boolean.Type;
  readonly vectorSearchConfiguration?: VectorSearchConfiguration;
  readonly replicaCount?: typeof Schema_Number.Type;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
  readonly sourceSnapshotId?: typeof Schema_String.Type;
  readonly deletionProtection?: typeof Schema_Boolean.Type;
  readonly buildNumber?: typeof Schema_String.Type;
};

export const ResetGraphResponseContent = CreateGraphResponseContent;

export type ResetGraphResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly status?: GraphStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly createTime?: typeof Schema_Number.Type;
  readonly provisionedMemory?: typeof Schema_Number.Type;
  readonly endpoint?: typeof Schema_String.Type;
  readonly publicConnectivity?: typeof Schema_Boolean.Type;
  readonly vectorSearchConfiguration?: VectorSearchConfiguration;
  readonly replicaCount?: typeof Schema_Number.Type;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
  readonly sourceSnapshotId?: typeof Schema_String.Type;
  readonly deletionProtection?: typeof Schema_Boolean.Type;
  readonly buildNumber?: typeof Schema_String.Type;
};

export const RestoreGraphFromSnapshotResponseContent =
  CreateGraphResponseContent;

export type RestoreGraphFromSnapshotResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly status?: GraphStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly createTime?: typeof Schema_Number.Type;
  readonly provisionedMemory?: typeof Schema_Number.Type;
  readonly endpoint?: typeof Schema_String.Type;
  readonly publicConnectivity?: typeof Schema_Boolean.Type;
  readonly vectorSearchConfiguration?: VectorSearchConfiguration;
  readonly replicaCount?: typeof Schema_Number.Type;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
  readonly sourceSnapshotId?: typeof Schema_String.Type;
  readonly deletionProtection?: typeof Schema_Boolean.Type;
  readonly buildNumber?: typeof Schema_String.Type;
};

export const StartGraphResponseContent = CreateGraphResponseContent;

export type StartGraphResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly status?: GraphStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly createTime?: typeof Schema_Number.Type;
  readonly provisionedMemory?: typeof Schema_Number.Type;
  readonly endpoint?: typeof Schema_String.Type;
  readonly publicConnectivity?: typeof Schema_Boolean.Type;
  readonly vectorSearchConfiguration?: VectorSearchConfiguration;
  readonly replicaCount?: typeof Schema_Number.Type;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
  readonly sourceSnapshotId?: typeof Schema_String.Type;
  readonly deletionProtection?: typeof Schema_Boolean.Type;
  readonly buildNumber?: typeof Schema_String.Type;
};

export const StopGraphResponseContent = CreateGraphResponseContent;

export type StopGraphResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly status?: GraphStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly createTime?: typeof Schema_Number.Type;
  readonly provisionedMemory?: typeof Schema_Number.Type;
  readonly endpoint?: typeof Schema_String.Type;
  readonly publicConnectivity?: typeof Schema_Boolean.Type;
  readonly vectorSearchConfiguration?: VectorSearchConfiguration;
  readonly replicaCount?: typeof Schema_Number.Type;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
  readonly sourceSnapshotId?: typeof Schema_String.Type;
  readonly deletionProtection?: typeof Schema_Boolean.Type;
  readonly buildNumber?: typeof Schema_String.Type;
};

export const UpdateGraphResponseContent = CreateGraphResponseContent;

export type UpdateGraphResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly status?: GraphStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly createTime?: typeof Schema_Number.Type;
  readonly provisionedMemory?: typeof Schema_Number.Type;
  readonly endpoint?: typeof Schema_String.Type;
  readonly publicConnectivity?: typeof Schema_Boolean.Type;
  readonly vectorSearchConfiguration?: VectorSearchConfiguration;
  readonly replicaCount?: typeof Schema_Number.Type;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
  readonly sourceSnapshotId?: typeof Schema_String.Type;
  readonly deletionProtection?: typeof Schema_Boolean.Type;
  readonly buildNumber?: typeof Schema_String.Type;
};

export const GraphSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern_2),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern_5,
    ),
    arn: Schema_String,
    status: Schema_optionalKey(optionalRestJsonMember(GraphStatus)),
    provisionedMemory: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(16).annotate({
            expected: "a value greater than or equal to 16",
          }),
          Schema_isLessThanOrEqualTo(24576).annotate({
            expected: "a value less than or equal to 24576",
          }),
        ),
      ),
    ),
    publicConnectivity: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    endpoint: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    replicaCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2).annotate({
            expected: "a value less than or equal to 2",
          }),
        ),
      ),
    ),
    kmsKeyIdentifier: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    deletionProtection: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "GraphSummary" }),
);

export type GraphSummary = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly status?: GraphStatus;
  readonly provisionedMemory?: typeof Schema_Number.Type;
  readonly publicConnectivity?: typeof Schema_Boolean.Type;
  readonly endpoint?: typeof Schema_String.Type;
  readonly replicaCount?: typeof Schema_Number.Type;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
  readonly deletionProtection?: typeof Schema_Boolean.Type;
};

export const CreateGraphSnapshotResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(schemaPattern_6),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_7,
      ),
      arn: Schema_String,
      sourceGraphId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      snapshotCreateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(SnapshotStatus)),
      kmsKeyIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type CreateGraphSnapshotResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly sourceGraphId?: typeof Schema_String.Type;
  readonly snapshotCreateTime?: typeof Schema_Number.Type;
  readonly status?: SnapshotStatus;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
};

export const DeleteGraphSnapshotResponseContent =
  CreateGraphSnapshotResponseContent;

export type DeleteGraphSnapshotResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly sourceGraphId?: typeof Schema_String.Type;
  readonly snapshotCreateTime?: typeof Schema_Number.Type;
  readonly status?: SnapshotStatus;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
};

export const GetGraphSnapshotResponseContent =
  CreateGraphSnapshotResponseContent;

export type GetGraphSnapshotResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly sourceGraphId?: typeof Schema_String.Type;
  readonly snapshotCreateTime?: typeof Schema_Number.Type;
  readonly status?: SnapshotStatus;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
};

export const GraphSnapshotSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern_6),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern_7,
    ),
    arn: Schema_String,
    sourceGraphId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    snapshotCreateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(SnapshotStatus)),
    kmsKeyIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "GraphSnapshotSummary" }),
);

export type GraphSnapshotSummary = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly sourceGraphId?: typeof Schema_String.Type;
  readonly snapshotCreateTime?: typeof Schema_Number.Type;
  readonly status?: SnapshotStatus;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
};

export const CreatePrivateGraphEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      vpcId: Schema_String.check(schemaPattern_8),
      subnetIds: Schema_Array(Schema_String.check(schemaPattern_9)).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(6),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
      status: PrivateGraphEndpointStatus,
      vpcEndpointId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
    }),
  );

export type CreatePrivateGraphEndpointResponseContent = {
  readonly vpcId: typeof Schema_String.Type;
  readonly subnetIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly status: PrivateGraphEndpointStatus;
  readonly vpcEndpointId?: typeof Schema_String.Type;
};

export const DeletePrivateGraphEndpointResponseContent =
  CreatePrivateGraphEndpointResponseContent;

export type DeletePrivateGraphEndpointResponseContent = {
  readonly vpcId: typeof Schema_String.Type;
  readonly subnetIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly status: PrivateGraphEndpointStatus;
  readonly vpcEndpointId?: typeof Schema_String.Type;
};

export const GetPrivateGraphEndpointResponseContent =
  CreatePrivateGraphEndpointResponseContent;

export type GetPrivateGraphEndpointResponseContent = {
  readonly vpcId: typeof Schema_String.Type;
  readonly subnetIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly status: PrivateGraphEndpointStatus;
  readonly vpcEndpointId?: typeof Schema_String.Type;
};

export const PrivateGraphEndpointSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      vpcId: Schema_String.check(schemaPattern_8),
      subnetIds: Schema_Array(Schema_String.check(schemaPattern_9)).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(6),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
      status: PrivateGraphEndpointStatus,
      vpcEndpointId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
    }).annotate({ identifier: "PrivateGraphEndpointSummary" }),
);

export type PrivateGraphEndpointSummary = {
  readonly vpcId: typeof Schema_String.Type;
  readonly subnetIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly status: PrivateGraphEndpointStatus;
  readonly vpcEndpointId?: typeof Schema_String.Type;
};

export const ExecuteQueryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    graphIdentifier: Schema_String.check(schemaPattern_2),
    query: Schema_String,
    language: QueryLanguage,
    parameters: Schema_optionalKey(optionalRestJsonMember(DocumentValuedMap)),
    planCache: Schema_optionalKey(optionalRestJsonMember(PlanCacheType)),
    explain: Schema_optionalKey(optionalRestJsonMember(ExplainMode)),
    queryTimeoutMilliseconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ExecuteQueryInput = {
  readonly graphIdentifier: typeof Schema_String.Type;
  readonly query: typeof Schema_String.Type;
  readonly language: QueryLanguage;
  readonly parameters?: DocumentValuedMap;
  readonly planCache?: PlanCacheType;
  readonly explain?: ExplainMode;
  readonly queryTimeoutMilliseconds?: typeof Schema_Number.Type;
};

export const UnprocessableException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: UnprocessableExceptionReason,
  }),
);

export type UnprocessableException = {
  readonly message: typeof Schema_String.Type;
  readonly reason: UnprocessableExceptionReason;
};

export const GetGraphSummaryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    graphIdentifier: Schema_String.check(schemaPattern_2),
    mode: Schema_optionalKey(optionalRestJsonMember(GraphSummaryMode)),
  }),
);

export type GetGraphSummaryInput = {
  readonly graphIdentifier: typeof Schema_String.Type;
  readonly mode?: GraphSummaryMode;
};

export const GetQueryResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    queryString: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    waited: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    elapsed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(QueryState)),
  }),
);

export type GetQueryResponseContent = {
  readonly id?: typeof Schema_String.Type;
  readonly queryString?: typeof Schema_String.Type;
  readonly waited?: typeof Schema_Number.Type;
  readonly elapsed?: typeof Schema_Number.Type;
  readonly state?: QueryState;
};

export const QuerySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    queryString: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    waited: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    elapsed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(QueryState)),
  }).annotate({ identifier: "QuerySummary" }),
);

export type QuerySummary = {
  readonly id?: typeof Schema_String.Type;
  readonly queryString?: typeof Schema_String.Type;
  readonly waited?: typeof Schema_Number.Type;
  readonly elapsed?: typeof Schema_Number.Type;
  readonly state?: QueryState;
};

export const ListQueriesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    graphIdentifier: Schema_String.check(schemaPattern_2),
    maxResults: Schema_Number.check(Schema_isFinite()),
    state: Schema_optionalKey(optionalRestJsonMember(QueryStateInput)),
  }),
);

export type ListQueriesInput = {
  readonly graphIdentifier: typeof Schema_String.Type;
  readonly maxResults: typeof Schema_Number.Type;
  readonly state?: QueryStateInput;
};

export const ImportOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        neptune: NeptuneImportOptions,
      }).annotate({ title: "neptune" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ImportOptions" }),
);

export type ImportOptions = {
  readonly neptune: NeptuneImportOptions;
};

export const GraphDataSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    numNodes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numEdges: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numNodeLabels: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numEdgeLabels: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nodeLabels: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    edgeLabels: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    numNodeProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numEdgeProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nodeProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LongValuedMap)),
    ),
    edgeProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LongValuedMap)),
    ),
    totalNodePropertyValues: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalEdgePropertyValues: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nodeStructures: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(NodeStructure)),
    ),
    edgeStructures: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EdgeStructure)),
    ),
  }).annotate({ identifier: "GraphDataSummary" }),
);

export type GraphDataSummary = {
  readonly numNodes?: typeof Schema_Number.Type;
  readonly numEdges?: typeof Schema_Number.Type;
  readonly numNodeLabels?: typeof Schema_Number.Type;
  readonly numEdgeLabels?: typeof Schema_Number.Type;
  readonly nodeLabels?: ReadonlyArray<typeof Schema_String.Type>;
  readonly edgeLabels?: ReadonlyArray<typeof Schema_String.Type>;
  readonly numNodeProperties?: typeof Schema_Number.Type;
  readonly numEdgeProperties?: typeof Schema_Number.Type;
  readonly nodeProperties?: ReadonlyArray<LongValuedMap>;
  readonly edgeProperties?: ReadonlyArray<LongValuedMap>;
  readonly totalNodePropertyValues?: typeof Schema_Number.Type;
  readonly totalEdgePropertyValues?: typeof Schema_Number.Type;
  readonly nodeStructures?: ReadonlyArray<NodeStructure>;
  readonly edgeStructures?: ReadonlyArray<EdgeStructure>;
};

export const ExportFilterPropertyMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ExportFilterPropertyAttributes).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_14,
      ),
    ).annotate({
      identifier: "ExportFilterPropertyMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ExportFilterPropertyMap = Readonly<
  Record<typeof Schema_String.Type, ExportFilterPropertyAttributes>
>;

export const ListExportTasksResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tasks: Schema_Array(ExportTaskSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8192),
          ),
        ),
      ),
    }),
);

export type ListExportTasksResponseContent = {
  readonly tasks: ReadonlyArray<ExportTaskSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListImportTasksResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tasks: Schema_Array(ImportTaskSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8192),
          ),
        ),
      ),
    }),
);

export type ListImportTasksResponseContent = {
  readonly tasks: ReadonlyArray<ImportTaskSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListGraphsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    graphs: Schema_Array(GraphSummary),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
        ),
      ),
    ),
  }),
);

export type ListGraphsResponseContent = {
  readonly graphs: ReadonlyArray<GraphSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListGraphSnapshotsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      graphSnapshots: Schema_Array(GraphSnapshotSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8192),
          ),
        ),
      ),
    }),
  );

export type ListGraphSnapshotsResponseContent = {
  readonly graphSnapshots: ReadonlyArray<GraphSnapshotSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPrivateGraphEndpointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      privateGraphEndpoints: Schema_Array(PrivateGraphEndpointSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8192),
          ),
        ),
      ),
    }),
  );

export type ListPrivateGraphEndpointsResponseContent = {
  readonly privateGraphEndpoints: ReadonlyArray<PrivateGraphEndpointSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListQueriesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    queries: Schema_Array(QuerySummary),
  }),
);

export type ListQueriesResponseContent = {
  readonly queries: ReadonlyArray<QuerySummary>;
};

export const CreateGraphUsingImportTaskInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      graphName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_5,
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      publicConnectivity: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      kmsKeyIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_4,
          ),
        ),
      ),
      vectorSearchConfiguration: Schema_optionalKey(
        optionalRestJsonMember(VectorSearchConfiguration),
      ),
      replicaCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(2).annotate({
              expected: "a value less than or equal to 2",
            }),
          ),
        ),
      ),
      deletionProtection: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      importOptions: Schema_optionalKey(optionalRestJsonMember(ImportOptions)),
      maxProvisionedMemory: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(16).annotate({
              expected: "a value greater than or equal to 16",
            }),
            Schema_isLessThanOrEqualTo(24576).annotate({
              expected: "a value less than or equal to 24576",
            }),
          ),
        ),
      ),
      minProvisionedMemory: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(16).annotate({
              expected: "a value greater than or equal to 16",
            }),
            Schema_isLessThanOrEqualTo(24576).annotate({
              expected: "a value less than or equal to 24576",
            }),
          ),
        ),
      ),
      failOnError: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      source: Schema_String,
      format: Schema_optionalKey(optionalRestJsonMember(Format)),
      parquetType: Schema_optionalKey(optionalRestJsonMember(ParquetType)),
      blankNodeHandling: Schema_optionalKey(
        optionalRestJsonMember(BlankNodeHandling),
      ),
      roleArn: Schema_String.check(schemaPattern_3),
    }),
);

export type CreateGraphUsingImportTaskInput = {
  readonly graphName: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly publicConnectivity?: typeof Schema_Boolean.Type;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
  readonly vectorSearchConfiguration?: VectorSearchConfiguration;
  readonly replicaCount?: typeof Schema_Number.Type;
  readonly deletionProtection?: typeof Schema_Boolean.Type;
  readonly importOptions?: ImportOptions;
  readonly maxProvisionedMemory?: typeof Schema_Number.Type;
  readonly minProvisionedMemory?: typeof Schema_Number.Type;
  readonly failOnError?: typeof Schema_Boolean.Type;
  readonly source: typeof Schema_String.Type;
  readonly format?: Format;
  readonly parquetType?: ParquetType;
  readonly blankNodeHandling?: BlankNodeHandling;
  readonly roleArn: typeof Schema_String.Type;
};

export const CreateGraphUsingImportTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      graphId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      taskId: Schema_String.check(schemaPattern),
      source: Schema_String,
      format: Schema_optionalKey(optionalRestJsonMember(Format)),
      parquetType: Schema_optionalKey(optionalRestJsonMember(ParquetType)),
      roleArn: Schema_String.check(schemaPattern_3),
      status: ImportTaskStatus,
      importOptions: Schema_optionalKey(optionalRestJsonMember(ImportOptions)),
    }),
  );

export type CreateGraphUsingImportTaskResponseContent = {
  readonly graphId?: typeof Schema_String.Type;
  readonly taskId: typeof Schema_String.Type;
  readonly source: typeof Schema_String.Type;
  readonly format?: Format;
  readonly parquetType?: ParquetType;
  readonly roleArn: typeof Schema_String.Type;
  readonly status: ImportTaskStatus;
  readonly importOptions?: ImportOptions;
};

export const GetImportTaskResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      graphId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      taskId: Schema_String.check(schemaPattern),
      source: Schema_String,
      format: Schema_optionalKey(optionalRestJsonMember(Format)),
      parquetType: Schema_optionalKey(optionalRestJsonMember(ParquetType)),
      roleArn: Schema_String.check(schemaPattern_3),
      status: ImportTaskStatus,
      importOptions: Schema_optionalKey(optionalRestJsonMember(ImportOptions)),
      importTaskDetails: Schema_optionalKey(
        optionalRestJsonMember(ImportTaskDetails),
      ),
      attemptNumber: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetImportTaskResponseContent = {
  readonly graphId?: typeof Schema_String.Type;
  readonly taskId: typeof Schema_String.Type;
  readonly source: typeof Schema_String.Type;
  readonly format?: Format;
  readonly parquetType?: ParquetType;
  readonly roleArn: typeof Schema_String.Type;
  readonly status: ImportTaskStatus;
  readonly importOptions?: ImportOptions;
  readonly importTaskDetails?: ImportTaskDetails;
  readonly attemptNumber?: typeof Schema_Number.Type;
  readonly statusReason?: typeof Schema_String.Type;
};

export const StartImportTaskInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    importOptions: Schema_optionalKey(optionalRestJsonMember(ImportOptions)),
    failOnError: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    source: Schema_String,
    format: Schema_optionalKey(optionalRestJsonMember(Format)),
    parquetType: Schema_optionalKey(optionalRestJsonMember(ParquetType)),
    blankNodeHandling: Schema_optionalKey(
      optionalRestJsonMember(BlankNodeHandling),
    ),
    graphIdentifier: Schema_String.check(schemaPattern_2),
    roleArn: Schema_String.check(schemaPattern_3),
  }),
);

export type StartImportTaskInput = {
  readonly importOptions?: ImportOptions;
  readonly failOnError?: typeof Schema_Boolean.Type;
  readonly source: typeof Schema_String.Type;
  readonly format?: Format;
  readonly parquetType?: ParquetType;
  readonly blankNodeHandling?: BlankNodeHandling;
  readonly graphIdentifier: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
};

export const StartImportTaskResponseContent =
  CreateGraphUsingImportTaskResponseContent;

export type StartImportTaskResponseContent = {
  readonly graphId?: typeof Schema_String.Type;
  readonly taskId: typeof Schema_String.Type;
  readonly source: typeof Schema_String.Type;
  readonly format?: Format;
  readonly parquetType?: ParquetType;
  readonly roleArn: typeof Schema_String.Type;
  readonly status: ImportTaskStatus;
  readonly importOptions?: ImportOptions;
};

export const GetGraphSummaryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      lastStatisticsComputationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      graphSummary: Schema_optionalKey(
        optionalRestJsonMember(GraphDataSummary),
      ),
    }),
);

export type GetGraphSummaryResponseContent = {
  readonly version?: typeof Schema_String.Type;
  readonly lastStatisticsComputationTime?: typeof Schema_String.Type;
  readonly graphSummary?: GraphDataSummary;
};

export const ExportFilterElement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    properties: Schema_optionalKey(
      optionalRestJsonMember(ExportFilterPropertyMap),
    ),
  }).annotate({ identifier: "ExportFilterElement" }),
);

export type ExportFilterElement = {
  readonly properties?: ExportFilterPropertyMap;
};

export const ExportFilterPerLabelMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ExportFilterElement).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "ExportFilterPerLabelMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ExportFilterPerLabelMap = Readonly<
  Record<typeof Schema_String.Type, ExportFilterElement>
>;

export const ExportFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vertexFilter: Schema_optionalKey(
      optionalRestJsonMember(ExportFilterPerLabelMap),
    ),
    edgeFilter: Schema_optionalKey(
      optionalRestJsonMember(ExportFilterPerLabelMap),
    ),
  }).annotate({ identifier: "ExportFilter" }),
);

export type ExportFilter = {
  readonly vertexFilter?: ExportFilterPerLabelMap;
  readonly edgeFilter?: ExportFilterPerLabelMap;
};

export const GetExportTaskResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      graphId: Schema_String.check(schemaPattern_2),
      roleArn: Schema_String.check(schemaPattern_3),
      taskId: Schema_String.check(schemaPattern),
      status: ExportTaskStatus,
      format: ExportFormat,
      destination: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
      ),
      kmsKeyIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      parquetType: Schema_optionalKey(optionalRestJsonMember(ParquetType)),
      statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      exportTaskDetails: Schema_optionalKey(
        optionalRestJsonMember(ExportTaskDetails),
      ),
      exportFilter: Schema_optionalKey(optionalRestJsonMember(ExportFilter)),
    }),
);

export type GetExportTaskResponseContent = {
  readonly graphId: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly taskId: typeof Schema_String.Type;
  readonly status: ExportTaskStatus;
  readonly format: ExportFormat;
  readonly destination: typeof Schema_String.Type;
  readonly kmsKeyIdentifier: typeof Schema_String.Type;
  readonly parquetType?: ParquetType;
  readonly statusReason?: typeof Schema_String.Type;
  readonly exportTaskDetails?: ExportTaskDetails;
  readonly exportFilter?: ExportFilter;
};

export const StartExportTaskInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    graphIdentifier: Schema_String.check(schemaPattern_2),
    roleArn: Schema_String.check(schemaPattern_3),
    format: ExportFormat,
    destination: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    kmsKeyIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_4,
    ),
    parquetType: Schema_optionalKey(optionalRestJsonMember(ParquetType)),
    exportFilter: Schema_optionalKey(optionalRestJsonMember(ExportFilter)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type StartExportTaskInput = {
  readonly graphIdentifier: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly format: ExportFormat;
  readonly destination: typeof Schema_String.Type;
  readonly kmsKeyIdentifier: typeof Schema_String.Type;
  readonly parquetType?: ParquetType;
  readonly exportFilter?: ExportFilter;
  readonly tags?: TagMap;
};

export const StartExportTaskResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      graphId: Schema_String.check(schemaPattern_2),
      roleArn: Schema_String.check(schemaPattern_3),
      taskId: Schema_String.check(schemaPattern),
      status: ExportTaskStatus,
      format: ExportFormat,
      destination: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
      ),
      kmsKeyIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      parquetType: Schema_optionalKey(optionalRestJsonMember(ParquetType)),
      statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      exportFilter: Schema_optionalKey(optionalRestJsonMember(ExportFilter)),
    }),
);

export type StartExportTaskResponseContent = {
  readonly graphId: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly taskId: typeof Schema_String.Type;
  readonly status: ExportTaskStatus;
  readonly format: ExportFormat;
  readonly destination: typeof Schema_String.Type;
  readonly kmsKeyIdentifier: typeof Schema_String.Type;
  readonly parquetType?: ParquetType;
  readonly statusReason?: typeof Schema_String.Type;
  readonly exportFilter?: ExportFilter;
};
