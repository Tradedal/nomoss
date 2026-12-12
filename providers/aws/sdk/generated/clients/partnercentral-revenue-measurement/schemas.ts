// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Date as Schema_Date,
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
  Schema_isPattern(new globalThis.RegExp("^[!-~]{1,64}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^prod-[a-z0-9]{13}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{4}-\\d{2}-\\d{2}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{1,3}(\\.\\d{1,2})?$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^mrsa-[A-Za-z0-9]{13}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[1-9][0-9]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\x20-\\x7E]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\x20-\\x7E]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w\\-:/.]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:[a-z-]+:partnercentral:[a-z0-9-]+:[0-9]{12}:catalog\\/[a-zA-Z]+\\/revenue-attribution\\/ra-[a-z0-9]{13}|ra-[a-z0-9]{13})$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^alloc-[a-z0-9]{13}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^raatask-[a-z0-9]{13}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:partnercentral:[a-z0-9-]+:[0-9]{12}:catalog\\/[a-zA-Z]+\\/(revenue-attribution\\/[a-zA-Z0-9-]+|marketplace-revenue-share\\/prod-[a-z0-9]{13})$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\x00-\\x1F\\x7F]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\x00-\\x1F\\x7F]*$", "u")),
);

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    ServiceCode: Schema_optionalKey(Schema_String),
    QuotaCode: Schema_optionalKey(Schema_String),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_15,
    ),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_15,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_16,
      ),
    ),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const UpdateRevenueAttributionOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_String.check(
        Schema_isMinCodePoints(16),
        Schema_isMaxCodePoints(1011),
        schemaPattern_10,
      ),
      Arn: Schema_String,
      Description: Schema_optionalKey(Schema_String),
      LastModifiedDate: Schema_Date.annotate({ expected: "a valid Date" }),
      LatestRevision: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(19),
          schemaPattern_6,
        ),
      ),
    }),
);

export type UpdateRevenueAttributionOutput =
  typeof UpdateRevenueAttributionOutput.Type;

export const CatalogName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("AWS"), Schema_Literal("Sandbox")]).annotate({
    identifier: "CatalogName",
  }),
);

export type CatalogName = typeof CatalogName.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_16,
    ),
    Value: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_17,
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("REQUEST_VALIDATION_FAILED"),
    Schema_Literal("BUSINESS_VALIDATION_FAILED"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ServiceQuotaExceededExceptionReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("ATTRIBUTION_LIMIT_EXCEEDED"),
      Schema_Literal("TAG_LIMIT_EXCEEDED"),
    ]).annotate({ identifier: "ServiceQuotaExceededExceptionReason" }),
  );

export type ServiceQuotaExceededExceptionReason =
  typeof ServiceQuotaExceededExceptionReason.Type;

export const AccessDeniedExceptionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("ACCESS_DENIED").annotate({
      identifier: "AccessDeniedExceptionReason",
    }),
);

export type AccessDeniedExceptionReason =
  typeof AccessDeniedExceptionReason.Type;

export const ResourceNotFoundExceptionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("RESOURCE_NOT_FOUND").annotate({
      identifier: "ResourceNotFoundExceptionReason",
    }),
);

export type ResourceNotFoundExceptionReason =
  typeof ResourceNotFoundExceptionReason.Type;

export const ConflictExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CONFLICT_CLIENT_TOKEN"),
    Schema_Literal("CONCURRENT_MODIFICATION"),
    Schema_Literal("RESOURCE_ALREADY_EXISTS"),
    Schema_Literal("REVISION_MISMATCH"),
  ]).annotate({ identifier: "ConflictExceptionReason" }),
);

export type ConflictExceptionReason = typeof ConflictExceptionReason.Type;

export const AllocationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ACTIVE"), Schema_Literal("INACTIVE")]).annotate(
    { identifier: "AllocationStatus" },
  ),
);

export type AllocationStatus = typeof AllocationStatus.Type;

