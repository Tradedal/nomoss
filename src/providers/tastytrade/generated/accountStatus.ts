import { Schema } from "effect";
import {
  HttpApi,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
  OpenApi,
} from "effect/http-api";

export type TradingStatus = {
  readonly id?: number;
  readonly "account-number"?: string;
  readonly "are-deep-itm-carry-options-enabled"?: boolean;
  readonly "are-far-otm-net-options-restricted"?: boolean;
  readonly "are-options-values-restricted-to-nlv"?: boolean;
  readonly "are-single-tick-expiring-hedges-ignored"?: boolean;
  readonly "autotrade-account-type"?: string;
  readonly "clearing-account-number"?: string;
  readonly "clearing-aggregation-identifier"?: string;
  readonly "cmta-override"?: number;
  readonly "day-trade-count"?: number;
  readonly "enhanced-fraud-safeguards-enabled-at"?: string;
  readonly "equities-margin-calculation-type"?: string;
  readonly "ext-crm-id"?: string;
  readonly "fee-schedule-name"?: string;
  readonly "futures-margin-rate-multiplier"?: string;
  readonly "has-intraday-equities-margin"?: boolean;
  readonly "is-aggregated-at-clearing"?: boolean;
  readonly "is-ascend-event-contracts-enabled"?: boolean;
  readonly "is-closed"?: boolean;
  readonly "is-closing-only"?: boolean;
  readonly "is-cryptocurrency-closing-only"?: boolean;
  readonly "is-cryptocurrency-enabled"?: boolean;
  readonly "is-equity-offering-closing-only"?: boolean;
  readonly "is-equity-offering-enabled"?: boolean;
  readonly "is-event-contracts-closing-only"?: boolean;
  readonly "is-frozen"?: boolean;
  readonly "is-full-equity-margin-required"?: boolean;
  readonly "is-futures-closing-only"?: boolean;
  readonly "is-futures-enabled"?: boolean;
  readonly "is-futures-intra-day-enabled"?: boolean;
  readonly "is-in-day-trade-equity-maintenance-call"?: boolean;
  readonly "is-in-margin-call"?: boolean;
  readonly "is-non-retail"?: boolean;
  readonly "is-pattern-day-trader"?: boolean;
  readonly "is-portfolio-margin-enabled"?: boolean;
  readonly "is-risk-reducing-only"?: boolean;
  readonly "is-roll-the-day-forward-enabled"?: boolean;
  readonly "is-small-notional-futures-intra-day-enabled"?: boolean;
  readonly "options-level"?: string;
  readonly "pdt-reset-on"?: string;
  readonly "short-calls-enabled"?: boolean;
  readonly "small-notional-futures-margin-rate-multiplier"?: string;
  readonly "updated-at"?: string;
} & { readonly [x: string]: Schema.Json };

