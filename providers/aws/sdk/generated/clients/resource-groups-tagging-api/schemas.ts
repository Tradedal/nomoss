// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  Literal,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9.-]*$", "u")),
);

export const DescribeReportCreationInput = /* @__PURE__ */ initializeSchema(
  () => Schema_Record(Schema_String, Never),
);

export type DescribeReportCreationInput =
  typeof DescribeReportCreationInput.Type;

export const DescribeReportCreationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: optionalKey(Schema_String),
      S3Location: optionalKey(Schema_String),
      StartDate: optionalKey(Schema_String),
      ErrorMessage: optionalKey(Schema_String),
    }),
);

export type DescribeReportCreationOutput =
  typeof DescribeReportCreationOutput.Type;

export const ExceptionMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048).annotate({ identifier: "ExceptionMessage" }),
  ),
);

export type ExceptionMessage = typeof ExceptionMessage.Type;

export const TargetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(6),
    isMaxCodePoints(68),
    schemaPattern.annotate({ identifier: "TargetId" }),
  ),
);

export type TargetId = typeof TargetId.Type;

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "Region" }),
  ),
);

export type Region = typeof Region.Type;

export const AmazonResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "AmazonResourceType" }),
  ),
);

export type AmazonResourceType = typeof AmazonResourceType.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const GroupByAttribute = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TARGET_ID"),
    Literal("REGION"),
    Literal("RESOURCE_TYPE"),
  ]).annotate({ identifier: "GroupByAttribute" }),
);

export type GroupByAttribute = typeof GroupByAttribute.Type;

export const PaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048),
    schemaPattern_2.annotate({ identifier: "PaginationToken" }),
  ),
);

export type PaginationToken = typeof PaginationToken.Type;

export const ResourceARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1011),
    schemaPattern_2.annotate({ identifier: "ResourceARN" }),
  ),
);

export type ResourceARN = typeof ResourceARN.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const S3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(63),
    schemaPattern_3.annotate({ identifier: "S3Bucket" }),
  ),
);

export type S3Bucket = typeof S3Bucket.Type;

export const TargetIdType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACCOUNT"), Literal("OU"), Literal("ROOT")]).annotate({
    identifier: "TargetIdType",
  }),
);

export type TargetIdType = typeof TargetIdType.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("InternalServiceException"),
    Literal("InvalidParameterException"),
  ]).annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode = typeof ErrorCode.Type;

export const ConstraintViolationException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: optionalKey(ExceptionMessage),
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
  Struct({
    ResourceType: optionalKey(Schema_String),
    CloudFormationResourceTypes: optionalKey(Schema_Array(Schema_String)),
    ReportingTagKeys: optionalKey(Schema_Array(TagKey)),
  }).annotate({ identifier: "RequiredTag" }),
);

export type RequiredTag = typeof RequiredTag.Type;

export const ComplianceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NoncompliantKeys: optionalKey(Schema_Array(TagKey)),
    KeysWithNoncompliantValues: optionalKey(Schema_Array(TagKey)),
    MissingTagKeys: optionalKey(Schema_Array(TagKey)),
    ComplianceStatus: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "ComplianceDetails" }),
);

export type ComplianceDetails = typeof ComplianceDetails.Type;

export const GetComplianceSummaryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetIdFilters: optionalKey(
      Schema_Array(TargetId).check(isMinLength(1), isMaxLength(100)),
    ),
    RegionFilters: optionalKey(
      Schema_Array(Region).check(isMinLength(1), isMaxLength(100)),
    ),
    ResourceTypeFilters: optionalKey(Schema_Array(AmazonResourceType)),
    TagKeyFilters: optionalKey(
      Schema_Array(TagKey).check(isMinLength(1), isMaxLength(50)),
    ),
    GroupBy: optionalKey(Schema_Array(GroupByAttribute)),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    PaginationToken: optionalKey(PaginationToken),
  }),
);

export type GetComplianceSummaryInput = typeof GetComplianceSummaryInput.Type;

export const GetTagKeysInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PaginationToken: optionalKey(PaginationToken),
  }),
);

export type GetTagKeysInput = typeof GetTagKeysInput.Type;

export const GetTagKeysOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PaginationToken: optionalKey(PaginationToken),
    TagKeys: optionalKey(Schema_Array(TagKey)),
  }),
);

export type GetTagKeysOutput = typeof GetTagKeysOutput.Type;

