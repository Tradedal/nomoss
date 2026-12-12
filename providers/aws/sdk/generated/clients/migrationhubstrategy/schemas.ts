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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("[0-9a-zA-Z-]+", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*\\S.*", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("[0-9a-z-:]+", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("[0-9a-z]+[0-9a-z\\.\\-]*[0-9a-z]+", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("[a-zA-Z0-9_-]+", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-b]+", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})|([0-9a-fA-F]{4}\\\\.[0-9a-fA-F]{4}\\\\.[0-9a-fA-F]{4})$\u201D$",
      "u",
    ),
  ),
);

export const GetApplicationComponentDetailsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationComponentId: Schema_String.check(
        Schema_isMaxCodePoints(44),
        schemaPattern,
      ),
    }),
  );

export type GetApplicationComponentDetailsRequest =
  typeof GetApplicationComponentDetailsRequest.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = InternalServerException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = InternalServerException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const GetApplicationComponentStrategiesRequest =
  GetApplicationComponentDetailsRequest;

export type GetApplicationComponentStrategiesRequest =
  typeof GetApplicationComponentStrategiesRequest.Type;

export const GetAssessmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(52),
      schemaPattern_3,
    ),
  }),
);

export type GetAssessmentRequest = typeof GetAssessmentRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
      schemaPattern_2,
    ),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const GetImportFileTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
      schemaPattern_2,
    ),
  }),
);

export type GetImportFileTaskRequest = typeof GetImportFileTaskRequest.Type;

export const ValidationException = InternalServerException;

export type ValidationException = typeof ValidationException.Type;

export const GetLatestAssessmentIdRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ),
);

export type GetLatestAssessmentIdRequest =
  typeof GetLatestAssessmentIdRequest.Type;

export const GetLatestAssessmentIdResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(52),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type GetLatestAssessmentIdResponseContent =
  typeof GetLatestAssessmentIdResponseContent.Type;

export const DependencyException = InternalServerException;

export type DependencyException = typeof DependencyException.Type;

export const GetPortfolioPreferencesRequest = GetLatestAssessmentIdRequest;

export type GetPortfolioPreferencesRequest =
  typeof GetPortfolioPreferencesRequest.Type;

export const GetPortfolioSummaryRequest = GetLatestAssessmentIdRequest;

export type GetPortfolioSummaryRequest = typeof GetPortfolioSummaryRequest.Type;

export const GetRecommendationReportDetailsRequest = GetAssessmentRequest;

export type GetRecommendationReportDetailsRequest =
  typeof GetRecommendationReportDetailsRequest.Type;

export const GetServerDetailsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serverId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(27),
      schemaPattern_2,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type GetServerDetailsRequest = typeof GetServerDetailsRequest.Type;

export const GetServerStrategiesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serverId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(27),
      schemaPattern_2,
    ),
  }),
);

export type GetServerStrategiesRequest = typeof GetServerStrategiesRequest.Type;

export const ServiceLinkedRoleLockClientException = InternalServerException;

export type ServiceLinkedRoleLockClientException =
  typeof ServiceLinkedRoleLockClientException.Type;

export const ListCollectorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListCollectorsRequest = typeof ListCollectorsRequest.Type;

export const ListImportFileTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListImportFileTaskRequest = typeof ListImportFileTaskRequest.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const StartAssessmentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assessmentId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(52),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type StartAssessmentResponseContent =
  typeof StartAssessmentResponseContent.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const StartImportFileTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type StartImportFileTaskResponseContent =
  typeof StartImportFileTaskResponseContent.Type;

export const StartRecommendationReportGenerationResponseContent =
  GetLatestAssessmentIdResponseContent;

export type StartRecommendationReportGenerationResponseContent =
  typeof StartRecommendationReportGenerationResponseContent.Type;

export const StopAssessmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assessmentId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(52),
      schemaPattern_3,
    ),
  }),
);

export type StopAssessmentRequest = typeof StopAssessmentRequest.Type;

export const AssociatedApplication = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "AssociatedApplication" }),
);

export type AssociatedApplication = typeof AssociatedApplication.Type;

export const ImportFileTaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImportFileTaskStatus" }),
);

export type ImportFileTaskStatus = typeof ImportFileTaskStatus.Type;

export const ApplicationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplicationMode" }),
);

export type ApplicationMode = typeof ApplicationMode.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof SortOrder.Type;

export const AnalyzableServerSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    hostname: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    ipAddress: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    source: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    vmId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "AnalyzableServerSummary" }),
);

export type AnalyzableServerSummary = typeof AnalyzableServerSummary.Type;

export const ApplicationComponentCriteria = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ApplicationComponentCriteria" }),
);