export const TenancyModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MULTI_TENANT"),
    Schema_Literal("SINGLE_TENANT"),
  ]).annotate({ identifier: "TenancyModel" }),
);

export type TenancyModel = typeof TenancyModel.Type;

export const MarketplaceProductSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProductId: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_9,
      ),
    ),
    ProductCode: Schema_optionalKey(Schema_String),
    ProductName: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "MarketplaceProductSummary" }),
);

export type MarketplaceProductSummary = typeof MarketplaceProductSummary.Type;

export const EntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("OFFER"),
    Schema_Literal("OPPORTUNITY"),
  ]).annotate({ identifier: "EntityType" }),
);

export type EntityType = typeof EntityType.Type;

export const RevenueAttributionAllocationTaskStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("IN_PROGRESS"),
      Schema_Literal("COMPLETE"),
      Schema_Literal("FAILED"),
    ]).annotate({ identifier: "RevenueAttributionAllocationTaskStatus" }),
  );

export type RevenueAttributionAllocationTaskStatus =
  typeof RevenueAttributionAllocationTaskStatus.Type;

export const MarketplaceRevenueShareAllocationSortField =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Literal("EffectiveFrom").annotate({
      identifier: "MarketplaceRevenueShareAllocationSortField",
    }),
  );

export type MarketplaceRevenueShareAllocationSortField =
  typeof MarketplaceRevenueShareAllocationSortField.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ASCENDING"),
    Schema_Literal("DESCENDING"),
  ]).annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof SortOrder.Type;

export const MarketplaceRevenueShareSortBy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("LastModifiedDate").annotate({
      identifier: "MarketplaceRevenueShareSortBy",
    }),
);

export type MarketplaceRevenueShareSortBy =
  typeof MarketplaceRevenueShareSortBy.Type;

export const RevenueAttributionAllocationSortField =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Literal("EffectiveFrom").annotate({
      identifier: "RevenueAttributionAllocationSortField",
    }),
  );

export type RevenueAttributionAllocationSortField =
  typeof RevenueAttributionAllocationSortField.Type;

export const AttributionSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("LastModifiedDate").annotate({
    identifier: "AttributionSortBy",
  }),
);

export type AttributionSortBy = typeof AttributionSortBy.Type;

export const FieldValidationCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("REQUIRED_FIELD_MISSING"),
    Schema_Literal("DUPLICATE_VALUE"),
    Schema_Literal("INVALID_VALUE"),
    Schema_Literal("INVALID_STRING_FORMAT"),
    Schema_Literal("TOO_MANY_VALUES"),
    Schema_Literal("ACTION_NOT_PERMITTED"),
    Schema_Literal("INVALID_ENUM_VALUE"),
    Schema_Literal("INVALID_NUMBER_FORMAT"),
    Schema_Literal("INVALID_STRING_LENGTH"),
  ]).annotate({ identifier: "FieldValidationCode" }),
);

export type FieldValidationCode = typeof FieldValidationCode.Type;

export const RevenueAttributionAllocationAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([Schema_Literal("CREATE"), Schema_Literal("UPDATE")]).annotate(
      { identifier: "RevenueAttributionAllocationAction" },
    ),
  );

export type RevenueAttributionAllocationAction =
  typeof RevenueAttributionAllocationAction.Type;

export const RevenueAttributionAllocationErrorCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("ALLOCATION_CAP_EXCEEDED"),
      Schema_Literal("RESOURCE_NOT_FOUND"),
      Schema_Literal("IMMUTABLE_ALLOCATION"),
      Schema_Literal("ACCESS_DENIED"),
      Schema_Literal("INVALID_VALUE"),
      Schema_Literal("CONCURRENT_MODIFICATION"),
      Schema_Literal("INTERNAL_ERROR"),
    ]).annotate({ identifier: "RevenueAttributionAllocationErrorCode" }),
  );

export type RevenueAttributionAllocationErrorCode =
  typeof RevenueAttributionAllocationErrorCode.Type;

export const CreateMarketplaceRevenueShareOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProductId: Schema_String.check(
        Schema_isMinCodePoints(18),
        Schema_isMaxCodePoints(18),
        schemaPattern_2,
      ),
      Arn: Schema_String,
      Catalog: Schema_optionalKey(CatalogName),
      ProductCode: Schema_optionalKey(Schema_String),
      ProductName: Schema_optionalKey(Schema_String),
      CreatedDate: Schema_optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
      LastModifiedDate: Schema_optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
      Revision: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    }),
  );

export type CreateMarketplaceRevenueShareOutput =
  typeof CreateMarketplaceRevenueShareOutput.Type;

export const CreateMarketplaceRevenueShareAllocationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: CatalogName,
      ProductId: Schema_String.check(
        Schema_isMinCodePoints(18),
        Schema_isMaxCodePoints(18),
        schemaPattern_2,
      ),
      ClientToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
      EffectiveFrom: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern_3,
      ),
      EffectiveUntil: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern_3,
        ),
      ),
      RevenueSharePercent: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(6),
        schemaPattern_4,
      ),
    }),
  );

export type CreateMarketplaceRevenueShareAllocationInput =
  typeof CreateMarketplaceRevenueShareAllocationInput.Type;

export const GetMarketplaceRevenueShareInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: CatalogName,
      ProductId: Schema_String.check(
        Schema_isMinCodePoints(18),
        Schema_isMaxCodePoints(18),
        schemaPattern_2,
      ),
      Revision: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    }),
);

export type GetMarketplaceRevenueShareInput =
  typeof GetMarketplaceRevenueShareInput.Type;

export const GetMarketplaceRevenueShareOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProductId: Schema_String.check(
        Schema_isMinCodePoints(18),
        Schema_isMaxCodePoints(18),
        schemaPattern_2,
      ),
      Arn: Schema_String,
      Catalog: CatalogName,
      ProductCode: Schema_optionalKey(Schema_String),
      ProductName: Schema_optionalKey(Schema_String),
      CreatedDate: Schema_optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
      LastModifiedDate: Schema_optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
      Revision: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      LatestRevision: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      TotalActiveMarketplaceRevenueShareAllocationCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      TotalMarketplaceRevenueShareAllocationCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }),
  );

export type GetMarketplaceRevenueShareOutput =
  typeof GetMarketplaceRevenueShareOutput.Type;

export const GetMarketplaceRevenueShareAllocationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: CatalogName,
      ProductId: Schema_String.check(
        Schema_isMinCodePoints(18),
        Schema_isMaxCodePoints(18),
        schemaPattern_2,
      ),
      MarketplaceRevenueShareAllocationId: Schema_String.check(
        Schema_isMinCodePoints(18),
        Schema_isMaxCodePoints(18),
        schemaPattern_5,
      ),
      MarketplaceRevenueShareRevision: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(19),
          schemaPattern_6,
        ),
      ),
    }),
  );

export type GetMarketplaceRevenueShareAllocationInput =
  typeof GetMarketplaceRevenueShareAllocationInput.Type;

export const GetRevenueAttributionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: CatalogName,
    Identifier: Schema_String.check(
      Schema_isMinCodePoints(16),
      Schema_isMaxCodePoints(1011),
      schemaPattern_10,
    ),
    Revision: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(19),
        schemaPattern_6,
      ),
    ),
  }),
);

export type GetRevenueAttributionInput = typeof GetRevenueAttributionInput.Type;

export const GetRevenueAttributionAllocationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: CatalogName,
      RevenueAttributionIdentifier: Schema_String.check(
        Schema_isMinCodePoints(16),
        Schema_isMaxCodePoints(1011),
        schemaPattern_10,
      ),
      RevenueAttributionAllocationId: Schema_String.check(
        Schema_isMinCodePoints(19),
        Schema_isMaxCodePoints(19),
        schemaPattern_11,
      ),
      RevenueAttributionRevision: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(19),
          schemaPattern_6,
        ),
      ),
    }),
  );

