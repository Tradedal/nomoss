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
  Schema_isPattern(
    new globalThis.RegExp("^[0-9a-zA-Z][a-zA-Z0-9-]{1,128}$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9-]{1,63}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9-]{1,128}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws(-[\\w]+)*:*:.+:[0-9]{12}:.+$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9-_ /]{1,128}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9/+]*={0,2}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9]*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.{0,350}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(Sum|Maximum)$", "u")),
);

export const AssociateServiceQuotaTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Never),
  );

export type AssociateServiceQuotaTemplateRequest =
  typeof AssociateServiceQuotaTemplateRequest.Type;

export const OrganizationNotInAllFeaturesModeException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Message: Schema_optionalKey(Schema_String),
    }),
  );

export type OrganizationNotInAllFeaturesModeException =
  typeof OrganizationNotInAllFeaturesModeException.Type;

export const AccessDeniedException = OrganizationNotInAllFeaturesModeException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const AWSServiceAccessNotEnabledException =
  OrganizationNotInAllFeaturesModeException;

export type AWSServiceAccessNotEnabledException =
  typeof AWSServiceAccessNotEnabledException.Type;

export const DependencyAccessDeniedException =
  OrganizationNotInAllFeaturesModeException;

export type DependencyAccessDeniedException =
  typeof DependencyAccessDeniedException.Type;

export const NoAvailableOrganizationException =
  OrganizationNotInAllFeaturesModeException;

export type NoAvailableOrganizationException =
  typeof NoAvailableOrganizationException.Type;

export const TemplatesNotAvailableInRegionException =
  OrganizationNotInAllFeaturesModeException;

export type TemplatesNotAvailableInRegionException =
  typeof TemplatesNotAvailableInRegionException.Type;

export const TooManyRequestsException =
  OrganizationNotInAllFeaturesModeException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const ServiceException = OrganizationNotInAllFeaturesModeException;

export type ServiceException = typeof ServiceException.Type;

export const IllegalArgumentException =
  OrganizationNotInAllFeaturesModeException;

export type IllegalArgumentException = typeof IllegalArgumentException.Type;

export const ResourceAlreadyExistsException =
  OrganizationNotInAllFeaturesModeException;

export type ResourceAlreadyExistsException =
  typeof ResourceAlreadyExistsException.Type;

export const NoSuchResourceException =
  OrganizationNotInAllFeaturesModeException;

export type NoSuchResourceException = typeof NoSuchResourceException.Type;

export const InvalidResourceStateException =
  OrganizationNotInAllFeaturesModeException;

export type InvalidResourceStateException =
  typeof InvalidResourceStateException.Type;

export const DisassociateServiceQuotaTemplateRequest =
  AssociateServiceQuotaTemplateRequest;

export type DisassociateServiceQuotaTemplateRequest =
  typeof DisassociateServiceQuotaTemplateRequest.Type;

export const ServiceQuotaTemplateNotInUseException =
  OrganizationNotInAllFeaturesModeException;

export type ServiceQuotaTemplateNotInUseException =
  typeof ServiceQuotaTemplateNotInUseException.Type;

export const GetAssociationForServiceQuotaTemplateRequest =
  AssociateServiceQuotaTemplateRequest;

export type GetAssociationForServiceQuotaTemplateRequest =
  typeof GetAssociationForServiceQuotaTemplateRequest.Type;

export const GetAutoManagementConfigurationRequest =
  AssociateServiceQuotaTemplateRequest;

export type GetAutoManagementConfigurationRequest =
  typeof GetAutoManagementConfigurationRequest.Type;

export const InvalidPaginationTokenException =
  OrganizationNotInAllFeaturesModeException;

export type InvalidPaginationTokenException =
  typeof InvalidPaginationTokenException.Type;

export const QuotaExceededException = OrganizationNotInAllFeaturesModeException;

export type QuotaExceededException = typeof QuotaExceededException.Type;

export const StartQuotaUtilizationReportRequest =
  AssociateServiceQuotaTemplateRequest;

export type StartQuotaUtilizationReportRequest =
  typeof StartQuotaUtilizationReportRequest.Type;

export const StopAutoManagementRequest = AssociateServiceQuotaTemplateRequest;

export type StopAutoManagementRequest = typeof StopAutoManagementRequest.Type;