export type ApplicationComponentCriteria =
  typeof ApplicationComponentCriteria.Type;

export const ServerCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServerCriteria" }),
);

export type ServerCriteria = typeof ServerCriteria.Type;

export const AssessmentDataSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssessmentDataSourceType" }),
);

export type AssessmentDataSourceType = typeof AssessmentDataSourceType.Type;

export const DataSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataSourceType" }),
);

export type DataSourceType = typeof DataSourceType.Type;

export const OutputFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OutputFormat" }),
);

export type OutputFormat = typeof OutputFormat.Type;

export const InclusionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InclusionStatus" }),
);

export type InclusionStatus = typeof InclusionStatus.Type;

export const AppType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AppType" }),
);

export type AppType = typeof AppType.Type;

export const SrcCodeOrDbAnalysisStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SrcCodeOrDbAnalysisStatus" }),
);

export type SrcCodeOrDbAnalysisStatus = typeof SrcCodeOrDbAnalysisStatus.Type;

export const DatabaseConfigDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    secretName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "DatabaseConfigDetail" }),
);

export type DatabaseConfigDetail = typeof DatabaseConfigDetail.Type;

export const SourceCodeRepository = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repository: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    branch: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    versionControlType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    projectName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "SourceCodeRepository" }),
);

export type SourceCodeRepository = typeof SourceCodeRepository.Type;

export const ResourceSubType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceSubType" }),
);

export type ResourceSubType = typeof ResourceSubType.Type;

export const S3Object = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Bucket: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(63),
          schemaPattern_4,
        ),
      ),
    ),
    s3key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "S3Object" }),
);

export type S3Object = typeof S3Object.Type;

export const AntipatternReportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AntipatternReportStatus" }),
);

export type AntipatternReportStatus = typeof AntipatternReportStatus.Type;

export const RuntimeAnalysisStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuntimeAnalysisStatus" }),
);

export type RuntimeAnalysisStatus = typeof RuntimeAnalysisStatus.Type;

export const StrategyRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StrategyRecommendation" }),
);

export type StrategyRecommendation = typeof StrategyRecommendation.Type;

export const AssessmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssessmentStatus" }),
);

export type AssessmentStatus = typeof AssessmentStatus.Type;

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Condition" }),
);

export type Condition = typeof Condition.Type;

export const BusinessGoals = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    speedOfMigration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
    reduceOperationalOverheadWithManagedServices: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
    modernizeInfrastructureWithCloudNativeTechnologies: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
    licenseCostReduction: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "BusinessGoals" }),
);

export type BusinessGoals = typeof BusinessGoals.Type;

export const DatabaseManagementPreference = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DatabaseManagementPreference" }),
);

export type DatabaseManagementPreference =
  typeof DatabaseManagementPreference.Type;

export const RecommendationReportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationReportStatus" }),
);

export type RecommendationReportStatus = typeof RecommendationReportStatus.Type;

export const RunTimeAssessmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RunTimeAssessmentStatus" }),
);

export type RunTimeAssessmentStatus = typeof RunTimeAssessmentStatus.Type;

export const GroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GroupName" }),
);

export type GroupName = typeof GroupName.Type;

export const CollectorHealth = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CollectorHealth" }),
);

export type CollectorHealth = typeof CollectorHealth.Type;

export const Strategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Strategy" }),
);

export type Strategy = typeof Strategy.Type;

export const TransformationToolName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TransformationToolName" }),
);

export type TransformationToolName = typeof TransformationToolName.Type;

export const TargetDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetDestination" }),
);

export type TargetDestination = typeof TargetDestination.Type;

export const VersionControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VersionControl" }),
);

export type VersionControl = typeof VersionControl.Type;

export const Severity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Severity" }),
);

export type Severity = typeof Severity.Type;

export const AppUnitErrorCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AppUnitErrorCategory" }),
);

export type AppUnitErrorCategory = typeof AppUnitErrorCategory.Type;

export const AnalysisType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalysisType" }),
);

export type AnalysisType = typeof AnalysisType.Type;

export const ServerOsType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServerOsType" }),
);

export type ServerOsType = typeof ServerOsType.Type;

export const NetworkInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    interfaceName: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
      schemaPattern_6,
    ),
    ipAddress: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(15),
      schemaPattern_8,
    ),
    macAddress: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(17),
      schemaPattern_9,
    ),
    netMask: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
      schemaPattern_6,
    ),
  }).annotate({ identifier: "NetworkInfo" }),
);

export type NetworkInfo = typeof NetworkInfo.Type;

export const ServerErrorCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServerErrorCategory" }),
);

