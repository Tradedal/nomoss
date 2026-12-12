// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  type Codec as Schema_Codec,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Literal as Schema_Literal,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S\\s]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[ a-zA-Z0-9\\-:\\._\\/,\\$\\(\\)]*$", "u"),
  ),
);

export const GetAccountPlanStateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type GetAccountPlanStateRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Never.Type>
>;

export const ActivityId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(32),
    Schema_isMaxCodePoints(32),
    schemaPattern.annotate({ identifier: "ActivityId" }),
  ),
);

export type ActivityId = typeof Schema_String.Type;

export const LanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("en-US"),
    Schema_Literal("en-GB"),
    Schema_Literal("id-ID"),
    Schema_Literal("de-DE"),
    Schema_Literal("es-ES"),
    Schema_Literal("fr-FR"),
    Schema_Literal("ja-JP"),
    Schema_Literal("it-IT"),
    Schema_Literal("pt-PT"),
    Schema_Literal("ko-KR"),
    Schema_Literal("zh-CN"),
    Schema_Literal("zh-TW"),
    Schema_Literal("tr-TR"),
  ]).annotate({ identifier: "LanguageCode" }),
);

export type LanguageCode =
  | "en-US"
  | "en-GB"
  | "id-ID"
  | "de-DE"
  | "es-ES"
  | "fr-FR"
  | "ja-JP"
  | "it-IT"
  | "pt-PT"
  | "ko-KR"
  | "zh-CN"
  | "zh-TW"
  | "tr-TR";

export const GenericString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_2.annotate({ identifier: "GenericString" }),
  ),
);

export type GenericString = typeof Schema_String.Type;

export const ActivityStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NOT_STARTED"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("EXPIRING"),
  ]).annotate({ identifier: "ActivityStatus" }),
);

export type ActivityStatus =
  | "NOT_STARTED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "EXPIRING";

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_3.annotate({ identifier: "AccountId" })),
);

export type AccountId = typeof Schema_String.Type;

export const AccountPlanType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("FREE"), Schema_Literal("PAID")]).annotate({
    identifier: "AccountPlanType",
  }),
);

export type AccountPlanType = "FREE" | "PAID";

export const AccountPlanStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NOT_STARTED"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("EXPIRED"),
  ]).annotate({ identifier: "AccountPlanStatus" }),
);

export type AccountPlanStatus = "NOT_STARTED" | "ACTIVE" | "EXPIRED";

export const NextPageToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(8192),
    schemaPattern_2.annotate({ identifier: "NextPageToken" }),
  ),
);

export type NextPageToken = typeof Schema_String.Type;

export const CurrencyCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("USD").annotate({ identifier: "CurrencyCode" }),
);

export type CurrencyCode = "USD";

export const Dimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SERVICE"),
    Schema_Literal("OPERATION"),
    Schema_Literal("USAGE_TYPE"),
    Schema_Literal("REGION"),
    Schema_Literal("FREE_TIER_TYPE"),
    Schema_Literal("DESCRIPTION"),
    Schema_Literal("USAGE_PERCENTAGE"),
  ]).annotate({ identifier: "Dimension" }),
);

export type Dimension =
  | "SERVICE"
  | "OPERATION"
  | "USAGE_TYPE"
  | "REGION"
  | "FREE_TIER_TYPE"
  | "DESCRIPTION"
  | "USAGE_PERCENTAGE";

export const Value = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(20),
    schemaPattern_4.annotate({ identifier: "Value" }),
  ),
);

export type Value = typeof Schema_String.Type;

export const MatchOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EQUALS"),
    Schema_Literal("STARTS_WITH"),
    Schema_Literal("ENDS_WITH"),
    Schema_Literal("CONTAINS"),
    Schema_Literal("GREATER_THAN_OR_EQUAL"),
  ]).annotate({ identifier: "MatchOption" }),
);

export type MatchOption =
  | "EQUALS"
  | "STARTS_WITH"
  | "ENDS_WITH"
  | "CONTAINS"
  | "GREATER_THAN_OR_EQUAL";

export const GetAccountActivityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    activityId: ActivityId,
    languageCode: Schema_optionalKey(LanguageCode),
  }),
);

export type GetAccountActivityRequest = {
  readonly activityId: ActivityId;
  readonly languageCode?: LanguageCode;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: GenericString,
  }),
);

export type ValidationException = {
  readonly message: GenericString;
};

export const ResourceNotFoundException = ValidationException;

export type ResourceNotFoundException = {
  readonly message: GenericString;
};

export const ThrottlingException = ValidationException;

export type ThrottlingException = {
  readonly message: GenericString;
};

export const InternalServerException = ValidationException;

export type InternalServerException = {
  readonly message: GenericString;
};

export const AccessDeniedException = ValidationException;

export type AccessDeniedException = {
  readonly message: GenericString;
};

export const FreeTierUsage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    service: Schema_optionalKey(GenericString),
    operation: Schema_optionalKey(GenericString),
    usageType: Schema_optionalKey(GenericString),
    region: Schema_optionalKey(GenericString),
    actualUsageAmount: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    forecastedUsageAmount: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    unit: Schema_optionalKey(GenericString),
    description: Schema_optionalKey(GenericString),
    freeTierType: Schema_optionalKey(GenericString),
  }).annotate({ identifier: "FreeTierUsage" }),
);

export type FreeTierUsage = {
  readonly service?: GenericString;
  readonly operation?: GenericString;
  readonly usageType?: GenericString;
  readonly region?: GenericString;
  readonly actualUsageAmount?: typeof Schema_Number.Type;
  readonly forecastedUsageAmount?: typeof Schema_Number.Type;
  readonly limit?: typeof Schema_Number.Type;
  readonly unit?: GenericString;
  readonly description?: GenericString;
  readonly freeTierType?: GenericString;
};