export const TooManyTagsException = OrganizationNotInAllFeaturesModeException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const TagPolicyViolationException =
  OrganizationNotInAllFeaturesModeException;

export type TagPolicyViolationException =
  typeof TagPolicyViolationException.Type;

export const RequestId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "RequestId" }),
  ),
);

export type RequestId = typeof RequestId.Type;

export const ServiceCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(63),
    schemaPattern_2.annotate({ identifier: "ServiceCode" }),
  ),
);

export type ServiceCode = typeof ServiceCode.Type;

export const QuotaCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "QuotaCode" }),
  ),
);

export type QuotaCode = typeof QuotaCode.Type;

export const AwsRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_3.annotate({ identifier: "AwsRegion" }),
  ),
);

export type AwsRegion = typeof AwsRegion.Type;

export const ServiceQuotaTemplateAssociationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("ASSOCIATED"),
      Schema_Literal("DISASSOCIATED"),
    ]).annotate({ identifier: "ServiceQuotaTemplateAssociationStatus" }),
  );

export type ServiceQuotaTemplateAssociationStatus =
  typeof ServiceQuotaTemplateAssociationStatus.Type;

export const OptInLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("ACCOUNT").annotate({ identifier: "OptInLevel" }),
);

export type OptInLevel = typeof OptInLevel.Type;

export const OptInType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NotifyOnly"),
    Schema_Literal("NotifyAndAdjust"),
  ]).annotate({ identifier: "OptInType" }),
);

export type OptInType = typeof OptInType.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011),
    schemaPattern_4.annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const OptInStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "OptInStatus" }),
);

export type OptInStatus = typeof OptInStatus.Type;

export const ReportId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "ReportId" }),
  ),
);

export type ReportId = typeof ReportId.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const ReportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "ReportStatus" }),
);

export type ReportStatus = typeof ReportStatus.Type;

export const ReportErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_7.annotate({ identifier: "ReportErrorCode" }),
  ),
);

export type ReportErrorCode = typeof ReportErrorCode.Type;

export const ReportErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_8.annotate({ identifier: "ReportErrorMessage" }),
  ),
);

export type ReportErrorMessage = typeof ReportErrorMessage.Type;

export const RequestStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("CASE_OPENED"),
    Schema_Literal("APPROVED"),
    Schema_Literal("DENIED"),
    Schema_Literal("CASE_CLOSED"),
    Schema_Literal("NOT_APPROVED"),
    Schema_Literal("INVALID_REQUEST"),
  ]).annotate({ identifier: "RequestStatus" }),
);

export type RequestStatus = typeof RequestStatus.Type;

export const AppliedLevelEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACCOUNT"),
    Schema_Literal("RESOURCE"),
    Schema_Literal("ALL"),
  ]).annotate({ identifier: "AppliedLevelEnum" }),
);

export type AppliedLevelEnum = typeof AppliedLevelEnum.Type;

export const ReportMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(350),
    schemaPattern_9.annotate({ identifier: "ReportMessage" }),
  ),
);

export type ReportMessage = typeof ReportMessage.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_10.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const QuotaDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(350),
    schemaPattern_9.annotate({ identifier: "QuotaDescription" }),
  ),
);

export type QuotaDescription = typeof QuotaDescription.Type;

export const RequestType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("AutomaticManagement").annotate({ identifier: "RequestType" }),
);

export type RequestType = typeof RequestType.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_10.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ExcludedLimit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_5.annotate({ identifier: "ExcludedLimit" }),
  ),
);

export type ExcludedLimit = typeof ExcludedLimit.Type;

export const MetricDimensionsMapDefinition = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, Schema_String).check(
      Schema_isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      Schema_isMaxProperties(10).annotate({
        expected: "a value with at most 10 entries",
      }),
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "MetricDimensionsMapDefinition",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type MetricDimensionsMapDefinition =
  typeof MetricDimensionsMapDefinition.Type;

export const Statistic = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_11.annotate({ identifier: "Statistic" }),
  ),
);

export type Statistic = typeof Statistic.Type;

export const PeriodUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MICROSECOND"),
    Schema_Literal("MILLISECOND"),
    Schema_Literal("SECOND"),
    Schema_Literal("MINUTE"),
    Schema_Literal("HOUR"),
    Schema_Literal("DAY"),
    Schema_Literal("WEEK"),
  ]).annotate({ identifier: "PeriodUnit" }),
);

