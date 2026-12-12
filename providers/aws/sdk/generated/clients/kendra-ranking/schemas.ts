// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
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
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_-]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\P{C}*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^$|[\\x00-\\x7F]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9-]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9-]$", "u")),
);

export const RescoreExecutionPlanName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1000),
    schemaPattern.annotate({ identifier: "RescoreExecutionPlanName" }),
  ),
);

export type RescoreExecutionPlanName = typeof RescoreExecutionPlanName.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1000),
    schemaPattern_2.annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const CapacityUnitsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RescoreCapacityUnits: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "CapacityUnitsConfiguration" }),
);

export type CapacityUnitsConfiguration = typeof CapacityUnitsConfiguration.Type;

export const ClientTokenName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_3.annotate({ identifier: "ClientTokenName" }),
  ),
);

export type ClientTokenName = typeof ClientTokenName.Type;

export const RescoreExecutionPlanId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(36),
    Schema_isMaxCodePoints(36),
    schemaPattern_4.annotate({ identifier: "RescoreExecutionPlanId" }),
  ),
);

export type RescoreExecutionPlanId = typeof RescoreExecutionPlanId.Type;

export const RescoreExecutionPlanArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1284),
    schemaPattern_5.annotate({ identifier: "RescoreExecutionPlanArn" }),
  ),
);

export type RescoreExecutionPlanArn = typeof RescoreExecutionPlanArn.Type;

export const ErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_2.annotate({ identifier: "ErrorMessage" }),
  ),
);

export type ErrorMessage = typeof ErrorMessage.Type;

export const RescoreExecutionPlanStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("UPDATING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("DELETING"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "RescoreExecutionPlanStatus" }),
);

export type RescoreExecutionPlanStatus = typeof RescoreExecutionPlanStatus.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(800),
    schemaPattern_2.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011).annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const SearchQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1000).annotate({ identifier: "SearchQuery" }),
  ),
);

export type SearchQuery = typeof SearchQuery.Type;

export const RescoreId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(36),
    schemaPattern_6.annotate({ identifier: "RescoreId" }),
  ),
);

export type RescoreId = typeof RescoreId.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const DocumentId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "DocumentId" }),
  ),
);

export type DocumentId = typeof DocumentId.Type;

export const GroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "GroupId" }),
  ),
);

export type GroupId = typeof GroupId.Type;

export const DocumentTitle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "DocumentTitle" }),
  ),
);

export type DocumentTitle = typeof DocumentTitle.Type;

export const DocumentBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_2.annotate({ identifier: "DocumentBody" }),
  ),
);

export type DocumentBody = typeof DocumentBody.Type;

export const Tokens = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "Tokens" }),
  ),
);

export type Tokens = typeof Tokens.Type;

export const DeleteRescoreExecutionPlanRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: RescoreExecutionPlanId,
    }),
  );

export type DeleteRescoreExecutionPlanRequest =
  typeof DeleteRescoreExecutionPlanRequest.Type;

export const DescribeRescoreExecutionPlanRequest =
  DeleteRescoreExecutionPlanRequest;

export type DescribeRescoreExecutionPlanRequest =
  typeof DescribeRescoreExecutionPlanRequest.Type;

export const UpdateRescoreExecutionPlanRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: RescoreExecutionPlanId,
      Name: Schema_optionalKey(RescoreExecutionPlanName),
      Description: Schema_optionalKey(Description),
      CapacityUnits: Schema_optionalKey(CapacityUnitsConfiguration),
    }),
  );

export type UpdateRescoreExecutionPlanRequest =
  typeof UpdateRescoreExecutionPlanRequest.Type;

export const CreateRescoreExecutionPlanResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: RescoreExecutionPlanId,
      Arn: RescoreExecutionPlanArn,
    }),
  );

export type CreateRescoreExecutionPlanResponse =
  typeof CreateRescoreExecutionPlanResponse.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(ErrorMessage),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ServiceQuotaExceededException = ValidationException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const AccessDeniedException = ValidationException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = ValidationException;

export type ConflictException = typeof ConflictException.Type;