export const GetTagValuesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PaginationToken: optionalKey(PaginationToken),
    Key: TagKey,
  }),
);

export type GetTagValuesInput = typeof GetTagValuesInput.Type;

export const ListRequiredTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(PaginationToken),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
    ),
  }),
);

export type ListRequiredTagsInput = typeof ListRequiredTagsInput.Type;

export const UntagResourcesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARNList: Schema_Array(ResourceARN).check(
      isMinLength(1),
      isMaxLength(20),
    ),
    TagKeys: Schema_Array(TagKey).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type UntagResourcesInput = typeof UntagResourcesInput.Type;

export const GetTagValuesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PaginationToken: optionalKey(PaginationToken),
    TagValues: optionalKey(Schema_Array(TagValue)),
  }),
);

export type GetTagValuesOutput = typeof GetTagValuesOutput.Type;

export const TagFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(TagKey),
    Values: optionalKey(
      Schema_Array(TagValue).check(isMinLength(0), isMaxLength(20)),
    ),
  }).annotate({ identifier: "TagFilter" }),
);

export type TagFilter = typeof TagFilter.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValue).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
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
  Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const StartReportCreationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3Bucket: S3Bucket,
  }),
);

export type StartReportCreationInput = typeof StartReportCreationInput.Type;

export const Summary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LastUpdated: optionalKey(Schema_String),
    TargetId: optionalKey(TargetId),
    TargetIdType: optionalKey(TargetIdType),
    Region: optionalKey(Region),
    ResourceType: optionalKey(AmazonResourceType),
    NonCompliantResources: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
  }).annotate({ identifier: "Summary" }),
);

export type Summary = typeof Summary.Type;

export const FailureInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StatusCode: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    ErrorCode: optionalKey(ErrorCode),
    ErrorMessage: optionalKey(Schema_String),
  }).annotate({ identifier: "FailureInfo" }),
);

export type FailureInfo = typeof FailureInfo.Type;

export const ListRequiredTagsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RequiredTags: optionalKey(Schema_Array(RequiredTag)),
    NextToken: optionalKey(PaginationToken),
  }),
);

export type ListRequiredTagsOutput = typeof ListRequiredTagsOutput.Type;

export const GetResourcesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PaginationToken: optionalKey(PaginationToken),
    TagFilters: optionalKey(
      Schema_Array(TagFilter).check(isMinLength(0), isMaxLength(50)),
    ),
    ResourcesPerPage: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    TagsPerPage: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ResourceTypeFilters: optionalKey(Schema_Array(AmazonResourceType)),
    IncludeComplianceDetails: optionalKey(Schema_Boolean),
    ExcludeCompliantResources: optionalKey(Schema_Boolean),
    ResourceARNList: optionalKey(
      Schema_Array(ResourceARN).check(isMinLength(1), isMaxLength(100)),
    ),
  }),
);

export type GetResourcesInput = typeof GetResourcesInput.Type;

export const TagResourcesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARNList: Schema_Array(ResourceARN).check(
      isMinLength(1),
      isMaxLength(20),
    ),
    Tags: TagMap,
  }),
);

export type TagResourcesInput = typeof TagResourcesInput.Type;

export const ResourceTagMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: optionalKey(ResourceARN),
    Tags: optionalKey(Schema_Array(Tag)),
    ComplianceDetails: optionalKey(ComplianceDetails),
  }).annotate({ identifier: "ResourceTagMapping" }),
);

export type ResourceTagMapping = typeof ResourceTagMapping.Type;

export const GetComplianceSummaryOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SummaryList: optionalKey(Schema_Array(Summary)),
    PaginationToken: optionalKey(PaginationToken),
  }),
);

export type GetComplianceSummaryOutput = typeof GetComplianceSummaryOutput.Type;

export const FailedResourcesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, FailureInfo).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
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
  Struct({
    PaginationToken: optionalKey(PaginationToken),
    ResourceTagMappingList: optionalKey(Schema_Array(ResourceTagMapping)),
  }),
);

export type GetResourcesOutput = typeof GetResourcesOutput.Type;

export const TagResourcesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FailedResourcesMap: optionalKey(FailedResourcesMap),
  }),
);

export type TagResourcesOutput = typeof TagResourcesOutput.Type;

export const UntagResourcesOutput = TagResourcesOutput;

export type UntagResourcesOutput = typeof UntagResourcesOutput.Type;
