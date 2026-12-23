// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  type Codec,
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  isUnique,
  Json,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Uint8Array as Schema_Uint8Array,
  Struct,
  suspend,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^t-[a-z0-9]{10}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^g-[a-z0-9]{10}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:iam::\\d{12}:(role|role\\/service-role)(\\/[\\w+=,.@-]+)+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:kms:[a-zA-Z0-9-]*:[0-9]{12}:key\\/[a-zA-Z0-9-]{36}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?!g-)[a-z][a-z0-9]*(-[a-z0-9]+)*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^gs-[a-z0-9]{10}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?!gs-)[a-z][a-z0-9]*(-[a-z0-9]+)*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpc-[a-z0-9]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^subnet-[a-z0-9]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sg-[a-z0-9]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpce-[0-9a-f]{17}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:.+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(Any|Byte|Short|Int|Long|Float|Double|String|Bool|Boolean|Float\\[\\]|Double\\[\\])$",
      "u",
    ),
  ),
);

export const CancelExportTaskInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    taskIdentifier: Schema_String.check(schemaPattern),
  }),
);

export type CancelExportTaskInput = {
  readonly taskIdentifier: typeof Schema_String.Type;
};

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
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
    Struct({
      message: Schema_String,
      resourceId: optionalKey(optionalRestJsonMember(Schema_String)),
      resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
      serviceCode: optionalKey(optionalRestJsonMember(Schema_String)),
      quotaCode: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      graphIdentifier: Schema_String.check(schemaPattern_2),
      vpcId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
      subnetIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_9)).check(
            isMinLength(1),
            isMaxLength(6),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      vpcSecurityGroupIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_10)).check(
            isMinLength(1),
            isMaxLength(10),
            isUnique().annotate({ expected: "an array with unique items" }),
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
  Struct({
    graphIdentifier: Schema_String.check(schemaPattern_2),
    skipSnapshot: Schema_Boolean,
  }),
);

export type DeleteGraphInput = {
  readonly graphIdentifier: typeof Schema_String.Type;
  readonly skipSnapshot: typeof Schema_Boolean.Type;
};

export const DeleteGraphSnapshotInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    snapshotIdentifier: Schema_String.check(schemaPattern_6),
  }),
);

export type DeleteGraphSnapshotInput = {
  readonly snapshotIdentifier: typeof Schema_String.Type;
};

export const DeletePrivateGraphEndpointInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      graphIdentifier: Schema_String.check(schemaPattern_2),
      vpcId: Schema_String.check(schemaPattern_8),
    }),
);

export type DeletePrivateGraphEndpointInput = {
  readonly graphIdentifier: typeof Schema_String.Type;
  readonly vpcId: typeof Schema_String.Type;
};

