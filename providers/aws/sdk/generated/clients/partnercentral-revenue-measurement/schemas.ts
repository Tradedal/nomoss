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
  optionalKey,
  Array as Schema_Array,
  Date as Schema_Date,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!-~]{1,64}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^mrs-[a-z0-9]{13}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:partnercentral:[a-z0-9-]+:[0-9]{12}:catalog\\/[a-zA-Z]+\\/marketplace-revenue-share\\/mrs-[a-z0-9]{13}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[1-9][0-9]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:[a-z-]+:partnercentral:[a-z0-9-]+:[0-9]{12}:catalog\\/[a-zA-Z]+\\/marketplace-revenue-share\\/mrs-[a-z0-9]{13}|mrs-[a-z0-9]{13})$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{4}-\\d{2}-\\d{2}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{1,3}(\\.\\d{1,2})?$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^mrsa-[a-z0-9]{13}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x20-\\x7E]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x20-\\x7E]*$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w\\-:/.]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:[a-z-]+:partnercentral:[a-z0-9-]+:[0-9]{12}:catalog\\/[a-zA-Z]+\\/revenue-attribution\\/ra-[a-z0-9]{13}|ra-[a-z0-9]{13})$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^alloc-[a-z0-9]{13}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^raatask-[a-z0-9]{13}$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\S]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:partnercentral:[a-z0-9-]+:[0-9]{12}:catalog\\/[a-zA-Z]+\\/(revenue-attribution\\/[a-zA-Z0-9-]+|marketplace-revenue-share\\/mrs-[a-z0-9]{13})$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\x00-\\x1F\\x7F]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\x00-\\x1F\\x7F]*$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][.a-zA-Z0-9/-]{1,254}[a-zA-Z0-9]$", "u"),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x21-\\x7E]+$", "u")),
);

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    ServiceCode: optionalKey(Schema_String),
    QuotaCode: optionalKey(Schema_String),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_18,
    ),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_18,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_19,
      ),
    ),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const CatalogName = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AWS"), Literal("Sandbox")]).annotate({
    identifier: "CatalogName",
  }),
);

export type CatalogName = typeof CatalogName.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_19,
    ),
    Value: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_20,
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("REQUEST_VALIDATION_FAILED"),
    Literal("BUSINESS_VALIDATION_FAILED"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ServiceQuotaExceededExceptionReason =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("ATTRIBUTION_LIMIT_EXCEEDED"),
      Literal("TAG_LIMIT_EXCEEDED"),
    ]).annotate({ identifier: "ServiceQuotaExceededExceptionReason" }),
  );

export type ServiceQuotaExceededExceptionReason =
  typeof ServiceQuotaExceededExceptionReason.Type;

export const AccessDeniedExceptionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("ACCESS_DENIED").annotate({
      identifier: "AccessDeniedExceptionReason",
    }),
);

export type AccessDeniedExceptionReason =
  typeof AccessDeniedExceptionReason.Type;

export const ResourceNotFoundExceptionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("RESOURCE_NOT_FOUND").annotate({
      identifier: "ResourceNotFoundExceptionReason",
    }),
);

export type ResourceNotFoundExceptionReason =
  typeof ResourceNotFoundExceptionReason.Type;

export const ConflictExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CONFLICT_CLIENT_TOKEN"),
    Literal("CONCURRENT_MODIFICATION"),
    Literal("RESOURCE_ALREADY_EXISTS"),
    Literal("REVISION_MISMATCH"),
  ]).annotate({ identifier: "ConflictExceptionReason" }),
);

export type ConflictExceptionReason = typeof ConflictExceptionReason.Type;

export const AllocationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE"), Literal("INACTIVE")]).annotate({
    identifier: "AllocationStatus",
  }),
);

export type AllocationStatus = typeof AllocationStatus.Type;

export const TenancyModel = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("MULTI_TENANT"), Literal("SINGLE_TENANT")]).annotate({
    identifier: "TenancyModel",
  }),
);

export type TenancyModel = typeof TenancyModel.Type;

export const RevenueAttributionContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(1024), schemaPattern_9),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_22,
      ),
    ).annotate({
      identifier: "RevenueAttributionContext",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RevenueAttributionContext = typeof RevenueAttributionContext.Type;

export const MarketplaceProductSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProductId: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_11,
      ),
    ),
    ProductCode: optionalKey(Schema_String),
    ProductName: optionalKey(Schema_String),
  }).annotate({ identifier: "MarketplaceProductSummary" }),
);

export type MarketplaceProductSummary = typeof MarketplaceProductSummary.Type;

export const EntityType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("OFFER"), Literal("OPPORTUNITY")]).annotate({
    identifier: "EntityType",
  }),
);

export type EntityType = typeof EntityType.Type;

export const RevenueAttributionAllocationTaskStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("IN_PROGRESS"),
      Literal("COMPLETE"),
      Literal("FAILED"),
    ]).annotate({ identifier: "RevenueAttributionAllocationTaskStatus" }),
  );

export type RevenueAttributionAllocationTaskStatus =
  typeof RevenueAttributionAllocationTaskStatus.Type;

export const MarketplaceRevenueShareAllocationSortField =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("EffectiveFrom").annotate({
      identifier: "MarketplaceRevenueShareAllocationSortField",
    }),
  );

export type MarketplaceRevenueShareAllocationSortField =
  typeof MarketplaceRevenueShareAllocationSortField.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ASCENDING"), Literal("DESCENDING")]).annotate({
    identifier: "SortOrder",
  }),
);

export type SortOrder = typeof SortOrder.Type;

export const MarketplaceRevenueShareSortBy = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("LastModifiedDate").annotate({
      identifier: "MarketplaceRevenueShareSortBy",
    }),
);

export type MarketplaceRevenueShareSortBy =
  typeof MarketplaceRevenueShareSortBy.Type;

export const RevenueAttributionAllocationSortField =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("EffectiveFrom").annotate({
      identifier: "RevenueAttributionAllocationSortField",
    }),
  );

export type RevenueAttributionAllocationSortField =
  typeof RevenueAttributionAllocationSortField.Type;

export const AttributionSortBy = /* @__PURE__ */ initializeSchema(() =>
  Literal("LastModifiedDate").annotate({ identifier: "AttributionSortBy" }),
);

export type AttributionSortBy = typeof AttributionSortBy.Type;

export const ContextFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_22,
    ),
    Values: optionalKey(
      Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_9,
        ),
      ).check(isMinLength(1), isMaxLength(20)),
    ),
  }).annotate({ identifier: "ContextFilter" }),
);

export type ContextFilter = typeof ContextFilter.Type;

export const FieldValidationCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("REQUIRED_FIELD_MISSING"),
    Literal("DUPLICATE_VALUE"),
    Literal("INVALID_VALUE"),
    Literal("INVALID_STRING_FORMAT"),
    Literal("TOO_MANY_VALUES"),
    Literal("ACTION_NOT_PERMITTED"),
    Literal("INVALID_ENUM_VALUE"),
    Literal("INVALID_NUMBER_FORMAT"),
    Literal("INVALID_STRING_LENGTH"),
  ]).annotate({ identifier: "FieldValidationCode" }),
);

export type FieldValidationCode = typeof FieldValidationCode.Type;

export const RevenueAttributionAllocationAction =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("CREATE"), Literal("UPDATE")]).annotate({
      identifier: "RevenueAttributionAllocationAction",
    }),
  );

export type RevenueAttributionAllocationAction =
  typeof RevenueAttributionAllocationAction.Type;

export const RevenueAttributionAllocationErrorCode =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("ALLOCATION_CAP_EXCEEDED"),
      Literal("RESOURCE_NOT_FOUND"),
      Literal("IMMUTABLE_ALLOCATION"),
      Literal("ACCESS_DENIED"),
      Literal("INVALID_VALUE"),
      Literal("CONCURRENT_MODIFICATION"),
      Literal("INTERNAL_ERROR"),
    ]).annotate({ identifier: "RevenueAttributionAllocationErrorCode" }),
  );

export type RevenueAttributionAllocationErrorCode =
  typeof RevenueAttributionAllocationErrorCode.Type;

export const RevenueShareProductAccountType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("DEPLOYMENT"), Literal("ORGANIZATION")]).annotate({
      identifier: "RevenueShareProductAccountType",
    }),
);

export type RevenueShareProductAccountType =
  typeof RevenueShareProductAccountType.Type;

export const CreateMarketplaceRevenueShareAllocationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogName,
      MarketplaceRevenueShareIdentifier: Schema_String.check(
        isMinCodePoints(17),
        isMaxCodePoints(1011),
        schemaPattern_5,
      ),
      ClientToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
      MarketplaceRevenueShareRevision: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(19),
        schemaPattern_4,
      ),
      EffectiveFrom: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_6,
      ),
      EffectiveUntil: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_6,
      ),
      RevenueSharePercent: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(6),
        schemaPattern_7,
      ),
    }),
  );

export type CreateMarketplaceRevenueShareAllocationInput =
  typeof CreateMarketplaceRevenueShareAllocationInput.Type;

export const GetMarketplaceRevenueShareInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: CatalogName,
      Identifier: Schema_String.check(
        isMinCodePoints(17),
        isMaxCodePoints(1011),
        schemaPattern_5,
      ),
      Revision: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(19),
          schemaPattern_4,
        ),
      ),
    }),
);

export type GetMarketplaceRevenueShareInput =
  typeof GetMarketplaceRevenueShareInput.Type;

export const GetMarketplaceRevenueShareAllocationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogName,
      MarketplaceRevenueShareIdentifier: Schema_String.check(
        isMinCodePoints(17),
        isMaxCodePoints(1011),
        schemaPattern_5,
      ),
      MarketplaceRevenueShareAllocationId: Schema_String.check(
        isMinCodePoints(18),
        isMaxCodePoints(18),
        schemaPattern_8,
      ),
      MarketplaceRevenueShareRevision: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(19),
          schemaPattern_4,
        ),
      ),
    }),
  );

export type GetMarketplaceRevenueShareAllocationInput =
  typeof GetMarketplaceRevenueShareAllocationInput.Type;

export const GetRevenueAttributionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: CatalogName,
    Identifier: Schema_String.check(
      isMinCodePoints(16),
      isMaxCodePoints(1011),
      schemaPattern_12,
    ),
    Revision: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(19), schemaPattern_4),
    ),
  }),
);

export type GetRevenueAttributionInput = typeof GetRevenueAttributionInput.Type;

export const GetRevenueAttributionAllocationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogName,
      RevenueAttributionIdentifier: Schema_String.check(
        isMinCodePoints(16),
        isMaxCodePoints(1011),
        schemaPattern_12,
      ),
      RevenueAttributionAllocationId: Schema_String.check(
        isMinCodePoints(19),
        isMaxCodePoints(19),
        schemaPattern_13,
      ),
      RevenueAttributionRevision: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(19),
          schemaPattern_4,
        ),
      ),
    }),
  );

export type GetRevenueAttributionAllocationInput =
  typeof GetRevenueAttributionAllocationInput.Type;

export const GetRevenueAttributionAllocationsTaskInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogName,
      RevenueAttributionIdentifier: Schema_String.check(
        isMinCodePoints(16),
        isMaxCodePoints(1011),
        schemaPattern_12,
      ),
    }),
  );

export type GetRevenueAttributionAllocationsTaskInput =
  typeof GetRevenueAttributionAllocationsTaskInput.Type;

export const ListTagsForResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
    ),
  }),
);

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutput.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_18,
    ),
    tags: Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: Schema_String,
      Reason: ServiceQuotaExceededExceptionReason,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    Reason: AccessDeniedExceptionReason,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    Reason: ResourceNotFoundExceptionReason,
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    Reason: ConflictExceptionReason,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const CreateMarketplaceRevenueShareAllocationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MarketplaceRevenueShareAllocationId: Schema_String.check(
        isMinCodePoints(18),
        isMaxCodePoints(18),
        schemaPattern_8,
      ),
      MarketplaceRevenueShareIdentifier: Schema_String.check(
        isMinCodePoints(17),
        isMaxCodePoints(17),
        schemaPattern_2,
      ),
      EffectiveFrom: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_6,
      ),
      EffectiveUntil: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_6,
      ),
      RevenueSharePercent: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(6),
        schemaPattern_7,
      ),
      Status: AllocationStatus,
      CreatedDate: Schema_Date.annotate({ expected: "a valid Date" }),
      LastModifiedDate: Schema_Date.annotate({ expected: "a valid Date" }),
      MarketplaceRevenueShareRevision: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(19),
        schemaPattern_4,
      ),
      MarketplaceRevenueShareLatestRevision: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(19),
        schemaPattern_4,
      ),
    }),
  );

export type CreateMarketplaceRevenueShareAllocationOutput =
  typeof CreateMarketplaceRevenueShareAllocationOutput.Type;

export const GetMarketplaceRevenueShareAllocationOutput =
  CreateMarketplaceRevenueShareAllocationOutput;

export type GetMarketplaceRevenueShareAllocationOutput =
  typeof GetMarketplaceRevenueShareAllocationOutput.Type;

export const UpdateMarketplaceRevenueShareAllocationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogName,
      MarketplaceRevenueShareIdentifier: Schema_String.check(
        isMinCodePoints(17),
        isMaxCodePoints(1011),
        schemaPattern_5,
      ),
      MarketplaceRevenueShareAllocationId: Schema_String.check(
        isMinCodePoints(18),
        isMaxCodePoints(18),
        schemaPattern_8,
      ),
      MarketplaceRevenueShareRevision: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(19),
        schemaPattern_4,
      ),
      ClientToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
      RevenueSharePercent: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(6),
          schemaPattern_7,
        ),
      ),
      Status: optionalKey(AllocationStatus),
    }),
  );

export type UpdateMarketplaceRevenueShareAllocationInput =
  typeof UpdateMarketplaceRevenueShareAllocationInput.Type;

export const UpdateMarketplaceRevenueShareAllocationOutput =
  CreateMarketplaceRevenueShareAllocationOutput;

export type UpdateMarketplaceRevenueShareAllocationOutput =
  typeof UpdateMarketplaceRevenueShareAllocationOutput.Type;

export const MarketplaceRevenueShareAllocationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MarketplaceRevenueShareAllocationId: Schema_String.check(
        isMinCodePoints(18),
        isMaxCodePoints(18),
        schemaPattern_8,
      ),
      MarketplaceRevenueShareIdentifier: Schema_String.check(
        isMinCodePoints(17),
        isMaxCodePoints(17),
        schemaPattern_2,
      ),
      EffectiveFrom: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_6,
      ),
      EffectiveUntil: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_6,
      ),
      RevenueSharePercent: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(6),
        schemaPattern_7,
      ),
      Status: AllocationStatus,
      CreatedDate: Schema_Date.annotate({ expected: "a valid Date" }),
      LastModifiedDate: Schema_Date.annotate({ expected: "a valid Date" }),
    }).annotate({ identifier: "MarketplaceRevenueShareAllocationSummary" }),
  );

export type MarketplaceRevenueShareAllocationSummary =
  typeof MarketplaceRevenueShareAllocationSummary.Type;

export const CreateRevenueAttributionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: CatalogName,
      ClientToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_9,
      ),
      Description: optionalKey(
        Schema_String.check(isMaxCodePoints(1024), schemaPattern_10),
      ),
      TenancyModel: TenancyModel,
      ProductIdentifier: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_11,
        ),
      ),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
      Context: optionalKey(RevenueAttributionContext),
    }),
);

export type CreateRevenueAttributionInput =
  typeof CreateRevenueAttributionInput.Type;

export const UpdateRevenueAttributionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: CatalogName,
      Identifier: Schema_String.check(
        isMinCodePoints(16),
        isMaxCodePoints(1011),
        schemaPattern_12,
      ),
      ClientToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
      Description: optionalKey(
        Schema_String.check(isMaxCodePoints(1024), schemaPattern_10),
      ),
      Revision: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(19),
        schemaPattern_4,
      ),
      Context: optionalKey(RevenueAttributionContext),
    }),
);

export type UpdateRevenueAttributionInput =
  typeof UpdateRevenueAttributionInput.Type;

export const UpdateRevenueAttributionOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: Schema_String.check(
        isMinCodePoints(16),
        isMaxCodePoints(1011),
        schemaPattern_12,
      ),
      Arn: Schema_String,
      Description: optionalKey(Schema_String),
      LastModifiedDate: Schema_Date.annotate({ expected: "a valid Date" }),
      LatestRevision: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(19),
          schemaPattern_4,
        ),
      ),
      Context: optionalKey(RevenueAttributionContext),
    }),
);

export type UpdateRevenueAttributionOutput =
  typeof UpdateRevenueAttributionOutput.Type;

export const CreateRevenueAttributionOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: Schema_String.check(
        isMinCodePoints(16),
        isMaxCodePoints(1011),
        schemaPattern_12,
      ),
      Arn: Schema_String,
      Name: optionalKey(Schema_String),
      Description: optionalKey(Schema_String),
      TenancyModel: TenancyModel,
      MarketplaceProduct: optionalKey(MarketplaceProductSummary),
      Revision: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(19),
          schemaPattern_4,
        ),
      ),
      Context: optionalKey(RevenueAttributionContext),
    }),
);

export type CreateRevenueAttributionOutput =
  typeof CreateRevenueAttributionOutput.Type;

export const GetRevenueAttributionOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: Schema_String,
      Id: Schema_String.check(
        isMinCodePoints(16),
        isMaxCodePoints(1011),
        schemaPattern_12,
      ),
      Catalog: CatalogName,
      Name: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
      Description: optionalKey(Schema_String.check(isMaxCodePoints(1024))),
      TenancyModel: TenancyModel,
      MarketplaceProduct: optionalKey(MarketplaceProductSummary),
      CreatedDate: optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
      LastModifiedDate: optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
      Revision: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(19),
          schemaPattern_4,
        ),
      ),
      LatestRevision: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(19),
          schemaPattern_4,
        ),
      ),
      EffectiveFrom: optionalKey(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
      EffectiveUntil: optionalKey(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
      TotalActiveRevenueAttributionAllocationCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      TotalRevenueAttributionAllocationCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      Context: optionalKey(RevenueAttributionContext),
    }),
);

export type GetRevenueAttributionOutput =
  typeof GetRevenueAttributionOutput.Type;

export const AttributionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(Schema_String),
    Id: optionalKey(
      Schema_String.check(
        isMinCodePoints(16),
        isMaxCodePoints(1011),
        schemaPattern_12,
      ),
    ),
    Catalog: optionalKey(CatalogName),
    Name: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ),
    TenancyModel: TenancyModel,
    MarketplaceProduct: optionalKey(MarketplaceProductSummary),
    CreatedDate: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    LastModifiedDate: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    LatestRevision: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(19), schemaPattern_4),
    ),
    EffectiveFrom: optionalKey(
      Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_6,
      ),
    ),
    EffectiveUntil: optionalKey(
      Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_6,
      ),
    ),
    TotalActiveRevenueAttributionAllocationCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    TotalRevenueAttributionAllocationCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Context: optionalKey(RevenueAttributionContext),
  }).annotate({ identifier: "AttributionSummary" }),
);

