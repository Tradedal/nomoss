// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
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
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_$:.]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:codeguru-security:[\\S]+:[\\d]{12}:scans\\/[a-zA-Z0-9-_$:.]*$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:kms:[\\S]+:[\\d]{12}:key\\/(([a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})|(mrk-[0-9a-zA-Z]{32}))$",
      "u",
    ),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorCode: Schema_String,
    message: Schema_String,
    resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    error: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorCode: Schema_String,
    message: Schema_String,
    serviceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    quotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorCode: Schema_String,
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const CreateUploadUrlRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scanName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(140),
      schemaPattern_2,
    ),
  }),
);

export type CreateUploadUrlRequest = typeof CreateUploadUrlRequest.Type;

export const GetAccountConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () => Schema_Record(Schema_String, Schema_Never),
);

export type GetAccountConfigurationRequest =
  typeof GetAccountConfigurationRequest.Type;

export const GetMetricsSummaryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    date: Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
  }),
);

export type GetMetricsSummaryRequest = typeof GetMetricsSummaryRequest.Type;

export const GetScanRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scanName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(140),
      schemaPattern_2,
    ),
    runId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type GetScanRequest = typeof GetScanRequest.Type;

export const ListFindingsMetricsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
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
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    startDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type ListFindingsMetricsRequest = typeof ListFindingsMetricsRequest.Type;

export const ListScansRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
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

export type ListScansRequest = typeof ListScansRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
      schemaPattern_4,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
      schemaPattern_4,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const FindingIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scanName: Schema_String,
    findingId: Schema_String,
  }).annotate({ identifier: "FindingIdentifier" }),
);

export type FindingIdentifier = typeof FindingIdentifier.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const ResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        codeArtifactId: Schema_String.check(schemaPattern_3),
      }).annotate({ title: "codeArtifactId" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ResourceId" }),
);

export type ResourceId = typeof ResourceId.Type;

export const ScanType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScanType" }),
);

export type ScanType = typeof ScanType.Type;

export const AnalysisType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalysisType" }),
);

export type AnalysisType = typeof AnalysisType.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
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

export const ScanState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScanState" }),
);

export type ScanState = typeof ScanState.Type;

export const RequestHeaderMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String.check(Schema_isMinLength(1)))
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(
        Schema_String.check(Schema_isMinLength(1)),
      ).annotate({
        identifier: "RequestHeaderMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type RequestHeaderMap = typeof RequestHeaderMap.Type;

export const EncryptionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "EncryptionConfig" }),
);

export type EncryptionConfig = typeof EncryptionConfig.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    subResourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

export const Severity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Severity" }),
);

export type Severity = typeof Severity.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode = typeof ErrorCode.Type;

export const FindingMetricsValuePerSeverity = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      info: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      low: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      medium: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      high: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      critical: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "FindingMetricsValuePerSeverity" }),
);

export type FindingMetricsValuePerSeverity =
  typeof FindingMetricsValuePerSeverity.Type;

export const CategoryWithFindingNum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    categoryName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    findingNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "CategoryWithFindingNum" }),
);

export type CategoryWithFindingNum = typeof CategoryWithFindingNum.Type;

export const ScanNameWithFindingNum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scanName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    findingNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ScanNameWithFindingNum" }),
);

export type ScanNameWithFindingNum = typeof ScanNameWithFindingNum.Type;

export const Recommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    text: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    url: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Recommendation" }),
);

export type Recommendation = typeof Recommendation.Type;

export const SuggestedFix = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    code: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SuggestedFix" }),
);

export type SuggestedFix = typeof SuggestedFix.Type;

export const CodeLine = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    number: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    content: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CodeLine" }),
);

export type CodeLine = typeof CodeLine.Type;

export const BatchGetFindingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    findingIdentifiers: Schema_Array(FindingIdentifier).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(25),
    ),
  }),
);

export type BatchGetFindingsRequest = typeof BatchGetFindingsRequest.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorCode: Schema_String,
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CreateScanRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    resourceId: ResourceId,
    scanName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(140),
      schemaPattern_2,
    ),
    scanType: Schema_optionalKey(optionalRestJsonMember(ScanType)),
    analysisType: Schema_optionalKey(optionalRestJsonMember(AnalysisType)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateScanRequest = typeof CreateScanRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
      schemaPattern_4,
    ),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateScanResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scanName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(140),
      schemaPattern_2,
    ),
    runId: Schema_String.check(schemaPattern_3),
    resourceId: ResourceId,
    scanState: ScanState,
    scanNameArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type CreateScanResponseContent = typeof CreateScanResponseContent.Type;

export const GetScanResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scanName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(140),
      schemaPattern_2,
    ),
    runId: Schema_String.check(schemaPattern_3),
    scanState: ScanState,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    analysisType: AnalysisType,
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    numberOfRevisions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    scanNameArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_4,
        ),
      ),
    ),
    errorMessage: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
  }),
);

export type GetScanResponseContent = typeof GetScanResponseContent.Type;

export const ScanSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scanState: ScanState,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    scanName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(140),
      schemaPattern_2,
    ),
    runId: Schema_String.check(schemaPattern_3),
    scanNameArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "ScanSummary" }),
);