export const ExecuteQueryOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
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
  Struct({
    graphIdentifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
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
  Struct({
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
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
    Struct({
      graphIdentifier: Schema_String.check(schemaPattern_2),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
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
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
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
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_12,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_13,
      ),
    ).check(isMinLength(0), isMaxLength(50)),
  }),
);

export type UntagResourceInput = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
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
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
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
  Struct({
    dimension: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(65536).annotate({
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
  Schema_Record(Schema_String, Json.annotate({ expected: "JSON value" })).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "DocumentValuedMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DocumentValuedMap = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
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
  Struct({
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    timeElapsedSeconds: Schema_Number.check(Schema_isFinite()),
    progressPercentage: Schema_Number.check(Schema_isFinite()),
    numVerticesWritten: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numEdgesWritten: optionalKey(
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
  Struct({
    status: Schema_String,
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    timeElapsedSeconds: Schema_Number.check(Schema_isFinite()),
    progressPercentage: Schema_Number.check(Schema_isFinite()),
    errorCount: Schema_Number.check(Schema_isFinite()),
    errorDetails: optionalKey(optionalRestJsonMember(Schema_String)),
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

export const ProvisionedGraphConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      memory: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(24576).annotate({
          expected: "a value less than or equal to 24576",
        }),
      ),
    }).annotate({ identifier: "ProvisionedGraphConfiguration" }),
);

export type ProvisionedGraphConfiguration = {
  readonly memory: typeof Schema_Number.Type;
};

export const GraphSessionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    minMemory: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(4).annotate({
            expected: "a value greater than or equal to 4",
          }),
          isLessThanOrEqualTo(8).annotate({
            expected: "a value less than or equal to 8",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "GraphSessionConfiguration" }),
);

export type GraphSessionConfiguration = {
  readonly minMemory?: typeof Schema_Number.Type;
};

export const NeptuneImportOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3ExportPath: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    s3ExportKmsKeyId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
    ),
    preserveDefaultVertexLabels: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    preserveEdgeIds: optionalKey(optionalRestJsonMember(Schema_Boolean)),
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
    isPropertyNames(Schema_String).annotate({
      identifier: "LongValuedMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LongValuedMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Number.Type>
>;

export const NodeStructure = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    count: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nodeProperties: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    distinctOutgoingEdgeLabels: optionalKey(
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
  Struct({
    count: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    edgeProperties: optionalKey(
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
    Struct({
      outputType: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
      ),
      sourcePropertyName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      multiValueHandling: optionalKey(
        optionalRestJsonMember(
          suspend(
            (): Codec<MultiValueHandlingType> => MultiValueHandlingType,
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

export const MultiValueHandlingType: Codec<MultiValueHandlingType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "MultiValueHandlingType" }),
  );

export type MultiValueHandlingType = typeof Schema_String.Type;

export const CancelExportTaskResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      graphId: Schema_String.check(schemaPattern_2),
      roleArn: Schema_String.check(schemaPattern_3),
      taskId: Schema_String.check(schemaPattern),
      status: ExportTaskStatus,
      format: ExportFormat,
      destination: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      kmsKeyIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      parquetType: optionalKey(optionalRestJsonMember(ParquetType)),
      statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    graphId: Schema_String.check(schemaPattern_2),
    roleArn: Schema_String.check(schemaPattern_3),
    taskId: Schema_String.check(schemaPattern),
    status: ExportTaskStatus,
    format: ExportFormat,
    destination: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    kmsKeyIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_4,
    ),
    parquetType: optionalKey(optionalRestJsonMember(ParquetType)),
    statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    message: Schema_String,
    reason: optionalKey(optionalRestJsonMember(ConflictExceptionReason)),
  }),
);

export type ConflictException = {
  readonly message: typeof Schema_String.Type;
  readonly reason?: ConflictExceptionReason;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: optionalKey(optionalRestJsonMember(ValidationExceptionReason)),
  }),
);

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
  readonly reason?: ValidationExceptionReason;
};

export const CancelImportTaskResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      graphId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      taskId: Schema_String.check(schemaPattern),
      source: Schema_String,
      format: optionalKey(optionalRestJsonMember(Format)),
      parquetType: optionalKey(optionalRestJsonMember(ParquetType)),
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
  Struct({
    graphId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    taskId: Schema_String.check(schemaPattern),
    source: Schema_String,
    format: optionalKey(optionalRestJsonMember(Format)),
    parquetType: optionalKey(optionalRestJsonMember(ParquetType)),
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
  Struct({
    graphIdentifier: Schema_String.check(schemaPattern_2),
    snapshotName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(63),
      schemaPattern_7,
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateGraphSnapshotInput = {
  readonly graphIdentifier: typeof Schema_String.Type;
  readonly snapshotName: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: TagMap;
};

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_12,
    ),
    tags: TagMap,
  }),
);

export type TagResourceInput = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: TagMap;
};

export const CreateGraphSnapshotResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(schemaPattern_6),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern_7,
      ),
      arn: Schema_String,
      sourceGraphId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      snapshotCreateTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(SnapshotStatus)),
      kmsKeyIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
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
  Struct({
    id: Schema_String.check(schemaPattern_6),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(63),
      schemaPattern_7,
    ),
    arn: Schema_String,
    sourceGraphId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    snapshotCreateTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(SnapshotStatus)),
    kmsKeyIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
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
    Struct({
      vpcId: Schema_String.check(schemaPattern_8),
      subnetIds: Schema_Array(Schema_String.check(schemaPattern_9)).check(
        isMinLength(1),
        isMaxLength(6),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
      status: PrivateGraphEndpointStatus,
      vpcEndpointId: optionalKey(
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
    Struct({
      vpcId: Schema_String.check(schemaPattern_8),
      subnetIds: Schema_Array(Schema_String.check(schemaPattern_9)).check(
        isMinLength(1),
        isMaxLength(6),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
      status: PrivateGraphEndpointStatus,
      vpcEndpointId: optionalKey(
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
  Struct({
    graphIdentifier: Schema_String.check(schemaPattern_2),
    query: Schema_String,
    language: QueryLanguage,
    parameters: optionalKey(optionalRestJsonMember(DocumentValuedMap)),
    planCache: optionalKey(optionalRestJsonMember(PlanCacheType)),
    explain: optionalKey(optionalRestJsonMember(ExplainMode)),
    queryTimeoutMilliseconds: optionalKey(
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
  Struct({
    message: Schema_String,
    reason: UnprocessableExceptionReason,
  }),
);

export type UnprocessableException = {
  readonly message: typeof Schema_String.Type;
  readonly reason: UnprocessableExceptionReason;
};

export const GetGraphSummaryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    graphIdentifier: Schema_String.check(schemaPattern_2),
    mode: optionalKey(optionalRestJsonMember(GraphSummaryMode)),
  }),
);

export type GetGraphSummaryInput = {
  readonly graphIdentifier: typeof Schema_String.Type;
  readonly mode?: GraphSummaryMode;
};

export const GetQueryResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    queryString: optionalKey(optionalRestJsonMember(Schema_String)),
    waited: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    elapsed: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    state: optionalKey(optionalRestJsonMember(QueryState)),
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
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    queryString: optionalKey(optionalRestJsonMember(Schema_String)),
    waited: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    elapsed: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    state: optionalKey(optionalRestJsonMember(QueryState)),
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
  Struct({
    graphIdentifier: Schema_String.check(schemaPattern_2),
    maxResults: Schema_Number.check(Schema_isFinite()),
    state: optionalKey(optionalRestJsonMember(QueryStateInput)),
  }),
);

export type ListQueriesInput = {
  readonly graphIdentifier: typeof Schema_String.Type;
  readonly maxResults: typeof Schema_Number.Type;
  readonly state?: QueryStateInput;
};

export const ComputeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        provisionedGraph: ProvisionedGraphConfiguration,
      }).annotate({ title: "provisionedGraph" }),
      Struct({
        graphSession: GraphSessionConfiguration,
      }).annotate({ title: "graphSession" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ComputeConfiguration" }),
);

export type ComputeConfiguration =
  | {
      readonly provisionedGraph: ProvisionedGraphConfiguration;
    }
  | {
      readonly graphSession: GraphSessionConfiguration;
    };

export const ImportOptions = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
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
  Struct({
    numNodes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numEdges: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numNodeLabels: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numEdgeLabels: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nodeLabels: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    edgeLabels: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    numNodeProperties: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numEdgeProperties: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nodeProperties: optionalKey(
      optionalRestJsonMember(Schema_Array(LongValuedMap)),
    ),
    edgeProperties: optionalKey(
      optionalRestJsonMember(Schema_Array(LongValuedMap)),
    ),
    totalNodePropertyValues: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalEdgePropertyValues: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nodeStructures: optionalKey(
      optionalRestJsonMember(Schema_Array(NodeStructure)),
    ),
    edgeStructures: optionalKey(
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
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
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
    Struct({
      tasks: Schema_Array(ExportTaskSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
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
    Struct({
      tasks: Schema_Array(ImportTaskSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
);

export type ListImportTasksResponseContent = {
  readonly tasks: ReadonlyArray<ImportTaskSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListGraphSnapshotsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      graphSnapshots: Schema_Array(GraphSnapshotSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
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
    Struct({
      privateGraphEndpoints: Schema_Array(PrivateGraphEndpointSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
  );

export type ListPrivateGraphEndpointsResponseContent = {
  readonly privateGraphEndpoints: ReadonlyArray<PrivateGraphEndpointSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListQueriesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    queries: Schema_Array(QuerySummary),
  }),
);

export type ListQueriesResponseContent = {
  readonly queries: ReadonlyArray<QuerySummary>;
};

export const CreateGraphInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    graphName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(63),
      schemaPattern_5,
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    publicConnectivity: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    kmsKeyIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_4,
        ),
      ),
    ),
    vectorSearchConfiguration: optionalKey(
      optionalRestJsonMember(VectorSearchConfiguration),
    ),
    replicaCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2).annotate({
            expected: "a value less than or equal to 2",
          }),
        ),
      ),
    ),
    deletionProtection: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    provisionedMemory: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(24576).annotate({
            expected: "a value less than or equal to 24576",
          }),
        ),
      ),
    ),
    computeConfiguration: optionalKey(
      optionalRestJsonMember(ComputeConfiguration),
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
  readonly provisionedMemory?: typeof Schema_Number.Type;
  readonly computeConfiguration?: ComputeConfiguration;
};

export const CreateGraphResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern_2),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(63),
      schemaPattern_5,
    ),
    arn: Schema_String,
    status: optionalKey(optionalRestJsonMember(GraphStatus)),
    statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
    createTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    provisionedMemory: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(24576).annotate({
            expected: "a value less than or equal to 24576",
          }),
        ),
      ),
    ),
    computeConfiguration: optionalKey(
      optionalRestJsonMember(ComputeConfiguration),
    ),
    endpoint: optionalKey(optionalRestJsonMember(Schema_String)),
    publicConnectivity: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    vectorSearchConfiguration: optionalKey(
      optionalRestJsonMember(VectorSearchConfiguration),
    ),
    replicaCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2).annotate({
            expected: "a value less than or equal to 2",
          }),
        ),
      ),
    ),
    kmsKeyIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_4,
        ),
      ),
    ),
    sourceSnapshotId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    deletionProtection: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    buildNumber: optionalKey(optionalRestJsonMember(Schema_String)),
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
  readonly computeConfiguration?: ComputeConfiguration;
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
  readonly computeConfiguration?: ComputeConfiguration;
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
  readonly computeConfiguration?: ComputeConfiguration;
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
  readonly computeConfiguration?: ComputeConfiguration;
  readonly endpoint?: typeof Schema_String.Type;
  readonly publicConnectivity?: typeof Schema_Boolean.Type;
  readonly vectorSearchConfiguration?: VectorSearchConfiguration;
  readonly replicaCount?: typeof Schema_Number.Type;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
  readonly sourceSnapshotId?: typeof Schema_String.Type;
  readonly deletionProtection?: typeof Schema_Boolean.Type;
  readonly buildNumber?: typeof Schema_String.Type;
};

export const RestoreGraphFromSnapshotInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      snapshotIdentifier: Schema_String.check(schemaPattern_6),
      graphName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern_5,
      ),
      provisionedMemory: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(24576).annotate({
              expected: "a value less than or equal to 24576",
            }),
          ),
        ),
      ),
      computeConfiguration: optionalKey(
        optionalRestJsonMember(ComputeConfiguration),
      ),
      deletionProtection: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      replicaCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(2).annotate({
              expected: "a value less than or equal to 2",
            }),
          ),
        ),
      ),
      publicConnectivity: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
);

export type RestoreGraphFromSnapshotInput = {
  readonly snapshotIdentifier: typeof Schema_String.Type;
  readonly graphName: typeof Schema_String.Type;
  readonly provisionedMemory?: typeof Schema_Number.Type;
  readonly computeConfiguration?: ComputeConfiguration;
  readonly deletionProtection?: typeof Schema_Boolean.Type;
  readonly tags?: TagMap;
  readonly replicaCount?: typeof Schema_Number.Type;
  readonly publicConnectivity?: typeof Schema_Boolean.Type;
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
  readonly computeConfiguration?: ComputeConfiguration;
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
  readonly computeConfiguration?: ComputeConfiguration;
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
  readonly computeConfiguration?: ComputeConfiguration;
  readonly endpoint?: typeof Schema_String.Type;
  readonly publicConnectivity?: typeof Schema_Boolean.Type;
  readonly vectorSearchConfiguration?: VectorSearchConfiguration;
  readonly replicaCount?: typeof Schema_Number.Type;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
  readonly sourceSnapshotId?: typeof Schema_String.Type;
  readonly deletionProtection?: typeof Schema_Boolean.Type;
  readonly buildNumber?: typeof Schema_String.Type;
};