export type ServerErrorCategory = typeof ServerErrorCategory.Type;

export const RemoteSourceCodeAnalysisServerInfo =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      remoteSourceCodeAnalysisServerConfigurationTimestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "RemoteSourceCodeAnalysisServerInfo" }),
  );

export type RemoteSourceCodeAnalysisServerInfo =
  typeof RemoteSourceCodeAnalysisServerInfo.Type;

export const AwsManagedTargetDestination = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AwsManagedTargetDestination" }),
);

export type AwsManagedTargetDestination =
  typeof AwsManagedTargetDestination.Type;

export const SelfManageTargetDestination = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SelfManageTargetDestination" }),
);

export type SelfManageTargetDestination =
  typeof SelfManageTargetDestination.Type;

export const NoPreferenceTargetDestination = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "NoPreferenceTargetDestination" }),
);

export type NoPreferenceTargetDestination =
  typeof NoPreferenceTargetDestination.Type;

export const HeterogeneousTargetDatabaseEngine =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "HeterogeneousTargetDatabaseEngine" }),
  );

export type HeterogeneousTargetDatabaseEngine =
  typeof HeterogeneousTargetDatabaseEngine.Type;

export const HomogeneousTargetDatabaseEngine = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "HomogeneousTargetDatabaseEngine" }),
);

export type HomogeneousTargetDatabaseEngine =
  typeof HomogeneousTargetDatabaseEngine.Type;

export const TargetDatabaseEngine = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetDatabaseEngine" }),
);

export type TargetDatabaseEngine = typeof TargetDatabaseEngine.Type;

export const OSType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OSType" }),
);

export type OSType = typeof OSType.Type;

export const AuthType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthType" }),
);

export type AuthType = typeof AuthType.Type;

export const VersionControlType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VersionControlType" }),
);

export type VersionControlType = typeof VersionControlType.Type;

export const PipelineType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PipelineType" }),
);

export type PipelineType = typeof PipelineType.Type;

export const BinaryAnalyzerName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BinaryAnalyzerName" }),
);

export type BinaryAnalyzerName = typeof BinaryAnalyzerName.Type;

export const RunTimeAnalyzerName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RunTimeAnalyzerName" }),
);

export type RunTimeAnalyzerName = typeof RunTimeAnalyzerName.Type;

export const SourceCodeAnalyzerName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SourceCodeAnalyzerName" }),
);

export type SourceCodeAnalyzerName = typeof SourceCodeAnalyzerName.Type;

export const GetImportFileTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(ImportFileTaskStatus)),
      startTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      inputS3Bucket: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(63),
            schemaPattern_4,
          ),
        ),
      ),
      inputS3Key: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
      statusReportS3Bucket: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(63),
            schemaPattern_4,
          ),
        ),
      ),
      statusReportS3Key: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
      completionTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      numberOfRecordsSuccess: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      numberOfRecordsFailed: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      importName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetImportFileTaskResponseContent =
  typeof GetImportFileTaskResponseContent.Type;

export const ImportFileTaskInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(ImportFileTaskStatus)),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    inputS3Bucket: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(63),
          schemaPattern_4,
        ),
      ),
    ),
    inputS3Key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    statusReportS3Bucket: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(63),
          schemaPattern_4,
        ),
      ),
    ),
    statusReportS3Key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    completionTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    numberOfRecordsSuccess: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numberOfRecordsFailed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    importName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "ImportFileTaskInformation" }),
);

export type ImportFileTaskInformation = typeof ImportFileTaskInformation.Type;

export const ListAnalyzableServersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sort: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type ListAnalyzableServersRequest =
  typeof ListAnalyzableServersRequest.Type;

export const ListAnalyzableServersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      analyzableServers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AnalyzableServerSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListAnalyzableServersResponseContent =
  typeof ListAnalyzableServersResponseContent.Type;

export const ApplicationComponentSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appType: Schema_optionalKey(optionalRestJsonMember(AppType)),
      count: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "ApplicationComponentSummary" }),
);

export type ApplicationComponentSummary =
  typeof ApplicationComponentSummary.Type;

export const ApplicationComponentStatusSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      srcCodeOrDbAnalysisStatus: Schema_optionalKey(
        optionalRestJsonMember(SrcCodeOrDbAnalysisStatus),
      ),
      count: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "ApplicationComponentStatusSummary" }),
  );

export type ApplicationComponentStatusSummary =
  typeof ApplicationComponentStatusSummary.Type;