export const UpgradeAccountPlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountPlanType: AccountPlanType,
  }),
);

export type UpgradeAccountPlanRequest = {
  readonly accountPlanType: AccountPlanType;
};

export const UpgradeAccountPlanResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: AccountId,
    accountPlanType: AccountPlanType,
    accountPlanStatus: AccountPlanStatus,
  }),
);

export type UpgradeAccountPlanResponse = {
  readonly accountId: AccountId;
  readonly accountPlanType: AccountPlanType;
  readonly accountPlanStatus: AccountPlanStatus;
};

export const ListAccountActivitiesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      filterActivityStatuses: Schema_optionalKey(Schema_Array(ActivityStatus)),
      nextToken: Schema_optionalKey(NextPageToken),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 10 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      languageCode: Schema_optionalKey(LanguageCode),
    }),
);

export type ListAccountActivitiesRequest = {
  readonly filterActivityStatuses?: ReadonlyArray<ActivityStatus>;
  readonly nextToken?: NextPageToken;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly languageCode?: LanguageCode;
};

export const MonetaryAmount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    amount: Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
    ),
    unit: CurrencyCode,
  }).annotate({ identifier: "MonetaryAmount" }),
);

export type MonetaryAmount = {
  readonly amount: typeof Schema_Number.Type;
  readonly unit: CurrencyCode;
};

export const DimensionValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Dimension,
    Values: Schema_Array(Value).check(Schema_isMinLength(1)),
    MatchOptions: Schema_Array(MatchOption),
  }).annotate({ identifier: "DimensionValues" }),
);

export type DimensionValues = {
  readonly Key: Dimension;
  readonly Values: ReadonlyArray<Value>;
  readonly MatchOptions: ReadonlyArray<MatchOption>;
};

export const GetFreeTierUsageResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    freeTierUsages: Schema_Array(FreeTierUsage),
    nextToken: Schema_optionalKey(NextPageToken),
  }),
);

export type GetFreeTierUsageResponse = {
  readonly freeTierUsages: ReadonlyArray<FreeTierUsage>;
  readonly nextToken?: NextPageToken;
};

export const GetAccountPlanStateResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accountId: AccountId,
      accountPlanType: AccountPlanType,
      accountPlanStatus: AccountPlanStatus,
      accountPlanRemainingCredits: Schema_optionalKey(MonetaryAmount),
      accountPlanExpirationDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }),
);

export type GetAccountPlanStateResponse = {
  readonly accountId: AccountId;
  readonly accountPlanType: AccountPlanType;
  readonly accountPlanStatus: AccountPlanStatus;
  readonly accountPlanRemainingCredits?: MonetaryAmount;
  readonly accountPlanExpirationDate?: typeof Schema_String.Type;
};

export const ActivityReward = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        credit: MonetaryAmount,
      }).annotate({ title: "credit" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ActivityReward" }),
);

export type ActivityReward = {
  readonly credit: MonetaryAmount;
};

export const Expression: Schema_Codec<Expression> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Or: Schema_optionalKey(
        Schema_Array(
          Schema_suspend((): Schema_Codec<Expression> => Expression),
        ),
      ),
      And: Schema_optionalKey(
        Schema_Array(
          Schema_suspend((): Schema_Codec<Expression> => Expression),
        ),
      ),
      Not: Schema_optionalKey(
        Schema_suspend((): Schema_Codec<Expression> => Expression),
      ),
      Dimensions: Schema_optionalKey(DimensionValues),
    }).annotate({ identifier: "Expression" }),
  );

export type Expression = {
  readonly Or?: ReadonlyArray<Expression>;
  readonly And?: ReadonlyArray<Expression>;
  readonly Not?: Expression;
  readonly Dimensions?: DimensionValues;
};

export const GetAccountActivityResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    activityId: ActivityId,
    title: GenericString,
    description: GenericString,
    status: ActivityStatus,
    instructionsUrl: GenericString,
    reward: ActivityReward,
    estimatedTimeToCompleteInMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    expiresAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    startedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    completedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }),
);

export type GetAccountActivityResponse = {
  readonly activityId: ActivityId;
  readonly title: GenericString;
  readonly description: GenericString;
  readonly status: ActivityStatus;
  readonly instructionsUrl: GenericString;
  readonly reward: ActivityReward;
  readonly estimatedTimeToCompleteInMinutes?: typeof Schema_Number.Type;
  readonly expiresAt?: typeof Schema_String.Type;
  readonly startedAt?: typeof Schema_String.Type;
  readonly completedAt?: typeof Schema_String.Type;
};

export const ActivitySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    activityId: ActivityId,
    title: GenericString,
    reward: ActivityReward,
    status: ActivityStatus,
  }).annotate({ identifier: "ActivitySummary" }),
);

export type ActivitySummary = {
  readonly activityId: ActivityId;
  readonly title: GenericString;
  readonly reward: ActivityReward;
  readonly status: ActivityStatus;
};

export const GetFreeTierUsageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filter: Schema_optionalKey(Expression),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 10 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    nextToken: Schema_optionalKey(NextPageToken),
  }),
);

export type GetFreeTierUsageRequest = {
  readonly filter?: Expression;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: NextPageToken;
};

export const ListAccountActivitiesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      activities: Schema_Array(ActivitySummary),
      nextToken: Schema_optionalKey(NextPageToken),
    }),
);

export type ListAccountActivitiesResponse = {
  readonly activities: ReadonlyArray<ActivitySummary>;
  readonly nextToken?: NextPageToken;
};
