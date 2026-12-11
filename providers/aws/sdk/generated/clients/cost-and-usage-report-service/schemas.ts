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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z!\\-_.*'()]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_\\.\\-=]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_\\.\\-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z!\\-_.*'()/]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-cn)?:billing::[0-9]{12}:billingview\\/)?[a-zA-Z0-9_\\+=\\.\\-@].{1,30}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[0-9]{8}[T][0-9]{6}([Z]|[+-][0-9]{4})$", "u"),
  ),
);

export const DeleteReportDefinitionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResponseMessage: Schema_optionalKey(Schema_String),
    }),
);

export type DeleteReportDefinitionResponse =
  typeof DeleteReportDefinitionResponse.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const InternalErrorException = ValidationException;

export type InternalErrorException = typeof InternalErrorException.Type;

export const ResourceNotFoundException = ValidationException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const DuplicateReportNameException = ValidationException;

export type DuplicateReportNameException =
  typeof DuplicateReportNameException.Type;

export const ReportLimitReachedException = ValidationException;

export type ReportLimitReachedException =
  typeof ReportLimitReachedException.Type;

export const ReportName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "ReportName" }),
  ),
);

export type ReportName = typeof ReportName.Type;

export const GenericString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "GenericString" }),
  ),
);

export type GenericString = typeof GenericString.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TimeUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HOURLY"),
    Schema_Literal("DAILY"),
    Schema_Literal("MONTHLY"),
  ]).annotate({ identifier: "TimeUnit" }),
);

export type TimeUnit = typeof TimeUnit.Type;

export const ReportFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("textORcsv"),
    Schema_Literal("Parquet"),
  ]).annotate({ identifier: "ReportFormat" }),
);

export type ReportFormat = typeof ReportFormat.Type;

export const CompressionFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ZIP"),
    Schema_Literal("GZIP"),
    Schema_Literal("Parquet"),
  ]).annotate({ identifier: "CompressionFormat" }),
);

export type CompressionFormat = typeof CompressionFormat.Type;

export const SchemaElement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("RESOURCES"),
    Schema_Literal("SPLIT_COST_ALLOCATION_DATA"),
    Schema_Literal("MANUAL_DISCOUNT_COMPATIBILITY"),
  ]).annotate({ identifier: "SchemaElement" }),
);

export type SchemaElement = typeof SchemaElement.Type;

export const S3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_4.annotate({ identifier: "S3Bucket" }),
  ),
);

export type S3Bucket = typeof S3Bucket.Type;

export const S3Prefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_5.annotate({ identifier: "S3Prefix" }),
  ),
);

export type S3Prefix = typeof S3Prefix.Type;

export const AWSRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("af-south-1"),
    Schema_Literal("ap-east-1"),
    Schema_Literal("ap-south-1"),
    Schema_Literal("ap-south-2"),
    Schema_Literal("ap-southeast-1"),
    Schema_Literal("ap-southeast-2"),
    Schema_Literal("ap-southeast-3"),
    Schema_Literal("ap-northeast-1"),
    Schema_Literal("ap-northeast-2"),
    Schema_Literal("ap-northeast-3"),
    Schema_Literal("ca-central-1"),
    Schema_Literal("eu-central-1"),
    Schema_Literal("eu-central-2"),
    Schema_Literal("eu-west-1"),
    Schema_Literal("eu-west-2"),
    Schema_Literal("eu-west-3"),
    Schema_Literal("eu-north-1"),
    Schema_Literal("eu-south-1"),
    Schema_Literal("eu-south-2"),
    Schema_Literal("me-central-1"),
    Schema_Literal("me-south-1"),
    Schema_Literal("sa-east-1"),
    Schema_Literal("us-east-1"),
    Schema_Literal("us-east-2"),
    Schema_Literal("us-west-1"),
    Schema_Literal("us-west-2"),
    Schema_Literal("cn-north-1"),
    Schema_Literal("cn-northwest-1"),
  ]).annotate({ identifier: "AWSRegion" }),
);

export type AWSRegion = typeof AWSRegion.Type;

export const AdditionalArtifact = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("REDSHIFT"),
    Schema_Literal("QUICKSIGHT"),
    Schema_Literal("ATHENA"),
  ]).annotate({ identifier: "AdditionalArtifact" }),
);

export type AdditionalArtifact = typeof AdditionalArtifact.Type;

export const ReportVersioning = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATE_NEW_REPORT"),
    Schema_Literal("OVERWRITE_REPORT"),
  ]).annotate({ identifier: "ReportVersioning" }),
);

export type ReportVersioning = typeof ReportVersioning.Type;

export const BillingViewArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(128),
    schemaPattern_6.annotate({ identifier: "BillingViewArn" }),
  ),
);

export type BillingViewArn = typeof BillingViewArn.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const LastDelivery = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(16),
    Schema_isMaxCodePoints(20),
    schemaPattern_7.annotate({ identifier: "LastDelivery" }),
  ),
);

export type LastDelivery = typeof LastDelivery.Type;

export const LastStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SUCCESS"),
    Schema_Literal("ERROR_PERMISSIONS"),
    Schema_Literal("ERROR_NO_BUCKET"),
  ]).annotate({ identifier: "LastStatus" }),
);

export type LastStatus = typeof LastStatus.Type;

export const DeleteReportDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReportName: ReportName,
    }),
);

export type DeleteReportDefinitionRequest =
  typeof DeleteReportDefinitionRequest.Type;

export const ListTagsForResourceRequest = DeleteReportDefinitionRequest;

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const DescribeReportDefinitionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema_isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(GenericString),
    }),
  );

export type DescribeReportDefinitionsRequest =
  typeof DescribeReportDefinitionsRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReportName: ReportName,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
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

export const ReportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lastDelivery: Schema_optionalKey(LastDelivery),
    lastStatus: Schema_optionalKey(LastStatus),
  }).annotate({ identifier: "ReportStatus" }),
);

export type ReportStatus = typeof ReportStatus.Type;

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
    ReportName: ReportName,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ReportDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReportName: ReportName,
    TimeUnit: TimeUnit,
    Format: ReportFormat,
    Compression: CompressionFormat,
    AdditionalSchemaElements: Schema_Array(SchemaElement),
    S3Bucket: S3Bucket,
    S3Prefix: S3Prefix,
    S3Region: AWSRegion,
    AdditionalArtifacts: Schema_optionalKey(Schema_Array(AdditionalArtifact)),
    RefreshClosedReports: Schema_optionalKey(Schema_Boolean),
    ReportVersioning: Schema_optionalKey(ReportVersioning),
    BillingViewArn: Schema_optionalKey(BillingViewArn),
    ReportStatus: Schema_optionalKey(ReportStatus),
  }).annotate({ identifier: "ReportDefinition" }),
);

export type ReportDefinition = typeof ReportDefinition.Type;

export const DescribeReportDefinitionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReportDefinitions: Schema_optionalKey(Schema_Array(ReportDefinition)),
      NextToken: Schema_optionalKey(GenericString),
    }),
  );

export type DescribeReportDefinitionsResponse =
  typeof DescribeReportDefinitionsResponse.Type;

export const ModifyReportDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReportName: ReportName,
      ReportDefinition: ReportDefinition,
    }),
);

export type ModifyReportDefinitionRequest =
  typeof ModifyReportDefinitionRequest.Type;

export const PutReportDefinitionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReportDefinition: ReportDefinition,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type PutReportDefinitionRequest = typeof PutReportDefinitionRequest.Type;