export const UpdateGraphInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    graphIdentifier: Schema_String.check(schemaPattern_2),
    publicConnectivity: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    provisionedMemory: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(24576).annotate({
            expected: "a value less than or equal to 24576",
          }),
        ),
      ),
    ),
    computeConfiguration: optionalKey(
      optionalRestJsonMember(ComputeConfiguration),
    ),
    deletionProtection: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type UpdateGraphInput = {
  readonly graphIdentifier: typeof Schema_String.Type;
  readonly publicConnectivity?: typeof Schema_Boolean.Type;
  readonly provisionedMemory?: typeof Schema_Number.Type;
  readonly computeConfiguration?: ComputeConfiguration;
  readonly deletionProtection?: typeof Schema_Boolean.Type;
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
  readonly computeConfiguration?: ComputeConfiguration;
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
  Struct({
    id: Schema_String.check(schemaPattern_2),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(63),
      schemaPattern_5,
    ),
    arn: Schema_String,
    status: optionalKey(optionalRestJsonMember(GraphStatus)),
    provisionedMemory: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(24576).annotate({
            expected: "a value less than or equal to 24576",
          }),
        ),
      ),
    ),
    publicConnectivity: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    endpoint: optionalKey(optionalRestJsonMember(Schema_String)),
    replicaCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2).annotate({
            expected: "a value less than or equal to 2",
          }),
        ),
      ),
    ),
    kmsKeyIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
    deletionProtection: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    computeConfiguration: optionalKey(
      optionalRestJsonMember(ComputeConfiguration),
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
  readonly computeConfiguration?: ComputeConfiguration;
};

export const CreateGraphUsingImportTaskInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      graphName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern_5,
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      publicConnectivity: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      kmsKeyIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_4,
          ),
        ),
      ),
      vectorSearchConfiguration: optionalKey(
        optionalRestJsonMember(VectorSearchConfiguration),
      ),
      replicaCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(2).annotate({
              expected: "a value less than or equal to 2",
            }),
          ),
        ),
      ),
      deletionProtection: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      importOptions: optionalKey(optionalRestJsonMember(ImportOptions)),
      maxProvisionedMemory: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(24576).annotate({
              expected: "a value less than or equal to 24576",
            }),
          ),
        ),
      ),
      minProvisionedMemory: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(24576).annotate({
              expected: "a value less than or equal to 24576",
            }),
          ),
        ),
      ),
      failOnError: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      source: Schema_String,
      format: optionalKey(optionalRestJsonMember(Format)),
      parquetType: optionalKey(optionalRestJsonMember(ParquetType)),
      blankNodeHandling: optionalKey(optionalRestJsonMember(BlankNodeHandling)),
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
    Struct({
      graphId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      taskId: Schema_String.check(schemaPattern),
      source: Schema_String,
      format: optionalKey(optionalRestJsonMember(Format)),
      parquetType: optionalKey(optionalRestJsonMember(ParquetType)),
      roleArn: Schema_String.check(schemaPattern_3),
      status: ImportTaskStatus,
      importOptions: optionalKey(optionalRestJsonMember(ImportOptions)),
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
    Struct({
      graphId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      taskId: Schema_String.check(schemaPattern),
      source: Schema_String,
      format: optionalKey(optionalRestJsonMember(Format)),
      parquetType: optionalKey(optionalRestJsonMember(ParquetType)),
      roleArn: Schema_String.check(schemaPattern_3),
      status: ImportTaskStatus,
      importOptions: optionalKey(optionalRestJsonMember(ImportOptions)),
      importTaskDetails: optionalKey(optionalRestJsonMember(ImportTaskDetails)),
      attemptNumber: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    importOptions: optionalKey(optionalRestJsonMember(ImportOptions)),
    failOnError: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    source: Schema_String,
    format: optionalKey(optionalRestJsonMember(Format)),
    parquetType: optionalKey(optionalRestJsonMember(ParquetType)),
    blankNodeHandling: optionalKey(optionalRestJsonMember(BlankNodeHandling)),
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
    Struct({
      version: optionalKey(optionalRestJsonMember(Schema_String)),
      lastStatisticsComputationTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      graphSummary: optionalKey(optionalRestJsonMember(GraphDataSummary)),
    }),
);

export type GetGraphSummaryResponseContent = {
  readonly version?: typeof Schema_String.Type;
  readonly lastStatisticsComputationTime?: typeof Schema_String.Type;
  readonly graphSummary?: GraphDataSummary;
};

export const ExportFilterElement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    properties: optionalKey(optionalRestJsonMember(ExportFilterPropertyMap)),
  }).annotate({ identifier: "ExportFilterElement" }),
);