export const AnalysisStatusUnion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        runtimeAnalysisStatus: RuntimeAnalysisStatus,
      }).annotate({ title: "runtimeAnalysisStatus" }),
      Schema_Struct({
        srcCodeOrDbAnalysisStatus: SrcCodeOrDbAnalysisStatus,
      }).annotate({ title: "srcCodeOrDbAnalysisStatus" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AnalysisStatusUnion" }),
);

export type AnalysisStatusUnion = typeof AnalysisStatusUnion.Type;

export const DataCollectionDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(AssessmentStatus)),
    servers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    failed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    success: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    inProgress: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    completionTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    statusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "DataCollectionDetails" }),
);

export type DataCollectionDetails = typeof DataCollectionDetails.Type;

export const AssessmentTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    condition: Condition,
    name: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
      schemaPattern_2,
    ),
    values: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern_2,
      ),
    ),
  }).annotate({ identifier: "AssessmentTarget" }),
);

export type AssessmentTarget = typeof AssessmentTarget.Type;

export const PrioritizeBusinessGoals = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    businessGoals: Schema_optionalKey(optionalRestJsonMember(BusinessGoals)),
  }).annotate({ identifier: "PrioritizeBusinessGoals" }),
);

export type PrioritizeBusinessGoals = typeof PrioritizeBusinessGoals.Type;

export const RecommendationReportDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: Schema_optionalKey(
        optionalRestJsonMember(RecommendationReportStatus),
      ),
      statusMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_2,
          ),
        ),
      ),
      startTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      completionTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      s3Bucket: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
      s3Keys: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(1024),
              schemaPattern_2,
            ),
          ),
        ),
      ),
    }).annotate({ identifier: "RecommendationReportDetails" }),
);

export type RecommendationReportDetails =
  typeof RecommendationReportDetails.Type;

export const ServerStatusSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    runTimeAssessmentStatus: Schema_optionalKey(
      optionalRestJsonMember(RunTimeAssessmentStatus),
    ),
    count: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ServerStatusSummary" }),
);

export type ServerStatusSummary = typeof ServerStatusSummary.Type;

export const Group = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(GroupName)),
    value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "Group" }),
);

export type Group = typeof Group.Type;

export const StrategySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    strategy: Schema_optionalKey(optionalRestJsonMember(Strategy)),
    count: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "StrategySummary" }),
);

export type StrategySummary = typeof StrategySummary.Type;

export const TransformationTool = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(TransformationToolName)),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    tranformationToolInstallationLink: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "TransformationTool" }),
);

export type TransformationTool = typeof TransformationTool.Type;

export const StrategyOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    strategy: Schema_optionalKey(optionalRestJsonMember(Strategy)),
    toolName: Schema_optionalKey(
      optionalRestJsonMember(TransformationToolName),
    ),
    targetDestination: Schema_optionalKey(
      optionalRestJsonMember(TargetDestination),
    ),
    isPreferred: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "StrategyOption" }),
);

export type StrategyOption = typeof StrategyOption.Type;

export const SourceCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    versionControl: Schema_optionalKey(optionalRestJsonMember(VersionControl)),
    sourceVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(40),
          schemaPattern_2,
        ),
      ),
    ),
    location: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    projectName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "SourceCode" }),
);

export type SourceCode = typeof SourceCode.Type;

export const AntipatternSeveritySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    severity: Schema_optionalKey(optionalRestJsonMember(Severity)),
    count: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "AntipatternSeveritySummary" }),
);

export type AntipatternSeveritySummary = typeof AntipatternSeveritySummary.Type;

export const AppUnitError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appUnitErrorCategory: Schema_optionalKey(
      optionalRestJsonMember(AppUnitErrorCategory),
    ),
  }).annotate({ identifier: "AppUnitError" }),
);

export type AppUnitError = typeof AppUnitError.Type;

export const ServerSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServerOsType: Schema_optionalKey(optionalRestJsonMember(ServerOsType)),
    count: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ServerSummary" }),
);

export type ServerSummary = typeof ServerSummary.Type;

export const ServerError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serverErrorCategory: Schema_optionalKey(
      optionalRestJsonMember(ServerErrorCategory),
    ),
  }).annotate({ identifier: "ServerError" }),
);

export type ServerError = typeof ServerError.Type;

export const AwsManagedResources = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetDestination: Schema_Array(AwsManagedTargetDestination).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
  }).annotate({ identifier: "AwsManagedResources" }),
);

export type AwsManagedResources = typeof AwsManagedResources.Type;

export const SelfManageResources = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetDestination: Schema_Array(SelfManageTargetDestination).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
  }).annotate({ identifier: "SelfManageResources" }),
);

export type SelfManageResources = typeof SelfManageResources.Type;