export type PeriodUnit = typeof PeriodUnit.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DEPENDENCY_ACCESS_DENIED_ERROR"),
    Schema_Literal("DEPENDENCY_THROTTLING_ERROR"),
    Schema_Literal("DEPENDENCY_SERVICE_ERROR"),
    Schema_Literal("SERVICE_QUOTA_NOT_AVAILABLE_ERROR"),
  ]).annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode = typeof ErrorCode.Type;

export const QuotaContextScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("RESOURCE"),
    Schema_Literal("ACCOUNT"),
  ]).annotate({ identifier: "QuotaContextScope" }),
);

export type QuotaContextScope = typeof QuotaContextScope.Type;

export const AdjustableAtLevelEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACCOUNT"),
    Schema_Literal("PER_RESOURCE"),
    Schema_Literal("ALL"),
  ]).annotate({ identifier: "AdjustableAtLevelEnum" }),
);

export type AdjustableAtLevelEnum = typeof AdjustableAtLevelEnum.Type;

export const CreateSupportCaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RequestId: RequestId,
  }),
);

export type CreateSupportCaseRequest = typeof CreateSupportCaseRequest.Type;

export const GetRequestedServiceQuotaChangeRequest = CreateSupportCaseRequest;

export type GetRequestedServiceQuotaChangeRequest =
  typeof GetRequestedServiceQuotaChangeRequest.Type;

export const ServiceInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceCode: Schema_optionalKey(ServiceCode),
    ServiceName: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ServiceInfo" }),
);

export type ServiceInfo = typeof ServiceInfo.Type;

export const GetAWSDefaultServiceQuotaRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceCode: ServiceCode,
      QuotaCode: QuotaCode,
    }),
  );

export type GetAWSDefaultServiceQuotaRequest =
  typeof GetAWSDefaultServiceQuotaRequest.Type;

export const GetServiceQuotaRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceCode: ServiceCode,
    QuotaCode: QuotaCode,
    ContextId: Schema_optionalKey(Schema_String),
  }),
);

export type GetServiceQuotaRequest = typeof GetServiceQuotaRequest.Type;

export const RequestServiceQuotaIncreaseRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceCode: ServiceCode,
      QuotaCode: QuotaCode,
      DesiredValue: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(10000000000).annotate({
          expected: "a value less than or equal to 10000000000",
        }),
      ),
      ContextId: Schema_optionalKey(Schema_String),
      SupportCaseAllowed: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type RequestServiceQuotaIncreaseRequest =
  typeof RequestServiceQuotaIncreaseRequest.Type;

export const QuotaUtilizationInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QuotaCode: Schema_optionalKey(QuotaCode),
    ServiceCode: Schema_optionalKey(ServiceCode),
    QuotaName: Schema_optionalKey(Schema_String),
    Namespace: Schema_optionalKey(Schema_String),
    Utilization: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DefaultValue: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(10000000000).annotate({
          expected: "a value less than or equal to 10000000000",
        }),
      ),
    ),
    AppliedValue: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(10000000000).annotate({
          expected: "a value less than or equal to 10000000000",
        }),
      ),
    ),
    ServiceName: Schema_optionalKey(Schema_String),
    Adjustable: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "QuotaUtilizationInfo" }),
);

export type QuotaUtilizationInfo = typeof QuotaUtilizationInfo.Type;

export const QuotaInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QuotaCode: Schema_optionalKey(QuotaCode),
    QuotaName: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "QuotaInfo" }),
);

export type QuotaInfo = typeof QuotaInfo.Type;

export const DeleteServiceQuotaIncreaseRequestFromTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceCode: ServiceCode,
      QuotaCode: QuotaCode,
      AwsRegion: AwsRegion,
    }),
  );

export type DeleteServiceQuotaIncreaseRequestFromTemplateRequest =
  typeof DeleteServiceQuotaIncreaseRequestFromTemplateRequest.Type;

export const GetServiceQuotaIncreaseRequestFromTemplateRequest =
  DeleteServiceQuotaIncreaseRequestFromTemplateRequest;

export type GetServiceQuotaIncreaseRequestFromTemplateRequest =
  typeof GetServiceQuotaIncreaseRequestFromTemplateRequest.Type;