export type ScanSummary = typeof ScanSummary.Type;

export const CreateUploadUrlResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      s3Url: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
      ),
      requestHeaders: RequestHeaderMap,
      codeArtifactId: Schema_String.check(schemaPattern_3),
    }),
);

export type CreateUploadUrlResponseContent =
  typeof CreateUploadUrlResponseContent.Type;

export const GetAccountConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      encryptionConfig: EncryptionConfig,
    }),
  );

export type GetAccountConfigurationResponseContent =
  typeof GetAccountConfigurationResponseContent.Type;

export const UpdateAccountConfigurationRequest =
  GetAccountConfigurationResponseContent;

export type UpdateAccountConfigurationRequest =
  typeof UpdateAccountConfigurationRequest.Type;

export const UpdateAccountConfigurationResponseContent =
  GetAccountConfigurationResponseContent;

export type UpdateAccountConfigurationResponseContent =
  typeof UpdateAccountConfigurationResponseContent.Type;

export const GetFindingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scanName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(140),
      schemaPattern_2,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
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
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(Status)),
  }),
);

export type GetFindingsRequest = typeof GetFindingsRequest.Type;

export const BatchGetFindingsError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scanName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(140),
      schemaPattern_2,
    ),
    findingId: Schema_String,
    errorCode: ErrorCode,
    message: Schema_String,
  }).annotate({ identifier: "BatchGetFindingsError" }),
);

export type BatchGetFindingsError = typeof BatchGetFindingsError.Type;

export const AccountFindingsMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    date: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    newFindings: Schema_optionalKey(
      optionalRestJsonMember(FindingMetricsValuePerSeverity),
    ),
    closedFindings: Schema_optionalKey(
      optionalRestJsonMember(FindingMetricsValuePerSeverity),
    ),
    openFindings: Schema_optionalKey(
      optionalRestJsonMember(FindingMetricsValuePerSeverity),
    ),
    meanTimeToClose: Schema_optionalKey(
      optionalRestJsonMember(FindingMetricsValuePerSeverity),
    ),
  }).annotate({ identifier: "AccountFindingsMetric" }),
);

export type AccountFindingsMetric = typeof AccountFindingsMetric.Type;

export const MetricsSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    date: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    openFindings: Schema_optionalKey(
      optionalRestJsonMember(FindingMetricsValuePerSeverity),
    ),
    categoriesWithMostFindings: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CategoryWithFindingNum).check(Schema_isMaxLength(5)),
      ),
    ),
    scansWithMostOpenFindings: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ScanNameWithFindingNum).check(Schema_isMaxLength(3)),
      ),
    ),
    scansWithMostOpenCriticalFindings: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ScanNameWithFindingNum).check(Schema_isMaxLength(3)),
      ),
    ),
  }).annotate({ identifier: "MetricsSummary" }),
);

export type MetricsSummary = typeof MetricsSummary.Type;

export const Remediation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recommendation: Schema_optionalKey(optionalRestJsonMember(Recommendation)),
    suggestedFixes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SuggestedFix)),
    ),
  }).annotate({ identifier: "Remediation" }),
);

export type Remediation = typeof Remediation.Type;

export const FilePath = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    path: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    startLine: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    endLine: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    codeSnippet: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CodeLine)),
    ),
  }).annotate({ identifier: "FilePath" }),
);

export type FilePath = typeof FilePath.Type;

export const ListScansResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    summaries: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ScanSummary)),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type ListScansResponseContent = typeof ListScansResponseContent.Type;

export const ListFindingsMetricsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      findingsMetrics: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AccountFindingsMetric)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListFindingsMetricsResponseContent =
  typeof ListFindingsMetricsResponseContent.Type;

export const GetMetricsSummaryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      metricsSummary: Schema_optionalKey(
        optionalRestJsonMember(MetricsSummary),
      ),
    }),
  );

export type GetMetricsSummaryResponseContent =
  typeof GetMetricsSummaryResponseContent.Type;

export const Vulnerability = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    referenceUrls: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    relatedVulnerabilities: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    filePath: Schema_optionalKey(optionalRestJsonMember(FilePath)),
    itemCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "Vulnerability" }),
);

export type Vulnerability = typeof Vulnerability.Type;

export const Finding = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    generatorId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(Status)),
    resource: Schema_optionalKey(optionalRestJsonMember(Resource)),
    vulnerability: Schema_optionalKey(optionalRestJsonMember(Vulnerability)),
    severity: Schema_optionalKey(optionalRestJsonMember(Severity)),
    remediation: Schema_optionalKey(optionalRestJsonMember(Remediation)),
    title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    detectorTags: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    detectorId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    detectorName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ruleId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Finding" }),
);

export type Finding = typeof Finding.Type;

export const BatchGetFindingsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      findings: Schema_Array(Finding),
      failedFindings: Schema_Array(BatchGetFindingsError),
    }),
);

export type BatchGetFindingsResponseContent =
  typeof BatchGetFindingsResponseContent.Type;

export const GetFindingsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    findings: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Finding))),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type GetFindingsResponseContent = typeof GetFindingsResponseContent.Type;