export type AttributionSummary = typeof AttributionSummary.Type;

export const GetRevenueAttributionAllocationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RevenueAttributionAllocationId: Schema_String.check(
        isMinCodePoints(19),
        isMaxCodePoints(19),
        schemaPattern_13,
      ),
      RevenueAttributionIdentifier: Schema_String.check(
        isMinCodePoints(16),
        isMaxCodePoints(1011),
        schemaPattern_12,
      ),
      EntityType: EntityType,
      EntityIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_11,
      ),
      EntityName: optionalKey(Schema_String),
      CustomerAwsAccountId: Schema_String.annotate({
        format: "password",
      }).check(isMinCodePoints(12), isMaxCodePoints(12), schemaPattern_14),
      RevenueSharePercent: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(6),
        schemaPattern_7,
      ),
      EffectiveFrom: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_6,
      ),
      EffectiveUntil: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_6,
      ),
      Status: AllocationStatus,
      CreatedDate: Schema_Date.annotate({ expected: "a valid Date" }),
      LastModifiedDate: Schema_Date.annotate({ expected: "a valid Date" }),
      RevenueAttributionRevision: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(19),
        schemaPattern_4,
      ),
      RevenueAttributionLatestRevision: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(19),
        schemaPattern_4,
      ),
    }),
  );

export type GetRevenueAttributionAllocationOutput =
  typeof GetRevenueAttributionAllocationOutput.Type;

export const RevenueAttributionAllocationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RevenueAttributionAllocationId: Schema_String.check(
        isMinCodePoints(19),
        isMaxCodePoints(19),
        schemaPattern_13,
      ),
      RevenueAttributionIdentifier: Schema_String.check(
        isMinCodePoints(16),
        isMaxCodePoints(1011),
        schemaPattern_12,
      ),
      EntityType: EntityType,
      EntityIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_11,
      ),
      EntityName: optionalKey(Schema_String),
      CustomerAwsAccountId: Schema_String.annotate({
        format: "password",
      }).check(isMinCodePoints(12), isMaxCodePoints(12), schemaPattern_14),
      RevenueSharePercent: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(6),
        schemaPattern_7,
      ),
      EffectiveFrom: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_6,
      ),
      EffectiveUntil: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_6,
      ),
      Status: AllocationStatus,
    }).annotate({ identifier: "RevenueAttributionAllocationSummary" }),
  );

export type RevenueAttributionAllocationSummary =
  typeof RevenueAttributionAllocationSummary.Type;

export const StartRevenueAttributionAllocationsTaskOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TaskId: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_15,
      ),
      Status: RevenueAttributionAllocationTaskStatus,
      Catalog: CatalogName,
      RevenueAttributionArn: Schema_String,
      StartedAt: Schema_Date.annotate({ expected: "a valid Date" }),
      TotalRevenueAttributionAllocationRecords: Schema_Number.annotate({
        format: "int32",
      }).check(isInt()),
    }),
  );

export type StartRevenueAttributionAllocationsTaskOutput =
  typeof StartRevenueAttributionAllocationsTaskOutput.Type;

export const ListMarketplaceRevenueShareAllocationsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogName,
      MarketplaceRevenueShareIdentifier: Schema_String.check(
        isMinCodePoints(17),
        isMaxCodePoints(1011),
        schemaPattern_5,
      ),
      StatusFilter: optionalKey(AllocationStatus),
      AfterEffectiveFrom: optionalKey(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
      BeforeEffectiveFrom: optionalKey(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
      AfterEffectiveUntil: optionalKey(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
      BeforeEffectiveUntil: optionalKey(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
      SortBy: optionalKey(MarketplaceRevenueShareAllocationSortField),
      SortOrder: optionalKey(SortOrder),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_16,
        ),
      ),
      MarketplaceRevenueShareRevision: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(19),
          schemaPattern_4,
        ),
      ),
    }),
  );

export type ListMarketplaceRevenueShareAllocationsInput =
  typeof ListMarketplaceRevenueShareAllocationsInput.Type;

export const ListMarketplaceRevenueSharesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogName,
      Identifiers: optionalKey(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(17),
            isMaxCodePoints(1011),
            schemaPattern_5,
          ),
        ).check(isMinLength(1), isMaxLength(100)),
      ),
      ProductIds: optionalKey(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_11,
          ),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
      ProductCodes: optionalKey(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_17,
          ),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_16,
        ),
      ),
      SortBy: optionalKey(MarketplaceRevenueShareSortBy),
      SortOrder: optionalKey(SortOrder),
      CreatedAfter: optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
      CreatedBefore: optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
    }),
  );

