// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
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
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9.-]*$", "u")),
);

export const DescribeReportCreationInput = /* @__PURE__ */ initializeSchema(
  () => Schema_Record(Schema_String, Schema_Never),
);

export type DescribeReportCreationInput =
  typeof DescribeReportCreationInput.Type;

export const DescribeReportCreationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Status: Schema_optionalKey(Schema_String),
      S3Location: Schema_optionalKey(Schema_String),
      StartDate: Schema_optionalKey(Schema_String),
      ErrorMessage: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeReportCreationOutput =
  typeof DescribeReportCreationOutput.Type;

export const ExceptionMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "ExceptionMessage" }),
  ),
);

export type ExceptionMessage = typeof ExceptionMessage.Type;

export const TargetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(6),
    Schema_isMaxCodePoints(68),
    schemaPattern.annotate({ identifier: "TargetId" }),
  ),
);

export type TargetId = typeof TargetId.Type;

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "Region" }),
  ),
);

export type Region = typeof Region.Type;

export const AmazonResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "AmazonResourceType" }),
  ),
);

export type AmazonResourceType = typeof AmazonResourceType.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const GroupByAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TARGET_ID"),
    Schema_Literal("REGION"),
    Schema_Literal("RESOURCE_TYPE"),
  ]).annotate({ identifier: "GroupByAttribute" }),
);

export type GroupByAttribute = typeof GroupByAttribute.Type;

export const PaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048),
    schemaPattern_2.annotate({ identifier: "PaginationToken" }),
  ),
);

export type PaginationToken = typeof PaginationToken.Type;

export const ResourceARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011),
    schemaPattern_2.annotate({ identifier: "ResourceARN" }),
  ),
);

export type ResourceARN = typeof ResourceARN.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const S3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(63),
    schemaPattern_3.annotate({ identifier: "S3Bucket" }),
  ),
);

export type S3Bucket = typeof S3Bucket.Type;

export const TargetIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACCOUNT"),
    Schema_Literal("OU"),
    Schema_Literal("ROOT"),
  ]).annotate({ identifier: "TargetIdType" }),
);

export type TargetIdType = typeof TargetIdType.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("InternalServiceException"),
    Schema_Literal("InvalidParameterException"),
  ]).annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode = typeof ErrorCode.Type;

export const ConstraintViolationException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_optionalKey(ExceptionMessage),
    }),
);

export type ConstraintViolationException =
  typeof ConstraintViolationException.Type;

export const InvalidParameterException = ConstraintViolationException;

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const ThrottledException = ConstraintViolationException;

export type ThrottledException = typeof ThrottledException.Type;

export const InternalServiceException = ConstraintViolationException;

export type InternalServiceException = typeof InternalServiceException.Type;

export const PaginationTokenExpiredException = ConstraintViolationException;

export type PaginationTokenExpiredException =
  typeof PaginationTokenExpiredException.Type;

export const ConcurrentModificationException = ConstraintViolationException;

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const RequiredTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceType: Schema_optionalKey(Schema_String),
    CloudFormationResourceTypes: Schema_optionalKey(
      Schema_Array(Schema_String),
    ),
    ReportingTagKeys: Schema_optionalKey(Schema_Array(TagKey)),
  }).annotate({ identifier: "RequiredTag" }),
);

export type RequiredTag = typeof RequiredTag.Type;

export const ComplianceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NoncompliantKeys: Schema_optionalKey(Schema_Array(TagKey)),
    KeysWithNoncompliantValues: Schema_optionalKey(Schema_Array(TagKey)),
    MissingTagKeys: Schema_optionalKey(Schema_Array(TagKey)),
    ComplianceStatus: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "ComplianceDetails" }),
);

export type ComplianceDetails = typeof ComplianceDetails.Type;

export const GetComplianceSummaryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TargetIdFilters: Schema_optionalKey(
      Schema_Array(TargetId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    RegionFilters: Schema_optionalKey(
      Schema_Array(Region).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    ResourceTypeFilters: Schema_optionalKey(Schema_Array(AmazonResourceType)),
    TagKeyFilters: Schema_optionalKey(
      Schema_Array(TagKey).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    ),
    GroupBy: Schema_optionalKey(Schema_Array(GroupByAttribute)),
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
    PaginationToken: Schema_optionalKey(PaginationToken),
  }),
);

export type GetComplianceSummaryInput = typeof GetComplianceSummaryInput.Type;

export const GetTagKeysInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PaginationToken: Schema_optionalKey(PaginationToken),
  }),
);