export const TradingStatus = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Internal identifier for the trading-status record.",
        examples: [15],
        format: "int32",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    "account-number": Schema.optionalKey(
      Schema.String.annotate({
        description: "The account number this trading status applies to.",
        examples: ["5WX01234"],
      }),
    ),
    "are-deep-itm-carry-options-enabled": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether carrying deep in-the-money options through expiration is enabled for the account.",
        examples: [false],
      }),
    ),
    "are-far-otm-net-options-restricted": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether far out-of-the-money net options positions are restricted for the account.",
        examples: [true],
      }),
    ),
    "are-options-values-restricted-to-nlv": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether options values are capped at the account's net liquidating value.",
        examples: [false],
      }),
    ),
    "are-single-tick-expiring-hedges-ignored": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether single-tick expiring hedges are ignored when computing requirements.",
        examples: [false],
      }),
    ),
    "autotrade-account-type": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The autotrade account classification, when the account participates in autotrading.",
        examples: [""],
      }),
    ),
    "clearing-account-number": Schema.optionalKey(
      Schema.String.annotate({
        description: "The account number used at the clearing firm.",
        examples: ["5WX01234"],
      }),
    ),
    "clearing-aggregation-identifier": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Identifier used to aggregate the account at the clearing firm.",
        examples: [""],
      }),
    ),
    "cmta-override": Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "CMTA (Clearing Member Trade Agreement) override value, when set.",
        examples: [0],
        format: "int32",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    "day-trade-count": Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Live count of day trades used by the account, updated throughout the trading day.",
        examples: [0],
        format: "int32",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    "enhanced-fraud-safeguards-enabled-at": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Timestamp at which enhanced fraud safeguards were enabled for the account.",
        examples: ["2016-12-29T22:51:13.729+00:00"],
        format: "date-time",
      }),
    ),
    "equities-margin-calculation-type": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "How equities margin is computed for the account, for example `Reg T`.",
        examples: ["Reg T"],
      }),
    ),
    "ext-crm-id": Schema.optionalKey(
      Schema.String.annotate({
        description: "External CRM identifier associated with the account.",
        examples: [""],
      }),
    ),
    "fee-schedule-name": Schema.optionalKey(
      Schema.String.annotate({
        description: "Name of the fee schedule applied to the account.",
        examples: ["default"],
      }),
    ),
    "futures-margin-rate-multiplier": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The account's intraday futures margin multiplier. When greater than zero, eligible outright futures positions held intraday are margined at the standard requirement divided by this value (for example `2` halves the intraday requirement); `0` means the account has no intraday futures margin and standard requirements apply. The maximum multiplier scales with the account's net liquidating value. Decimal value serialized as a JSON string (e.g. \"150.25\").",
        examples: ["0.0"],
        format: "decimal",
      }),
    ),
    "has-intraday-equities-margin": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether intraday equities margin treatment is enabled for the account.",
        examples: [false],
      }),
    ),
    "is-aggregated-at-clearing": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the account is aggregated with others at the clearing firm.",
        examples: [false],
      }),
    ),
    "is-ascend-event-contracts-enabled": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether Ascend event contracts are enabled for the account.",
        examples: [false],
      }),
    ),
    "is-closed": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the account is closed. When true, trading is blocked entirely.",
        examples: [false],
      }),
    ),
    "is-closing-only": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the account is restricted to closing trades only. When true, only orders that close existing positions are allowed.",
        examples: [false],
      }),
    ),
    "is-cryptocurrency-closing-only": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether cryptocurrency activity is restricted to closing trades only.",
        examples: [false],
      }),
    ),
    "is-cryptocurrency-enabled": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the account may trade cryptocurrency.",
        examples: [true],
      }),
    ),
    "is-equity-offering-closing-only": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether equity offering activity is restricted to closing trades only.",
        examples: [false],
      }),
    ),
    "is-equity-offering-enabled": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the account may participate in equity offerings.",
        examples: [false],
      }),
    ),
    "is-event-contracts-closing-only": Schema.optionalKey(
      Schema.Boolean.annotate({ description: "" }),
    ),
    "is-frozen": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the account is frozen. When true, trading is blocked entirely.",
        examples: [false],
      }),
    ),
    "is-full-equity-margin-required": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether full equity margin is required for the account.",
        examples: [false],
      }),
    ),
    "is-futures-closing-only": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether futures activity is restricted to closing trades only.",
        examples: [false],
      }),
    ),
    "is-futures-enabled": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the account may trade futures.",
        examples: [true],
      }),
    ),
    "is-futures-intra-day-enabled": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether intraday futures trading is enabled for the account.",
        examples: [false],
      }),
    ),
    "is-in-day-trade-equity-maintenance-call": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the account has an outstanding day-trade equity maintenance call.",
        examples: [false],
      }),
    ),
    "is-in-margin-call": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the account has an outstanding margin call.",
        examples: [false],
      }),
    ),
    "is-non-retail": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the account is classified as non-retail.",
        examples: [false],
      }),
    ),
    "is-pattern-day-trader": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether pattern day trader (PDT) rules apply to the account.",
        examples: [false],
      }),
    ),
    "is-portfolio-margin-enabled": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether portfolio margin is enabled for the account.",
        examples: [false],
      }),
    ),
    "is-risk-reducing-only": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the account is restricted to risk-reducing (de-risking) activity only.",
        examples: [false],
      }),
    ),
    "is-roll-the-day-forward-enabled": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether roll-the-day-forward is enabled for the account.",
        examples: [true],
      }),
    ),
    "is-small-notional-futures-intra-day-enabled": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether intraday trading of small-notional futures is enabled for the account.",
        examples: [false],
      }),
    ),
    "options-level": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Highest options strategy tier permitted for the account, for example `No Restrictions`.",
        examples: ["No Restrictions"],
      }),
    ),
    "pdt-reset-on": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Date on which the account's pattern day trader status resets, when applicable.",
        examples: ["2023-06-30"],
        format: "date",
      }),
    ),
    "short-calls-enabled": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the account may write (sell) short call options.",
        examples: [true],
      }),
    ),
    "small-notional-futures-margin-rate-multiplier": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Intraday margin multiplier applied to small-notional futures products (for example micro contracts), with the same semantics as `futures-margin-rate-multiplier`: the intraday requirement is the standard requirement divided by this value, and `0` disables intraday treatment. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.0"],
        format: "decimal",
      }),
    ),
    "updated-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "Timestamp at which the trading status was last updated.",
        examples: ["2023-06-29T20:51:57.617+00:00"],
        format: "date-time",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Reports whether and how an account may trade. Combines hard gates (`is-closed`, `is-frozen`, `is-closing-only`, `is-risk-reducing-only`) with per-feature toggles, margin-call flags, the live `day-trade-count`, the permitted `options-level`, and margin-calculation settings.",
  identifier: "TradingStatus",
});