export type ListMarketplaceRevenueSharesInput =
  typeof ListMarketplaceRevenueSharesInput.Type;

export const ListRevenueAttributionAllocationsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogName,
      RevenueAttributionIdentifier: Schema_String.check(
        isMinCodePoints(16),
        isMaxCodePoints(1011),
        schemaPattern_12,
      ),
      EntityTypeFilters: optionalKey(
        Schema_Array(EntityType).check(isMinLength(1), isMaxLength(2)),
      ),
      EntityIdentifierFilters: optionalKey(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_11,
          ),
        ).check(isMinLength(1), isMaxLength(50)),
      ),
      CustomerAwsAccountIdFilters: optionalKey(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_14,
          ),
        ).check(isMinLength(1), isMaxLength(50)),
      ),
      StatusFilter: optionalKey(AllocationStatus),
      AfterEffectiveFrom: optionalKey(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
      BeforeEffectiveFrom: optionalKey(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
      AfterEffectiveUntil: optionalKey(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
      BeforeEffectiveUntil: optionalKey(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
      SortBy: optionalKey(RevenueAttributionAllocationSortField),
      SortOrder: optionalKey(SortOrder),
      RevenueAttributionRevision: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(19),
          schemaPattern_4,
        ),
      ),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
      NextToken: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_16,
        ),
      ),
    }),
  );

export type ListRevenueAttributionAllocationsInput =
  typeof ListRevenueAttributionAllocationsInput.Type;

export const ListRevenueAttributionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Catalog: CatalogName,
      Identifiers: optionalKey(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(16),
            isMaxCodePoints(1011),
            schemaPattern_12,
          ),
        ).check(isMinLength(1), isMaxLength(100)),
      ),
      CreatedAfter: optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
      CreatedBefore: optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
      SortBy: optionalKey(AttributionSortBy),
      SortOrder: optionalKey(SortOrder),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_16,
        ),
      ),
      ContextFilters: optionalKey(
        Schema_Array(ContextFilter).check(isMinLength(1), isMaxLength(5)),
      ),
    }),
);

export type ListRevenueAttributionsInput =
  typeof ListRevenueAttributionsInput.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
    Message: Schema_String,
    Code: FieldValidationCode,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const RevenueShareAllocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Action: RevenueAttributionAllocationAction,
    RevenueAttributionAllocationId: optionalKey(
      Schema_String.check(
        isMinCodePoints(19),
        isMaxCodePoints(19),
        schemaPattern_13,
      ),
    ),
    EntityType: EntityType,
    EntityIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_11,
    ),
    CustomerAwsAccountId: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_14,
    ),
    RevenueSharePercent: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(6),
      schemaPattern_7,
    ),
    EffectiveFrom: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(10),
      schemaPattern_6,
    ),
    EffectiveUntil: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(10),
      schemaPattern_6,
    ),
    Status: optionalKey(AllocationStatus),
  }).annotate({ identifier: "RevenueShareAllocation" }),
);

export type RevenueShareAllocation = typeof RevenueShareAllocation.Type;

export const RevenueAttributionAllocationErrorDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RevenueAttributionAllocationId: optionalKey(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(19),
          schemaPattern_13,
        ),
      ),
      EntityType: EntityType,
      EntityId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_11,
      ),
      CustomerAwsAccountId: Schema_String.annotate({
        format: "password",
      }).check(isMinCodePoints(12), isMaxCodePoints(12), schemaPattern_14),
      EffectiveFrom: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_6,
      ),
      EffectiveUntil: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_6,
      ),
      Action: RevenueAttributionAllocationAction,
      ErrorCode: RevenueAttributionAllocationErrorCode,
      ErrorMessage: Schema_String,
    }).annotate({ identifier: "RevenueAttributionAllocationErrorDetail" }),
  );

export type RevenueAttributionAllocationErrorDetail =
  typeof RevenueAttributionAllocationErrorDetail.Type;

export const RevenueShareProductAccountEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccountType: RevenueShareProductAccountType,
      AccountIds: Schema_Array(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_14,
        ),
      ).check(isMinLength(1), isMaxLength(1000)),
    }).annotate({ identifier: "RevenueShareProductAccountEntry" }),
);

export type RevenueShareProductAccountEntry =
  typeof RevenueShareProductAccountEntry.Type;

export const RevenueShareProductAccountSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountType: RevenueShareProductAccountType,
      Count: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    }).annotate({ identifier: "RevenueShareProductAccountSummary" }),
  );

export type RevenueShareProductAccountSummary =
  typeof RevenueShareProductAccountSummary.Type;

export const RevenueShareProductAccountDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountType: RevenueShareProductAccountType,
      Count: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      AccountIds: Schema_Array(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_14,
        ),
      ).check(isMinLength(1), isMaxLength(1000)),
    }).annotate({ identifier: "RevenueShareProductAccountDetail" }),
  );