export type GetRevenueAttributionAllocationInput =
  typeof GetRevenueAttributionAllocationInput.Type;

export const GetRevenueAttributionAllocationsTaskInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: CatalogName,
      RevenueAttributionIdentifier: Schema_String.check(
        Schema_isMinCodePoints(16),
        Schema_isMaxCodePoints(1011),
        schemaPattern_10,
      ),
    }),
  );

export type GetRevenueAttributionAllocationsTaskInput =
  typeof GetRevenueAttributionAllocationsTaskInput.Type;

export const UpdateRevenueAttributionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: CatalogName,
      Identifier: Schema_String.check(
        Schema_isMinCodePoints(16),
        Schema_isMaxCodePoints(1011),
        schemaPattern_10,
      ),
      ClientToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
      Description: Schema_optionalKey(
        Schema_String.check(Schema_isMaxCodePoints(1024), schemaPattern_8),
      ),
      Revision: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(19),
        schemaPattern_6,
      ),
    }),
);

export type UpdateRevenueAttributionInput =
  typeof UpdateRevenueAttributionInput.Type;

export const MarketplaceRevenueShareSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProductId: Schema_String.check(
        Schema_isMinCodePoints(18),
        Schema_isMaxCodePoints(18),
        schemaPattern_2,
      ),
      Arn: Schema_String,
      Catalog: Schema_optionalKey(CatalogName),
      ProductCode: Schema_optionalKey(Schema_String),
      ProductName: Schema_optionalKey(Schema_String),
      CreatedDate: Schema_optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
      LastModifiedDate: Schema_optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
      LatestRevision: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      TotalActiveMarketplaceRevenueShareAllocationCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      TotalMarketplaceRevenueShareAllocationCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }).annotate({ identifier: "MarketplaceRevenueShareSummary" }),
);

export type MarketplaceRevenueShareSummary =
  typeof MarketplaceRevenueShareSummary.Type;

export const CreateMarketplaceRevenueShareInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: CatalogName,
      ClientToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
      ProductId: Schema_String.check(
        Schema_isMinCodePoints(18),
        Schema_isMaxCodePoints(18),
        schemaPattern_2,
      ),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
  );

export type CreateMarketplaceRevenueShareInput =
  typeof CreateMarketplaceRevenueShareInput.Type;

export const ListTagsForResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    ),
  }),
);

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutput.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_15,
    ),
    tags: Schema_Array(Tag).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_String,
      Reason: ServiceQuotaExceededExceptionReason,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    Reason: AccessDeniedExceptionReason,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    Reason: ResourceNotFoundExceptionReason,
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    Reason: ConflictExceptionReason,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const CreateMarketplaceRevenueShareAllocationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MarketplaceRevenueShareAllocationId: Schema_String.check(
        Schema_isMinCodePoints(18),
        Schema_isMaxCodePoints(18),
        schemaPattern_5,
      ),
      ProductId: Schema_String.check(
        Schema_isMinCodePoints(18),
        Schema_isMaxCodePoints(18),
        schemaPattern_2,
      ),
      ProductName: Schema_optionalKey(Schema_String),
      Arn: Schema_String,
      EffectiveFrom: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern_3,
      ),
      EffectiveUntil: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern_3,
        ),
      ),
      RevenueSharePercent: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(6),
        schemaPattern_4,
      ),
      Status: AllocationStatus,
      CreatedDate: Schema_optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
      LastModifiedDate: Schema_optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
      LatestMarketplaceRevenueShareRevision: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(19),
          schemaPattern_6,
        ),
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
    Schema_Struct({
      Catalog: CatalogName,
      ProductId: Schema_String.check(
        Schema_isMinCodePoints(18),
        Schema_isMaxCodePoints(18),
        schemaPattern_2,
      ),
      MarketplaceRevenueShareAllocationId: Schema_String.check(
        Schema_isMinCodePoints(18),
        Schema_isMaxCodePoints(18),
        schemaPattern_5,
      ),
      MarketplaceRevenueShareRevision: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(19),
        schemaPattern_6,
      ),
      ClientToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
      EffectiveFrom: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern_3,
        ),
      ),
      EffectiveUntil: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern_3,
        ),
      ),
      RevenueSharePercent: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(6),
          schemaPattern_4,
        ),
      ),
      Status: Schema_optionalKey(AllocationStatus),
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
    Schema_Struct({
      MarketplaceRevenueShareAllocationId: Schema_String.check(
        Schema_isMinCodePoints(18),
        Schema_isMaxCodePoints(18),
        schemaPattern_5,
      ),
      ProductId: Schema_String.check(
        Schema_isMinCodePoints(18),
        Schema_isMaxCodePoints(18),
        schemaPattern_2,
      ),
      ProductName: Schema_optionalKey(Schema_String),
      Arn: Schema_String,
      EffectiveFrom: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern_3,
      ),
      EffectiveUntil: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern_3,
        ),
      ),
      RevenueSharePercent: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(6),
        schemaPattern_4,
      ),
      Status: AllocationStatus,
      CreatedDate: Schema_optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
      LastModifiedDate: Schema_optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
    }).annotate({ identifier: "MarketplaceRevenueShareAllocationSummary" }),
  );