export const PutServiceQuotaIncreaseRequestIntoTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      QuotaCode: QuotaCode,
      ServiceCode: ServiceCode,
      AwsRegion: AwsRegion,
      DesiredValue: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(10000000000).annotate({
          expected: "a value less than or equal to 10000000000",
        }),
      ),
    }),
  );

export type PutServiceQuotaIncreaseRequestIntoTemplateRequest =
  typeof PutServiceQuotaIncreaseRequestIntoTemplateRequest.Type;

export const ServiceQuotaIncreaseRequestInTemplate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceCode: Schema_optionalKey(ServiceCode),
      ServiceName: Schema_optionalKey(Schema_String),
      QuotaCode: Schema_optionalKey(QuotaCode),
      QuotaName: Schema_optionalKey(Schema_String),
      DesiredValue: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(10000000000).annotate({
            expected: "a value less than or equal to 10000000000",
          }),
        ),
      ),
      AwsRegion: Schema_optionalKey(AwsRegion),
      Unit: Schema_optionalKey(Schema_String),
      GlobalQuota: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "ServiceQuotaIncreaseRequestInTemplate" }),
  );

export type ServiceQuotaIncreaseRequestInTemplate =
  typeof ServiceQuotaIncreaseRequestInTemplate.Type;

export const GetAssociationForServiceQuotaTemplateResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceQuotaTemplateAssociationStatus: Schema_optionalKey(
        ServiceQuotaTemplateAssociationStatus,
      ),
    }),
  );

export type GetAssociationForServiceQuotaTemplateResponse =
  typeof GetAssociationForServiceQuotaTemplateResponse.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const GetQuotaUtilizationReportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReportId: ReportId,
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  );

export type GetQuotaUtilizationReportRequest =
  typeof GetQuotaUtilizationReportRequest.Type;

export const ListAWSDefaultServiceQuotasRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceCode: ServiceCode,
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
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

export type ListAWSDefaultServiceQuotasRequest =
  typeof ListAWSDefaultServiceQuotasRequest.Type;

export const ListServiceQuotaIncreaseRequestsInTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceCode: Schema_optionalKey(ServiceCode),
      AwsRegion: Schema_optionalKey(AwsRegion),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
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

export type ListServiceQuotaIncreaseRequestsInTemplateRequest =
  typeof ListServiceQuotaIncreaseRequestsInTemplateRequest.Type;

export const ListServicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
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

export type ListServicesRequest = typeof ListServicesRequest.Type;

export const ListRequestedServiceQuotaChangeHistoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceCode: Schema_optionalKey(ServiceCode),
      Status: Schema_optionalKey(RequestStatus),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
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
      QuotaRequestedAtLevel: Schema_optionalKey(AppliedLevelEnum),
    }),
  );

export type ListRequestedServiceQuotaChangeHistoryRequest =
  typeof ListRequestedServiceQuotaChangeHistoryRequest.Type;

export const ListRequestedServiceQuotaChangeHistoryByQuotaRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceCode: ServiceCode,
      QuotaCode: QuotaCode,
      Status: Schema_optionalKey(RequestStatus),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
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
      QuotaRequestedAtLevel: Schema_optionalKey(AppliedLevelEnum),
    }),
  );

export type ListRequestedServiceQuotaChangeHistoryByQuotaRequest =
  typeof ListRequestedServiceQuotaChangeHistoryByQuotaRequest.Type;

export const ListServiceQuotasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceCode: ServiceCode,
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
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
    QuotaCode: Schema_optionalKey(QuotaCode),
    QuotaAppliedAtLevel: Schema_optionalKey(AppliedLevelEnum),
  }),
);

export type ListServiceQuotasRequest = typeof ListServiceQuotasRequest.Type;

export const StartQuotaUtilizationReportResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReportId: Schema_optionalKey(ReportId),
      Status: Schema_optionalKey(ReportStatus),
      Message: Schema_optionalKey(ReportMessage),
    }),
  );

export type StartQuotaUtilizationReportResponse =
  typeof StartQuotaUtilizationReportResponse.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
    TagKeys: Schema_Array(TagKey),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ExclusionList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(ExcludedLimit)).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "ExclusionList",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ExclusionList = typeof ExclusionList.Type;

export const MetricInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MetricNamespace: Schema_optionalKey(Schema_String),
    MetricName: Schema_optionalKey(Schema_String),
    MetricDimensions: Schema_optionalKey(MetricDimensionsMapDefinition),
    MetricStatisticRecommendation: Schema_optionalKey(Statistic),
  }).annotate({ identifier: "MetricInfo" }),
);