export const NoManagementPreference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetDestination: Schema_Array(NoPreferenceTargetDestination).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
  }).annotate({ identifier: "NoManagementPreference" }),
);

export type NoManagementPreference = typeof NoManagementPreference.Type;

export const Heterogeneous = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetDatabaseEngine: Schema_Array(HeterogeneousTargetDatabaseEngine).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
  }).annotate({ identifier: "Heterogeneous" }),
);

export type Heterogeneous = typeof Heterogeneous.Type;

export const Homogeneous = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetDatabaseEngine: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(HomogeneousTargetDatabaseEngine).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "Homogeneous" }),
);

export type Homogeneous = typeof Homogeneous.Type;

export const NoDatabaseMigrationPreference = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      targetDatabaseEngine: Schema_Array(TargetDatabaseEngine).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    }).annotate({ identifier: "NoDatabaseMigrationPreference" }),
);

export type NoDatabaseMigrationPreference =
  typeof NoDatabaseMigrationPreference.Type;

export const OSInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(optionalRestJsonMember(OSType)),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "OSInfo" }),
);

export type OSInfo = typeof OSInfo.Type;

export const VcenterBasedRemoteInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vcenterConfigurationTimeStamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    osType: Schema_optionalKey(optionalRestJsonMember(OSType)),
  }).annotate({ identifier: "VcenterBasedRemoteInfo" }),
);

export type VcenterBasedRemoteInfo = typeof VcenterBasedRemoteInfo.Type;

export const IPAddressBasedRemoteInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ipAddressConfigurationTimeStamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    authType: Schema_optionalKey(optionalRestJsonMember(AuthType)),
    osType: Schema_optionalKey(optionalRestJsonMember(OSType)),
  }).annotate({ identifier: "IPAddressBasedRemoteInfo" }),
);

export type IPAddressBasedRemoteInfo = typeof IPAddressBasedRemoteInfo.Type;

export const VersionControlInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    versionControlType: Schema_optionalKey(
      optionalRestJsonMember(VersionControlType),
    ),
    versionControlConfigurationTimeStamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "VersionControlInfo" }),
);

export type VersionControlInfo = typeof VersionControlInfo.Type;

export const PipelineInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pipelineType: Schema_optionalKey(optionalRestJsonMember(PipelineType)),
    pipelineConfigurationTimeStamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "PipelineInfo" }),
);

export type PipelineInfo = typeof PipelineInfo.Type;

export const AnalyzerNameUnion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        binaryAnalyzerName: BinaryAnalyzerName,
      }).annotate({ title: "binaryAnalyzerName" }),
      Schema_Struct({
        runTimeAnalyzerName: RunTimeAnalyzerName,
      }).annotate({ title: "runTimeAnalyzerName" }),
      Schema_Struct({
        sourceCodeAnalyzerName: SourceCodeAnalyzerName,
      }).annotate({ title: "sourceCodeAnalyzerName" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AnalyzerNameUnion" }),
);

export type AnalyzerNameUnion = typeof AnalyzerNameUnion.Type;

export const ListImportFileTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskInfos: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ImportFileTaskInformation)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListImportFileTaskResponseContent =
  typeof ListImportFileTaskResponseContent.Type;

export const GetAssessmentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(52),
            schemaPattern_3,
          ),
        ),
      ),
      dataCollectionDetails: Schema_optionalKey(
        optionalRestJsonMember(DataCollectionDetails),
      ),
      assessmentTargets: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AssessmentTarget).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
    }),
);

export type GetAssessmentResponseContent =
  typeof GetAssessmentResponseContent.Type;

export const StartAssessmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3bucketForAnalysisData: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(63),
          schemaPattern_4,
        ),
      ),
    ),
    s3bucketForReportData: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(63),
          schemaPattern_4,
        ),
      ),
    ),
    assessmentTargets: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AssessmentTarget).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    assessmentDataSourceType: Schema_optionalKey(
      optionalRestJsonMember(AssessmentDataSourceType),
    ),
  }),
);

export type StartAssessmentRequest = typeof StartAssessmentRequest.Type;

export const GetRecommendationReportDetailsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(52),
            schemaPattern_3,
          ),
        ),
      ),
      recommendationReportDetails: Schema_optionalKey(
        optionalRestJsonMember(RecommendationReportDetails),
      ),
    }),
  );

export type GetRecommendationReportDetailsResponseContent =
  typeof GetRecommendationReportDetailsResponseContent.Type;

export const ListApplicationComponentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationComponentCriteria: Schema_optionalKey(
        optionalRestJsonMember(ApplicationComponentCriteria),
      ),
      filterValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      sort: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
      groupIdFilter: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Group)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type ListApplicationComponentsRequest =
  typeof ListApplicationComponentsRequest.Type;