export type MarketplaceRevenueShareAllocationSummary =
  typeof MarketplaceRevenueShareAllocationSummary.Type;

export const CreateRevenueAttributionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: CatalogName,
      ClientToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_7,
      ),
      Description: Schema_optionalKey(
        Schema_String.check(Schema_isMaxCodePoints(1024), schemaPattern_8),
      ),
      TenancyModel: TenancyModel,
      ProductIdentifier: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_9,
        ),
      ),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    }),
);

export type CreateRevenueAttributionInput =
  typeof CreateRevenueAttributionInput.Type;

export const CreateRevenueAttributionOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_String.check(
        Schema_isMinCodePoints(16),
        Schema_isMaxCodePoints(1011),
        schemaPattern_10,
      ),
      Arn: Schema_String,
      Name: Schema_optionalKey(Schema_String),
      Description: Schema_optionalKey(Schema_String),
      TenancyModel: TenancyModel,
      MarketplaceProduct: Schema_optionalKey(MarketplaceProductSummary),
      Revision: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(19),
          schemaPattern_6,
        ),
      ),
    }),
);

export type CreateRevenueAttributionOutput =
  typeof CreateRevenueAttributionOutput.Type;

export const GetRevenueAttributionOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_String,
      Id: Schema_String.check(
        Schema_isMinCodePoints(16),
        Schema_isMaxCodePoints(1011),
        schemaPattern_10,
      ),
      Catalog: CatalogName,
      Name: Schema_optionalKey(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
      Description: Schema_optionalKey(
        Schema_String.check(Schema_isMaxCodePoints(1024)),
      ),
      TenancyModel: TenancyModel,
      MarketplaceProduct: Schema_optionalKey(MarketplaceProductSummary),
      CreatedDate: Schema_optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
      LastModifiedDate: Schema_optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
      Revision: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(19),
          schemaPattern_6,
        ),
      ),
      LatestRevision: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(19),
          schemaPattern_6,
        ),
      ),
      EffectiveFrom: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern_3,
        ),
      ),
      EffectiveUntil: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern_3,
        ),
      ),
      TotalActiveRevenueAttributionAllocationCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      TotalRevenueAttributionAllocationCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }),
);

export type GetRevenueAttributionOutput =
  typeof GetRevenueAttributionOutput.Type;