export const ThrottlingException = ValidationException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = ValidationException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ValidationException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ResourceUnavailableException = ValidationException;

export type ResourceUnavailableException =
  typeof ResourceUnavailableException.Type;

export const DescribeRescoreExecutionPlanResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_optionalKey(RescoreExecutionPlanId),
      Arn: Schema_optionalKey(RescoreExecutionPlanArn),
      Name: Schema_optionalKey(RescoreExecutionPlanName),
      Description: Schema_optionalKey(Description),
      CapacityUnits: Schema_optionalKey(CapacityUnitsConfiguration),
      CreatedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UpdatedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Status: Schema_optionalKey(RescoreExecutionPlanStatus),
      ErrorMessage: Schema_optionalKey(ErrorMessage),
    }),
  );

export type DescribeRescoreExecutionPlanResponse =
  typeof DescribeRescoreExecutionPlanResponse.Type;

export const RescoreExecutionPlanSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_optionalKey(RescoreExecutionPlanName),
      Id: Schema_optionalKey(RescoreExecutionPlanId),
      CreatedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UpdatedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Status: Schema_optionalKey(RescoreExecutionPlanStatus),
    }).annotate({ identifier: "RescoreExecutionPlanSummary" }),
);

export type RescoreExecutionPlanSummary =
  typeof RescoreExecutionPlanSummary.Type;

export const ListRescoreExecutionPlansRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    }),
  );

export type ListRescoreExecutionPlansRequest =
  typeof ListRescoreExecutionPlansRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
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

export const RescoreResultItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DocumentId: Schema_optionalKey(DocumentId),
    Score: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(-100000).annotate({
          expected: "a value greater than or equal to -100000",
        }),
        Schema_isLessThanOrEqualTo(100000).annotate({
          expected: "a value less than or equal to 100000",
        }),
      ),
    ),
  }).annotate({ identifier: "RescoreResultItem" }),
);

export type RescoreResultItem = typeof RescoreResultItem.Type;

export const Document = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: DocumentId,
    GroupId: Schema_optionalKey(GroupId),
    Title: Schema_optionalKey(DocumentTitle),
    Body: Schema_optionalKey(DocumentBody),
    TokenizedTitle: Schema_optionalKey(
      Schema_Array(Tokens).check(Schema_isMinLength(1)),
    ),
    TokenizedBody: Schema_optionalKey(
      Schema_Array(Tokens).check(Schema_isMinLength(1)),
    ),
    OriginalScore: Schema_Number.annotate({ format: "float" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(-100000).annotate({
        expected: "a value greater than or equal to -100000",
      }),
      Schema_isLessThanOrEqualTo(100000).annotate({
        expected: "a value less than or equal to 100000",
      }),
    ),
  }).annotate({ identifier: "Document" }),
);

export type Document = typeof Document.Type;

export const ListRescoreExecutionPlansResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SummaryItems: Schema_optionalKey(
        Schema_Array(RescoreExecutionPlanSummary),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListRescoreExecutionPlansResponse =
  typeof ListRescoreExecutionPlansResponse.Type;

export const CreateRescoreExecutionPlanRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: RescoreExecutionPlanName,
      Description: Schema_optionalKey(Description),
      CapacityUnits: Schema_optionalKey(CapacityUnitsConfiguration),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
      ClientToken: Schema_optionalKey(ClientTokenName),
    }),
  );

export type CreateRescoreExecutionPlanRequest =
  typeof CreateRescoreExecutionPlanRequest.Type;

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
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const RescoreResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RescoreId: Schema_optionalKey(RescoreId),
    ResultItems: Schema_optionalKey(
      Schema_Array(RescoreResultItem).check(Schema_isMinLength(1)),
    ),
  }),
);

export type RescoreResult = typeof RescoreResult.Type;

export const RescoreRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RescoreExecutionPlanId: RescoreExecutionPlanId,
    SearchQuery: SearchQuery,
    Documents: Schema_Array(Document).check(Schema_isMinLength(1)),
  }),
);

export type RescoreRequest = typeof RescoreRequest.Type;