export const ListServersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serverCriteria: Schema_optionalKey(optionalRestJsonMember(ServerCriteria)),
    filterValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    sort: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
    groupIdFilter: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Group)),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListServersRequest = typeof ListServersRequest.Type;

export const StartImportFileTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(50),
      schemaPattern_5,
    ),
    S3Bucket: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(63),
      schemaPattern_4,
    ),
    s3key: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
      schemaPattern_2,
    ),
    dataSourceType: Schema_optionalKey(optionalRestJsonMember(DataSourceType)),
    groupId: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Group))),
    s3bucketForReportData: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(63),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type StartImportFileTaskRequest = typeof StartImportFileTaskRequest.Type;

export const StartRecommendationReportGenerationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      outputFormat: Schema_optionalKey(optionalRestJsonMember(OutputFormat)),
      groupIdFilter: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Group)),
      ),
    }),
  );

export type StartRecommendationReportGenerationRequest =
  typeof StartRecommendationReportGenerationRequest.Type;

export const RecommendationSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    transformationTool: Schema_optionalKey(
      optionalRestJsonMember(TransformationTool),
    ),
    targetDestination: Schema_optionalKey(
      optionalRestJsonMember(TargetDestination),
    ),
    strategy: Schema_optionalKey(optionalRestJsonMember(Strategy)),
  }).annotate({ identifier: "RecommendationSet" }),
);

export type RecommendationSet = typeof RecommendationSet.Type;

export const UpdateServerConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serverId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(27),
      schemaPattern_2,
    ),
    strategyOption: Schema_optionalKey(optionalRestJsonMember(StrategyOption)),
  }),
);

export type UpdateServerConfigRequest = typeof UpdateServerConfigRequest.Type;

export const UpdateApplicationComponentConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationComponentId: Schema_String.check(
        Schema_isMaxCodePoints(44),
        schemaPattern,
      ),
      inclusionStatus: Schema_optionalKey(
        optionalRestJsonMember(InclusionStatus),
      ),
      strategyOption: Schema_optionalKey(
        optionalRestJsonMember(StrategyOption),
      ),
      sourceCodeList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SourceCode)),
      ),
      secretsManagerKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_6,
          ),
        ),
      ),
      configureOnly: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      appType: Schema_optionalKey(optionalRestJsonMember(AppType)),
    }),
  );

export type UpdateApplicationComponentConfigRequest =
  typeof UpdateApplicationComponentConfigRequest.Type;

export const AssessmentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    listServerStrategySummary: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(StrategySummary)),
    ),
    listApplicationComponentStrategySummary: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(StrategySummary)),
    ),
    listAntipatternSeveritySummary: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AntipatternSeveritySummary)),
    ),
    listApplicationComponentSummary: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ApplicationComponentSummary)),
    ),
    listServerSummary: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ServerSummary)),
    ),
    antipatternReportS3Object: Schema_optionalKey(
      optionalRestJsonMember(S3Object),
    ),
    antipatternReportStatus: Schema_optionalKey(
      optionalRestJsonMember(AntipatternReportStatus),
    ),
    antipatternReportStatusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    lastAnalyzedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    listApplicationComponentStatusSummary: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ApplicationComponentStatusSummary)),
    ),
    listServerStatusSummary: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ServerStatusSummary)),
    ),
  }).annotate({ identifier: "AssessmentSummary" }),
);

export type AssessmentSummary = typeof AssessmentSummary.Type;

export const ManagementPreference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        awsManagedResources: AwsManagedResources,
      }).annotate({ title: "awsManagedResources" }),
      Schema_Struct({
        selfManageResources: SelfManageResources,
      }).annotate({ title: "selfManageResources" }),
      Schema_Struct({
        noPreference: NoManagementPreference,
      }).annotate({ title: "noPreference" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ManagementPreference" }),
);

export type ManagementPreference = typeof ManagementPreference.Type;

export const DatabaseMigrationPreference = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          heterogeneous: Heterogeneous,
        }).annotate({ title: "heterogeneous" }),
        Schema_Struct({
          homogeneous: Homogeneous,
        }).annotate({ title: "homogeneous" }),
        Schema_Struct({
          noPreference: NoDatabaseMigrationPreference,
        }).annotate({ title: "noPreference" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "DatabaseMigrationPreference" }),
);

export type DatabaseMigrationPreference =
  typeof DatabaseMigrationPreference.Type;

export const SystemInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    osInfo: Schema_optionalKey(optionalRestJsonMember(OSInfo)),
    fileSystemType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    networkInfoList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(NetworkInfo)),
    ),
    cpuArchitecture: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "SystemInfo" }),
);