export const AttributionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(Schema_String),
    Id: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(16),
        Schema_isMaxCodePoints(1011),
        schemaPattern_10,
      ),
    ),
    Catalog: Schema_optionalKey(CatalogName),
    Name: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ),
    TenancyModel: TenancyModel,
    MarketplaceProduct: Schema_optionalKey(MarketplaceProductSummary),
    CreatedDate: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    LastModifiedDate: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    LatestRevision: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(19),
        schemaPattern_6,
      ),
    ),
    EffectiveFrom: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern_3,
      ),
    ),
    EffectiveUntil: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern_3,
      ),
    ),
    TotalActiveRevenueAttributionAllocationCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    TotalRevenueAttributionAllocationCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "AttributionSummary" }),
);

export type AttributionSummary = typeof AttributionSummary.Type;

export const GetRevenueAttributionAllocationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RevenueAttributionAllocationId: Schema_String.check(
        Schema_isMinCodePoints(19),
        Schema_isMaxCodePoints(19),
        schemaPattern_11,
      ),
      RevenueAttributionIdentifier: Schema_String.check(
        Schema_isMinCodePoints(16),
        Schema_isMaxCodePoints(1011),
        schemaPattern_10,
      ),
      EntityType: EntityType,
      EntityIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_9,
      ),
      EntityName: Schema_optionalKey(Schema_String),
      CustomerAwsAccountId: Schema_String.annotate({
        format: "password",
      }).check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_12,
      ),
      RevenueSharePercent: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(6),
        schemaPattern_4,
      ),
      EffectiveFrom: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern_3,
      ),
      EffectiveUntil: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern_3,
      ),
      Status: AllocationStatus,
      CreatedDate: Schema_Date.annotate({ expected: "a valid Date" }),
      LastModifiedDate: Schema_Date.annotate({ expected: "a valid Date" }),
      RevenueAttributionRevision: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(19),
        schemaPattern_6,
      ),
      RevenueAttributionLatestRevision: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(19),
        schemaPattern_6,
      ),
    }),
  );

export type GetRevenueAttributionAllocationOutput =
  typeof GetRevenueAttributionAllocationOutput.Type;

export const RevenueAttributionAllocationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RevenueAttributionAllocationId: Schema_String.check(
        Schema_isMinCodePoints(19),
        Schema_isMaxCodePoints(19),
        schemaPattern_11,
      ),
      RevenueAttributionIdentifier: Schema_String.check(
        Schema_isMinCodePoints(16),
        Schema_isMaxCodePoints(1011),
        schemaPattern_10,
      ),
      EntityType: EntityType,
      EntityIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_9,
      ),
      EntityName: Schema_optionalKey(Schema_String),
      CustomerAwsAccountId: Schema_String.annotate({
        format: "password",
      }).check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_12,
      ),
      RevenueSharePercent: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(6),
        schemaPattern_4,
      ),
      EffectiveFrom: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern_3,
      ),
      EffectiveUntil: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern_3,
      ),
      Status: AllocationStatus,
    }).annotate({ identifier: "RevenueAttributionAllocationSummary" }),
  );

export type RevenueAttributionAllocationSummary =
  typeof RevenueAttributionAllocationSummary.Type;

export const StartRevenueAttributionAllocationsTaskOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TaskId: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_13,
      ),
      Status: RevenueAttributionAllocationTaskStatus,
      Catalog: CatalogName,
      RevenueAttributionArn: Schema_String,
      StartedAt: Schema_Date.annotate({ expected: "a valid Date" }),
      TotalRevenueAttributionAllocationRecords: Schema_Number.annotate({
        format: "int32",
      }).check(Schema_isInt()),
    }),
  );

export type StartRevenueAttributionAllocationsTaskOutput =
  typeof StartRevenueAttributionAllocationsTaskOutput.Type;

export const ListMarketplaceRevenueShareAllocationsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: CatalogName,
      ProductId: Schema_String.check(
        Schema_isMinCodePoints(18),
        Schema_isMaxCodePoints(18),
        schemaPattern_2,
      ),
      Status: Schema_optionalKey(AllocationStatus),
      AfterEffectiveFrom: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern_3,
        ),
      ),
      BeforeEffectiveFrom: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern_3,
        ),
      ),
      SortBy: Schema_optionalKey(MarketplaceRevenueShareAllocationSortField),
      SortOrder: Schema_optionalKey(SortOrder),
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
      NextToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_14,
        ),
      ),
      MarketplaceRevenueShareRevision: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(19),
          schemaPattern_6,
        ),
      ),
    }),
  );

export type ListMarketplaceRevenueShareAllocationsInput =
  typeof ListMarketplaceRevenueShareAllocationsInput.Type;

export const ListMarketplaceRevenueSharesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: CatalogName,
      ProductIds: Schema_optionalKey(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(18),
            Schema_isMaxCodePoints(18),
            schemaPattern_2,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
      ProductCodes: Schema_optionalKey(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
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
      NextToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_14,
        ),
      ),
      SortBy: Schema_optionalKey(MarketplaceRevenueShareSortBy),
      SortOrder: Schema_optionalKey(SortOrder),
      CreatedAfter: Schema_optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
      CreatedBefore: Schema_optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
    }),
  );

export type ListMarketplaceRevenueSharesInput =
  typeof ListMarketplaceRevenueSharesInput.Type;

export const ListRevenueAttributionAllocationsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: CatalogName,
      RevenueAttributionIdentifier: Schema_String.check(
        Schema_isMinCodePoints(16),
        Schema_isMaxCodePoints(1011),
        schemaPattern_10,
      ),
      EntityTypeFilters: Schema_optionalKey(
        Schema_Array(EntityType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
      EntityIdentifierFilters: Schema_optionalKey(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_9,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
      ),
      CustomerAwsAccountIdFilters: Schema_optionalKey(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_12,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
      ),
      StatusFilter: Schema_optionalKey(AllocationStatus),
      AfterEffectiveFrom: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern_3,
        ),
      ),
      BeforeEffectiveFrom: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern_3,
        ),
      ),
      AfterEffectiveUntil: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern_3,
        ),
      ),
      BeforeEffectiveUntil: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern_3,
        ),
      ),
      SortBy: Schema_optionalKey(RevenueAttributionAllocationSortField),
      SortOrder: Schema_optionalKey(SortOrder),
      RevenueAttributionRevision: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(19),
          schemaPattern_6,
        ),
      ),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_14,
        ),
      ),
    }),
  );

export type ListRevenueAttributionAllocationsInput =
  typeof ListRevenueAttributionAllocationsInput.Type;

export const ListRevenueAttributionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Catalog: CatalogName,
      Identifiers: Schema_optionalKey(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(16),
            Schema_isMaxCodePoints(1011),
            schemaPattern_10,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
      ),
      CreatedAfter: Schema_optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
      CreatedBefore: Schema_optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
      SortBy: Schema_optionalKey(AttributionSortBy),
      SortOrder: Schema_optionalKey(SortOrder),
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
      NextToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_14,
        ),
      ),
    }),
);

export type ListRevenueAttributionsInput =
  typeof ListRevenueAttributionsInput.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Message: Schema_String,
    Code: FieldValidationCode,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const RevenueShareAllocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: RevenueAttributionAllocationAction,
    RevenueAttributionAllocationId: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(19),
        Schema_isMaxCodePoints(19),
        schemaPattern_11,
      ),
    ),
    EntityType: EntityType,
    EntityIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_9,
    ),
    CustomerAwsAccountId: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_12,
    ),
    RevenueSharePercent: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(6),
      schemaPattern_4,
    ),
    EffectiveFrom: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern_3,
    ),
    EffectiveUntil: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern_3,
    ),
    Status: Schema_optionalKey(AllocationStatus),
  }).annotate({ identifier: "RevenueShareAllocation" }),
);

export type RevenueShareAllocation = typeof RevenueShareAllocation.Type;

export const RevenueAttributionAllocationErrorDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RevenueAttributionAllocationId: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(19),
          schemaPattern_11,
        ),
      ),
      EntityType: EntityType,
      EntityId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_9,
      ),
      CustomerAwsAccountId: Schema_String.annotate({
        format: "password",
      }).check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_12,
      ),
      EffectiveFrom: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern_3,
      ),
      EffectiveUntil: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern_3,
      ),
      Action: RevenueAttributionAllocationAction,
      ErrorCode: RevenueAttributionAllocationErrorCode,
      ErrorMessage: Schema_String,
    }).annotate({ identifier: "RevenueAttributionAllocationErrorDetail" }),
  );

export type RevenueAttributionAllocationErrorDetail =
  typeof RevenueAttributionAllocationErrorDetail.Type;

export const ListMarketplaceRevenueSharesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MarketplaceRevenueShareSummaries: Schema_Array(
        MarketplaceRevenueShareSummary,
      ),
      NextToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_14,
        ),
      ),
    }),
  );

export type ListMarketplaceRevenueSharesOutput =
  typeof ListMarketplaceRevenueSharesOutput.Type;

export const ListMarketplaceRevenueShareAllocationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MarketplaceRevenueShareAllocationSummaries: Schema_Array(
        MarketplaceRevenueShareAllocationSummary,
      ),
      NextToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_14,
        ),
      ),
    }),
  );

export type ListMarketplaceRevenueShareAllocationsOutput =
  typeof ListMarketplaceRevenueShareAllocationsOutput.Type;

export const ListRevenueAttributionsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RevenueAttributionSummaries: Schema_optionalKey(
        Schema_Array(AttributionSummary),
      ),
      NextToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_14,
        ),
      ),
    }),
);

export type ListRevenueAttributionsOutput =
  typeof ListRevenueAttributionsOutput.Type;

export const ListRevenueAttributionAllocationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RevenueAttributionAllocationSummaries: Schema_Array(
        RevenueAttributionAllocationSummary,
      ),
      NextToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_14,
        ),
      ),
    }),
  );

export type ListRevenueAttributionAllocationsOutput =
  typeof ListRevenueAttributionAllocationsOutput.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    Reason: ValidationExceptionReason,
    FieldList: Schema_optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const StartRevenueAttributionAllocationsTaskInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Catalog: CatalogName,
      RevenueAttributionIdentifier: Schema_String.check(
        Schema_isMinCodePoints(16),
        Schema_isMaxCodePoints(1011),
        schemaPattern_10,
      ),
      RevenueAttributionRevision: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(19),
        schemaPattern_6,
      ),
      RevenueShareAllocations: Schema_Array(RevenueShareAllocation).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(250),
      ),
      ClientToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
      Description: Schema_optionalKey(
        Schema_String.check(Schema_isMaxCodePoints(1024), schemaPattern_8),
      ),
    }),
  );

export type StartRevenueAttributionAllocationsTaskInput =
  typeof StartRevenueAttributionAllocationsTaskInput.Type;

export const GetRevenueAttributionAllocationsTaskOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TaskId: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_13,
      ),
      Status: RevenueAttributionAllocationTaskStatus,
      Catalog: CatalogName,
      RevenueAttributionArn: Schema_String,
      StartedAt: Schema_Date.annotate({ expected: "a valid Date" }),
      EndedAt: Schema_optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
      TotalRevenueAttributionAllocationRecords: Schema_Number.annotate({
        format: "int32",
      }).check(Schema_isInt()),
      Description: Schema_optionalKey(Schema_String),
      RevenueAttributionLatestRevision: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(19),
          schemaPattern_6,
        ),
      ),
      ErrorDetailList: Schema_optionalKey(
        Schema_Array(RevenueAttributionAllocationErrorDetail),
      ),
    }),
  );

export type GetRevenueAttributionAllocationsTaskOutput =
  typeof GetRevenueAttributionAllocationsTaskOutput.Type;