export type RevenueShareProductAccountDetail =
  typeof RevenueShareProductAccountDetail.Type;

export const ListMarketplaceRevenueShareAllocationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MarketplaceRevenueShareAllocationSummaries: Schema_Array(
        MarketplaceRevenueShareAllocationSummary,
      ),
      NextToken: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_16,
        ),
      ),
    }),
  );

export type ListMarketplaceRevenueShareAllocationsOutput =
  typeof ListMarketplaceRevenueShareAllocationsOutput.Type;

export const ListRevenueAttributionsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RevenueAttributionSummaries: optionalKey(
        Schema_Array(AttributionSummary),
      ),
      NextToken: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_16,
        ),
      ),
    }),
);

export type ListRevenueAttributionsOutput =
  typeof ListRevenueAttributionsOutput.Type;

export const ListRevenueAttributionAllocationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RevenueAttributionAllocationSummaries: Schema_Array(
        RevenueAttributionAllocationSummary,
      ),
      NextToken: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_16,
        ),
      ),
    }),
  );

export type ListRevenueAttributionAllocationsOutput =
  typeof ListRevenueAttributionAllocationsOutput.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    Reason: ValidationExceptionReason,
    FieldList: optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const StartRevenueAttributionAllocationsTaskInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogName,
      RevenueAttributionIdentifier: Schema_String.check(
        isMinCodePoints(16),
        isMaxCodePoints(1011),
        schemaPattern_12,
      ),
      RevenueAttributionRevision: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(19),
        schemaPattern_4,
      ),
      RevenueShareAllocations: Schema_Array(RevenueShareAllocation).check(
        isMinLength(1),
        isMaxLength(250),
      ),
      ClientToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
      Description: optionalKey(
        Schema_String.check(isMaxCodePoints(1024), schemaPattern_10),
      ),
    }),
  );

export type StartRevenueAttributionAllocationsTaskInput =
  typeof StartRevenueAttributionAllocationsTaskInput.Type;

export const GetRevenueAttributionAllocationsTaskOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TaskId: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_15,
      ),
      Status: RevenueAttributionAllocationTaskStatus,
      Catalog: CatalogName,
      RevenueAttributionArn: Schema_String,
      StartedAt: Schema_Date.annotate({ expected: "a valid Date" }),
      EndedAt: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
      TotalRevenueAttributionAllocationRecords: Schema_Number.annotate({
        format: "int32",
      }).check(isInt()),
      Description: optionalKey(Schema_String),
      RevenueAttributionLatestRevision: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(19),
          schemaPattern_4,
        ),
      ),
      ErrorDetailList: optionalKey(
        Schema_Array(RevenueAttributionAllocationErrorDetail),
      ),
    }),
  );

export type GetRevenueAttributionAllocationsTaskOutput =
  typeof GetRevenueAttributionAllocationsTaskOutput.Type;

export const MarketplaceRevenueShareProductEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProductId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_11,
      ),
      Accounts: optionalKey(
        Schema_Array(RevenueShareProductAccountEntry).check(
          isMinLength(0),
          isMaxLength(2),
        ),
      ),
    }).annotate({ identifier: "MarketplaceRevenueShareProductEntry" }),
  );

export type MarketplaceRevenueShareProductEntry =
  typeof MarketplaceRevenueShareProductEntry.Type;

export const MarketplaceRevenueShareProductSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProductId: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(256),
        schemaPattern_21,
      ),
      ProductCode: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_17,
        ),
      ),
      ProductName: optionalKey(Schema_String),
      Accounts: optionalKey(
        Schema_Array(RevenueShareProductAccountSummary).check(
          isMinLength(0),
          isMaxLength(2),
        ),
      ),
    }).annotate({ identifier: "MarketplaceRevenueShareProductSummary" }),
  );

export type MarketplaceRevenueShareProductSummary =
  typeof MarketplaceRevenueShareProductSummary.Type;

export const MarketplaceRevenueShareProductDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProductId: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(256),
        schemaPattern_21,
      ),
      ProductCode: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_17,
        ),
      ),
      ProductName: optionalKey(Schema_String),
      Accounts: optionalKey(
        Schema_Array(RevenueShareProductAccountDetail).check(
          isMinLength(0),
          isMaxLength(2),
        ),
      ),
    }).annotate({ identifier: "MarketplaceRevenueShareProductDetail" }),
  );

export type MarketplaceRevenueShareProductDetail =
  typeof MarketplaceRevenueShareProductDetail.Type;

export const CreateMarketplaceRevenueShareInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogName,
      ClientToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
      Products: Schema_Array(MarketplaceRevenueShareProductEntry).check(
        isMinLength(1),
        isMaxLength(25),
      ),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    }),
  );