export type SystemInfo = typeof SystemInfo.Type;

export const ConfigurationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vcenterBasedRemoteInfoList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(VcenterBasedRemoteInfo)),
    ),
    ipAddressBasedRemoteInfoList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(IPAddressBasedRemoteInfo)),
    ),
    versionControlInfoList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(VersionControlInfo)),
    ),
    pipelineInfoList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PipelineInfo)),
    ),
    remoteSourceCodeAnalysisServerInfo: Schema_optionalKey(
      optionalRestJsonMember(RemoteSourceCodeAnalysisServerInfo),
    ),
  }).annotate({ identifier: "ConfigurationSummary" }),
);

export type ConfigurationSummary = typeof ConfigurationSummary.Type;

export const AntipatternReportResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    analyzerName: Schema_optionalKey(optionalRestJsonMember(AnalyzerNameUnion)),
    antiPatternReportS3Object: Schema_optionalKey(
      optionalRestJsonMember(S3Object),
    ),
    antipatternReportStatus: Schema_optionalKey(
      optionalRestJsonMember(AntipatternReportStatus),
    ),
    antipatternReportStatusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "AntipatternReportResult" }),
);

export type AntipatternReportResult = typeof AntipatternReportResult.Type;

export const ApplicationComponentStrategy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      recommendation: Schema_optionalKey(
        optionalRestJsonMember(RecommendationSet),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(StrategyRecommendation),
      ),
      isPreferred: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "ApplicationComponentStrategy" }),
);

export type ApplicationComponentStrategy =
  typeof ApplicationComponentStrategy.Type;

export const ServerStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recommendation: Schema_optionalKey(
      optionalRestJsonMember(RecommendationSet),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(StrategyRecommendation)),
    numberOfApplicationComponents: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    isPreferred: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ServerStrategy" }),
);

export type ServerStrategy = typeof ServerStrategy.Type;

export const GetPortfolioSummaryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assessmentSummary: Schema_optionalKey(
        optionalRestJsonMember(AssessmentSummary),
      ),
    }),
  );

export type GetPortfolioSummaryResponseContent =
  typeof GetPortfolioSummaryResponseContent.Type;

export const ApplicationPreferences = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    managementPreference: Schema_optionalKey(
      optionalRestJsonMember(ManagementPreference),
    ),
  }).annotate({ identifier: "ApplicationPreferences" }),
);

export type ApplicationPreferences = typeof ApplicationPreferences.Type;

export const DatabasePreferences = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    databaseManagementPreference: Schema_optionalKey(
      optionalRestJsonMember(DatabaseManagementPreference),
    ),
    databaseMigrationPreference: Schema_optionalKey(
      optionalRestJsonMember(DatabaseMigrationPreference),
    ),
  }).annotate({ identifier: "DatabasePreferences" }),
);

export type DatabasePreferences = typeof DatabasePreferences.Type;

export const ServerDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(44),
          schemaPattern_7,
        ),
      ),
    ),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    recommendationSet: Schema_optionalKey(
      optionalRestJsonMember(RecommendationSet),
    ),
    dataCollectionStatus: Schema_optionalKey(
      optionalRestJsonMember(RunTimeAssessmentStatus),
    ),
    statusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    listAntipatternSeveritySummary: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AntipatternSeveritySummary)),
    ),
    systemInfo: Schema_optionalKey(optionalRestJsonMember(SystemInfo)),
    applicationComponentStrategySummary: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(StrategySummary)),
    ),
    antipatternReportS3Object: Schema_optionalKey(
      optionalRestJsonMember(S3Object),
    ),
    antipatternReportStatus: Schema_optionalKey(
      optionalRestJsonMember(AntipatternReportStatus),
    ),
    antipatternReportStatusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    serverType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    lastAnalyzedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    serverError: Schema_optionalKey(optionalRestJsonMember(ServerError)),
  }).annotate({ identifier: "ServerDetail" }),
);

export type ServerDetail = typeof ServerDetail.Type;

export const Collector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    collectorId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    ipAddress: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    hostName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    collectorHealth: Schema_optionalKey(
      optionalRestJsonMember(CollectorHealth),
    ),
    collectorVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    registeredTimeStamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    lastActivityTimeStamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    configurationSummary: Schema_optionalKey(
      optionalRestJsonMember(ConfigurationSummary),
    ),
  }).annotate({ identifier: "Collector" }),
);

export type Collector = typeof Collector.Type;