export type GetTagKeysInput = typeof GetTagKeysInput.Type;

export const GetTagKeysOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PaginationToken: Schema_optionalKey(PaginationToken),
    TagKeys: Schema_optionalKey(Schema_Array(TagKey)),
  }),
);

export type GetTagKeysOutput = typeof GetTagKeysOutput.Type;

export const GetTagValuesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PaginationToken: Schema_optionalKey(PaginationToken),
    Key: TagKey,
  }),
);

export type GetTagValuesInput = typeof GetTagValuesInput.Type;

export const ListRequiredTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(PaginationToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
    ),
  }),
);

export type ListRequiredTagsInput = typeof ListRequiredTagsInput.Type;

export const UntagResourcesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARNList: Schema_Array(ResourceARN).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(20),
    ),
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type UntagResourcesInput = typeof UntagResourcesInput.Type;

export const GetTagValuesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PaginationToken: Schema_optionalKey(PaginationToken),
    TagValues: Schema_optionalKey(Schema_Array(TagValue)),
  }),
);

export type GetTagValuesOutput = typeof GetTagValuesOutput.Type;

export const TagFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(TagKey),
    Values: Schema_optionalKey(
      Schema_Array(TagValue).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(20),
      ),
    ),
  }).annotate({ identifier: "TagFilter" }),
);

export type TagFilter = typeof TagFilter.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValue).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const StartReportCreationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Bucket: S3Bucket,
  }),
);

export type StartReportCreationInput = typeof StartReportCreationInput.Type;

export const Summary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LastUpdated: Schema_optionalKey(Schema_String),
    TargetId: Schema_optionalKey(TargetId),
    TargetIdType: Schema_optionalKey(TargetIdType),
    Region: Schema_optionalKey(Region),
    ResourceType: Schema_optionalKey(AmazonResourceType),
    NonCompliantResources: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }).annotate({ identifier: "Summary" }),
);

export type Summary = typeof Summary.Type;

export const FailureInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StatusCode: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    ErrorCode: Schema_optionalKey(ErrorCode),
    ErrorMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "FailureInfo" }),
);

export type FailureInfo = typeof FailureInfo.Type;

export const ListRequiredTagsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RequiredTags: Schema_optionalKey(Schema_Array(RequiredTag)),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListRequiredTagsOutput = typeof ListRequiredTagsOutput.Type;

export const GetResourcesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PaginationToken: Schema_optionalKey(PaginationToken),
    TagFilters: Schema_optionalKey(
      Schema_Array(TagFilter).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    ResourcesPerPage: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    TagsPerPage: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ResourceTypeFilters: Schema_optionalKey(Schema_Array(AmazonResourceType)),
    IncludeComplianceDetails: Schema_optionalKey(Schema_Boolean),
    ExcludeCompliantResources: Schema_optionalKey(Schema_Boolean),
    ResourceARNList: Schema_optionalKey(
      Schema_Array(ResourceARN).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
  }),
);

export type GetResourcesInput = typeof GetResourcesInput.Type;

export const TagResourcesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARNList: Schema_Array(ResourceARN).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(20),
    ),
    Tags: TagMap,
  }),
);

export type TagResourcesInput = typeof TagResourcesInput.Type;

export const ResourceTagMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_optionalKey(ResourceARN),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
    ComplianceDetails: Schema_optionalKey(ComplianceDetails),
  }).annotate({ identifier: "ResourceTagMapping" }),
);

export type ResourceTagMapping = typeof ResourceTagMapping.Type;

export const GetComplianceSummaryOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SummaryList: Schema_optionalKey(Schema_Array(Summary)),
    PaginationToken: Schema_optionalKey(PaginationToken),
  }),
);

export type GetComplianceSummaryOutput = typeof GetComplianceSummaryOutput.Type;

export const FailedResourcesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, FailureInfo).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_2,
      ),
    ).annotate({
      identifier: "FailedResourcesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FailedResourcesMap = typeof FailedResourcesMap.Type;

export const GetResourcesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PaginationToken: Schema_optionalKey(PaginationToken),
    ResourceTagMappingList: Schema_optionalKey(
      Schema_Array(ResourceTagMapping),
    ),
  }),
);

export type GetResourcesOutput = typeof GetResourcesOutput.Type;

export const TagResourcesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FailedResourcesMap: Schema_optionalKey(FailedResourcesMap),
  }),
);

export type TagResourcesOutput = typeof TagResourcesOutput.Type;

export const UntagResourcesOutput = TagResourcesOutput;

export type UntagResourcesOutput = typeof UntagResourcesOutput.Type;