export type MetricInfo = typeof MetricInfo.Type;

export const QuotaPeriod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PeriodValue: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    PeriodUnit: Schema_optionalKey(PeriodUnit),
  }).annotate({ identifier: "QuotaPeriod" }),
);

export type QuotaPeriod = typeof QuotaPeriod.Type;

export const ErrorReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorCode: Schema_optionalKey(ErrorCode),
    ErrorMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ErrorReason" }),
);

export type ErrorReason = typeof ErrorReason.Type;

export const QuotaContextInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContextScope: Schema_optionalKey(QuotaContextScope),
    ContextScopeType: Schema_optionalKey(Schema_String),
    ContextId: Schema_optionalKey(Schema_String),
    AdjustableAtLevel: Schema_optionalKey(AdjustableAtLevelEnum),
  }).annotate({ identifier: "QuotaContextInfo" }),
);

export type QuotaContextInfo = typeof QuotaContextInfo.Type;

export const ListServicesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    Services: Schema_optionalKey(Schema_Array(ServiceInfo)),
  }),
);

export type ListServicesResponse = typeof ListServicesResponse.Type;

export const GetQuotaUtilizationReportResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReportId: Schema_optionalKey(ReportId),
      Status: Schema_optionalKey(ReportStatus),
      GeneratedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TotalCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      Quotas: Schema_optionalKey(
        Schema_Array(QuotaUtilizationInfo).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1000),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
      ErrorCode: Schema_optionalKey(ReportErrorCode),
      ErrorMessage: Schema_optionalKey(ReportErrorMessage),
    }),
  );

export type GetQuotaUtilizationReportResponse =
  typeof GetQuotaUtilizationReportResponse.Type;

export const ExclusionQuotaList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(QuotaInfo)).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "ExclusionQuotaList",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ExclusionQuotaList = typeof ExclusionQuotaList.Type;

export const GetServiceQuotaIncreaseRequestFromTemplateResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceQuotaIncreaseRequestInTemplate: Schema_optionalKey(
        ServiceQuotaIncreaseRequestInTemplate,
      ),
    }),
  );

export type GetServiceQuotaIncreaseRequestFromTemplateResponse =
  typeof GetServiceQuotaIncreaseRequestFromTemplateResponse.Type;

export const ListServiceQuotaIncreaseRequestsInTemplateResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceQuotaIncreaseRequestInTemplateList: Schema_optionalKey(
        Schema_Array(ServiceQuotaIncreaseRequestInTemplate),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListServiceQuotaIncreaseRequestsInTemplateResponse =
  typeof ListServiceQuotaIncreaseRequestsInTemplateResponse.Type;

export const PutServiceQuotaIncreaseRequestIntoTemplateResponse =
  GetServiceQuotaIncreaseRequestFromTemplateResponse;

export type PutServiceQuotaIncreaseRequestIntoTemplateResponse =
  typeof PutServiceQuotaIncreaseRequestIntoTemplateResponse.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
    Tags: Schema_Array(Tag).check(Schema_isMinLength(1)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const StartAutoManagementRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OptInLevel: OptInLevel,
    OptInType: OptInType,
    NotificationArn: Schema_optionalKey(AmazonResourceName),
    ExclusionList: Schema_optionalKey(ExclusionList),
  }),
);

export type StartAutoManagementRequest = typeof StartAutoManagementRequest.Type;

export const UpdateAutoManagementRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OptInType: Schema_optionalKey(OptInType),
      NotificationArn: Schema_optionalKey(AmazonResourceName),
      ExclusionList: Schema_optionalKey(ExclusionList),
    }),
);

export type UpdateAutoManagementRequest =
  typeof UpdateAutoManagementRequest.Type;