export type GetAccountsAccountNumberTradingStatusPathParams = {
  readonly account_number: string;
};

export const GetAccountsAccountNumberTradingStatusPathParams = Schema.Struct({
  account_number: Schema.String,
});

export type GetAccountsAccountNumberTradingStatus200 = {
  readonly data: TradingStatus;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberTradingStatus200 = Schema.StructWithRest(
  Schema.Struct({
    data: TradingStatus,
    context: Schema.String.annotate({
      examples: ["/accounts/{account_number}/trading-status"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetAccountsAccountNumberTradingStatus401 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberTradingStatus401 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    {
      error: {
        code: "unauthorized",
        message:
          "No valid access token was provided; access tokens expire after 15 minutes.",
      },
    },
  ],
});

export type GetAccountsAccountNumberTradingStatus403 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberTradingStatus403 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    { error: { code: "not_permitted", message: "User not permitted access" } },
  ],
});

export type GetAccountsAccountNumberTradingStatus404 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberTradingStatus404 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type GetAccountsAccountNumberTradingStatus429 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberTradingStatus429 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

class TradingStatusGroup extends HttpApiGroup.make("trading-status").add(
  HttpApiEndpoint.get(
    "getAccountsAccountNumberTradingStatus",
    "/accounts/:account_number/trading-status",
    {
      params: GetAccountsAccountNumberTradingStatusPathParams,
      success: GetAccountsAccountNumberTradingStatus200,
      error: [
        GetAccountsAccountNumberTradingStatus401.pipe(
          HttpApiSchema.status(401),
        ),
        GetAccountsAccountNumberTradingStatus403.pipe(
          HttpApiSchema.status(403),
        ),
        GetAccountsAccountNumberTradingStatus404.pipe(
          HttpApiSchema.status(404),
        ),
        GetAccountsAccountNumberTradingStatus429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getAccountsAccountNumberTradingStatus")
    .annotate(OpenApi.Summary, "Get Account Trading Status")
    .annotate(
      OpenApi.Description,
      "Returns the current trading status for an account, reporting whether and how it may trade. If `is-closed` or `is-frozen` is true, trading is blocked entirely; if `is-closing-only` (or `is-cryptocurrency-closing-only` / `is-futures-closing-only`) is true, only closing trades are allowed, and `is-risk-reducing-only` restricts the account to de-risking activity. The response also exposes per-feature toggles, the live `day-trade-count`, the `options-level` tier, and margin-call flags. Check trading status before building order flows so restrictions surface up front rather than as rejected orders.",
    ),
) {}

export class TastytradeAccountStatusApi extends HttpApi.make(
  "TastytradeAccountStatusApi",
)
  .annotate(OpenApi.Title, "Account Status")
  .annotate(OpenApi.Version, "7.8.5")
  .annotate(OpenApi.Description, "tastytrade Account Status API.")
  .annotate(OpenApi.Servers, [
    { url: "https://api.cert.tastyworks.com", description: "Sandbox" },
    { url: "https://api.tastyworks.com", description: "Production" },
  ])
  .add(TradingStatusGroup) {}