export const Result = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    analysisType: Schema_optionalKey(optionalRestJsonMember(AnalysisType)),
    analysisStatus: Schema_optionalKey(
      optionalRestJsonMember(AnalysisStatusUnion),
    ),
    statusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    antipatternReportResultList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AntipatternReportResult)),
    ),
  }).annotate({ identifier: "Result" }),
);

export type Result = typeof Result.Type;

export const GetApplicationComponentStrategiesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationComponentStrategies: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ApplicationComponentStrategy)),
      ),
    }),
  );

export type GetApplicationComponentStrategiesResponseContent =
  typeof GetApplicationComponentStrategiesResponseContent.Type;

export const GetServerStrategiesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serverStrategies: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ServerStrategy)),
      ),
    }),
  );

export type GetServerStrategiesResponseContent =
  typeof GetServerStrategiesResponseContent.Type;

export const GetPortfolioPreferencesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      prioritizeBusinessGoals: Schema_optionalKey(
        optionalRestJsonMember(PrioritizeBusinessGoals),
      ),
      applicationPreferences: Schema_optionalKey(
        optionalRestJsonMember(ApplicationPreferences),
      ),
      databasePreferences: Schema_optionalKey(
        optionalRestJsonMember(DatabasePreferences),
      ),
      applicationMode: Schema_optionalKey(
        optionalRestJsonMember(ApplicationMode),
      ),
    }),
  );

export type GetPortfolioPreferencesResponseContent =
  typeof GetPortfolioPreferencesResponseContent.Type;

export const PutPortfolioPreferencesRequest =
  GetPortfolioPreferencesResponseContent;

export type PutPortfolioPreferencesRequest =
  typeof PutPortfolioPreferencesRequest.Type;

export const GetServerDetailsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
      serverDetail: Schema_optionalKey(optionalRestJsonMember(ServerDetail)),
      associatedApplications: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssociatedApplication)),
      ),
    }),
);

export type GetServerDetailsResponseContent =
  typeof GetServerDetailsResponseContent.Type;

export const ListServersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serverInfos: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ServerDetail)),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ListServersResponseContent = typeof ListServersResponseContent.Type;

export const ListCollectorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Collectors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Collector)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type ListCollectorsResponseContent =
  typeof ListCollectorsResponseContent.Type;

export const ApplicationComponentDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(44),
          schemaPattern_7,
        ),
      ),
    ),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    recommendationSet: Schema_optionalKey(
      optionalRestJsonMember(RecommendationSet),
    ),
    analysisStatus: Schema_optionalKey(
      optionalRestJsonMember(SrcCodeOrDbAnalysisStatus),
    ),
    statusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    listAntipatternSeveritySummary: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AntipatternSeveritySummary)),
    ),
    databaseConfigDetail: Schema_optionalKey(
      optionalRestJsonMember(DatabaseConfigDetail),
    ),
    sourceCodeRepositories: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SourceCodeRepository)),
    ),
    appType: Schema_optionalKey(optionalRestJsonMember(AppType)),
    resourceSubType: Schema_optionalKey(
      optionalRestJsonMember(ResourceSubType),
    ),
    inclusionStatus: Schema_optionalKey(
      optionalRestJsonMember(InclusionStatus),
    ),
    antipatternReportS3Object: Schema_optionalKey(
      optionalRestJsonMember(S3Object),
    ),
    antipatternReportStatus: Schema_optionalKey(
      optionalRestJsonMember(AntipatternReportStatus),
    ),
    antipatternReportStatusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    osVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    osDriver: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    lastAnalyzedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    associatedServerId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(27),
          schemaPattern_2,
        ),
      ),
    ),
    moreServerAssociationExists: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    runtimeStatus: Schema_optionalKey(
      optionalRestJsonMember(RuntimeAnalysisStatus),
    ),
    runtimeStatusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    appUnitError: Schema_optionalKey(optionalRestJsonMember(AppUnitError)),
    resultList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Result)),
    ),
  }).annotate({ identifier: "ApplicationComponentDetail" }),
);

export type ApplicationComponentDetail = typeof ApplicationComponentDetail.Type;

export const GetApplicationComponentDetailsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationComponentDetail: Schema_optionalKey(
        optionalRestJsonMember(ApplicationComponentDetail),
      ),
      associatedApplications: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssociatedApplication)),
      ),
      moreApplicationResource: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      associatedServerIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(1024),
              schemaPattern_2,
            ),
          ),
        ),
      ),
    }),
  );

export type GetApplicationComponentDetailsResponseContent =
  typeof GetApplicationComponentDetailsResponseContent.Type;

export const ListApplicationComponentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationComponentInfos: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ApplicationComponentDetail)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListApplicationComponentsResponseContent =
  typeof ListApplicationComponentsResponseContent.Type;