export const ServiceQuota = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceCode: Schema_optionalKey(ServiceCode),
    ServiceName: Schema_optionalKey(Schema_String),
    QuotaArn: Schema_optionalKey(Schema_String),
    QuotaCode: Schema_optionalKey(QuotaCode),
    QuotaName: Schema_optionalKey(Schema_String),
    Value: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(10000000000).annotate({
          expected: "a value less than or equal to 10000000000",
        }),
      ),
    ),
    Unit: Schema_optionalKey(Schema_String),
    Adjustable: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    GlobalQuota: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    UsageMetric: Schema_optionalKey(MetricInfo),
    Period: Schema_optionalKey(QuotaPeriod),
    ErrorReason: Schema_optionalKey(ErrorReason),
    QuotaAppliedAtLevel: Schema_optionalKey(AppliedLevelEnum),
    QuotaContext: Schema_optionalKey(QuotaContextInfo),
    Description: Schema_optionalKey(QuotaDescription),
  }).annotate({ identifier: "ServiceQuota" }),
);

export type ServiceQuota = typeof ServiceQuota.Type;

export const RequestedServiceQuotaChange = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_optionalKey(RequestId),
      RequestType: Schema_optionalKey(RequestType),
      CaseId: Schema_optionalKey(Schema_String),
      ServiceCode: Schema_optionalKey(ServiceCode),
      ServiceName: Schema_optionalKey(Schema_String),
      QuotaCode: Schema_optionalKey(QuotaCode),
      QuotaName: Schema_optionalKey(Schema_String),
      DesiredValue: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(10000000000).annotate({
            expected: "a value less than or equal to 10000000000",
          }),
        ),
      ),
      Status: Schema_optionalKey(RequestStatus),
      Created: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastUpdated: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Requester: Schema_optionalKey(Schema_String),
      QuotaArn: Schema_optionalKey(Schema_String),
      GlobalQuota: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      Unit: Schema_optionalKey(Schema_String),
      QuotaRequestedAtLevel: Schema_optionalKey(AppliedLevelEnum),
      QuotaContext: Schema_optionalKey(QuotaContextInfo),
    }).annotate({ identifier: "RequestedServiceQuotaChange" }),
);

export type RequestedServiceQuotaChange =
  typeof RequestedServiceQuotaChange.Type;

export const GetAutoManagementConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OptInLevel: Schema_optionalKey(OptInLevel),
      OptInType: Schema_optionalKey(OptInType),
      NotificationArn: Schema_optionalKey(AmazonResourceName),
      OptInStatus: Schema_optionalKey(OptInStatus),
      ExclusionList: Schema_optionalKey(ExclusionQuotaList),
    }),
  );

export type GetAutoManagementConfigurationResponse =
  typeof GetAutoManagementConfigurationResponse.Type;

export const GetAWSDefaultServiceQuotaResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Quota: Schema_optionalKey(ServiceQuota),
    }),
  );

export type GetAWSDefaultServiceQuotaResponse =
  typeof GetAWSDefaultServiceQuotaResponse.Type;

export const GetServiceQuotaResponse = GetAWSDefaultServiceQuotaResponse;

export type GetServiceQuotaResponse = typeof GetServiceQuotaResponse.Type;

export const ListAWSDefaultServiceQuotasResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
      Quotas: Schema_optionalKey(Schema_Array(ServiceQuota)),
    }),
  );

export type ListAWSDefaultServiceQuotasResponse =
  typeof ListAWSDefaultServiceQuotasResponse.Type;

export const ListServiceQuotasResponse = ListAWSDefaultServiceQuotasResponse;

export type ListServiceQuotasResponse = typeof ListServiceQuotasResponse.Type;

export const GetRequestedServiceQuotaChangeResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RequestedQuota: Schema_optionalKey(RequestedServiceQuotaChange),
    }),
  );

export type GetRequestedServiceQuotaChangeResponse =
  typeof GetRequestedServiceQuotaChangeResponse.Type;

export const ListRequestedServiceQuotaChangeHistoryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
      RequestedQuotas: Schema_optionalKey(
        Schema_Array(RequestedServiceQuotaChange),
      ),
    }),
  );

export type ListRequestedServiceQuotaChangeHistoryResponse =
  typeof ListRequestedServiceQuotaChangeHistoryResponse.Type;

export const ListRequestedServiceQuotaChangeHistoryByQuotaResponse =
  ListRequestedServiceQuotaChangeHistoryResponse;

export type ListRequestedServiceQuotaChangeHistoryByQuotaResponse =
  typeof ListRequestedServiceQuotaChangeHistoryByQuotaResponse.Type;

export const RequestServiceQuotaIncreaseResponse =
  GetRequestedServiceQuotaChangeResponse;

export type RequestServiceQuotaIncreaseResponse =
  typeof RequestServiceQuotaIncreaseResponse.Type;