export type CreateMarketplaceRevenueShareInput =
  typeof CreateMarketplaceRevenueShareInput.Type;

export const UpdateMarketplaceRevenueShareInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Catalog: CatalogName,
      Identifier: Schema_String.check(
        isMinCodePoints(17),
        isMaxCodePoints(1011),
        schemaPattern_5,
      ),
      ClientToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
      Revision: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(19),
        schemaPattern_4,
      ),
      Products: Schema_Array(MarketplaceRevenueShareProductEntry).check(
        isMinLength(0),
        isMaxLength(25),
      ),
    }),
  );

export type UpdateMarketplaceRevenueShareInput =
  typeof UpdateMarketplaceRevenueShareInput.Type;

export const CreateMarketplaceRevenueShareOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: Schema_String.check(
        isMinCodePoints(17),
        isMaxCodePoints(17),
        schemaPattern_2,
      ),
      Arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_3,
      ),
      Catalog: CatalogName,
      Products: Schema_Array(MarketplaceRevenueShareProductSummary).check(
        isMinLength(0),
        isMaxLength(25),
      ),
      CreatedDate: Schema_Date.annotate({ expected: "a valid Date" }),
      LastModifiedDate: Schema_Date.annotate({ expected: "a valid Date" }),
      Revision: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(19),
        schemaPattern_4,
      ),
    }),
  );

export type CreateMarketplaceRevenueShareOutput =
  typeof CreateMarketplaceRevenueShareOutput.Type;

export const UpdateMarketplaceRevenueShareOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: Schema_String.check(
        isMinCodePoints(17),
        isMaxCodePoints(17),
        schemaPattern_2,
      ),
      Arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_3,
      ),
      Products: Schema_Array(MarketplaceRevenueShareProductSummary).check(
        isMinLength(0),
        isMaxLength(25),
      ),
      LastModifiedDate: Schema_Date.annotate({ expected: "a valid Date" }),
      LatestRevision: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(19),
        schemaPattern_4,
      ),
    }),
  );

export type UpdateMarketplaceRevenueShareOutput =
  typeof UpdateMarketplaceRevenueShareOutput.Type;

export const MarketplaceRevenueShareSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: Schema_String.check(
        isMinCodePoints(17),
        isMaxCodePoints(17),
        schemaPattern_2,
      ),
      Arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_3,
      ),
      Catalog: CatalogName,
      Products: Schema_Array(MarketplaceRevenueShareProductSummary).check(
        isMinLength(0),
        isMaxLength(25),
      ),
      CreatedDate: Schema_Date.annotate({ expected: "a valid Date" }),
      LastModifiedDate: Schema_Date.annotate({ expected: "a valid Date" }),
      LatestRevision: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(19),
        schemaPattern_4,
      ),
      EffectiveFrom: optionalKey(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
      EffectiveUntil: optionalKey(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
      TotalActiveMarketplaceRevenueShareAllocationCount: Schema_Number.annotate(
        { format: "int32" },
      ).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      TotalMarketplaceRevenueShareAllocationCount: Schema_Number.annotate({
        format: "int32",
      }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    }).annotate({ identifier: "MarketplaceRevenueShareSummary" }),
);

export type MarketplaceRevenueShareSummary =
  typeof MarketplaceRevenueShareSummary.Type;

export const GetMarketplaceRevenueShareOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: Schema_String.check(
        isMinCodePoints(17),
        isMaxCodePoints(17),
        schemaPattern_2,
      ),
      Arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_3,
      ),
      Catalog: CatalogName,
      Products: Schema_Array(MarketplaceRevenueShareProductDetail).check(
        isMinLength(0),
        isMaxLength(25),
      ),
      CreatedDate: Schema_Date.annotate({ expected: "a valid Date" }),
      LastModifiedDate: Schema_Date.annotate({ expected: "a valid Date" }),
      Revision: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(19),
        schemaPattern_4,
      ),
      LatestRevision: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(19),
        schemaPattern_4,
      ),
      EffectiveFrom: optionalKey(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
      EffectiveUntil: optionalKey(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
      TotalActiveMarketplaceRevenueShareAllocationCount: Schema_Number.annotate(
        { format: "int32" },
      ).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      TotalMarketplaceRevenueShareAllocationCount: Schema_Number.annotate({
        format: "int32",
      }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    }),
  );

export type GetMarketplaceRevenueShareOutput =
  typeof GetMarketplaceRevenueShareOutput.Type;

export const ListMarketplaceRevenueSharesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MarketplaceRevenueShareSummaries: Schema_Array(
        MarketplaceRevenueShareSummary,
      ),
      NextToken: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_16,
        ),
      ),
    }),
  );

export type ListMarketplaceRevenueSharesOutput =
  typeof ListMarketplaceRevenueSharesOutput.Type;