export type ExportFilterElement = {
  readonly properties?: ExportFilterPropertyMap;
};

export const ListGraphsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    graphs: Schema_Array(GraphSummary),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
  }),
);

export type ListGraphsResponseContent = {
  readonly graphs: ReadonlyArray<GraphSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ExportFilterPerLabelMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ExportFilterElement).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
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
  Struct({
    vertexFilter: optionalKey(optionalRestJsonMember(ExportFilterPerLabelMap)),
    edgeFilter: optionalKey(optionalRestJsonMember(ExportFilterPerLabelMap)),
  }).annotate({ identifier: "ExportFilter" }),
);

export type ExportFilter = {
  readonly vertexFilter?: ExportFilterPerLabelMap;
  readonly edgeFilter?: ExportFilterPerLabelMap;
};

export const GetExportTaskResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      graphId: Schema_String.check(schemaPattern_2),
      roleArn: Schema_String.check(schemaPattern_3),
      taskId: Schema_String.check(schemaPattern),
      status: ExportTaskStatus,
      format: ExportFormat,
      destination: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      kmsKeyIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      parquetType: optionalKey(optionalRestJsonMember(ParquetType)),
      statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
      exportTaskDetails: optionalKey(optionalRestJsonMember(ExportTaskDetails)),
      exportFilter: optionalKey(optionalRestJsonMember(ExportFilter)),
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
  Struct({
    graphIdentifier: Schema_String.check(schemaPattern_2),
    roleArn: Schema_String.check(schemaPattern_3),
    format: ExportFormat,
    destination: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    kmsKeyIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_4,
    ),
    parquetType: optionalKey(optionalRestJsonMember(ParquetType)),
    exportFilter: optionalKey(optionalRestJsonMember(ExportFilter)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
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
    Struct({
      graphId: Schema_String.check(schemaPattern_2),
      roleArn: Schema_String.check(schemaPattern_3),
      taskId: Schema_String.check(schemaPattern),
      status: ExportTaskStatus,
      format: ExportFormat,
      destination: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      kmsKeyIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      parquetType: optionalKey(optionalRestJsonMember(ParquetType)),
      statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
      exportFilter: optionalKey(optionalRestJsonMember(ExportFilter)),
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
