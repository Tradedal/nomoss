import { Schema } from "effect";
import {
  HttpApi,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiMiddleware,
  HttpApiSchema,
  HttpApiSecurity,
  OpenApi,
} from "effect/http-api";
import { commaSeparated } from "../query.js";

export type ErrorDetails = globalThis.ReadonlyArray<{
  readonly [x: string]: Schema.Json;
}>;

export const ErrorDetails = Schema.Array(
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
).annotate({ identifier: "ErrorDetails" });

export type ApiErrorDetail = {
  readonly code: number;
  readonly details?: ErrorDetails;
  readonly message: string;
} & { readonly [x: string]: Schema.Json };

export const ApiErrorDetail = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.Number.annotate({
      description:
        "The error code is used to identify the nature of the error. It corresponds\nto an HTTP status code.",
      examples: [400],
      format: "int32",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    details: Schema.optionalKey(
      Schema.suspend((): Schema.Codec<ErrorDetails> => ErrorDetails).annotate({
        description:
          "Additional error details, if any. This can include structured information\nsuch as field violations or error metadata.",
      }),
    ),
    message: Schema.String.annotate({
      description:
        "A human-readable message providing more details about the error.",
      examples: ["Order quantity must be greater than zero"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "A direct mapping of tonic::Status, for use in HTTP responses.",
  identifier: "ApiErrorDetail",
});

export type ResponseMetadata = {
  readonly next_page_token?: null | string;
  readonly page_number?: number | null;
  readonly previous_page_token?: null | string;
  readonly request_id: string;
  readonly total_items?: number | null;
  readonly total_pages?: number | null;
} & { readonly [x: string]: Schema.Json };

export const ResponseMetadata = Schema.StructWithRest(
  Schema.Struct({
    next_page_token: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.String.annotate({
            description: "Base64URL-encoded pagination token",
            format: "byte",
          }),
        ],
        { mode: "oneOf" },
      ).annotate({
        description:
          "A token that can be used to retrieve the next page of results, if any.\nThe token contains opaque pagination state.\nFiltering and sorting parameters must be provided with each request.",
      }),
    ),
    page_number: Schema.optionalKey(
      Schema.Union([
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
        Schema.Null,
      ]).annotate({
        description: "Pagination. Included if this was a GET (list) response",
        examples: [1],
        format: "int32",
      }),
    ),
    previous_page_token: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.String.annotate({
            description: "Base64URL-encoded pagination token",
            format: "byte",
          }),
        ],
        { mode: "oneOf" },
      ).annotate({
        description:
          "A token that can be used to retrieve the previous page of results, if any.\nThe token contains opaque pagination state.\nFiltering and sorting parameters must be provided with each request.",
      }),
    ),
    request_id: Schema.String.annotate({
      description:
        "A unique ID for this request, generated upon ingestion of the request.",
    }),
    total_items: Schema.optionalKey(
      Schema.Union([
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
        Schema.Null,
      ]).annotate({
        description: "Total number of items available (not just in this page).",
        examples: [42],
        format: "int64",
      }),
    ),
    total_pages: Schema.optionalKey(
      Schema.Union([
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
        Schema.Null,
      ]).annotate({
        description: "Total number of pages available.",
        examples: [5],
        format: "int32",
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
    "Metadata for the response. This will always contain a request ID which can be used to identify\nthe request to Clear Street for tracing, and optionally may include pagination data.",
  identifier: "ResponseMetadata",
});

export type AccountHolderEntityKind =
  | "NATURAL_PERSON"
  | "LEGAL_ENTITY"
  | "OTHER";

export const AccountHolderEntityKind = Schema.Literals([
  "NATURAL_PERSON",
  "LEGAL_ENTITY",
  "OTHER",
]).annotate({
  description:
    "Whether an account holder is a natural person or a legal entity.",
  identifier: "AccountHolderEntityKind",
});

export type I64 = number;

export const I64 = Schema.Number.annotate({ format: "int64" }).check(
  Schema.isInt().annotate({ expected: "an integer", identifier: "i64" }),
);

export type AccountStatus = "ACTIVE" | "INACTIVE" | "CLOSED";

export const AccountStatus = Schema.Literals([
  "ACTIVE",
  "INACTIVE",
  "CLOSED",
]).annotate({ description: "Account status", identifier: "AccountStatus" });

export type AccountSubtype = "CASH" | "MARGIN" | "OTHER";

export const AccountSubtype = Schema.Literals([
  "CASH",
  "MARGIN",
  "OTHER",
]).annotate({
  description:
    "Account subtype classification providing more granular categorization",
  identifier: "AccountSubtype",
});

export type AccountType = "CUSTOMER" | "OTHER";

export const AccountType = Schema.Literals(["CUSTOMER", "OTHER"]).annotate({
  description: "Account type classification",
  identifier: "AccountType",
});

export type Account = {
  readonly account_holder_entity_id: number;
  readonly account_holder_entity_kind: AccountHolderEntityKind;
  readonly close_date?: string | null;
  readonly full_name: string;
  readonly id: I64;
  readonly open_date: string;
  readonly options_level: I64;
  readonly short_name: string;
  readonly status: AccountStatus;
  readonly subtype: AccountSubtype;
  readonly type: AccountType;
} & { readonly [x: string]: Schema.Json };

export const Account = Schema.StructWithRest(
  Schema.Struct({
    account_holder_entity_id: Schema.Number.annotate({
      description: "The account holder entity identifier",
      examples: [987654321],
      format: "int64",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
    account_holder_entity_kind: Schema.suspend(
      (): Schema.Codec<AccountHolderEntityKind> => AccountHolderEntityKind,
    ).annotate({
      description:
        "Whether the account holder is a natural person or a legal entity.",
    }),
    close_date: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The date the account was closed, if applicable\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["2026-01-15"],
        format: "date",
      }),
    ),
    full_name: Schema.String.annotate({
      description: "The full legal name of the account",
      examples: ["Test Trading Account"],
    }),
    id: Schema.suspend((): Schema.Codec<I64> => I64).annotate({
      description: "The unique identifier for the account",
    }),
    open_date: Schema.String.annotate({
      description: "The date the account was opened",
      examples: ["2023-01-15"],
      format: "date",
    }),
    options_level: Schema.suspend((): Schema.Codec<I64> => I64).annotate({
      description: "The options level of the account",
    }),
    short_name: Schema.String.annotate({
      description: "The short name of the account",
      examples: ["TST-ACCOUNT-01"],
    }),
    status: Schema.suspend(
      (): Schema.Codec<AccountStatus> => AccountStatus,
    ).annotate({ description: "The current status of the account" }),
    subtype: Schema.suspend(
      (): Schema.Codec<AccountSubtype> => AccountSubtype,
    ).annotate({ description: "The sub-type of account" }),
    type: Schema.suspend((): Schema.Codec<AccountType> => AccountType).annotate(
      { description: "The type of account" },
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Represents a trading account",
  examples: [
    {
      account_holder_entity_id: 987654321,
      account_holder_entity_kind: "NATURAL_PERSON",
      full_name: "Test Trading Account",
      id: 19816,
      open_date: "2023-01-15",
      options_level: 1,
      short_name: "TST-ACCOUNT-01",
      status: "ACTIVE",
      subtype: "MARGIN",
      type: "CUSTOMER",
    },
  ],
  identifier: "Account",
});

export type AccountList = globalThis.ReadonlyArray<Account>;

export const AccountList = Schema.Array(Account).annotate({
  identifier: "AccountList",
});

export type ApiErrorResponse = {
  readonly error: ApiErrorDetail;
  readonly metadata: ResponseMetadata;
} & { readonly [x: string]: Schema.Json };

export const ApiErrorResponse = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.suspend(
      (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
    ).annotate({ description: "The error details." }),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({ description: "Response metadata, including the request ID." }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Error details and request metadata when no part of a request succeeds.",
  identifier: "ApiErrorResponse",
});

export type ApiError = ApiErrorDetail | ApiErrorResponse;

export const ApiError = Schema.Union([
  ApiErrorDetail,
  ApiErrorResponse,
]).annotate({ identifier: "ApiError" });

export type Address = {
  readonly city: string;
  readonly country: string;
  readonly line1: string;
  readonly line2?: string | null;
  readonly postal_code: string;
  readonly state?: string | null;
} & { readonly [x: string]: Schema.Json };

export const Address = Schema.StructWithRest(
  Schema.Struct({
    city: Schema.String.annotate({
      description: "City",
      examples: ["New York"],
    }),
    country: Schema.String.annotate({
      description: "Country",
      examples: ["USA"],
    }),
    line1: Schema.String.annotate({
      description: "First street address line",
      examples: ["4 World Trade Center"],
    }),
    line2: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Second street address line\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["150 Greenwich Street, Floor 45"],
      }),
    ),
    postal_code: Schema.String.annotate({
      description: "Postal code",
      examples: ["10007"],
    }),
    state: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "State or province\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["NY"],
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
  description: "A postal address.",
  examples: [
    {
      city: "New York",
      country: "USA",
      line1: "4 World Trade Center",
      line2: "150 Greenwich Street, Floor 45",
      postal_code: "10007",
      state: "NY",
    },
  ],
  identifier: "Address",
});

export type AccountWithPersonalDetails = {
  readonly account_holder_entity_id: number;
  readonly account_holder_entity_kind: AccountHolderEntityKind;
  readonly close_date?: string | null;
  readonly full_name: string;
  readonly id: I64;
  readonly open_date: string;
  readonly options_level: I64;
  readonly short_name: string;
  readonly status: AccountStatus;
  readonly subtype: AccountSubtype;
  readonly type: AccountType;
  readonly country_of_tax_residency?: string | null;
  readonly date_of_birth?: string | null;
  readonly mailing_address?: null | Address;
  readonly phone_number?: string | null;
} & { readonly [x: string]: Schema.Json };

export const AccountWithPersonalDetails = Schema.StructWithRest(
  Schema.Struct({
    account_holder_entity_id: Schema.Number.annotate({
      description: "The account holder entity identifier",
      examples: [987654321],
      format: "int64",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
    account_holder_entity_kind: Schema.suspend(
      (): Schema.Codec<AccountHolderEntityKind> => AccountHolderEntityKind,
    ).annotate({
      description:
        "Whether the account holder is a natural person or a legal entity.",
    }),
    close_date: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The date the account was closed, if applicable\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["2026-01-15"],
        format: "date",
      }),
    ),
    full_name: Schema.String.annotate({
      description: "The full legal name of the account",
      examples: ["Test Trading Account"],
    }),
    id: Schema.suspend((): Schema.Codec<I64> => I64).annotate({
      description: "The unique identifier for the account",
    }),
    open_date: Schema.String.annotate({
      description: "The date the account was opened",
      examples: ["2023-01-15"],
      format: "date",
    }),
    options_level: Schema.suspend((): Schema.Codec<I64> => I64).annotate({
      description: "The options level of the account",
    }),
    short_name: Schema.String.annotate({
      description: "The short name of the account",
      examples: ["TST-ACCOUNT-01"],
    }),
    status: Schema.suspend(
      (): Schema.Codec<AccountStatus> => AccountStatus,
    ).annotate({ description: "The current status of the account" }),
    subtype: Schema.suspend(
      (): Schema.Codec<AccountSubtype> => AccountSubtype,
    ).annotate({ description: "The sub-type of account" }),
    type: Schema.suspend((): Schema.Codec<AccountType> => AccountType).annotate(
      { description: "The type of account" },
    ),
    country_of_tax_residency: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The country of tax residency of the account-holder entity. `null`\nwhen not on file or entity reference data is unavailable.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["US"],
      }),
    ),
    date_of_birth: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The date of birth of the account holder's primary contact. `null`\nwhen not on file or entity reference data is unavailable.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["1985-03-15"],
        format: "date",
      }),
    ),
    mailing_address: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend((): Schema.Codec<Address> => Address).annotate({
            description:
              "The mailing address of the account-holder entity. `null` when no\nmailing address is on file or entity reference data is unavailable.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    phone_number: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The phone number of the account holder's primary contact. `null`\nwhen not on file or entity reference data is unavailable.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["+12125550123"],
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
  description: "The core account details",
  examples: [
    {
      account_holder_entity_id: 987654321,
      account_holder_entity_kind: "NATURAL_PERSON",
      country_of_tax_residency: "US",
      date_of_birth: "1985-03-15",
      full_name: "Test Trading Account",
      id: 19816,
      mailing_address: {
        city: "New York",
        country: "USA",
        line1: "4 World Trade Center",
        line2: "150 Greenwich Street, Floor 45",
        postal_code: "10007",
        state: "NY",
      },
      open_date: "2023-01-15",
      options_level: 1,
      phone_number: "+12125550123",
      short_name: "TST-ACCOUNT-01",
      status: "ACTIVE",
      subtype: "MARGIN",
      type: "CUSTOMER",
    },
  ],
  identifier: "AccountWithPersonalDetails",
});

export type MarginMultiplier = "1" | "4";

export const MarginMultiplier = Schema.Literals(["1", "4"]).annotate({
  description: "The leverage of a Reg T margin account.",
  identifier: "MarginMultiplier",
});

export type RiskSettingsUpdate = {
  readonly margin_multiplier?: MarginMultiplier;
  readonly max_notional?: string | null;
};

export const RiskSettingsUpdate = Schema.Struct({
  margin_multiplier: Schema.optionalKey(
    Schema.suspend(
      (): Schema.Codec<MarginMultiplier> => MarginMultiplier,
    ).annotate({
      description:
        'The margin multiplier of a Reg T margin account: `"1"` for cash only, `"4"` for full\nReg T margin. Only a Reg T margin account may set it. `"4"` replaces a `"1"` the account\nchose, never a limit Clear Street set, so the response can give `"1"` after a request for\n`"4"`. It cannot be `null`.',
    }),
  ),
  max_notional: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        "The maximum notional value available to the account: 0 or greater. `null` clears the\nlimit.",
      examples: ["5000000.00"],
    }),
  ),
}).annotate({
  description:
    "Changes to an account's risk settings. Omit a field to leave it unchanged.",
  identifier: "RiskSettingsUpdate",
});

export type UpdateAccountSettingsRequest = {
  readonly risk?: null | RiskSettingsUpdate;
};

export const UpdateAccountSettingsRequest = Schema.Struct({
  risk: Schema.optionalKey(
    Schema.Union(
      [
        Schema.Null,
        Schema.suspend(
          (): Schema.Codec<RiskSettingsUpdate> => RiskSettingsUpdate,
        ).annotate({ description: "Risk settings for the account" }),
      ],
      { mode: "oneOf" },
    ),
  ),
}).annotate({
  description: "Request to update account settings",
  examples: [{ risk: { margin_multiplier: "1", max_notional: "5000000.00" } }],
  identifier: "UpdateAccountSettingsRequest",
});

export type RiskSettings = {
  readonly margin_multiplier?: null | MarginMultiplier;
  readonly max_notional?: string | null;
} & { readonly [x: string]: Schema.Json };

export const RiskSettings = Schema.StructWithRest(
  Schema.Struct({
    margin_multiplier: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<MarginMultiplier> => MarginMultiplier,
          ).annotate({
            description:
              "When a null/undefined value is observed, it indicates that there is no available data.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    max_notional: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The maximum notional value available to the account. On update, a value must be 0 or\ngreater, `null` clears the limit, and omitting the field leaves the limit unchanged.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["1000000.00"],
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
  description: "Risk settings for an account",
  identifier: "RiskSettings",
});

export type AccountSettings = { readonly risk?: null | RiskSettings } & {
  readonly [x: string]: Schema.Json;
};

export const AccountSettings = Schema.StructWithRest(
  Schema.Struct({
    risk: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<RiskSettings> => RiskSettings,
          ).annotate({
            description:
              "Risk settings for the account\nWhen a null/undefined value is observed, it indicates that there is no available data.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  examples: [{ risk: { max_notional: "5000000.00" } }],
  identifier: "AccountSettings",
});

export type MarginSession = "intraday" | "overnight";

export const MarginSession = Schema.Literals([
  "intraday",
  "overnight",
]).annotate({
  description: "The margin session applied to an account's balances.",
  identifier: "MarginSession",
});

export type MarginSessionDetails = {
  readonly buying_power: string;
  readonly multiplier?: string | null;
} & { readonly [x: string]: Schema.Json };

export const MarginSessionDetails = Schema.StructWithRest(
  Schema.Struct({
    buying_power: Schema.String.annotate({
      description:
        "Maximum buying power available in the account during the session: base\nbuying power plus the open order adjustment, where base buying power is\nmaintenance margin excess times the multiplier for intraday and overnight\nmargin excess times the multiplier for overnight.",
      examples: ["500000.00"],
    }),
    multiplier: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Margin multiplier for the session: 4 during intraday sessions\n(pre-market, regular, and after-hours) and 2 during the overnight\nsession.",
        examples: ["2"],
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
  examples: [{ buying_power: "500000.00", multiplier: "2" }],
  identifier: "MarginSessionDetails",
});

export type MarginTopContributor = {
  readonly initial_margin_requirement: string;
  readonly maintenance_margin_requirement: string;
  readonly market_value: string;
  readonly overnight_margin_requirement: string;
  readonly underlying_instrument_id: string;
} & { readonly [x: string]: Schema.Json };

export const MarginTopContributor = Schema.StructWithRest(
  Schema.Struct({
    initial_margin_requirement: Schema.String.annotate({
      description:
        "Initial margin requirement attributable to this underlying.",
      examples: ["25000.00"],
    }),
    maintenance_margin_requirement: Schema.String.annotate({
      description:
        "Maintenance margin requirement attributable to this underlying.",
      examples: ["15000.00"],
    }),
    market_value: Schema.String.annotate({
      description: "Net market value attributable to this underlying.",
      examples: ["50000.00"],
    }),
    overnight_margin_requirement: Schema.String.annotate({
      description:
        "Overnight margin requirement attributable to this underlying.",
      examples: ["20000.00"],
    }),
    underlying_instrument_id: Schema.String.annotate({
      description:
        "UUID of the underlying security contributing to margin requirement.",
      examples: ["a1a2a3a4-b1b2-c1c2-d1d2-d3d4d5d6d7d8"],
      format: "uuid",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "MarginTopContributor" });

export type MarginDetailsUsage = {
  readonly total: string;
  readonly used: string;
} & { readonly [x: string]: Schema.Json };

export const MarginDetailsUsage = Schema.StructWithRest(
  Schema.Struct({
    total: Schema.String.annotate({
      description: "The total margin available in the current model.",
      examples: ["100000.00"],
    }),
    used: Schema.String.annotate({
      description: "The amount of margin that is currently being utilized.",
      examples: ["5000.00"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "MarginDetailsUsage" });

export type MarginDetails = {
  readonly initial_margin_excess: string;
  readonly initial_margin_requirement: string;
  readonly intraday_details: MarginSessionDetails;
  readonly maintenance_margin_excess: string;
  readonly maintenance_margin_requirement: string;
  readonly overnight_details: MarginSessionDetails;
  readonly overnight_margin_excess: string;
  readonly overnight_margin_requirement: string;
  readonly top_contributors?: globalThis.ReadonlyArray<MarginTopContributor>;
  readonly usage?: null | MarginDetailsUsage;
} & { readonly [x: string]: Schema.Json };

export const MarginDetails = Schema.StructWithRest(
  Schema.Struct({
    initial_margin_excess: Schema.String.annotate({
      description:
        "The difference between equity and the initial margin requirement.",
      examples: ["50000.00"],
    }),
    initial_margin_requirement: Schema.String.annotate({
      description: "The amount of equity required to open new positions.",
      examples: ["50000.00"],
    }),
    intraday_details: Schema.suspend(
      (): Schema.Codec<MarginSessionDetails> => MarginSessionDetails,
    ).annotate({ description: "Intraday session margin calculation details." }),
    maintenance_margin_excess: Schema.String.annotate({
      description:
        "The difference between equity and the maintenance margin requirement.",
      examples: ["75000.00"],
    }),
    maintenance_margin_requirement: Schema.String.annotate({
      description:
        "The amount of equity required to maintain current positions.",
      examples: ["25000.00"],
    }),
    overnight_details: Schema.suspend(
      (): Schema.Codec<MarginSessionDetails> => MarginSessionDetails,
    ).annotate({
      description: "Overnight session margin calculation details.",
    }),
    overnight_margin_excess: Schema.String.annotate({
      description:
        "The difference between equity and the overnight margin requirement.",
      examples: ["60000.00"],
    }),
    overnight_margin_requirement: Schema.String.annotate({
      description:
        "The amount of equity required to hold current positions overnight.",
      examples: ["40000.00"],
    }),
    top_contributors: Schema.optionalKey(
      Schema.Array(MarginTopContributor).annotate({
        description:
          "Optional top margin contributors, returned only when explicitly requested.",
      }),
    ),
    usage: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<MarginDetailsUsage> => MarginDetailsUsage,
          ).annotate({
            description:
              "Current usage totals.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "MarginDetails" });

export type MarginType =
  | "OTHER"
  | "NONE"
  | "PORTFOLIO_MARGIN"
  | "RISK_BASED_HAIRCUT_BROKER_DEALER"
  | "REG_T"
  | "RISK_BASED_HAIRCUT_MARKET_MAKER"
  | "CIRO"
  | "FUTURES_NLV"
  | "FUTURES_TOT_EQ";

export const MarginType = Schema.Literals([
  "OTHER",
  "NONE",
  "PORTFOLIO_MARGIN",
  "RISK_BASED_HAIRCUT_BROKER_DEALER",
  "REG_T",
  "RISK_BASED_HAIRCUT_MARKET_MAKER",
  "CIRO",
  "FUTURES_NLV",
  "FUTURES_TOT_EQ",
]).annotate({
  description: "An account's margin type",
  identifier: "MarginType",
});

export type AccountBalancesSma = {
  readonly asof: string;
  readonly value: string;
} & { readonly [x: string]: Schema.Json };

export const AccountBalancesSma = Schema.StructWithRest(
  Schema.Struct({
    asof: Schema.String.annotate({
      description:
        "The time the SMA was calculated as of (UTC). During a trade date the API\nreturns the last published value, so use this time to judge how current\nthe value is.",
      examples: ["2026-10-30T15:30:00.000000000Z"],
      format: "date-time",
    }),
    value: Schema.String.annotate({
      description:
        "The SMA amount in the account currency. The value can be negative.",
      examples: ["12500.00"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "The intraday special memorandum account (SMA) of an account holder.\n\nThe SMA belongs to the account holder, not to one account. The API returns it\nonly when the account holder has a single open account.",
  identifier: "AccountBalancesSma",
});

export type AccountBalancesSod = {
  readonly asof?: string | null;
  readonly buying_power: string;
  readonly equity: string;
  readonly long_market_value: string;
  readonly maintenance_margin_excess?: string | null;
  readonly maintenance_margin_requirement?: string | null;
  readonly short_market_value: string;
  readonly trade_cash?: string | null;
} & { readonly [x: string]: Schema.Json };

export const AccountBalancesSod = Schema.StructWithRest(
  Schema.Struct({
    asof: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Timestamp for the start-of-day values.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["2023-09-27"],
        format: "date",
      }),
    ),
    buying_power: Schema.String.annotate({
      description: "Start-of-day buying power.",
      examples: ["90000.00"],
    }),
    equity: Schema.String.annotate({
      description: "Start-of-day equity.",
      examples: ["100000.00"],
    }),
    long_market_value: Schema.String.annotate({
      description: "Start-of-day long market value.",
      examples: ["40000.00"],
    }),
    maintenance_margin_excess: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Start-of-day maintenance margin excess: the difference between equity\nand the maintenance margin requirement.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["50000.00"],
      }),
    ),
    maintenance_margin_requirement: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Start-of-day maintenance margin requirement: the amount of equity\nrequired to maintain current positions.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["50000.00"],
      }),
    ),
    short_market_value: Schema.String.annotate({
      description: "Start-of-day short market value.",
      examples: ["10000.00"],
    }),
    trade_cash: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Start-of-day trade cash.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["70000.00"],
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "AccountBalancesSod" });

export type AccountBalances = {
  readonly account_id: I64;
  readonly buying_power: string;
  readonly currency: string;
  readonly current_session: MarginSession;
  readonly daily_change: string;
  readonly daily_pnl: string;
  readonly daily_realized_pnl: string;
  readonly daily_unrealized_pnl: string;
  readonly equity: string;
  readonly long_market_value: string;
  readonly margin_details?: null | MarginDetails;
  readonly margin_type: MarginType;
  readonly multiplier?: string | null;
  readonly open_order_adjustment: string;
  readonly settled_cash: string;
  readonly short_market_value?: string | null;
  readonly sma?: null | AccountBalancesSma;
  readonly sod: AccountBalancesSod;
  readonly trade_cash: string;
  readonly unrealized_pnl: string;
  readonly unsettled_credits: string;
  readonly unsettled_debits: string;
  readonly withdrawable_cash: string;
} & { readonly [x: string]: Schema.Json };

export const AccountBalances = Schema.StructWithRest(
  Schema.Struct({
    account_id: Schema.suspend((): Schema.Codec<I64> => I64).annotate({
      description: "The unique identifier for the account",
    }),
    buying_power: Schema.String.annotate({
      description:
        "The total buying power available in the account: base buying power plus\nthe open order adjustment, where base buying power is maintenance margin\nexcess times the multiplier for intraday and overnight margin excess times\nthe multiplier for overnight.",
      examples: ["500000.00"],
    }),
    currency: Schema.String.annotate({
      description: "Currency identifier for all monetary values.",
      examples: ["USD"],
    }),
    current_session: Schema.suspend(
      (): Schema.Codec<MarginSession> => MarginSession,
    ).annotate({
      description:
        "The session whose values the engine is applying to these balances.\n`buying_power`, `multiplier`, and `margin_details.usage` reflect this\nsession. A closed market reports `overnight`.",
    }),
    daily_change: Schema.String.annotate({
      description: "Difference between current equity and start-of-day equity.",
      examples: ["0.00"],
    }),
    daily_pnl: Schema.String.annotate({
      description: "Total profit or loss since start of day.",
      examples: ["1250.00"],
    }),
    daily_realized_pnl: Schema.String.annotate({
      description: "Realized profit or loss since start of day.",
      examples: ["700.00"],
    }),
    daily_unrealized_pnl: Schema.String.annotate({
      description:
        "Total unrealized profit or loss across all positions relative to prior close.",
      examples: ["550.00"],
    }),
    equity: Schema.String.annotate({
      description:
        "The total equity in the account: cash plus long market value plus short\nmarket value, where short market value is negative.",
      examples: ["250000.00"],
    }),
    long_market_value: Schema.String.annotate({
      description: "The total market value of all long positions.",
      examples: ["170000.00"],
    }),
    margin_details: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<MarginDetails> => MarginDetails,
          ).annotate({
            description:
              "Margin-account-only details.\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    margin_type: Schema.suspend(
      (): Schema.Codec<MarginType> => MarginType,
    ).annotate({ description: "The applicable margin model for the account" }),
    multiplier: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Margin multiplier: 4 during intraday sessions (pre-market, regular, and\nafter-hours) and 2 during the overnight session.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["2"],
      }),
    ),
    open_order_adjustment: Schema.String.annotate({
      description:
        "Buying power correction from open orders, computed as projected buying\npower minus actual buying power. A negative value means open orders are\nconsuming buying power.",
      examples: ["-5000.00"],
    }),
    settled_cash: Schema.String.annotate({
      description:
        "The amount of cash that is settled and available for withdrawal or trading.",
      examples: ["80000.00"],
    }),
    short_market_value: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The total market value of all short positions.\nWhen null/undefined, the value should be assumed to be zero. The field is omitted to simplify the response.",
        examples: ["20000.00"],
      }),
    ),
    sma: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<AccountBalancesSma> => AccountBalancesSma,
          ).annotate({
            description:
              "The intraday special memorandum account (SMA) of the account holder.\nOmitted when no SMA is available for the current trade date, or when the\naccount holder has more than one open account.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    sod: Schema.suspend(
      (): Schema.Codec<AccountBalancesSod> => AccountBalancesSod,
    ).annotate({ description: "Start-of-day snapshot balances." }),
    trade_cash: Schema.String.annotate({
      description: "Trade-date effective cash.",
      examples: ["122086.50"],
    }),
    unrealized_pnl: Schema.String.annotate({
      description: "Total unrealized profit or loss across all open positions.",
      examples: ["1500.00"],
    }),
    unsettled_credits: Schema.String.annotate({
      description: "Trade-date unsettled cash credits.",
      examples: ["100.00"],
    }),
    unsettled_debits: Schema.String.annotate({
      description: "Trade-date unsettled cash debits.",
      examples: ["100.00"],
    }),
    withdrawable_cash: Schema.String.annotate({
      description: "The amount of cash currently available to withdraw.",
      examples: ["75000.00"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Represents the balance details for a trading account",
  examples: [
    {
      account_id: 19816,
      buying_power: "90000.00",
      currency: "USD",
      current_session: "intraday",
      daily_change: "0.00",
      daily_pnl: "1250.00",
      daily_realized_pnl: "700.00",
      daily_unrealized_pnl: "550.00",
      equity: "100000.00",
      long_market_value: "40000.00",
      margin_details: {
        initial_margin_excess: "50000.00",
        initial_margin_requirement: "50000.00",
        intraday_details: { buying_power: "90000.00", multiplier: "2" },
        maintenance_margin_excess: "75000.00",
        maintenance_margin_requirement: "25000.00",
        overnight_details: { buying_power: "90000.00", multiplier: "2" },
        overnight_margin_excess: "60000.00",
        overnight_margin_requirement: "40000.00",
        top_contributors: [
          {
            initial_margin_requirement: "25000.00",
            maintenance_margin_requirement: "15000.00",
            market_value: "50000.00",
            overnight_margin_requirement: "20000.00",
            underlying_instrument_id: "a1a2a3a4-b1b2-c1c2-d1d2-d3d4d5d6d7d8",
          },
        ],
        usage: { total: "100000.00", used: "5000.00" },
      },
      margin_type: "REG_T",
      multiplier: "2",
      open_order_adjustment: "-10000.00",
      settled_cash: "99775.05",
      short_market_value: "10000.00",
      sma: { asof: "2026-10-30T15:30:00.000000000Z", value: "12500.00" },
      sod: {
        asof: "2023-09-27",
        buying_power: "90000.00",
        equity: "100000.00",
        long_market_value: "40000.00",
        maintenance_margin_excess: "50000.00",
        maintenance_margin_requirement: "50000.00",
        short_market_value: "10000.00",
        trade_cash: "70000.00",
      },
      trade_cash: "70000.00",
      unrealized_pnl: "1500.00",
      unsettled_credits: "20000.00",
      unsettled_debits: "10000.00",
      withdrawable_cash: "75000.00",
    },
  ],
  identifier: "AccountBalances",
});

export type SecurityType = "COMMON_STOCK" | "INDEX" | "OPTION" | "CASH";

export const SecurityType = Schema.Literals([
  "COMMON_STOCK",
  "INDEX",
  "OPTION",
  "CASH",
]).annotate({ description: "Security type", identifier: "SecurityType" });

export type Side = "BUY" | "SELL";

export const Side = Schema.Literals(["BUY", "SELL"]).annotate({
  description: "Side of the order (BUY or SELL).",
  identifier: "Side",
});

export type ExecutionLeg = {
  readonly instrument_id?: string | null;
  readonly instrument_type?: null | SecurityType;
  readonly price: string;
  readonly ratio: string;
  readonly side: Side;
  readonly symbol: string;
  readonly underlying_instrument_id?: string | null;
  readonly underlying_instrument_type?: null | SecurityType;
  readonly venue?: string | null;
} & { readonly [x: string]: Schema.Json };

export const ExecutionLeg = Schema.StructWithRest(
  Schema.Struct({
    instrument_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Instrument identifier for this leg. `null` when the leg's instrument could\nnot be resolved from its reported symbol.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["0193bb84-447a-706f-996f-097254663f02"],
        format: "uuid",
      }),
    ),
    instrument_type: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<SecurityType> => SecurityType,
          ).annotate({
            description:
              "Type of security for this leg. `null` when the leg's instrument could not\nbe resolved from its reported symbol.\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    price: Schema.String.annotate({
      description: "Fill price for this leg.",
      examples: ["2.10"],
    }),
    ratio: Schema.String.annotate({
      description: "This leg's ratio quantity within the strategy.",
      examples: ["1"],
    }),
    side: Schema.suspend((): Schema.Codec<Side> => Side).annotate({
      description: "Side of this leg's fill.",
    }),
    symbol: Schema.String.annotate({
      description: "Trading symbol for this leg.",
      examples: ["AAPL  250620C00150000"],
    }),
    underlying_instrument_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Underlying instrument identifier for this leg. `null` when the leg is not an\noption, or its underlier could not be resolved.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["a1a2a3a4-b1b2-c1c2-d1d2-d3d4d5d6d7d8"],
        format: "uuid",
      }),
    ),
    underlying_instrument_type: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<SecurityType> => SecurityType,
          ).annotate({
            description:
              "Type of this leg's underlying instrument, alongside `underlying_instrument_id`.\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    venue: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Venue where this leg's fill occurred, as reported by that venue. Lives per-leg\nrather than only at the top level (see [`Execution::venue`]) because a strategy's\nlegs can each fill on a different venue.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["XNAS"],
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
  description: "One leg of a strategy-level multileg execution.",
  identifier: "ExecutionLeg",
});

export type Execution = {
  readonly id: string;
  readonly instrument_id?: string | null;
  readonly legs?: globalThis.ReadonlyArray<ExecutionLeg>;
  readonly order_id: string;
  readonly price?: string | null;
  readonly quantity: string;
  readonly side: Side;
  readonly symbol?: string | null;
  readonly transaction_time: string;
  readonly underlying_instrument_id?: string | null;
  readonly underlying_instrument_type?: null | SecurityType;
  readonly venue?: string | null;
} & { readonly [x: string]: Schema.Json };

export const Execution = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: "Unique identifier for this execution report.",
      examples: ["019d216d-9857-7e23-ae01-edc07126c9e4"],
      format: "uuid",
    }),
    instrument_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Unique instrument identifier. `null` when this is a strategy-level multileg\nfill whose legs are reported individually in `legs[]`.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["528ec5c3-cdbf-447c-b995-ec6c83cfbc02"],
        format: "uuid",
      }),
    ),
    legs: Schema.optionalKey(
      Schema.Array(ExecutionLeg).annotate({
        description:
          "Individual legs of a strategy-level multileg fill. Omitted for single-security and individual-leg fills.",
      }),
    ),
    order_id: Schema.String.annotate({
      description: "Identifier of the order this execution belongs to.",
      examples: ["01928b4d-c000-7000-8000-000000000001"],
      format: "uuid",
    }),
    price: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Fill price. `null` for multileg fills, whose price lives only at the leg level.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["150.25"],
      }),
    ),
    quantity: Schema.String.annotate({
      description:
        "Filled quantity. For a strategy-level multileg fill this is the net strategy\nquantity, not a per-leg quantity.",
      examples: ["100"],
    }),
    side: Schema.suspend((): Schema.Codec<Side> => Side).annotate({
      description: "Side of the fill.",
    }),
    symbol: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Trading symbol. `null` when this is a strategy-level multileg fill whose legs\nare reported individually in `legs[]`.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["AAPL"],
      }),
    ),
    transaction_time: Schema.String.annotate({
      description: "Transaction timestamp in nanosecond precision (UTC).",
      examples: ["2026-03-24T19:58:43.798000Z"],
      format: "date-time",
    }),
    underlying_instrument_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Underlying instrument identifier for an option fill. Omitted for a\nnon-derivative fill, when the underlier could not be resolved, or for a\nmultileg fill (per-leg underliers live in `legs[]`).\nWhen a null/undefined value is observed, it indicates it does not apply.",
        format: "uuid",
      }),
    ),
    underlying_instrument_type: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<SecurityType> => SecurityType,
          ).annotate({
            description:
              "Type of the underlying instrument, alongside `underlying_instrument_id`.\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    venue: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Venue where this fill occurred, as reported by that venue. Distinct from an\norder's `venue`, which is the routing destination. Codes are not normalized, so\nthe format varies by venue.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["XNAS"],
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
  description: "Represents a single fill of an order for an account.",
  examples: [
    {
      id: "019d216d-9857-7e23-ae01-edc07126c9e4",
      instrument_id: "528ec5c3-cdbf-447c-b995-ec6c83cfbc02",
      order_id: "01928b4d-c000-7000-8000-000000000001",
      price: "150.25",
      quantity: "100",
      side: "BUY",
      symbol: "AAPL",
      transaction_time: "2026-03-24T19:58:43.798000Z",
      venue: "XNAS",
    },
  ],
  identifier: "Execution",
});

export type ExecutionList = globalThis.ReadonlyArray<Execution>;

export const ExecutionList = Schema.Array(Execution).annotate({
  identifier: "ExecutionList",
});

export type InstrumentIdOrSymbol = string;

export const InstrumentIdOrSymbol = Schema.String.annotate({
  description:
    "Instrument identifier: either an instrument UUID or a symbol (symbol for equities, OSI for options). Non-UUID inputs are resolved server-side.",
}).check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
    identifier: "InstrumentIdOrSymbol",
  }),
);

export type LocateStatus = "REQUESTED" | "ACCEPTED" | "REJECTED" | "EXPIRED";

export const LocateStatus = Schema.Literals([
  "REQUESTED",
  "ACCEPTED",
  "REJECTED",
  "EXPIRED",
]).annotate({
  description:
    "The presented status of a locate: the locate-request lifecycle plus\n`EXPIRED` for accepted locates whose effective date has passed.",
  identifier: "LocateStatus",
});

export type Locate = {
  readonly account_id: number;
  readonly client_request_id: string;
  readonly effective_date: string;
  readonly instrument_id: string;
  readonly locate_id?: string | null;
  readonly locate_request_id: string;
  readonly quantity?: number | null;
  readonly related_order_id?: string | null;
  readonly requested_quantity: number;
  readonly reserved_quantity?: number | null;
  readonly status: LocateStatus;
  readonly used_quantity?: number | null;
} & { readonly [x: string]: Schema.Json };

export const Locate = Schema.StructWithRest(
  Schema.Struct({
    account_id: Schema.Number.annotate({
      description: "Account the locate is booked to.",
      format: "int64",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
    client_request_id: Schema.String.annotate({
      description: "Caller-assigned id of the locate request.",
    }),
    effective_date: Schema.String.annotate({
      description: "New York calendar date the locate is in force for.",
      format: "date",
    }),
    instrument_id: Schema.String.annotate({
      description: "Instrument id.",
      format: "uuid",
    }),
    locate_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Engine-assigned locate id; set once the locate is granted.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        format: "uuid",
      }),
    ),
    locate_request_id: Schema.String.annotate({
      description: "Engine-assigned locate request id.",
      format: "uuid",
    }),
    quantity: Schema.optionalKey(
      Schema.Union([Schema.Int, Schema.Null]).annotate({
        description:
          "Number of shares granted; set once the locate is granted.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        format: "int64",
      }),
    ),
    related_order_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Client order id the request relates to, if any.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        format: "uuid",
      }),
    ),
    requested_quantity: Schema.Number.annotate({
      description: "Number of shares requested.",
      format: "int64",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
    reserved_quantity: Schema.optionalKey(
      Schema.Union([Schema.Int, Schema.Null]).annotate({
        description:
          "Number of granted shares reserved.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        format: "int64",
      }),
    ),
    status: Schema.suspend(
      (): Schema.Codec<LocateStatus> => LocateStatus,
    ).annotate({ description: "Presented status of the locate." }),
    used_quantity: Schema.optionalKey(
      Schema.Union([Schema.Int, Schema.Null]).annotate({
        description:
          "Number of granted shares already used.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        format: "int64",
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
    "A locate request joined with the locate granted for it, if any.",
  identifier: "Locate",
});

export type LocateList = globalThis.ReadonlyArray<Locate>;

export const LocateList = Schema.Array(Locate).annotate({
  identifier: "LocateList",
});

export type ActivityType =
  | "MONEY_MOVEMENT"
  | "INTEREST"
  | "FEE"
  | "DIVIDEND"
  | "OPTION_EVENT"
  | "TRANSFER"
  | "CORPORATE_ACTION"
  | "TAX_WITHHOLDING"
  | "ADJUSTMENT"
  | "REWARDS"
  | "OTHER";

export const ActivityType = Schema.Literals([
  "MONEY_MOVEMENT",
  "INTEREST",
  "FEE",
  "DIVIDEND",
  "OPTION_EVENT",
  "TRANSFER",
  "CORPORATE_ACTION",
  "TAX_WITHHOLDING",
  "ADJUSTMENT",
  "REWARDS",
  "OTHER",
]).annotate({
  description: "Type of an activity.",
  identifier: "ActivityType",
});

export type ActivityState = "SETTLED" | "CANCELLED";

export const ActivityState = Schema.Literals(["SETTLED", "CANCELLED"]).annotate(
  {
    description: "The states exposed by this endpoint.",
    identifier: "ActivityState",
  },
);

export type NonTradeActivity = {
  readonly account_id: string;
  readonly activity_subtype: string;
  readonly activity_type: ActivityType;
  readonly amount: string;
  readonly cancelled_reference_id?: string | null;
  readonly created_at: string;
  readonly currency: string;
  readonly effective_date: string;
  readonly id: string;
  readonly instrument_id?: string | null;
  readonly instrument_type?: null | SecurityType;
  readonly memo: string;
  readonly qty: string;
  readonly reference_id?: string | null;
  readonly state: ActivityState;
  readonly symbol?: string | null;
} & { readonly [x: string]: Schema.Json };

export const NonTradeActivity = Schema.StructWithRest(
  Schema.Struct({
    account_id: Schema.String.annotate({
      description: "Account ID",
      examples: ["122503"],
    }),
    activity_subtype: Schema.String.annotate({
      description: "Subtype within its `activity_type`.",
      examples: ["ACH_TRANSFER", "CASH_DIVIDEND", "REVERSE_SPLIT"],
    }),
    activity_type: Schema.suspend(
      (): Schema.Codec<ActivityType> => ActivityType,
    ).annotate({ description: "Categorization for the activity." }),
    amount: Schema.String.annotate({
      description: "Cash amount change.",
      examples: ["42"],
    }),
    cancelled_reference_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Reference ID for the record that is being cancelled. Present only on records where the activity state is 'cancelled'.\nThe contents of this fields points at the reference_id of the original record that is being cancelled by this record.",
        examples: ["01M22XQP8S93CZ19F1HNPXHBE7"],
      }),
    ),
    created_at: Schema.String.annotate({
      description:
        "The creation time at UTC, when this activity became part of the ledger",
      examples: ["2026-09-09T14:30:00.000000000Z"],
      format: "date-time",
    }),
    currency: Schema.String.annotate({
      description: "Currency of the cash amount. Always USD for now.",
      examples: ["USD"],
    }),
    effective_date: Schema.String.annotate({
      description: "Effective date for the activity",
      examples: ["2026-09-09"],
      format: "date",
    }),
    id: Schema.String.annotate({
      description: "ID for the activity, in UUID-v7 format.",
      examples: ["01a08544-f495-77f4-9718-5a470a0d7b56"],
      format: "uuid",
    }),
    instrument_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Instrument identifier. Omitted when the activity has no single resolvable instrument.",
        examples: ["f47ac10b-58cc-4372-a567-0e02b2c3d479"],
        format: "uuid",
      }),
    ),
    instrument_type: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<SecurityType> => SecurityType,
          ).annotate({
            description:
              "The security type. Omitted when the activity has no single resolvable instrument.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    memo: Schema.String.annotate({
      description: "Memo",
      examples: ["FUNDS WIRED IN"],
    }),
    qty: Schema.String.annotate({
      description: "Quantity change in the instrument.",
      examples: ["100"],
    }),
    reference_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Reference ID for the activity, in ULID format. Present only on records where activity state is 'settled'.\nWhen a activity is cancelled, the cancelation record is pointing at this reference_id.",
        examples: ["01M22XQP8S93CZ19F1HNPXHBE7"],
      }),
    ),
    state: Schema.suspend(
      (): Schema.Codec<ActivityState> => ActivityState,
    ).annotate({ description: "State for this activity." }),
    symbol: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Symbol of the instrument. Omitted when the activity has no single resolvable instrument.",
        examples: ["AAPL"],
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "NonTradeActivity" });

export type NonTradeActivityList = globalThis.ReadonlyArray<NonTradeActivity>;

export const NonTradeActivityList = Schema.Array(NonTradeActivity).annotate({
  identifier: "NonTradeActivityList",
});

export type RequestPositionEffect = "OPEN" | "CLOSE";

export const RequestPositionEffect = Schema.Literals([
  "OPEN",
  "CLOSE",
]).annotate({
  description: "Client-attested open/close intent for an order.",
  identifier: "RequestPositionEffect",
});

export type OrderLeg = {
  readonly average_fill_price?: string | null;
  readonly instrument_id?: string | null;
  readonly instrument_name?: string | null;
  readonly instrument_type?: null | SecurityType;
  readonly position_effect?: null | RequestPositionEffect;
  readonly ratio: string;
  readonly side: Side;
  readonly symbol?: string | null;
  readonly underlying_instrument_id?: string | null;
  readonly underlying_instrument_type?: null | SecurityType;
} & { readonly [x: string]: Schema.Json };

export const OrderLeg = Schema.StructWithRest(
  Schema.Struct({
    average_fill_price: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Average fill price for this leg across its executions, as reported by the venue.\n`null` when the leg has no fills (no data), not `0`.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["2.10"],
      }),
    ),
    instrument_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Instrument identifier for this leg. `null` when the leg's instrument could\nnot be resolved.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["0193bb84-447a-706f-996f-097254663f02"],
        format: "uuid",
      }),
    ),
    instrument_name: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Full name of this leg's instrument. `null` for option legs or when unavailable.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["Apple Inc."],
      }),
    ),
    instrument_type: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<SecurityType> => SecurityType,
          ).annotate({
            description:
              "Type of security for this leg. `null` when the leg's instrument could not\nbe resolved.\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    position_effect: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<RequestPositionEffect> => RequestPositionEffect,
          ).annotate({
            description:
              "Client-attested open/close intent for this leg.\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    ratio: Schema.String.annotate({
      description: "This leg's ratio quantity within the strategy.",
      examples: ["1"],
    }),
    side: Schema.suspend((): Schema.Codec<Side> => Side).annotate({
      description: "Side of this leg (BUY or SELL).",
    }),
    symbol: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Trading symbol for this leg. `null` when the leg's instrument could not be\nresolved.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["AAPL  281215C00200000"],
      }),
    ),
    underlying_instrument_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Instrument ID of this leg's underlying instrument. Populated only for\noption legs.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["a1a2a3a4-b1b2-c1c2-d1d2-d3d4d5d6d7d8"],
        format: "uuid",
      }),
    ),
    underlying_instrument_type: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<SecurityType> => SecurityType,
          ).annotate({
            description:
              "Type of this leg's underlying instrument, alongside `underlying_instrument_id`.\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "One leg of a multileg strategy order.",
  identifier: "OrderLeg",
});

export type OrderType =
  | "MARKET"
  | "LIMIT"
  | "STOP"
  | "STOP_LIMIT"
  | "TRAILING_STOP"
  | "TRAILING_STOP_LIMIT"
  | "OTHER";

export const OrderType = Schema.Literals([
  "MARKET",
  "LIMIT",
  "STOP",
  "STOP_LIMIT",
  "TRAILING_STOP",
  "TRAILING_STOP_LIMIT",
  "OTHER",
]).annotate({ description: "Order type", identifier: "OrderType" });

export type OrderStatus =
  | "PENDING_NEW"
  | "QUEUED"
  | "PENDING_TRIGGER"
  | "NEW"
  | "PARTIALLY_FILLED"
  | "FILLED"
  | "CANCELED"
  | "REJECTED"
  | "EXPIRED"
  | "PENDING_CANCEL"
  | "PENDING_REPLACE"
  | "REPLACED"
  | "DONE_FOR_DAY"
  | "STOPPED"
  | "SUSPENDED"
  | "CALCULATED"
  | "OTHER";

export const OrderStatus = Schema.Literals([
  "PENDING_NEW",
  "QUEUED",
  "PENDING_TRIGGER",
  "NEW",
  "PARTIALLY_FILLED",
  "FILLED",
  "CANCELED",
  "REJECTED",
  "EXPIRED",
  "PENDING_CANCEL",
  "PENDING_REPLACE",
  "REPLACED",
  "DONE_FOR_DAY",
  "STOPPED",
  "SUSPENDED",
  "CALCULATED",
  "OTHER",
]).annotate({ description: "Order status", identifier: "OrderStatus" });

export type TimeInForce =
  | "DAY"
  | "GOOD_TILL_CANCEL"
  | "IMMEDIATE_OR_CANCEL"
  | "FILL_OR_KILL"
  | "GOOD_TILL_DATE"
  | "AT_OPEN"
  | "AT_CLOSE"
  | "OTHER";

export const TimeInForce = Schema.Literals([
  "DAY",
  "GOOD_TILL_CANCEL",
  "IMMEDIATE_OR_CANCEL",
  "FILL_OR_KILL",
  "GOOD_TILL_DATE",
  "AT_OPEN",
  "AT_CLOSE",
  "OTHER",
]).annotate({ description: "Time in force", identifier: "TimeInForce" });

export type TrailingOffsetType = "PRICE" | "BPS";

export const TrailingOffsetType = Schema.Literals(["PRICE", "BPS"]).annotate({
  description: "Trailing offset type for trailing stop orders.",
  identifier: "TrailingOffsetType",
});

export type Order = {
  readonly account_id: I64;
  readonly average_fill_price?: string | null;
  readonly client_order_id: string;
  readonly created_at: string;
  readonly details?: globalThis.ReadonlyArray<string>;
  readonly expires_at?: string | null;
  readonly extended_hours?: boolean | null;
  readonly filled_quantity: string;
  readonly id: string;
  readonly instrument_id?: string | null;
  readonly instrument_name?: string | null;
  readonly instrument_type?: null | SecurityType;
  readonly leaves_quantity: string;
  readonly legs?: globalThis.ReadonlyArray<OrderLeg>;
  readonly limit_offset?: string | null;
  readonly limit_price?: string | null;
  readonly order_type: OrderType;
  readonly position_effect?: null | RequestPositionEffect;
  readonly quantity: string;
  readonly releases_at?: string | null;
  readonly side: Side;
  readonly status: OrderStatus;
  readonly stop_price?: string | null;
  readonly strategy?: {
    readonly destination?: string;
    readonly end_at?: string;
    readonly start_at?: string;
    readonly type: "SOR" | "VWAP" | "TWAP" | "DMA";
  } & { readonly [x: string]: Schema.Json };
  readonly symbol?: string | null;
  readonly time_in_force: TimeInForce;
  readonly trailing_limit_px?: string | null;
  readonly trailing_offset?: string | null;
  readonly trailing_offset_type?: null | TrailingOffsetType;
  readonly trailing_stop_px?: string | null;
  readonly trailing_watermark_px?: string | null;
  readonly trailing_watermark_ts?: string | null;
  readonly underlying_instrument_id?: string | null;
  readonly underlying_instrument_type?: null | SecurityType;
  readonly updated_at: string;
  readonly venue: string;
} & { readonly [x: string]: Schema.Json };

export const Order = Schema.StructWithRest(
  Schema.Struct({
    account_id: Schema.suspend((): Schema.Codec<I64> => I64).annotate({
      description: "Account placing the order",
    }),
    average_fill_price: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Average fill price across all executions. For multileg orders this is the venue's\nstrategy-level average when reported, else the signed net package price derived from\nthe leg averages: net debit positive, net credit negative, zero possible.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["47.95"],
      }),
    ),
    client_order_id: Schema.String.annotate({
      description: "Client-provided identifier echoed back.",
      examples: ["my-ref-id-20251001-001"],
    }),
    created_at: Schema.String.annotate({
      description: "Timestamp when order was created (UTC)",
      examples: ["2025-10-31T13:30:00.000000000Z"],
      format: "date-time",
    }),
    details: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "Contains execution, rejection or cancellation details, if any",
      }),
    ),
    expires_at: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Timestamp when the order will expire (UTC). Present when time_in_force is GOOD_TILL_DATE.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["2025-10-15T16:00:00.000000000Z"],
        format: "date-time",
      }),
    ),
    extended_hours: Schema.optionalKey(
      Schema.Union([Schema.Boolean, Schema.Null]).annotate({
        description:
          "Whether the order is eligible for extended-hours trading.",
        examples: [true],
      }),
    ),
    filled_quantity: Schema.String.annotate({
      description: "Cumulative filled quantity",
      examples: ["50"],
    }),
    id: Schema.String.annotate({
      description: "Engine-assigned unique identifier for this order (UUID).",
      examples: ["0195f6c7-4f64-7e3c-8b0a-1d8e4f5e6a7b"],
    }),
    instrument_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Instrument identifier for the traded instrument. `null` when the order is a\nmultileg strategy whose legs are reported individually in `legs[]`.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["f47ac10b-58cc-4372-a567-0e02b2c3d479"],
        format: "uuid",
      }),
    ),
    instrument_name: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Full name of the instrument. `null` for options, for a multileg strategy whose\nlegs are reported individually in `legs[]`, or when the name is unavailable.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["Apple Inc."],
      }),
    ),
    instrument_type: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<SecurityType> => SecurityType,
          ).annotate({
            description:
              "Type of security. `null` when the order is a multileg strategy whose legs are\nreported individually in `legs[]`.\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    leaves_quantity: Schema.String.annotate({
      description: "Remaining unfilled quantity",
      examples: ["50"],
    }),
    legs: Schema.optionalKey(
      Schema.Array(OrderLeg).annotate({
        description:
          "Individual legs of a multileg strategy order. Omitted for single-leg orders.",
      }),
    ),
    limit_offset: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Limit offset for trailing stop-limit orders (signed)\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["0.50"],
      }),
    ),
    limit_price: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Limit price (for LIMIT and STOP_LIMIT orders)\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["48.00"],
      }),
    ),
    order_type: Schema.suspend(
      (): Schema.Codec<OrderType> => OrderType,
    ).annotate({ description: "Type of order (MARKET, LIMIT, etc.)" }),
    position_effect: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<RequestPositionEffect> => RequestPositionEffect,
          ).annotate({
            description:
              "Whether the order opens or closes a position, as determined when the order\nwas accepted. A `SELL` that opens a position is a short sale; a `BUY` that\ncloses one covers a short. `null` for a multileg order, whose legs report\ntheir own `position_effect`.\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    quantity: Schema.String.annotate({
      description:
        "Total order quantity. For a multileg order, the number of strategy units.",
      examples: ["100"],
    }),
    releases_at: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Scheduled release time for orders awaiting release.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["2025-10-31T14:30:00.000000000Z"],
        format: "date-time",
      }),
    ),
    side: Schema.suspend((): Schema.Codec<Side> => Side).annotate({
      description:
        "Side of the order (BUY or SELL). Always `BUY` for a multileg order; each leg\nreports its own side in `legs[]`.",
    }),
    status: Schema.suspend(
      (): Schema.Codec<OrderStatus> => OrderStatus,
    ).annotate({ description: "Current status of the order" }),
    stop_price: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Stop price (for STOP and STOP_LIMIT orders)\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["52.00"],
      }),
    ),
    strategy: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          destination: Schema.optionalKey(
            Schema.String.annotate({
              description: "Venue code the order is routed to. DMA only.",
            }),
          ),
          end_at: Schema.optionalKey(
            Schema.String.annotate({
              description: "UTC timestamp (RFC 3339) at which execution ends.",
              format: "date-time",
            }),
          ),
          start_at: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "UTC timestamp (RFC 3339) at which execution begins.",
              format: "date-time",
            }),
          ),
          type: Schema.Literals(["SOR", "VWAP", "TWAP", "DMA"]).annotate({
            description: "Execution strategy type.",
            examples: ["TWAP"],
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        description:
          "The execution strategy the order was submitted with, if any.",
      }),
    ),
    symbol: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Trading symbol. `null` when the order is a multileg strategy whose legs are\nreported individually in `legs[]`.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["TSLA"],
      }),
    ),
    time_in_force: Schema.suspend(
      (): Schema.Codec<TimeInForce> => TimeInForce,
    ).annotate({ description: "Time in force instruction" }),
    trailing_limit_px: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Current trailing limit price computed by the trailing strategy\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["47.50"],
      }),
    ),
    trailing_offset: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Trailing offset amount for trailing orders\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["2.00"],
      }),
    ),
    trailing_offset_type: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<TrailingOffsetType> => TrailingOffsetType,
          ).annotate({
            description:
              "Trailing offset type for trailing orders\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    trailing_stop_px: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Current trailing stop price computed by the trailing strategy\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["48.00"],
      }),
    ),
    trailing_watermark_px: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Trailing watermark price for trailing orders. Strategy-computed, so it\nis absent on the order-submission acknowledgement and only appears\nonce fetched via the order fetch or list endpoints.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["50.00"],
      }),
    ),
    trailing_watermark_ts: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Trailing watermark timestamp for trailing orders. Strategy-computed, so\nit is absent on the order-submission acknowledgement and only appears\nonce fetched via the order fetch or list endpoints.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["2025-10-31T13:35:10.000000000Z"],
        format: "date-time",
      }),
    ),
    underlying_instrument_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Instrument ID of the option's underlying instrument. Populated only for\noptions orders. A `null` means one of three things: the order is not an\noption, so the field does not apply; the order is an option whose\nunderlier has not yet been resolved; or the order is a multileg strategy,\nwhose legs report their own underliers in `legs[]`.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["a1a2a3a4-b1b2-c1c2-d1d2-d3d4d5d6d7d8"],
        format: "uuid",
      }),
    ),
    underlying_instrument_type: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<SecurityType> => SecurityType,
          ).annotate({
            description:
              "Type of the underlying instrument, alongside `underlying_instrument_id`.\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    updated_at: Schema.String.annotate({
      description: "Timestamp of the most recent update (UTC)",
      examples: ["2025-10-31T13:35:10.000000000Z"],
      format: "date-time",
    }),
    venue: Schema.String.annotate({
      description:
        "Where the order is routed: the `destination` MIC for a `DMA` order, or `ALGO` for any\nother strategy, including the default `SOR`, where Clear Street chooses the venue. Each\nexecution's `venue` reports where that fill took place.",
      examples: ["ALGO"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "A trading order with its current state and execution details.\n\nThis is the unified API representation of an order across its lifecycle,\ncombining data from execution reports, order status queries, and parent/child tracking.",
  examples: [
    {
      account_id: 19816,
      client_order_id: "my-ref-id-20251001-001",
      created_at: "2025-10-31T13:30:00.000000000Z",
      extended_hours: false,
      filled_quantity: "0",
      id: "0195f6c7-4f64-7e3c-8b0a-1d8e4f5e6a7b",
      instrument_id: "d4d5d6d7-e4e5-f4f5-a4a5-a6a7a8a9aaab",
      instrument_type: "COMMON_STOCK",
      leaves_quantity: "1",
      limit_price: "48.00",
      order_type: "LIMIT",
      quantity: "1",
      side: "BUY",
      status: "PENDING_NEW",
      stop_price: null,
      symbol: "TSLA",
      time_in_force: "DAY",
      updated_at: "2025-10-31T13:30:00.000000000Z",
      venue: "ALGO",
    },
  ],
  identifier: "Order",
});

export type OrderList = globalThis.ReadonlyArray<Order>;

export const OrderList = Schema.Array(Order).annotate({
  identifier: "OrderList",
});

export type SecurityIdentifier = string | string;

export const SecurityIdentifier = Schema.Union(
  [
    Schema.String.annotate({
      description: 'Trading symbol (e.g. "AAPL" or OSI symbol for options)',
    }),
    Schema.String.annotate({
      description: "Instrument identifier",
      format: "uuid",
    }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "Multileg-order leg security identifier.",
  identifier: "SecurityIdentifier",
});

export type NewOrderMultilegLegRequest = {
  readonly id?: string | null;
  readonly instrument_id: SecurityIdentifier;
  readonly position_intent: RequestPositionEffect;
  readonly ratio: string;
  readonly side: Side;
} & { readonly [x: string]: Schema.Json };

export const NewOrderMultilegLegRequest = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Optional client reference for the leg. The order response does not return it.",
      }),
    ),
    instrument_id: Schema.suspend(
      (): Schema.Codec<SecurityIdentifier> => SecurityIdentifier,
    ).annotate({
      description: "Instrument identifier for this leg (UUID or symbol).",
    }),
    position_intent: Schema.suspend(
      (): Schema.Codec<RequestPositionEffect> => RequestPositionEffect,
    ).annotate({
      description: "Open or close intent for this leg. Use `OPEN` or `CLOSE`.",
    }),
    ratio: Schema.String.annotate({
      description:
        "Positive whole number of contracts this leg trades per strategy unit. The\nratios across all legs must be in lowest terms: send 1 and 1, not 2 and 2.",
    }),
    side: Schema.suspend((): Schema.Codec<Side> => Side).annotate({
      description: "Leg side (BUY or SELL).",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "A single leg in a multileg strategy request.",
  identifier: "NewOrderMultilegLegRequest",
});

export type RequestOrderType =
  | "MARKET"
  | "LIMIT"
  | "STOP"
  | "STOP_LIMIT"
  | "TRAILING_STOP"
  | "TRAILING_STOP_LIMIT";

export const RequestOrderType = Schema.Literals([
  "MARKET",
  "LIMIT",
  "STOP",
  "STOP_LIMIT",
  "TRAILING_STOP",
  "TRAILING_STOP_LIMIT",
]).annotate({
  description:
    "Strict order-type enum for order submission/replacement requests.",
  identifier: "RequestOrderType",
});

export type RequestTimeInForce =
  | "DAY"
  | "GOOD_TILL_CANCEL"
  | "IMMEDIATE_OR_CANCEL"
  | "FILL_OR_KILL"
  | "GOOD_TILL_DATE"
  | "AT_OPEN"
  | "AT_CLOSE";

export const RequestTimeInForce = Schema.Literals([
  "DAY",
  "GOOD_TILL_CANCEL",
  "IMMEDIATE_OR_CANCEL",
  "FILL_OR_KILL",
  "GOOD_TILL_DATE",
  "AT_OPEN",
  "AT_CLOSE",
]).annotate({
  description: "Strict time-in-force enum for order submission requests.",
  identifier: "RequestTimeInForce",
});

export type NewOrderMultilegRequest = {
  readonly id?: string | null;
  readonly legs: globalThis.ReadonlyArray<NewOrderMultilegLegRequest>;
  readonly limit_price?: string | null;
  readonly order_type: RequestOrderType;
  readonly quantity?: string;
  readonly time_in_force: RequestTimeInForce;
} & { readonly [x: string]: Schema.Json };

export const NewOrderMultilegRequest = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        ),
        Schema.Null,
      ]).annotate({
        description:
          "Optional client-provided unique ID (idempotency). Required to be unique per account.",
        examples: ["my-mleg-ref-001"],
      }),
    ),
    legs: Schema.Array(NewOrderMultilegLegRequest)
      .annotate({
        description:
          "Legs that compose the strategy. A strategy has 2 to 4 legs on one underlier\nand must form a supported strategy.",
      })
      .check(
        Schema.isMinLength(2).annotate({
          expected: "a value with a length of at least 2",
        }),
      )
      .check(
        Schema.isMaxLength(4).annotate({
          expected: "a value with a length of at most 4",
        }),
      ),
    limit_price: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Net price per strategy unit. Required for `LIMIT` orders. A positive price is\na debit, a negative price is a credit, and zero is allowed.",
        examples: ["1.25"],
      }),
    ),
    order_type: Schema.suspend(
      (): Schema.Codec<RequestOrderType> => RequestOrderType,
    ).annotate({
      description:
        "Type of order. A multileg order accepts `MARKET` or `LIMIT` only.",
    }),
    quantity: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Number of strategy units to trade. The quantity of each leg is `quantity`\nmultiplied by the leg's `ratio`. Defaults to 1.",
        examples: ["1"],
      }),
    ),
    time_in_force: Schema.suspend(
      (): Schema.Codec<RequestTimeInForce> => RequestTimeInForce,
    ).annotate({
      description:
        "Time in force. `MARKET` orders require `DAY`. `LIMIT` orders accept `DAY`\nor `GOOD_TILL_CANCEL`.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Request to submit a new multileg order strategy.\nReplace the example option symbols with contracts available to trade.",
  identifier: "NewOrderMultilegRequest",
});

export type OrderStrategy =
  | ({ readonly type: "SOR" } & { readonly [x: string]: Schema.Json })
  | ({
      readonly end_at?: string;
      readonly start_at?: string;
      readonly type: "VWAP";
    } & { readonly [x: string]: Schema.Json })
  | ({
      readonly end_at?: string;
      readonly start_at?: string;
      readonly type: "TWAP";
    } & { readonly [x: string]: Schema.Json })
  | ({ readonly destination: string; readonly type: "DMA" } & {
      readonly [x: string]: Schema.Json;
    });

export const OrderStrategy = Schema.Union(
  [
    Schema.StructWithRest(
      Schema.Struct({
        type: Schema.Literal("SOR").annotate({
          description: "Execution strategy type.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      description:
        "Smart Order Router. Routes the order to the best available venue(s).",
    }),
    Schema.StructWithRest(
      Schema.Struct({
        end_at: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "UTC timestamp (RFC 3339) by which to finish working the order. Defaults to market close.",
            format: "date-time",
          }),
        ),
        start_at: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "UTC timestamp (RFC 3339) at which to begin working the order. Defaults to the time the order is received.",
            format: "date-time",
          }),
        ),
        type: Schema.Literal("VWAP").annotate({
          description: "Execution strategy type.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      description:
        "Volume-Weighted Average Price. Works the order to track the volume-weighted average price over the execution window.",
    }),
    Schema.StructWithRest(
      Schema.Struct({
        end_at: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "UTC timestamp (RFC 3339) by which to finish working the order. Defaults to market close.",
            format: "date-time",
          }),
        ),
        start_at: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "UTC timestamp (RFC 3339) at which to begin working the order. Defaults to the time the order is received.",
            format: "date-time",
          }),
        ),
        type: Schema.Literal("TWAP").annotate({
          description: "Execution strategy type.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      description:
        "Time-Weighted Average Price. Spreads execution evenly across the execution window.",
    }),
    Schema.StructWithRest(
      Schema.Struct({
        destination: Schema.String.annotate({
          description: "Venue code the order is routed to.",
        }),
        type: Schema.Literal("DMA").annotate({
          description: "Execution strategy type.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      description:
        "Direct Market Access. Routes the order straight to the named venue.",
    }),
  ],
  { mode: "oneOf" },
).annotate({
  description:
    "Optional execution strategy controlling how the order is worked in the market. Omit to use standard routing. One of `SOR`, `VWAP`, `TWAP`, or `DMA`.",
  identifier: "OrderStrategy",
});

export type NewOrderRequest = {
  readonly expires_at?: string | null;
  readonly extended_hours?: boolean | null;
  readonly id?: string | null;
  readonly instrument_id?: null | InstrumentIdOrSymbol;
  readonly limit_offset?: string | null;
  readonly limit_price?: string | null;
  readonly order_type: RequestOrderType;
  readonly position_intent?: null | RequestPositionEffect;
  readonly quantity: string;
  readonly side: Side;
  readonly stop_price?: string | null;
  readonly strategy?: null | OrderStrategy;
  readonly symbol?: string | null;
  readonly time_in_force: RequestTimeInForce;
  readonly trailing_offset?: string | null;
  readonly trailing_offset_type?: null | TrailingOffsetType;
} & { readonly [x: string]: Schema.Json };

export const NewOrderRequest = Schema.StructWithRest(
  Schema.Struct({
    expires_at: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The timestamp when the order should expire (UTC). Required when time_in_force is GOOD_TILL_DATE.",
        examples: ["2025-10-15T16:00:00.000000000Z"],
        format: "date-time",
      }),
    ),
    extended_hours: Schema.optionalKey(
      Schema.Union([Schema.Boolean, Schema.Null]).annotate({
        description:
          "Allow trading outside regular trading hours. Some brokers disallow options outside RTH.",
      }),
    ),
    id: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        ),
        Schema.Null,
      ]).annotate({
        description:
          "Optional client-provided unique ID (idempotency). Required to be unique per account.",
        examples: ["my-ref-id-20251001-002"],
      }),
    ),
    instrument_id: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<InstrumentIdOrSymbol> => InstrumentIdOrSymbol,
          ).annotate({
            description:
              "Instrument ID (UUID) or symbol (equity ticker or OSI option symbol). Either `symbol` or `instrument_id` must be provided.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    limit_offset: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Limit offset for trailing stop-limit orders (signed)",
        examples: ["0.50"],
      }),
    ),
    limit_price: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Limit price (required for LIMIT and STOP_LIMIT orders)",
        examples: ["48.00"],
      }),
    ),
    order_type: Schema.suspend(
      (): Schema.Codec<RequestOrderType> => RequestOrderType,
    ).annotate({ description: "Type of order" }),
    position_intent: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<RequestPositionEffect> => RequestPositionEffect,
          ).annotate({
            description:
              "Optional open/close intent for this order. When omitted, the platform\ndetermines the position effect.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    quantity: Schema.String.annotate({
      description:
        "Quantity to trade. For COMMON_STOCK: shares (may be fractional if supported).\nFor OPTION (single-leg): contracts (must be an integer)",
      examples: ["1"],
    }),
    side: Schema.suspend((): Schema.Codec<Side> => Side).annotate({
      description: "Side of the order",
    }),
    stop_price: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Stop price (required for STOP and STOP_LIMIT orders)",
        examples: ["52.00"],
      }),
    ),
    strategy: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<OrderStrategy> => OrderStrategy,
          ).annotate({
            description:
              "Optional execution strategy. One of `SOR`, `VWAP`, `TWAP`, or `DMA`. Defaults\nto `SOR`, the only strategy OTC common-stock orders support. `VWAP` and `TWAP`\nare supported only on `MARKET` and `LIMIT` orders, and `DMA` only on `LIMIT`\norders; all three require `DAY` time-in-force. `VWAP`, `TWAP`, and `DMA` do\nnot support `extended_hours`.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    symbol: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          'Trading symbol. For equities, use the ticker symbol (e.g., "TSLA").\nFor options, use the OSI symbol (e.g., "TSLA  250117C00190000").\nEither `symbol` or `instrument_id` must be provided.',
        examples: ["TSLA"],
      }),
    ),
    time_in_force: Schema.suspend(
      (): Schema.Codec<RequestTimeInForce> => RequestTimeInForce,
    ).annotate({ description: "Time in force" }),
    trailing_offset: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Trailing offset amount (required for trailing orders)",
        examples: ["2.00"],
      }),
    ),
    trailing_offset_type: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<TrailingOffsetType> => TrailingOffsetType,
          ).annotate({
            description: "Trailing offset type (PRICE or PERCENT_BPS)",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Request to submit a new order",
  examples: [
    {
      order_type: "MARKET",
      quantity: "1",
      side: "BUY",
      symbol: "TSLA",
      time_in_force: "DAY",
    },
  ],
  identifier: "NewOrderRequest",
});

export type OrderSubmissionRequest = NewOrderMultilegRequest | NewOrderRequest;

export const OrderSubmissionRequest = Schema.Union(
  [
    Schema.suspend(
      (): Schema.Codec<NewOrderMultilegRequest> => NewOrderMultilegRequest,
    ).annotate({ description: "Multileg strategy order request" }),
    Schema.suspend(
      (): Schema.Codec<NewOrderRequest> => NewOrderRequest,
    ).annotate({ description: "Single-leg order request" }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "Request to submit an order.",
  identifier: "OrderSubmissionRequest",
});

export type OrderPreviewAmount = {
  readonly gross_amount: string;
  readonly net_amount: string;
} & { readonly [x: string]: Schema.Json };

export const OrderPreviewAmount = Schema.StructWithRest(
  Schema.Struct({
    gross_amount: Schema.String.annotate({
      description:
        "Total cash impact of the order before estimated fees and commissions. For a sale, what\nits fills receive.",
      examples: ["10000.00"],
    }),
    net_amount: Schema.String.annotate({
      description:
        "Total cash impact of the order after estimated fees and commissions: `gross_amount`\nwith `fees.total` applied. For an order that receives cash, a negative value means its\nestimated fees exceed what it receives.",
      examples: ["10000.00"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Monetary size of the previewed order.",
  identifier: "OrderPreviewAmount",
});

export type OrderPreviewDelta = {
  readonly after: string;
  readonly before: string;
  readonly change: string;
} & { readonly [x: string]: Schema.Json };

export const OrderPreviewDelta = Schema.StructWithRest(
  Schema.Struct({
    after: Schema.String.annotate({
      description: "The value with the previewed order also fully filled.",
      examples: ["190000.00"],
    }),
    before: Schema.String.annotate({
      description:
        "The value before the order, as the risk engine evaluates it: the\naccount's open orders are projected as filled.",
      examples: ["200000.00"],
    }),
    change: Schema.String.annotate({
      description: "The previewed order's isolated impact: `after - before`.",
      examples: ["-10000.00"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Before/after values for one metric, as if the previewed order fully filled.",
  identifier: "OrderPreviewDelta",
});

export type OrderPreviewError = {
  readonly description: string;
  readonly metadata: { readonly [x: string]: string };
  readonly type: string;
} & { readonly [x: string]: Schema.Json };

export const OrderPreviewError = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.String.annotate({
      description: "Human-readable description of the error.",
      examples: ["Insufficient buying power"],
    }),
    metadata: Schema.Record(Schema.String, Schema.String)
      .annotate({
        description:
          "Structured details for the error (stringified values), e.g.\nrequired and available amounts, and `leg_index`/`leg_symbol` for\nmultileg leg errors.",
        examples: [{ available: "5000", required_total: "10000" }],
      })
      .check(
        Schema.isPropertyNames(Schema.String).annotate({
          expected: "an object with property names matching the schema",
        }),
      ),
    type: Schema.String.annotate({
      description: "Stable error code.",
      examples: ["BUYING_POWER"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "One pre-trade risk-check error the order would trigger, shaped like\nthe violation entries in `ApiError.details[]` on rejected submissions.",
  identifier: "OrderPreviewError",
});

export type OrderPreviewMarginDetails = {
  readonly initial_margin_excess: OrderPreviewDelta;
  readonly initial_margin_requirement: OrderPreviewDelta;
  readonly maintenance_margin_excess: OrderPreviewDelta;
  readonly maintenance_margin_requirement: OrderPreviewDelta;
  readonly overnight_margin_excess: OrderPreviewDelta;
  readonly overnight_margin_requirement: OrderPreviewDelta;
} & { readonly [x: string]: Schema.Json };

export const OrderPreviewMarginDetails = Schema.StructWithRest(
  Schema.Struct({
    initial_margin_excess: Schema.suspend(
      (): Schema.Codec<OrderPreviewDelta> => OrderPreviewDelta,
    ).annotate({ description: "Initial margin excess." }),
    initial_margin_requirement: Schema.suspend(
      (): Schema.Codec<OrderPreviewDelta> => OrderPreviewDelta,
    ).annotate({ description: "Initial margin requirement." }),
    maintenance_margin_excess: Schema.suspend(
      (): Schema.Codec<OrderPreviewDelta> => OrderPreviewDelta,
    ).annotate({ description: "Maintenance margin excess." }),
    maintenance_margin_requirement: Schema.suspend(
      (): Schema.Codec<OrderPreviewDelta> => OrderPreviewDelta,
    ).annotate({ description: "Maintenance margin requirement." }),
    overnight_margin_excess: Schema.suspend(
      (): Schema.Codec<OrderPreviewDelta> => OrderPreviewDelta,
    ).annotate({ description: "Overnight margin excess." }),
    overnight_margin_requirement: Schema.suspend(
      (): Schema.Codec<OrderPreviewDelta> => OrderPreviewDelta,
    ).annotate({ description: "Overnight margin requirement." }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Margin requirements and excess before and after the previewed order.",
  identifier: "OrderPreviewMarginDetails",
});

export type OrderPreviewPosition = {
  readonly instrument_id: string;
  readonly quantity: OrderPreviewDelta;
  readonly symbol: string;
} & { readonly [x: string]: Schema.Json };

export const OrderPreviewPosition = Schema.StructWithRest(
  Schema.Struct({
    instrument_id: Schema.String.annotate({
      description: "The instrument's identifier.",
      examples: ["a1a2a3a4-b1b2-c1c2-d1d2-d3d4d5d6d7d8"],
      format: "uuid",
    }),
    quantity: Schema.suspend(
      (): Schema.Codec<OrderPreviewDelta> => OrderPreviewDelta,
    ).annotate({
      description: "Net position quantity before and after the order.",
    }),
    symbol: Schema.String.annotate({
      description: "The instrument's symbol.",
      examples: ["AAPL"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "One instrument's position before and after the previewed order. Only the\ntraded instruments appear; cash effects are carried by the monetary fields.",
  identifier: "OrderPreviewPosition",
});

export type OrderPreview = {
  readonly account_id: number;
  readonly amount: OrderPreviewAmount;
  readonly buying_power: OrderPreviewDelta;
  readonly currency: string;
  readonly equity: OrderPreviewDelta;
  readonly errors: globalThis.ReadonlyArray<OrderPreviewError>;
  readonly margin_details: OrderPreviewMarginDetails;
  readonly positions: globalThis.ReadonlyArray<OrderPreviewPosition>;
} & { readonly [x: string]: Schema.Json };

export const OrderPreview = Schema.StructWithRest(
  Schema.Struct({
    account_id: Schema.Number.annotate({
      description: "The account the order was previewed for.",
      examples: [19816],
      format: "int64",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
    amount: Schema.suspend(
      (): Schema.Codec<OrderPreviewAmount> => OrderPreviewAmount,
    ).annotate({ description: "Monetary size of the previewed order." }),
    buying_power: Schema.suspend(
      (): Schema.Codec<OrderPreviewDelta> => OrderPreviewDelta,
    ).annotate({ description: "Buying power before and after the order." }),
    currency: Schema.String.annotate({
      description: "Currency for all monetary values.",
      examples: ["USD"],
    }),
    equity: Schema.suspend(
      (): Schema.Codec<OrderPreviewDelta> => OrderPreviewDelta,
    ).annotate({ description: "Account equity before and after the order." }),
    errors: Schema.Array(OrderPreviewError).annotate({
      description:
        "Risk-check errors that would prevent the order from being\naccepted. Empty when the order would pass every pre-trade risk check.",
    }),
    margin_details: Schema.suspend(
      (): Schema.Codec<OrderPreviewMarginDetails> => OrderPreviewMarginDetails,
    ).annotate({
      description: "Margin requirements and excess before and after the order.",
    }),
    positions: Schema.Array(OrderPreviewPosition).annotate({
      description:
        "Positions in the traded instruments before and after the order.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "The projected impact of an order, as if it were submitted and fully filled.",
  identifier: "OrderPreview",
});

export type OrderPreviewId = string | null;

export const OrderPreviewId = Schema.Union([
  Schema.String,
  Schema.Null,
]).annotate({
  description:
    "The client-provided `id` of the order this entry belongs to, echoed\nfrom the request. Always present when the request contains more than\none order, since ids are required there.",
  examples: ["my-ref-id-20251001-002"],
  identifier: "OrderPreviewId",
});

export type OrderPreviewEntry =
  | ({ readonly preview: OrderPreview; readonly id?: OrderPreviewId } & {
      readonly [x: string]: Schema.Json;
    })
  | ({ readonly error: ApiErrorDetail; readonly id?: OrderPreviewId } & {
      readonly [x: string]: Schema.Json;
    });

export const OrderPreviewEntry = Schema.Union(
  [
    Schema.StructWithRest(
      Schema.Struct({
        preview: Schema.suspend(
          (): Schema.Codec<OrderPreview> => OrderPreview,
        ).annotate({ description: "The projected impact of the order." }),
        id: Schema.optionalKey(OrderPreviewId),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ description: "The order was previewed successfully." }),
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.suspend(
          (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
        ).annotate({ description: "Why this order's preview failed." }),
        id: Schema.optionalKey(OrderPreviewId),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      description:
        "The order could not be previewed. Shaped exactly like the top-level\n`error` object on rejected submissions.",
    }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "One requested order's entry in the batch response.",
  identifier: "OrderPreviewEntry",
});

export type OrderPreviewEntryList = globalThis.ReadonlyArray<OrderPreviewEntry>;

export const OrderPreviewEntryList = Schema.Array(OrderPreviewEntry).annotate({
  identifier: "OrderPreviewEntryList",
});

export type ReplaceOrderRequest = {
  readonly limit_offset?: string | null;
  readonly limit_price?: string | null;
  readonly quantity?: string | null;
  readonly stop_price?: string | null;
  readonly trailing_offset?: string | null;
  readonly trailing_offset_type?: null | TrailingOffsetType;
} & { readonly [x: string]: Schema.Json };

export const ReplaceOrderRequest = Schema.StructWithRest(
  Schema.Struct({
    limit_offset: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "New limit offset for trailing stop-limit orders (signed)",
        examples: ["0.50"],
      }),
    ),
    limit_price: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "New limit price for the order",
        examples: ["49.00"],
      }),
    ),
    quantity: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "New quantity for the order",
        examples: ["1"],
      }),
    ),
    stop_price: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "New stop price for the order",
        examples: ["52.00"],
      }),
    ),
    trailing_offset: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "New trailing offset for trailing orders",
        examples: ["2.00"],
      }),
    ),
    trailing_offset_type: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<TrailingOffsetType> => TrailingOffsetType,
          ).annotate({
            description: "New trailing offset type (PRICE or BPS)",
          }),
        ],
        { mode: "oneOf" },
      ),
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
    "Request to replace (modify) an existing order\n\nAt least one field must be provided.\n\nA multileg replacement accepts only `quantity` and `limit_price`. Setting any\nother replace field returns HTTP 400. The engine rejects a multileg\nreplacement until the leg fills match the strategy ratios.",
  examples: [{ limit_price: "49.00" }],
  identifier: "ReplaceOrderRequest",
});

export type PortfolioHistorySegment = {
  readonly bought_notional?: string | null;
  readonly date: string;
  readonly day_pnl?: string | null;
  readonly eod_equity: string;
  readonly net_pnl?: string | null;
  readonly position_pnl?: string | null;
  readonly realized_pnl: string;
  readonly sod_equity: string;
  readonly sold_notional?: string | null;
  readonly unrealized_pnl: string;
} & { readonly [x: string]: Schema.Json };

export const PortfolioHistorySegment = Schema.StructWithRest(
  Schema.Struct({
    bought_notional: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Amount bought MTM",
      }),
    ),
    date: Schema.String.annotate({
      description: "The date for this segment",
      format: "date",
    }),
    day_pnl: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Sum of the profit and loss from intraday trading activities for the trading day.",
      }),
    ),
    eod_equity: Schema.String.annotate({
      description: "The equity at the end of the trading day.",
    }),
    net_pnl: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "P&L after netting all realized and unrealized P&L, adjustments, dividends, change in accruals, income and expenses",
      }),
    ),
    position_pnl: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "P&L attributable to start-of-day (carried) positions from market movement during this trading day.",
      }),
    ),
    realized_pnl: Schema.String.annotate({
      description:
        "Sum of the profit and loss realized from position closing trading activity.",
    }),
    sod_equity: Schema.String.annotate({
      description: "The equity at the start of the trading day.",
    }),
    sold_notional: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Amount sold MTM",
      }),
    ),
    unrealized_pnl: Schema.String.annotate({
      description: "Sum of the profit and loss from market changes.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "PortfolioHistorySegment" });

export type PortfolioHistoryResponse = {
  readonly segments: globalThis.ReadonlyArray<PortfolioHistorySegment>;
} & { readonly [x: string]: Schema.Json };

export const PortfolioHistoryResponse = Schema.StructWithRest(
  Schema.Struct({ segments: Schema.Array(PortfolioHistorySegment) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "PortfolioHistoryResponse" });

export type PositionType = "LONG" | "SHORT";

export const PositionType = Schema.Literals(["LONG", "SHORT"]).annotate({
  description: "Position type classification",
  identifier: "PositionType",
});

export type Position = {
  readonly account_id: number;
  readonly available_quantity: string;
  readonly avg_price?: string | null;
  readonly closing_price?: string | null;
  readonly closing_price_date?: string | null;
  readonly cost_basis?: string | null;
  readonly daily_realized_pnl?: string | null;
  readonly daily_unrealized_pnl?: string | null;
  readonly daily_unrealized_pnl_pct?: string | null;
  readonly instrument_id: string;
  readonly instrument_price?: string | null;
  readonly instrument_type: SecurityType;
  readonly market_value: string;
  readonly position_type: PositionType;
  readonly quantity: string;
  readonly symbol: string;
  readonly underlying_instrument_id?: string | null;
  readonly underlying_instrument_type?: null | SecurityType;
  readonly unrealized_pnl?: string | null;
  readonly unrealized_pnl_pct?: string | null;
} & { readonly [x: string]: Schema.Json };

export const Position = Schema.StructWithRest(
  Schema.Struct({
    account_id: Schema.Number.annotate({
      description: "The account this position belongs to",
      examples: [19816],
      format: "int64",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
    available_quantity: Schema.String.annotate({
      description: "The quantity of a position that is free to be operated on.",
      examples: ["100"],
    }),
    avg_price: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The average price paid per share or contract for this position\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["145.00"],
      }),
    ),
    closing_price: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The closing price used to value the position for the last trading day\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["150.50"],
      }),
    ),
    closing_price_date: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The market date associated with `closing_price`\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["2026-01-15"],
        format: "date",
      }),
    ),
    cost_basis: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The total cost basis for this position\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["14500.00"],
      }),
    ),
    daily_realized_pnl: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The realized profit or loss for this position for the current day\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["700.00"],
      }),
    ),
    daily_unrealized_pnl: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The unrealized profit or loss for this position relative to the previous close\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["550.00"],
      }),
    ),
    daily_unrealized_pnl_pct: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The unrealized profit/loss for the position for the current day, expressed as a percentage of the baseline value (range: 0-100).\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["3.65"],
      }),
    ),
    instrument_id: Schema.String.annotate({
      description: "Unique instrument identifier",
      examples: ["f47ac10b-58cc-4372-a567-0e02b2c3d479"],
      format: "uuid",
    }),
    instrument_price: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The current market price of the instrument\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["151.00"],
      }),
    ),
    instrument_type: Schema.suspend(
      (): Schema.Codec<SecurityType> => SecurityType,
    ).annotate({ description: "Type of security" }),
    market_value: Schema.String.annotate({
      description: "The current market value of the position",
      examples: ["15050.00"],
    }),
    position_type: Schema.suspend(
      (): Schema.Codec<PositionType> => PositionType,
    ).annotate({ description: "The type of position" }),
    quantity: Schema.String.annotate({
      description:
        "The number of shares or contracts. Can be positive (long) or negative (short)",
      examples: ["100"],
    }),
    symbol: Schema.String.annotate({
      description: "The trading symbol for the instrument",
      examples: ["AAPL"],
    }),
    underlying_instrument_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Identifier of the underlying instrument, when available\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["b6f4b5e2-94a8-4fe4-9a85-2b4a81d30cc5"],
        format: "uuid",
      }),
    ),
    underlying_instrument_type: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<SecurityType> => SecurityType,
          ).annotate({
            description:
              "Type of the underlying instrument, alongside `underlying_instrument_id`\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    unrealized_pnl: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The total unrealized profit or loss for this position based on current market value\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["550.00"],
      }),
    ),
    unrealized_pnl_pct: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The unrealized profit/loss for the position, expressed as a percentage of the position's cost basis (range: 0-100).\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["3.79"],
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
  description: "Represents a holding of a particular instrument in an account",
  identifier: "Position",
});

export type PositionList = globalThis.ReadonlyArray<Position>;

export const PositionList = Schema.Array(Position).annotate({
  identifier: "PositionList",
});

export type ClosePositionRequest = {
  readonly cancel_orders?: boolean | null;
} & { readonly [x: string]: Schema.Json };

export const ClosePositionRequest = Schema.StructWithRest(
  Schema.Struct({
    cancel_orders: Schema.optionalKey(
      Schema.Union([Schema.Boolean, Schema.Null]).annotate({
        description:
          "Whether to cancel existing open orders for the position before submitting closing orders.",
        examples: [false],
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
  examples: [{ cancel_orders: false }],
  identifier: "ClosePositionRequest",
});

export type PositionInstructionType =
  | "EXERCISE"
  | "DO_NOT_EXERCISE"
  | "CONTRARY_EXERCISE";

export const PositionInstructionType = Schema.Literals([
  "EXERCISE",
  "DO_NOT_EXERCISE",
  "CONTRARY_EXERCISE",
]).annotate({
  description: "The action to take against an options position.",
  identifier: "PositionInstructionType",
});

export type PositionInstructionRejection = {
  readonly description: string;
  readonly domain: string;
  readonly metadata: { readonly [x: string]: string };
  readonly reason: string;
} & { readonly [x: string]: Schema.Json };

export const PositionInstructionRejection = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.String.annotate({
      description:
        "Human-readable explanation of the rejection. Duplicates the top-level\n`rejection_reason`; prefer this field.",
    }),
    domain: Schema.String.annotate({
      description:
        "Namespacing domain of the `reason` code — `com.clearstreet.oems.exercise`\nfor reasons OEMS validates, `com.clearstreet.oems.clearing` for\nclearing-owned reasons.",
    }),
    metadata: Schema.Record(Schema.String, Schema.String)
      .annotate({
        description:
          "Reason-specific parameters as a string→string map. Which keys are present\ndepends on `reason`:\n\n- `INSUFFICIENT_POSITION` → `available`, `requested`\n- `DNE_NOT_ON_EXPIRY` / `CEA_NOT_ON_EXPIRY` → `expiry`, `business_date`\n- `EXERCISE_PAST_CUTOFF` → `cutoff_time`\n- `DUPLICATE_INSTRUCTION` → `existing_id`\n\nEmpty for reasons that carry no parameters. New keys may be added over\ntime, so treat unknown keys leniently.",
        examples: [{ available: "3", requested: "5" }],
      })
      .check(
        Schema.isPropertyNames(Schema.String).annotate({
          expected: "an object with property names matching the schema",
        }),
      ),
    reason: Schema.String.annotate({
      description:
        "Stable, machine-readable reason code, e.g. `DNE_NOT_ON_EXPIRY`,\n`INSUFFICIENT_POSITION`, `OPTIONS_LEVEL_EXCEEDED`, `EXERCISE_PAST_CUTOFF`.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Machine-readable detail for a rejected position instruction.\n\nPresent on every rejected row, across the full lifecycle — submit, cancel,\nget, and list. Branch on `reason` for programmatic handling and template your\nown copy from `metadata`, or show `description` directly.",
  examples: [
    {
      description:
        "The position instruction quantity is greater than available position quantity.",
      domain: "com.clearstreet.oems.exercise",
      metadata: { available: "3", requested: "5" },
      reason: "INSUFFICIENT_POSITION",
    },
  ],
  identifier: "PositionInstructionRejection",
});

export type PositionInstructionStatus =
  | "SENT"
  | "ACCEPTED"
  | "REJECTED"
  | "CANCEL_REQUESTED"
  | "CANCELLED"
  | "CANCEL_FAILED"
  | "UNKNOWN";

export const PositionInstructionStatus = Schema.Literals([
  "SENT",
  "ACCEPTED",
  "REJECTED",
  "CANCEL_REQUESTED",
  "CANCELLED",
  "CANCEL_FAILED",
  "UNKNOWN",
]).annotate({
  description:
    "Lifecycle status of a position instruction.\n\n- `SENT`: accepted and submitted to the clearing venue.\n- `ACCEPTED`: terminal — accepted by the clearing venue.\n- `REJECTED`: terminal rejection; `rejection_reason` carries the\n  detail. Covers both venue-reported rejections and rejections\n  raised before the instruction reached the clearing venue (e.g.\n  a duplicate of a live instruction, `DO_NOT_EXERCISE` /\n  `CONTRARY_EXERCISE` submitted on a non-expiry day, insufficient\n  position, or an instrument that does not resolve).\n- `CANCEL_REQUESTED`: cancel accepted; final cancel state pending.\n- `CANCELLED`: terminal — cancel completed.\n- `CANCEL_FAILED`: cancel could not be completed; operator\n  attention required. `rejection_reason` carries the detail.\n- `UNKNOWN`: status could not be determined.",
  identifier: "PositionInstructionStatus",
});

export type PositionInstruction = {
  readonly accepted_quantity?: string | null;
  readonly account_id: I64;
  readonly client_instruction_id: string;
  readonly created_at?: string | null;
  readonly id: string;
  readonly instruction_type: PositionInstructionType;
  readonly instrument_id: string;
  readonly quantity: string;
  readonly rejection?: null | PositionInstructionRejection;
  readonly rejection_reason?: string | null;
  readonly status: PositionInstructionStatus;
  readonly symbol: string;
  readonly underlying_instrument_id?: string | null;
  readonly updated_at?: string | null;
} & { readonly [x: string]: Schema.Json };

export const PositionInstruction = Schema.StructWithRest(
  Schema.Struct({
    accepted_quantity: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Number of contracts accepted by the clearing venue. Populated once\nthe instruction reaches `ACCEPTED`.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    account_id: Schema.suspend((): Schema.Codec<I64> => I64).annotate({
      description: "Account the instruction belongs to.",
    }),
    client_instruction_id: Schema.String.annotate({
      description:
        "Caller-supplied reference echoed from the submit request; the\nserver-assigned fallback when none was supplied. Not required to be\nunique; address the instruction by `id`.",
    }),
    created_at: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "When the instruction was first accepted by the service.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        format: "date-time",
      }),
    ),
    id: Schema.String.annotate({
      description: "Server-assigned id. Used as the path parameter on cancel.",
      format: "uuid",
    }),
    instruction_type: Schema.suspend(
      (): Schema.Codec<PositionInstructionType> => PositionInstructionType,
    ).annotate({ description: "The action this instruction requests." }),
    instrument_id: Schema.String.annotate({
      description:
        "Identifier of the options contract this instruction acts on.",
      format: "uuid",
    }),
    quantity: Schema.String.annotate({
      description: "Number of contracts included in the instruction.",
      examples: ["1"],
    }),
    rejection: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<PositionInstructionRejection> =>
              PositionInstructionRejection,
          ).annotate({
            description:
              "Machine-readable counterpart to `rejection_reason`: a stable reason code,\nhuman-readable `description`, and params, present on every rejected row —\non submit, cancel, get, and list alike. Branch on `rejection.reason` and\nread `rejection.description` instead of the top-level `rejection_reason`.\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    rejection_reason: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Human-readable explanation populated on any non-success terminal\nstatus — `REJECTED` or `CANCEL_FAILED`. On a\n`207 Multi-Status` batch submit the top-level `error` field\nsummarizes the batch; per-row detail continues to live here.\nWhen a null/undefined value is observed, it indicates it does not apply.",
      }),
    ),
    status: Schema.suspend(
      (): Schema.Codec<PositionInstructionStatus> => PositionInstructionStatus,
    ).annotate({ description: "Current lifecycle status." }),
    symbol: Schema.String.annotate({
      description: "Options symbol (OSI) for display.",
    }),
    underlying_instrument_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Identifier of the underlying instrument, when available.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["b6f4b5e2-94a8-4fe4-9a85-2b4a81d30cc5"],
        format: "uuid",
      }),
    ),
    updated_at: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "When the instruction's lifecycle state last changed.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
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
  description: "A position instruction and its current lifecycle state.",
  examples: [
    {
      accepted_quantity: null,
      account_id: 122503,
      client_instruction_id: "ui-20260424-001",
      created_at: "2026-04-24T14:30:00Z",
      id: "0195f6d0-a1b2-7c3d-8e4f-5a6b7c8d9e02",
      instruction_type: "EXERCISE",
      instrument_id: "0195f6d0-a1b2-7c3d-8e4f-5a6b7c8d9e02",
      quantity: "1",
      rejection_reason: null,
      status: "SENT",
      symbol: "AAPL  280121C00195000",
      updated_at: "2026-04-24T14:30:00Z",
    },
  ],
  identifier: "PositionInstruction",
});

export type PositionInstructionList =
  globalThis.ReadonlyArray<PositionInstruction>;

export const PositionInstructionList = Schema.Array(
  PositionInstruction,
).annotate({ identifier: "PositionInstructionList" });

export type PositionInstructionSubmissionRequest = {
  readonly client_instruction_id?: string | null;
  readonly instruction_type: PositionInstructionType;
  readonly instrument_id: string;
  readonly quantity: string;
} & { readonly [x: string]: Schema.Json };

export const PositionInstructionSubmissionRequest = Schema.StructWithRest(
  Schema.Struct({
    client_instruction_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Caller-supplied reference, echoed on the response; the server generates\none when omitted. Not required to be unique and never used to address\nthe instruction: cancel and look it up by the server-assigned `id`.\nResubmitting an instruction that is still live for the same contract,\ninstruction type and business day is rejected with\n`DUPLICATE_INSTRUCTION`, whose `existing_id` is the live instruction's\n`id`.",
        examples: ["ui-20260424-001"],
      }),
    ),
    instruction_type: Schema.suspend(
      (): Schema.Codec<PositionInstructionType> => PositionInstructionType,
    ).annotate({ description: "The action to take." }),
    instrument_id: Schema.String.annotate({
      description:
        "Identifier of the options contract to act on. Unknown ids return 404.",
      format: "uuid",
    }),
    quantity: Schema.String.annotate({
      description: "Number of contracts to include in the instruction.",
      examples: ["1"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "A position instruction to submit.\n\nUse `DELETE /accounts/{account_id}/positions/instructions/{instruction_id}`\nto cancel an outstanding instruction.",
  examples: [
    {
      client_instruction_id: "ui-20260424-001",
      instruction_type: "EXERCISE",
      instrument_id: "0195f6d0-a1b2-7c3d-8e4f-5a6b7c8d9e02",
      quantity: "1",
    },
  ],
  identifier: "PositionInstructionSubmissionRequest",
});

export type EconomicEventImpact = "NONE" | "LOW" | "MEDIUM" | "HIGH";

export const EconomicEventImpact = Schema.Literals([
  "NONE",
  "LOW",
  "MEDIUM",
  "HIGH",
]).annotate({
  description: "Market impact of an economic calendar event.",
  identifier: "EconomicEventImpact",
});

export type EconomicEventUnit = string;

export const EconomicEventUnit = Schema.String.annotate({
  description:
    "Unit of an economic calendar event's numeric values. Known values: `%`, `K` (thousand), `M` (million), `B` (billion), `T` (trillion), `Points`. Any other provider-supplied string passes through unchanged.",
  examples: ["%"],
  identifier: "EconomicEventUnit",
});

export type EconomicEvent = {
  readonly actual?: string | null;
  readonly change?: string | null;
  readonly change_percentage?: string | null;
  readonly country: string;
  readonly currency?: string | null;
  readonly estimate?: string | null;
  readonly impact?: null | EconomicEventImpact;
  readonly name: string;
  readonly previous?: string | null;
  readonly timestamp: string;
  readonly unit?: null | EconomicEventUnit;
} & { readonly [x: string]: Schema.Json };

export const EconomicEvent = Schema.StructWithRest(
  Schema.Struct({
    actual: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Actual reported value. Null before the print, or if the provider never\nreports one for this event.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["0.30"],
      }),
    ),
    change: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Change from the previous value.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["0.10"],
      }),
    ),
    change_percentage: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Change from the previous value, as a percentage.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["50.00"],
      }),
    ),
    country: Schema.String.annotate({
      description: "ISO 3166-1 alpha-2 country code, or `EU`.",
      examples: ["US"],
    }),
    currency: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Currency associated with the event, if applicable.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["USD"],
      }),
    ),
    estimate: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Analyst-estimated value.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["0.30"],
      }),
    ),
    impact: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<EconomicEventImpact> => EconomicEventImpact,
          ).annotate({
            description:
              "Expected market impact, if known.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    name: Schema.String.annotate({
      description: "Event name as reported by the provider.",
      examples: ["CPI m/m"],
    }),
    previous: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Previous period's reported value.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["0.20"],
      }),
    ),
    timestamp: Schema.String.annotate({
      description: "UTC instant of the event.",
      examples: ["2026-09-25T12:30:00.000000000Z"],
      format: "date-time",
    }),
    unit: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<EconomicEventUnit> => EconomicEventUnit,
          ).annotate({
            description:
              "Unit of the numeric value fields, if known.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
          }),
        ],
        { mode: "oneOf" },
      ),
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
    "A single economic calendar event.\n\nCoverage spans roughly 365 days back to 90 days forward. `estimate` and\n`actual` are frequently absent for minor releases, speeches, and holidays.\nThe calendar refreshes daily (around 7am ET), so `actual` can trail the\nreal-world print by up to a day; a null `actual` before the print is\nexpected, not missing data.",
  examples: [
    {
      actual: null,
      change: null,
      change_percentage: null,
      country: "US",
      currency: "USD",
      estimate: "0.30",
      impact: "HIGH",
      name: "CPI m/m",
      previous: "0.20",
      timestamp: "2026-09-25T12:30:00.000000000Z",
      unit: "%",
    },
  ],
  identifier: "EconomicEvent",
});

export type EconomicEventList = globalThis.ReadonlyArray<EconomicEvent>;

export const EconomicEventList = Schema.Array(EconomicEvent).annotate({
  identifier: "EconomicEventList",
});

export type MarketType = "us_equities" | "us_options";

export const MarketType = Schema.Literals([
  "us_equities",
  "us_options",
]).annotate({
  description: "Market type for market hours calendar endpoint",
  identifier: "MarketType",
});

export type SessionSchedule = {
  readonly close: string;
  readonly open: string;
  readonly time_until_close?: string | null;
  readonly time_until_open?: string | null;
} & { readonly [x: string]: Schema.Json };

export const SessionSchedule = Schema.StructWithRest(
  Schema.Struct({
    close: Schema.String.annotate({
      description: "Session close timestamp with timezone offset",
      examples: ["2025-10-15T16:00:00-04:00"],
      format: "date-time",
    }),
    open: Schema.String.annotate({
      description: "Session open timestamp with timezone offset",
      examples: ["2025-10-15T09:30:00-04:00"],
      format: "date-time",
    }),
    time_until_close: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "ISO 8601 duration until session closes. Null if session is not currently open.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["PT1H30M"],
        format: "duration",
      }),
    ),
    time_until_open: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "ISO 8601 duration until session opens. Null if session has already started or closed.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["PT2H30M"],
        format: "duration",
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
  description: "Session schedule with open and close timestamps",
  examples: [
    {
      close: "2025-10-15T16:00:00-04:00",
      open: "2025-10-15T09:30:00-04:00",
      time_until_close: "PT1H30M",
      time_until_open: null,
    },
  ],
  identifier: "SessionSchedule",
});

export type TradingSessions = {
  readonly after_hours?: null | SessionSchedule;
  readonly maintenance?: null | SessionSchedule;
  readonly overnight?: null | SessionSchedule;
  readonly pre_market?: null | SessionSchedule;
  readonly regular?: null | SessionSchedule;
  readonly weekend?: null | SessionSchedule;
} & { readonly [x: string]: Schema.Json };

export const TradingSessions = Schema.StructWithRest(
  Schema.Struct({
    after_hours: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<SessionSchedule> => SessionSchedule,
          ).annotate({
            description:
              "After-hours session schedule, null if not available\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    maintenance: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<SessionSchedule> => SessionSchedule,
          ).annotate({
            description:
              "Scheduled maintenance window. The market is closed inside it, even when it\nfalls within another session. Null if none is scheduled for the day.\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    overnight: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<SessionSchedule> => SessionSchedule,
          ).annotate({
            description:
              "Overnight session schedule (prior evening through early morning), null if not available\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    pre_market: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<SessionSchedule> => SessionSchedule,
          ).annotate({
            description:
              "Pre-market session schedule, null if not available\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    regular: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<SessionSchedule> => SessionSchedule,
          ).annotate({
            description:
              "Regular trading session schedule, null if holiday/weekend\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    weekend: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<SessionSchedule> => SessionSchedule,
          ).annotate({
            description:
              "Weekend session schedule, present only for the first trading day after a\nweekend; null otherwise\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Trading sessions for a market day with full timestamps",
  examples: [
    {
      after_hours: {
        close: "2025-10-15T20:00:00-04:00",
        open: "2025-10-15T16:00:00-04:00",
      },
      overnight: {
        close: "2025-10-15T04:00:00-04:00",
        open: "2025-10-14T20:00:00-04:00",
      },
      pre_market: {
        close: "2025-10-15T09:30:00-04:00",
        open: "2025-10-15T04:00:00-04:00",
      },
      regular: {
        close: "2025-10-15T16:00:00-04:00",
        open: "2025-10-15T09:30:00-04:00",
      },
    },
  ],
  identifier: "TradingSessions",
});

export type MarketSessionType =
  | "overnight"
  | "pre_market"
  | "regular"
  | "after_hours"
  | "weekend";

export const MarketSessionType = Schema.Literals([
  "overnight",
  "pre_market",
  "regular",
  "after_hours",
  "weekend",
]).annotate({
  description: "Session type for market hours",
  identifier: "MarketSessionType",
});

export type DayType = "TRADING_DAY" | "EARLY_CLOSE" | "HOLIDAY" | "WEEKEND";

export const DayType = Schema.Literals([
  "TRADING_DAY",
  "EARLY_CLOSE",
  "HOLIDAY",
  "WEEKEND",
]).annotate({
  description: "Day type for market hours - indicates the type of trading day",
  identifier: "DayType",
});

export type MarketStatus = {
  readonly current_session?: null | MarketSessionType;
  readonly current_session_window?: null | SessionSchedule;
  readonly day_type: DayType;
  readonly is_open: boolean;
  readonly next_session?: null | MarketSessionType;
  readonly next_session_window?: null | SessionSchedule;
} & { readonly [x: string]: Schema.Json };

export const MarketStatus = Schema.StructWithRest(
  Schema.Struct({
    current_session: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<MarketSessionType> => MarketSessionType,
          ).annotate({
            description:
              "Current session type if market is open, null if closed\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    current_session_window: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<SessionSchedule> => SessionSchedule,
          ).annotate({
            description:
              "Schedule of `current_session`, wherever it falls in `today_sessions` or\n`next_sessions`. Null if the market is closed or `date` is not today.\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    day_type: Schema.suspend((): Schema.Codec<DayType> => DayType).annotate({
      description: "The type of trading day",
    }),
    is_open: Schema.Boolean.annotate({
      description: "Whether the market is currently open (real-time)",
      examples: [true],
    }),
    next_session: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<MarketSessionType> => MarketSessionType,
          ).annotate({
            description:
              "The next session to open. Null if `date` is not today.\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    next_session_window: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<SessionSchedule> => SessionSchedule,
          ).annotate({
            description:
              "Schedule of `next_session`. It can fall after `next_sessions` when the next\ntrading day's session is already open. Null if `date` is not today.\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Market status information",
  examples: [
    {
      current_session: "regular",
      current_session_window: {
        close: "2025-10-15T16:00:00-04:00",
        open: "2025-10-15T09:30:00-04:00",
        time_until_close: "PT1H30M",
      },
      day_type: "TRADING_DAY",
      is_open: true,
      next_session: "after_hours",
      next_session_window: {
        close: "2025-10-15T20:00:00-04:00",
        open: "2025-10-15T16:00:00-04:00",
        time_until_open: "PT1H30M",
      },
    },
  ],
  identifier: "MarketStatus",
});

export type MarketHoursDetail = {
  readonly current_time: string;
  readonly date: string;
  readonly market: MarketType;
  readonly market_name: string;
  readonly next_sessions: TradingSessions;
  readonly status: MarketStatus;
  readonly timezone: string;
  readonly today_sessions: TradingSessions;
} & { readonly [x: string]: Schema.Json };

export const MarketHoursDetail = Schema.StructWithRest(
  Schema.Struct({
    current_time: Schema.String.annotate({
      description: "Current time in market timezone with offset",
      examples: ["2025-10-15T14:30:00-04:00"],
      format: "date-time",
    }),
    date: Schema.String.annotate({
      description: "The date for which market hours are provided",
      examples: ["2025-10-15"],
      format: "date",
    }),
    market: Schema.suspend((): Schema.Codec<MarketType> => MarketType).annotate(
      { description: "Market type identifier" },
    ),
    market_name: Schema.String.annotate({
      description: "Human-readable market name",
      examples: ["US Equities"],
    }),
    next_sessions: Schema.suspend(
      (): Schema.Codec<TradingSessions> => TradingSessions,
    ).annotate({
      description:
        "Next trading day's session schedules, with time_until fields when `date` is today",
    }),
    status: Schema.suspend(
      (): Schema.Codec<MarketStatus> => MarketStatus,
    ).annotate({ description: "Market status information" }),
    timezone: Schema.String.annotate({
      description: "IANA timezone identifier for the market",
      examples: ["America/New_York"],
    }),
    today_sessions: Schema.suspend(
      (): Schema.Codec<TradingSessions> => TradingSessions,
    ).annotate({
      description:
        "Trading session schedules for the requested date with time_until fields",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Comprehensive market hours information for a specific market and date",
  examples: [
    {
      current_time: "2025-10-15T14:30:00-04:00",
      date: "2025-10-15",
      market: "us_equities",
      market_name: "US Equities",
      next_sessions: {
        after_hours: {
          close: "2025-10-16T20:00:00-04:00",
          open: "2025-10-16T16:00:00-04:00",
        },
        overnight: {
          close: "2025-10-16T04:00:00-04:00",
          open: "2025-10-15T20:00:00-04:00",
        },
        pre_market: {
          close: "2025-10-16T09:30:00-04:00",
          open: "2025-10-16T04:00:00-04:00",
        },
        regular: {
          close: "2025-10-16T16:00:00-04:00",
          open: "2025-10-16T09:30:00-04:00",
        },
      },
      status: {
        current_session: "regular",
        current_session_window: {
          close: "2025-10-15T16:00:00-04:00",
          open: "2025-10-15T09:30:00-04:00",
          time_until_close: "PT1H30M",
        },
        day_type: "TRADING_DAY",
        is_open: true,
        next_session: "after_hours",
        next_session_window: {
          close: "2025-10-15T20:00:00-04:00",
          open: "2025-10-15T16:00:00-04:00",
          time_until_open: "PT1H30M",
        },
      },
      timezone: "America/New_York",
      today_sessions: {
        after_hours: {
          close: "2025-10-15T20:00:00-04:00",
          open: "2025-10-15T16:00:00-04:00",
          time_until_open: "PT1H30M",
        },
        overnight: {
          close: "2025-10-15T04:00:00-04:00",
          open: "2025-10-14T20:00:00-04:00",
        },
        pre_market: {
          close: "2025-10-15T09:30:00-04:00",
          open: "2025-10-15T04:00:00-04:00",
        },
        regular: {
          close: "2025-10-15T16:00:00-04:00",
          open: "2025-10-15T09:30:00-04:00",
          time_until_close: "PT1H30M",
        },
      },
    },
  ],
  identifier: "MarketHoursDetail",
});

export type MarketHoursDetailList = globalThis.ReadonlyArray<MarketHoursDetail>;

export const MarketHoursDetailList = Schema.Array(MarketHoursDetail).annotate({
  identifier: "MarketHoursDetailList",
});

export type ClockDetail = { readonly clock: string } & {
  readonly [x: string]: Schema.Json;
};

export const ClockDetail = Schema.StructWithRest(
  Schema.Struct({
    clock: Schema.String.annotate({
      description: "Current server time in UTC",
      examples: ["2025-03-01T03:35:00.000000000Z"],
      format: "date-time",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Current server time and market clock information",
  examples: [{ clock: "2025-03-01T03:35:00.000000000Z" }],
  identifier: "ClockDetail",
});

export type NotShortableReason =
  | "INSUFFICIENT_LOCATE_INVENTORY"
  | "UNSUPPORTED_SECURITY"
  | "INSTRUMENT_NOT_SHORTABLE";

export const NotShortableReason = Schema.Literals([
  "INSUFFICIENT_LOCATE_INVENTORY",
  "UNSUPPORTED_SECURITY",
  "INSTRUMENT_NOT_SHORTABLE",
]).annotate({
  description: "Why an instrument cannot be shorted.",
  identifier: "NotShortableReason",
});

export type ShortableAttribute =
  | "EASY_TO_BORROW"
  | "HARD_TO_BORROW"
  | "NOT_SHORTABLE";

export const ShortableAttribute = Schema.Literals([
  "EASY_TO_BORROW",
  "HARD_TO_BORROW",
  "NOT_SHORTABLE",
]).annotate({
  description: "How readily a tradable equity can be shorted.",
  identifier: "ShortableAttribute",
});

export type TickRule = {
  readonly end_price?: string | null;
  readonly start_price: string;
  readonly tick_size: string;
} & { readonly [x: string]: Schema.Json };

export const TickRule = Schema.StructWithRest(
  Schema.Struct({
    end_price: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Upper bound of the band, exclusive. Absent when the band runs to\ninfinity.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: ["10.00"],
      }),
    ),
    start_price: Schema.String.annotate({
      description: "Lowest price in the band, inclusive.",
      examples: ["3.00"],
    }),
    tick_size: Schema.String.annotate({
      description: "Minimum price increment within the band.",
      examples: ["0.10"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "One band of an instrument's tick schedule. A price in the band is valid only\nif it is a whole multiple of `tick_size`. Bands describe the instrument\nitself: on an equity they say nothing about that equity's option chain.",
  examples: [{ start_price: "3.00", tick_size: "0.10" }],
  identifier: "TickRule",
});

export type InstrumentCore = {
  readonly adv?: string | null;
  readonly cax_adjusted_previous_close?: string | null;
  readonly country_of_issue: string;
  readonly currency: string;
  readonly easy_to_borrow: boolean;
  readonly id: string;
  readonly instrument_type?: null | SecurityType;
  readonly is_fractionable: boolean;
  readonly is_liquidation_only: boolean;
  readonly is_marginable: boolean;
  readonly is_new_issue: boolean;
  readonly is_ptp: boolean;
  readonly is_short_prohibited: boolean;
  readonly is_threshold_security: boolean;
  readonly is_tradable: boolean;
  readonly long_margin_rate?: string | null;
  readonly name?: string | null;
  readonly not_shortable_reasons?: globalThis.ReadonlyArray<NotShortableReason> | null;
  readonly notional_adv?: string | null;
  readonly previous_close?: string | null;
  readonly short_margin_rate?: string | null;
  readonly shortable_attribute?: null | ShortableAttribute;
  readonly symbol: string;
  readonly tick_rules?: globalThis.ReadonlyArray<TickRule>;
  readonly venue: string;
} & { readonly [x: string]: Schema.Json };

export const InstrumentCore = Schema.StructWithRest(
  Schema.Struct({
    adv: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Average daily share volume from the security definition.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["75000000"],
      }),
    ),
    cax_adjusted_previous_close: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Corporate-action-adjusted last close; present only when an adjustment\nexists for the previous_close date.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["105.44"],
      }),
    ),
    country_of_issue: Schema.String.annotate({
      description: "The ISO country code of the instrument's issue",
      examples: ["US"],
    }),
    currency: Schema.String.annotate({
      description: "The ISO currency code in which the instrument is traded",
      examples: ["USD"],
    }),
    easy_to_borrow: Schema.Boolean.annotate({
      description:
        "Indicates if the instrument is classified as Easy-To-Borrow",
      examples: [true],
    }),
    id: Schema.String.annotate({
      description: "Unique instrument identifier (UUID)",
      examples: ["0f5a1a4e-5b3e-4d8f-9b7a-2b1d0e3f4a5b"],
      format: "uuid",
    }),
    instrument_type: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<SecurityType> => SecurityType,
          ).annotate({
            description:
              "The type of security (e.g., Common Stock, ETF)\nWhen a null/undefined value is observed, it indicates that there is no available data.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    is_fractionable: Schema.Boolean.annotate({
      description:
        "Indicates if the instrument supports fractional-quantity orders",
      examples: [false],
    }),
    is_liquidation_only: Schema.Boolean.annotate({
      description:
        "Indicates if the instrument is liquidation only and cannot be bought",
      examples: [false],
    }),
    is_marginable: Schema.Boolean.annotate({
      description: "Indicates if the instrument is marginable",
      examples: [true],
    }),
    is_new_issue: Schema.Boolean.annotate({
      description:
        "Indicates if the instrument is a new issue (e.g. an IPO) that may not\nyet have a quote, trade or previous close. See `indicative_price` on\nthe market data snapshot.",
      examples: [false],
    }),
    is_ptp: Schema.Boolean.annotate({
      description:
        "Indicates if the instrument is a publicly traded partnership (PTP).\nPTP sales are subject to a 10% withholding tax for non-US tax residents.",
      examples: [false],
    }),
    is_short_prohibited: Schema.Boolean.annotate({
      description:
        "Indicates if short selling is prohibited for the instrument. This is a\nstanding property of the security. For the live Rule 201 circuit\nbreaker, see `short_sale_restricted` on the market-data snapshot.",
      examples: [false],
    }),
    is_threshold_security: Schema.Boolean.annotate({
      description:
        "Indicates if the instrument is on the Regulation SHO Threshold Security List",
      examples: [false],
    }),
    is_tradable: Schema.Boolean.annotate({
      description: "Indicates if the instrument is tradable",
      examples: [true],
    }),
    long_margin_rate: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The percent of a long position's value you must post as margin\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["0.25"],
      }),
    ),
    name: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The full name of the instrument or its issuer\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["Apple Inc."],
      }),
    ),
    not_shortable_reasons: Schema.optionalKey(
      Schema.Union([Schema.Array(NotShortableReason), Schema.Null]).annotate({
        description:
          "Why the instrument is `NOT_SHORTABLE`: every reason that applies, using\nthe same codes as the `type` of the equivalent order-preview errors.\nOmitted unless `shortable_attribute` is `NOT_SHORTABLE`.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: [["INSUFFICIENT_LOCATE_INVENTORY"]],
      }),
    ),
    notional_adv: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Notional average daily volume (ADV multiplied by the cax-adjusted close\nwhen present, the raw previous close otherwise).\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["15815250000"],
      }),
    ),
    previous_close: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Last close price from the security definition.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["210.87"],
      }),
    ),
    short_margin_rate: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The percent of a short position's value you must post as margin\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["0.25"],
      }),
    ),
    shortable_attribute: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<ShortableAttribute> => ShortableAttribute,
          ).annotate({
            description:
              "How readily the instrument can be shorted: `EASY_TO_BORROW`,\n`HARD_TO_BORROW`, or `NOT_SHORTABLE`. Easy-to-borrow instruments can be\nshorted without a locate. A hard-to-borrow instrument is not easy to\nborrow but has locate inventory remaining and supports short selling;\nanything else is not shortable. Omitted for instruments it does not\napply to.\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    symbol: Schema.String.annotate({
      description: "The trading symbol for the instrument",
      examples: ["AAPL"],
    }),
    tick_rules: Schema.optionalKey(
      Schema.Array(TickRule).annotate({
        description:
          "Price bands this instrument quotes on, ascending. A price outside every\nband is not valid. Absent when we have no schedule for it, which includes\nan option whose penny-program status our reference data never supplied.",
      }),
    ),
    venue: Schema.String.annotate({
      description: "The MIC code of the primary listing venue",
      examples: ["XNMS"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  examples: [
    {
      country_of_issue: "US",
      currency: "USD",
      easy_to_borrow: true,
      id: "0f5a1a4e-5b3e-4d8f-9b7a-2b1d0e3f4a5b",
      instrument_type: "COMMON_STOCK",
      is_fractionable: false,
      is_liquidation_only: false,
      is_marginable: true,
      is_new_issue: false,
      is_ptp: false,
      is_short_prohibited: false,
      is_threshold_security: false,
      is_tradable: true,
      long_margin_rate: "0.25",
      name: "Apple Inc.",
      short_margin_rate: "0.25",
      symbol: "AAPL",
      venue: "XNMS",
    },
  ],
  identifier: "InstrumentCore",
});

export type InstrumentCoreList = globalThis.ReadonlyArray<InstrumentCore>;

export const InstrumentCoreList = Schema.Array(InstrumentCore).annotate({
  identifier: "InstrumentCoreList",
});

export type AllEventsEventType =
  | "EARNINGS"
  | "DIVIDEND"
  | "STOCK_SPLIT"
  | "IPO";

export const AllEventsEventType = Schema.Literals([
  "EARNINGS",
  "DIVIDEND",
  "STOCK_SPLIT",
  "IPO",
]).annotate({
  description: "Event types supported by the all-events endpoint.",
  identifier: "AllEventsEventType",
});

export type InstrumentDividendEvent = {
  readonly adjusted_dividend_amount: string;
  readonly declaration_date?: string | null;
  readonly dividend_amount?: string | null;
  readonly dividend_yield?: string | null;
  readonly ex_date: string;
  readonly frequency?: string | null;
  readonly payment_date?: string | null;
  readonly record_date?: string | null;
} & { readonly [x: string]: Schema.Json };

export const InstrumentDividendEvent = Schema.StructWithRest(
  Schema.Struct({
    adjusted_dividend_amount: Schema.String.annotate({
      description: "The adjusted dividend amount accounting for any splits.",
      examples: ["0.88"],
    }),
    declaration_date: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The declaration date of the dividend\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["2025-07-25"],
        format: "date",
      }),
    ),
    dividend_amount: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The dividend amount per share.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["0.88"],
      }),
    ),
    dividend_yield: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The dividend yield as a percentage of the stock price.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["1.25"],
      }),
    ),
    ex_date: Schema.String.annotate({
      description:
        "The day the stock starts trading without the right to receive that dividend.",
      examples: ["2025-08-15"],
      format: "date",
    }),
    frequency: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          'The frequency of the dividend payments (e.g., "Quarterly", "Annual").\nWhen a null/undefined value is observed, it indicates that there is no available data.',
        examples: ["Quarterly"],
      }),
    ),
    payment_date: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The payment date is the date on which a declared stock dividend is scheduled to be paid.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["2025-08-20"],
        format: "date",
      }),
    ),
    record_date: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The record date, set by a company's board of directors, is when a\ncompany compiles a list of shareholders of the stock for which it has declared a dividend.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["2025-08-01"],
        format: "date",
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
  description: "Represents a dividend event for an instrument",
  examples: [
    {
      adjusted_dividend_amount: "0.88",
      declaration_date: "2025-07-25",
      dividend_amount: "0.88",
      dividend_yield: "1.25",
      ex_date: "2025-08-15",
      frequency: "Quarterly",
      payment_date: "2025-08-20",
      record_date: "2025-08-01",
    },
  ],
  identifier: "InstrumentDividendEvent",
});

export type ReportTime = "BMO" | "AMC";

export const ReportTime = Schema.Literals(["BMO", "AMC"]).annotate({
  description:
    "Earnings report timing: before market open or after market close",
  identifier: "ReportTime",
});

export type InstrumentEarnings = {
  readonly date: string;
  readonly eps_actual?: string | null;
  readonly eps_estimate?: string | null;
  readonly eps_surprise_percent?: string | null;
  readonly report_time?: null | ReportTime;
  readonly revenue_actual?: string | null;
  readonly revenue_estimate?: string | null;
  readonly revenue_surprise_percent?: string | null;
  readonly transcript_available: boolean;
} & { readonly [x: string]: Schema.Json };

export const InstrumentEarnings = Schema.StructWithRest(
  Schema.Struct({
    date: Schema.String.annotate({
      description: "The date when the earnings report was published",
      examples: ["2025-07-25"],
      format: "date",
    }),
    eps_actual: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The actual earnings per share (EPS) for the period\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["1.35"],
      }),
    ),
    eps_estimate: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The estimated earnings per share (EPS) for the period\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["1.30"],
      }),
    ),
    eps_surprise_percent: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The percentage difference between actual and estimated EPS\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["3.8"],
      }),
    ),
    report_time: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend((): Schema.Codec<ReportTime> => ReportTime).annotate({
            description:
              "Report timing: before market open or after market close\nWhen a null/undefined value is observed, it indicates that there is no available data.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    revenue_actual: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The actual total revenue for the period\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["391035000000"],
      }),
    ),
    revenue_estimate: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The estimated total revenue for the period\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["391025000000"],
      }),
    ),
    revenue_surprise_percent: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The percentage difference between actual and estimated revenue\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["0.05"],
      }),
    ),
    transcript_available: Schema.Boolean.annotate({
      description:
        "True when an earnings call transcript exists for this event. Fetch it with\n`GET /v1/instruments/{instrument_id}/earnings-transcripts?event_date=<date>`,\nwhere `<date>` is this event's `date`.",
      examples: [true],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Represents instrument earnings data",
  examples: [
    {
      date: "2025-07-25",
      eps_actual: "1.35",
      eps_estimate: "1.30",
      eps_surprise_percent: "3.8",
      report_time: "BMO",
      revenue_actual: "391035000000",
      revenue_estimate: "391025000000",
      revenue_surprise_percent: "0.05",
      transcript_available: true,
    },
  ],
  identifier: "InstrumentEarnings",
});

export type InstrumentEventIpoItem = {
  readonly actions?: string | null;
  readonly announced_at?: string | null;
  readonly company?: string | null;
  readonly exchange?: string | null;
  readonly market_cap?: string | null;
  readonly offering_amount?: string | null;
  readonly price_range?: string | null;
  readonly shares?: string | null;
} & { readonly [x: string]: Schema.Json };

export const InstrumentEventIpoItem = Schema.StructWithRest(
  Schema.Struct({
    actions: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "IPO action.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    announced_at: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "IPO announced timestamp.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        format: "date-time",
      }),
    ),
    company: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "IPO company name.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    exchange: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "IPO exchange.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    market_cap: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Deprecated: use `offering_amount`, which carries the same value. This is not a market capitalization.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    offering_amount: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "IPO maximum aggregate offering value: all offered shares, including over-allotment (greenshoe) shares, at the top of the price range. This is an upper bound. It assumes full exercise of the over-allotment option and pricing at the top of the range.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    price_range: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "IPO price range.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    shares: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "IPO shares offered.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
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
  description: "IPO event in the all-events date grouping response.",
  identifier: "InstrumentEventIpoItem",
});

export type InstrumentSplitEvent = {
  readonly date: string;
  readonly denominator: string;
  readonly numerator: string;
  readonly split_type: string;
} & { readonly [x: string]: Schema.Json };

export const InstrumentSplitEvent = Schema.StructWithRest(
  Schema.Struct({
    date: Schema.String.annotate({
      description: "The date of the stock split",
      examples: ["2025-07-20"],
      format: "date",
    }),
    denominator: Schema.String.annotate({
      description: "The denominator of the split ratio",
    }),
    numerator: Schema.String.annotate({
      description: "The numerator of the split ratio",
    }),
    split_type: Schema.String.annotate({
      description:
        'The type of stock split (e.g., "stock-split", "stock-dividend", "bonus-issue")',
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Represents a stock split event for an instrument",
  examples: [
    {
      date: "2025-08-15",
      denominator: "4",
      numerator: "1",
      split_type: "stock-split",
    },
  ],
  identifier: "InstrumentSplitEvent",
});

export type InstrumentEventEnvelope = {
  readonly dividend_event_data?: null | InstrumentDividendEvent;
  readonly earnings_event_data?: null | InstrumentEarnings;
  readonly instrument_id?: string | null;
  readonly ipo_event_data?: null | InstrumentEventIpoItem;
  readonly name?: string | null;
  readonly reporting_currency?: string | null;
  readonly stock_split_event_data?: null | InstrumentSplitEvent;
  readonly symbol: string;
  readonly type: AllEventsEventType;
} & { readonly [x: string]: Schema.Json };

export const InstrumentEventEnvelope = Schema.StructWithRest(
  Schema.Struct({
    dividend_event_data: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<InstrumentDividendEvent> =>
              InstrumentDividendEvent,
          ).annotate({
            description:
              "Dividend payload when type is DIVIDEND.\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    earnings_event_data: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<InstrumentEarnings> => InstrumentEarnings,
          ).annotate({
            description:
              "Earnings payload when type is EARNINGS.\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    instrument_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Instrument identifier, when available.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        format: "uuid",
      }),
    ),
    ipo_event_data: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<InstrumentEventIpoItem> => InstrumentEventIpoItem,
          ).annotate({
            description:
              "IPO payload when type is IPO.\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    name: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Instrument name associated with the event, when available.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    reporting_currency: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The currency used for reporting financial data.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    stock_split_event_data: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<InstrumentSplitEvent> => InstrumentSplitEvent,
          ).annotate({
            description:
              "Stock split payload when type is STOCK_SPLIT.\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    symbol: Schema.String.annotate({
      description: "Symbol associated with the event.",
    }),
    type: Schema.suspend(
      (): Schema.Codec<AllEventsEventType> => AllEventsEventType,
    ).annotate({ description: "Event type discriminator." }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Unified envelope for the all-events response.",
  identifier: "InstrumentEventEnvelope",
});

export type InstrumentEventsByDate = {
  readonly date: string;
  readonly events: globalThis.ReadonlyArray<InstrumentEventEnvelope>;
} & { readonly [x: string]: Schema.Json };

export const InstrumentEventsByDate = Schema.StructWithRest(
  Schema.Struct({
    date: Schema.String.annotate({
      description: "Event date.",
      format: "date",
    }),
    events: Schema.Array(InstrumentEventEnvelope).annotate({
      description: "Flat event envelopes for this date.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Instrument events for a single date.",
  identifier: "InstrumentEventsByDate",
});

export type InstrumentAllEventsData = {
  readonly event_dates: globalThis.ReadonlyArray<InstrumentEventsByDate>;
} & { readonly [x: string]: Schema.Json };

export const InstrumentAllEventsData = Schema.StructWithRest(
  Schema.Struct({
    event_dates: Schema.Array(InstrumentEventsByDate).annotate({
      description: "Events grouped by date in descending order.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "All-events payload grouped by date.",
  identifier: "InstrumentAllEventsData",
});

export type ContractType = "CALL" | "PUT";

export const ContractType = Schema.Literals(["CALL", "PUT"]).annotate({
  description: "The type of options contract",
  identifier: "ContractType",
});

export type ExerciseStyle = "AMERICAN" | "EUROPEAN";

export const ExerciseStyle = Schema.Literals(["AMERICAN", "EUROPEAN"]).annotate(
  {
    description: "The exercise style of an options contract",
    identifier: "ExerciseStyle",
  },
);

export type ListingType = "STANDARD" | "FLEX" | "OTC";

export const ListingType = Schema.Literals([
  "STANDARD",
  "FLEX",
  "OTC",
]).annotate({
  description: "The listing type of an options contract",
  identifier: "ListingType",
});

export type OptionsContract = {
  readonly contract_type: ContractType;
  readonly currency: string;
  readonly exchange: string;
  readonly exercise_style: ExerciseStyle;
  readonly expiry: string;
  readonly id: string;
  readonly is_liquidation_only: boolean;
  readonly is_marginable: boolean;
  readonly is_settle_on_open?: boolean | null;
  readonly is_tradable: boolean;
  readonly last_trade_cutoff?: string | null;
  readonly listing_type: ListingType;
  readonly multiplier: string;
  readonly open_interest?: number | null;
  readonly strike_price: string;
  readonly symbol: string;
  readonly tick_rules?: globalThis.ReadonlyArray<TickRule>;
  readonly underlying_instrument_id?: string | null;
  readonly underlying_instrument_type?: null | SecurityType;
} & { readonly [x: string]: Schema.Json };

export const OptionsContract = Schema.StructWithRest(
  Schema.Struct({
    contract_type: Schema.suspend(
      (): Schema.Codec<ContractType> => ContractType,
    ).annotate({ description: "Whether this is a CALL or PUT" }),
    currency: Schema.String.annotate({
      description: "ISO currency code",
      examples: ["USD"],
    }),
    exchange: Schema.String.annotate({
      description: "MIC code of the primary listing venue",
      examples: ["BATO"],
    }),
    exercise_style: Schema.suspend(
      (): Schema.Codec<ExerciseStyle> => ExerciseStyle,
    ).annotate({ description: "Exercise style" }),
    expiry: Schema.String.annotate({
      description: "Expiration date",
      examples: ["2026-03-18"],
      format: "date",
    }),
    id: Schema.String.annotate({
      description: "Instrument identifier",
      examples: ["b6f4b5e2-94a8-4fe4-9a85-2b4a81d30cc5"],
      format: "uuid",
    }),
    is_liquidation_only: Schema.Boolean.annotate({
      description: "Whether the contract is liquidation-only",
    }),
    is_marginable: Schema.Boolean.annotate({
      description: "Whether the contract is marginable",
    }),
    is_settle_on_open: Schema.optionalKey(
      Schema.Union([Schema.Boolean, Schema.Null]).annotate({
        description:
          "Whether the option settles on the opening price (AM settlement), if known\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: [true],
      }),
    ),
    is_tradable: Schema.Boolean.annotate({
      description: "Whether the contract is tradable",
      examples: [true],
    }),
    last_trade_cutoff: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Last moment the option can trade (UTC), if known\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["2026-08-20T20:00:00Z"],
        format: "date-time",
      }),
    ),
    listing_type: Schema.suspend(
      (): Schema.Codec<ListingType> => ListingType,
    ).annotate({ description: "Listing type" }),
    multiplier: Schema.String.annotate({
      description: "Contract multiplier (100 for standard options)",
      examples: ["100"],
    }),
    open_interest: Schema.optionalKey(
      Schema.Union([Schema.Int, Schema.Null]).annotate({
        description:
          "Open interest (number of outstanding contracts), if available\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        format: "int64",
      }),
    ),
    strike_price: Schema.String.annotate({
      description: "Strike price",
      examples: ["150.00"],
    }),
    symbol: Schema.String.annotate({
      description: 'OSI symbol (e.g. "AAPL  251219C00150000")',
      examples: ["AAPL  251219C00150000"],
    }),
    tick_rules: Schema.optionalKey(
      Schema.Array(TickRule).annotate({
        description:
          "Price bands this contract quotes on, ascending. Absent when our reference\ndata never supplied the contract's penny-program status.",
      }),
    ),
    underlying_instrument_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Instrument ID of the underlying instrument, when available\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        format: "uuid",
      }),
    ),
    underlying_instrument_type: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<SecurityType> => SecurityType,
          ).annotate({
            description:
              "Type of the underlying instrument, alongside `underlying_instrument_id`\nWhen a null/undefined value is observed, it indicates that there is no available data.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "An options contract with options-specific metadata",
  identifier: "OptionsContract",
});

export type OptionsContractList = globalThis.ReadonlyArray<OptionsContract>;

export const OptionsContractList = Schema.Array(OptionsContract).annotate({
  identifier: "OptionsContractList",
});

export type OptionExpiryDate = {
  readonly date: string;
  readonly has_settles_on_close: boolean;
  readonly has_settles_on_open: boolean;
} & { readonly [x: string]: Schema.Json };

export const OptionExpiryDate = Schema.StructWithRest(
  Schema.Struct({
    date: Schema.String.annotate({
      description: "The expiration date.",
      format: "date",
    }),
    has_settles_on_close: Schema.Boolean.annotate({
      description:
        "Whether this date has at least one listed contract that settles at\nthe close (PM settlement) -- the standard cycle.",
    }),
    has_settles_on_open: Schema.Boolean.annotate({
      description:
        "Whether this date has at least one contract that settles on the opening\nprint (AM settlement) and can still be traded. AM-settled contracts stop\ntrading at the close of the business day before settlement, so this turns\nfalse before the expiration date arrives. A date leaves the list once no\ncontract on it can be traded in either settlement cycle.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "An options expiry date, annotated with which settlement cycles have\nlisted contracts on it.",
  examples: [
    {
      date: "2026-06-19",
      has_settles_on_close: true,
      has_settles_on_open: false,
    },
  ],
  identifier: "OptionExpiryDate",
});

export type Instrument = {
  readonly adv?: string | null;
  readonly cax_adjusted_previous_close?: string | null;
  readonly country_of_issue: string;
  readonly currency: string;
  readonly easy_to_borrow: boolean;
  readonly id: string;
  readonly instrument_type?: null | SecurityType;
  readonly is_fractionable: boolean;
  readonly is_liquidation_only: boolean;
  readonly is_marginable: boolean;
  readonly is_new_issue: boolean;
  readonly is_ptp: boolean;
  readonly is_short_prohibited: boolean;
  readonly is_threshold_security: boolean;
  readonly is_tradable: boolean;
  readonly long_margin_rate?: string | null;
  readonly name?: string | null;
  readonly not_shortable_reasons?: globalThis.ReadonlyArray<NotShortableReason> | null;
  readonly notional_adv?: string | null;
  readonly previous_close?: string | null;
  readonly short_margin_rate?: string | null;
  readonly shortable_attribute?: null | ShortableAttribute;
  readonly symbol: string;
  readonly tick_rules?: globalThis.ReadonlyArray<TickRule>;
  readonly venue: string;
  readonly options_contract_expiry_dates?: globalThis.ReadonlyArray<OptionExpiryDate> | null;
  readonly options_expiry_dates?: globalThis.ReadonlyArray<string> | null;
} & { readonly [x: string]: Schema.Json };

export const Instrument = Schema.StructWithRest(
  Schema.Struct({
    adv: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Average daily share volume from the security definition.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["75000000"],
      }),
    ),
    cax_adjusted_previous_close: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Corporate-action-adjusted last close; present only when an adjustment\nexists for the previous_close date.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["105.44"],
      }),
    ),
    country_of_issue: Schema.String.annotate({
      description: "The ISO country code of the instrument's issue",
      examples: ["US"],
    }),
    currency: Schema.String.annotate({
      description: "The ISO currency code in which the instrument is traded",
      examples: ["USD"],
    }),
    easy_to_borrow: Schema.Boolean.annotate({
      description:
        "Indicates if the instrument is classified as Easy-To-Borrow",
      examples: [true],
    }),
    id: Schema.String.annotate({
      description: "Unique instrument identifier (UUID)",
      examples: ["0f5a1a4e-5b3e-4d8f-9b7a-2b1d0e3f4a5b"],
      format: "uuid",
    }),
    instrument_type: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<SecurityType> => SecurityType,
          ).annotate({
            description:
              "The type of security (e.g., Common Stock, ETF)\nWhen a null/undefined value is observed, it indicates that there is no available data.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    is_fractionable: Schema.Boolean.annotate({
      description:
        "Indicates if the instrument supports fractional-quantity orders",
      examples: [false],
    }),
    is_liquidation_only: Schema.Boolean.annotate({
      description:
        "Indicates if the instrument is liquidation only and cannot be bought",
      examples: [false],
    }),
    is_marginable: Schema.Boolean.annotate({
      description: "Indicates if the instrument is marginable",
      examples: [true],
    }),
    is_new_issue: Schema.Boolean.annotate({
      description:
        "Indicates if the instrument is a new issue (e.g. an IPO) that may not\nyet have a quote, trade or previous close. See `indicative_price` on\nthe market data snapshot.",
      examples: [false],
    }),
    is_ptp: Schema.Boolean.annotate({
      description:
        "Indicates if the instrument is a publicly traded partnership (PTP).\nPTP sales are subject to a 10% withholding tax for non-US tax residents.",
      examples: [false],
    }),
    is_short_prohibited: Schema.Boolean.annotate({
      description:
        "Indicates if short selling is prohibited for the instrument. This is a\nstanding property of the security. For the live Rule 201 circuit\nbreaker, see `short_sale_restricted` on the market-data snapshot.",
      examples: [false],
    }),
    is_threshold_security: Schema.Boolean.annotate({
      description:
        "Indicates if the instrument is on the Regulation SHO Threshold Security List",
      examples: [false],
    }),
    is_tradable: Schema.Boolean.annotate({
      description: "Indicates if the instrument is tradable",
      examples: [true],
    }),
    long_margin_rate: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The percent of a long position's value you must post as margin\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["0.25"],
      }),
    ),
    name: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The full name of the instrument or its issuer\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["Apple Inc."],
      }),
    ),
    not_shortable_reasons: Schema.optionalKey(
      Schema.Union([Schema.Array(NotShortableReason), Schema.Null]).annotate({
        description:
          "Why the instrument is `NOT_SHORTABLE`: every reason that applies, using\nthe same codes as the `type` of the equivalent order-preview errors.\nOmitted unless `shortable_attribute` is `NOT_SHORTABLE`.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        examples: [["INSUFFICIENT_LOCATE_INVENTORY"]],
      }),
    ),
    notional_adv: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Notional average daily volume (ADV multiplied by the cax-adjusted close\nwhen present, the raw previous close otherwise).\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["15815250000"],
      }),
    ),
    previous_close: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Last close price from the security definition.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["210.87"],
      }),
    ),
    short_margin_rate: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The percent of a short position's value you must post as margin\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["0.25"],
      }),
    ),
    shortable_attribute: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<ShortableAttribute> => ShortableAttribute,
          ).annotate({
            description:
              "How readily the instrument can be shorted: `EASY_TO_BORROW`,\n`HARD_TO_BORROW`, or `NOT_SHORTABLE`. Easy-to-borrow instruments can be\nshorted without a locate. A hard-to-borrow instrument is not easy to\nborrow but has locate inventory remaining and supports short selling;\nanything else is not shortable. Omitted for instruments it does not\napply to.\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    symbol: Schema.String.annotate({
      description: "The trading symbol for the instrument",
      examples: ["AAPL"],
    }),
    tick_rules: Schema.optionalKey(
      Schema.Array(TickRule).annotate({
        description:
          "Price bands this instrument quotes on, ascending. A price outside every\nband is not valid. Absent when we have no schedule for it, which includes\nan option whose penny-program status our reference data never supplied.",
      }),
    ),
    venue: Schema.String.annotate({
      description: "The MIC code of the primary listing venue",
      examples: ["XNMS"],
    }),
    options_contract_expiry_dates: Schema.optionalKey(
      Schema.Union([Schema.Array(OptionExpiryDate), Schema.Null]).annotate({
        description:
          "Available options expiration dates for this instrument, each annotated\nwith which settlement cycles have listed contracts on it.\nPresent only when `include_options_expiry_dates=true` in the request.\nWhen a null/undefined value is observed, it indicates it does not apply.",
      }),
    ),
    options_expiry_dates: Schema.optionalKey(
      Schema.Union([
        Schema.Array(Schema.String.annotate({ format: "date" })),
        Schema.Null,
      ]).annotate({
        description:
          "Available options expiration dates for this instrument.\nPresent only when `include_options_expiry_dates=true` in the request.\n\nDeprecated: use `options_contract_expiry_dates`, which carries the same\ndates annotated with settlement-cycle information.\nWhen a null/undefined value is observed, it indicates it does not apply.",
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
  examples: [
    {
      country_of_issue: "US",
      currency: "USD",
      easy_to_borrow: true,
      id: "0f5a1a4e-5b3e-4d8f-9b7a-2b1d0e3f4a5b",
      instrument_type: "COMMON_STOCK",
      is_fractionable: false,
      is_liquidation_only: false,
      is_marginable: true,
      is_new_issue: false,
      is_ptp: false,
      is_short_prohibited: false,
      is_threshold_security: false,
      is_tradable: true,
      long_margin_rate: "0.25",
      name: "Apple Inc.",
      short_margin_rate: "0.25",
      symbol: "AAPL",
      venue: "XNMS",
    },
  ],
  description: "Represents a tradable financial instrument.",
  identifier: "Instrument",
});

export type AnalystDistribution = {
  readonly buy: number;
  readonly hold: number;
  readonly sell: number;
  readonly strong_buy: number;
  readonly strong_sell: number;
} & { readonly [x: string]: Schema.Json };

export const AnalystDistribution = Schema.StructWithRest(
  Schema.Struct({
    buy: Schema.Number.annotate({
      description: "Number of buy recommendations",
      examples: [28],
      format: "int64",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
    hold: Schema.Number.annotate({
      description: "Number of hold recommendations",
      examples: [6],
      format: "int64",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
    sell: Schema.Number.annotate({
      description: "Number of sell recommendations",
      examples: [2],
      format: "int64",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
    strong_buy: Schema.Number.annotate({
      description: "Number of strong buy recommendations",
      examples: [20],
      format: "int64",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
    strong_sell: Schema.Number.annotate({
      description: "Number of strong sell recommendations",
      examples: [0],
      format: "int64",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Analyst recommendation distribution",
  identifier: "AnalystDistribution",
});

export type PriceTarget = {
  readonly average: string;
  readonly currency: string;
  readonly high: string;
  readonly low: string;
} & { readonly [x: string]: Schema.Json };

export const PriceTarget = Schema.StructWithRest(
  Schema.Struct({
    average: Schema.String.annotate({
      description: "Average analyst price target",
      examples: ["220.00"],
    }),
    currency: Schema.String.annotate({
      description: "ISO 4217 currency code of the price targets",
      examples: ["USD"],
    }),
    high: Schema.String.annotate({
      description: "Highest analyst price target",
      examples: ["250.00"],
    }),
    low: Schema.String.annotate({
      description: "Lowest analyst price target",
      examples: ["180.00"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Analyst price target statistics",
  identifier: "PriceTarget",
});

export type AnalystRating =
  | "STRONG_BUY"
  | "BUY"
  | "HOLD"
  | "SELL"
  | "STRONG_SELL";

export const AnalystRating = Schema.Literals([
  "STRONG_BUY",
  "BUY",
  "HOLD",
  "SELL",
  "STRONG_SELL",
]).annotate({
  description: "Analyst rating category",
  identifier: "AnalystRating",
});

export type InstrumentAnalystConsensus = {
  readonly date: string;
  readonly distribution?: null | AnalystDistribution;
  readonly price_target?: null | PriceTarget;
  readonly rating?: null | AnalystRating;
} & { readonly [x: string]: Schema.Json };

export const InstrumentAnalystConsensus = Schema.StructWithRest(
  Schema.Struct({
    date: Schema.String.annotate({
      description: "The date the consensus snapshot was generated",
      examples: ["2024-11-15"],
      format: "date",
    }),
    distribution: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<AnalystDistribution> => AnalystDistribution,
          ).annotate({
            description:
              "Count of individual analyst recommendations by category\nWhen a null/undefined value is observed, it indicates that there is no available data.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    price_target: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend((): Schema.Codec<PriceTarget> => PriceTarget).annotate(
            {
              description:
                "Aggregated analyst price target statistics\nWhen a null/undefined value is observed, it indicates that there is no available data.",
            },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    rating: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<AnalystRating> => AnalystRating,
          ).annotate({
            description:
              "Consensus analyst rating\nWhen a null/undefined value is observed, it indicates that there is no available data.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Aggregated analyst consensus metrics",
  examples: [
    {
      date: "2024-11-15",
      distribution: {
        buy: 28,
        hold: 6,
        sell: 2,
        strong_buy: 20,
        strong_sell: 0,
      },
      price_target: {
        average: "220.00",
        currency: "USD",
        high: "250.00",
        low: "180.00",
      },
      rating: "STRONG_BUY",
    },
  ],
  identifier: "InstrumentAnalystConsensus",
});

export type FiscalPeriodType = "QUARTERLY" | "ANNUAL" | "TTM" | "BIANNUAL";

export const FiscalPeriodType = Schema.Literals([
  "QUARTERLY",
  "ANNUAL",
  "TTM",
  "BIANNUAL",
]).annotate({
  description: "Fiscal period type for earnings reports",
  identifier: "FiscalPeriodType",
});

export type InstrumentBalanceSheetStatement = {
  readonly accepted_date: string;
  readonly account_payables?: string | null;
  readonly accounts_receivables?: string | null;
  readonly accrued_expenses?: string | null;
  readonly accumulated_other_comprehensive_income_loss?: string | null;
  readonly additional_paid_in_capital?: string | null;
  readonly capital_lease_obligations?: string | null;
  readonly capital_lease_obligations_current?: string | null;
  readonly cash_and_cash_equivalents?: string | null;
  readonly cash_and_short_term_investments?: string | null;
  readonly common_stock?: string | null;
  readonly deferred_revenue?: string | null;
  readonly deferred_revenue_non_current?: string | null;
  readonly deferred_tax_liabilities_non_current?: string | null;
  readonly filing_date: string;
  readonly goodwill?: string | null;
  readonly goodwill_and_intangible_assets?: string | null;
  readonly intangible_assets?: string | null;
  readonly inventory?: string | null;
  readonly long_term_debt?: string | null;
  readonly long_term_investments?: string | null;
  readonly minority_interest?: string | null;
  readonly net_debt?: string | null;
  readonly net_receivables?: string | null;
  readonly other_assets?: string | null;
  readonly other_current_assets?: string | null;
  readonly other_current_liabilities?: string | null;
  readonly other_liabilities?: string | null;
  readonly other_non_current_assets?: string | null;
  readonly other_non_current_liabilities?: string | null;
  readonly other_payables?: string | null;
  readonly other_receivables?: string | null;
  readonly other_total_stockholders_equity?: string | null;
  readonly period: string;
  readonly period_type: FiscalPeriodType;
  readonly preferred_stock?: string | null;
  readonly prepaids?: string | null;
  readonly property_plant_and_equipment_net?: string | null;
  readonly reported_currency: string;
  readonly retained_earnings?: string | null;
  readonly short_term_debt?: string | null;
  readonly short_term_investments?: string | null;
  readonly tax_assets?: string | null;
  readonly tax_payables?: string | null;
  readonly total_assets?: string | null;
  readonly total_current_assets?: string | null;
  readonly total_current_liabilities?: string | null;
  readonly total_debt?: string | null;
  readonly total_equity?: string | null;
  readonly total_investments?: string | null;
  readonly total_liabilities?: string | null;
  readonly total_liabilities_and_total_equity?: string | null;
  readonly total_non_current_assets?: string | null;
  readonly total_non_current_liabilities?: string | null;
  readonly total_payables?: string | null;
  readonly total_stockholders_equity?: string | null;
  readonly treasury_stock?: string | null;
  readonly year: number;
} & { readonly [x: string]: Schema.Json };

export const InstrumentBalanceSheetStatement = Schema.StructWithRest(
  Schema.Struct({
    accepted_date: Schema.String.annotate({
      description: "The date and time when the filing was accepted by the SEC",
      examples: ["2025-05-02T14:30:00Z"],
      format: "date-time",
    }),
    account_payables: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Account payables",
        examples: ["68960000000"],
      }),
    ),
    accounts_receivables: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Accounts receivables",
      }),
    ),
    accrued_expenses: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Accrued expenses",
      }),
    ),
    accumulated_other_comprehensive_income_loss: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Accumulated other comprehensive income/loss",
      }),
    ),
    additional_paid_in_capital: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Additional paid-in capital",
      }),
    ),
    capital_lease_obligations: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Capital lease obligations (total)",
      }),
    ),
    capital_lease_obligations_current: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Capital lease obligations (current portion)",
      }),
    ),
    cash_and_cash_equivalents: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Cash and cash equivalents",
        examples: ["29943000000"],
      }),
    ),
    cash_and_short_term_investments: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Cash and short-term investments combined",
        examples: ["61533000000"],
      }),
    ),
    common_stock: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Common stock",
        examples: ["79850000000"],
      }),
    ),
    deferred_revenue: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Deferred revenue",
      }),
    ),
    deferred_revenue_non_current: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Deferred revenue (non-current)",
      }),
    ),
    deferred_tax_liabilities_non_current: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Deferred tax liabilities (non-current)",
      }),
    ),
    filing_date: Schema.String.annotate({
      description: "The date the financial statement was filed",
      examples: ["2025-05-01"],
      format: "date",
    }),
    goodwill: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Goodwill",
        examples: ["0"],
      }),
    ),
    goodwill_and_intangible_assets: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Goodwill and intangible assets combined",
      }),
    ),
    intangible_assets: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Intangible assets",
        examples: ["0"],
      }),
    ),
    inventory: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Inventory",
        examples: ["6128000000"],
      }),
    ),
    long_term_debt: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Long-term debt",
        examples: ["95281000000"],
      }),
    ),
    long_term_investments: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Long-term investments",
        examples: ["100544000000"],
      }),
    ),
    minority_interest: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Minority interest",
      }),
    ),
    net_debt: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Net debt (total debt minus cash)",
        examples: ["76323000000"],
      }),
    ),
    net_receivables: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Net receivables",
        examples: ["66243000000"],
      }),
    ),
    other_assets: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Other assets",
      }),
    ),
    other_current_assets: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Other current assets",
      }),
    ),
    other_current_liabilities: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Other current liabilities",
      }),
    ),
    other_liabilities: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Other liabilities",
      }),
    ),
    other_non_current_assets: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Other non-current assets",
      }),
    ),
    other_non_current_liabilities: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Other non-current liabilities",
      }),
    ),
    other_payables: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Other payables",
      }),
    ),
    other_receivables: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Other receivables",
      }),
    ),
    other_total_stockholders_equity: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Other total stockholders equity",
      }),
    ),
    period: Schema.String.annotate({
      description:
        'The fiscal period identifier (e.g., "Q1", "Q2", "Q3", "Q4")',
      examples: ["Q1"],
    }),
    period_type: Schema.suspend(
      (): Schema.Codec<FiscalPeriodType> => FiscalPeriodType,
    ).annotate({ description: "The type of fiscal period" }),
    preferred_stock: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Preferred stock",
      }),
    ),
    prepaids: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Prepaids",
      }),
    ),
    property_plant_and_equipment_net: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Property, plant and equipment net of depreciation",
        examples: ["45336000000"],
      }),
    ),
    reported_currency: Schema.String.annotate({
      description: "The currency in which the statement is reported (ISO 4217)",
      examples: ["USD"],
    }),
    retained_earnings: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Retained earnings",
        examples: ["-19154000000"],
      }),
    ),
    short_term_debt: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Short-term debt",
        examples: ["10985000000"],
      }),
    ),
    short_term_investments: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Short-term investments",
        examples: ["31590000000"],
      }),
    ),
    tax_assets: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Tax assets",
      }),
    ),
    tax_payables: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Tax payables",
      }),
    ),
    total_assets: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Total assets",
        examples: ["352583000000"],
      }),
    ),
    total_current_assets: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Total current assets",
        examples: ["143566000000"],
      }),
    ),
    total_current_liabilities: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Total current liabilities",
        examples: ["145308000000"],
      }),
    ),
    total_debt: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Total debt",
        examples: ["106266000000"],
      }),
    ),
    total_equity: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Total equity",
        examples: ["44325000000"],
      }),
    ),
    total_investments: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Total investments",
      }),
    ),
    total_liabilities: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Total liabilities",
        examples: ["308258000000"],
      }),
    ),
    total_liabilities_and_total_equity: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Total liabilities and total equity",
        examples: ["352583000000"],
      }),
    ),
    total_non_current_assets: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Total non-current assets",
        examples: ["209017000000"],
      }),
    ),
    total_non_current_liabilities: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Total non-current liabilities",
        examples: ["162950000000"],
      }),
    ),
    total_payables: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Total payables",
      }),
    ),
    total_stockholders_equity: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Total stockholders equity",
        examples: ["56727000000"],
      }),
    ),
    treasury_stock: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Treasury stock",
      }),
    ),
    year: Schema.Number.annotate({
      description: "The fiscal year of the statement",
      examples: [2025],
      format: "int32",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "A quarterly balance sheet statement for an instrument.",
  examples: [
    {
      accepted_date: "2025-05-02T14:30:00Z",
      account_payables: "68960000000",
      cash_and_cash_equivalents: "29943000000",
      cash_and_short_term_investments: "61533000000",
      common_stock: "79850000000",
      filing_date: "2025-05-01",
      goodwill: "0",
      intangible_assets: "0",
      inventory: "6128000000",
      long_term_debt: "95281000000",
      long_term_investments: "100544000000",
      net_debt: "76323000000",
      net_receivables: "66243000000",
      period: "Q1",
      period_type: "QUARTERLY",
      property_plant_and_equipment_net: "45336000000",
      reported_currency: "USD",
      retained_earnings: "-19154000000",
      short_term_debt: "10985000000",
      short_term_investments: "31590000000",
      total_assets: "352583000000",
      total_current_assets: "143566000000",
      total_current_liabilities: "145308000000",
      total_debt: "106266000000",
      total_equity: "44325000000",
      total_liabilities: "308258000000",
      total_liabilities_and_total_equity: "352583000000",
      total_non_current_assets: "209017000000",
      total_non_current_liabilities: "162950000000",
      total_stockholders_equity: "56727000000",
      year: 2025,
    },
  ],
  identifier: "InstrumentBalanceSheetStatement",
});

export type InstrumentBalanceSheetStatementList =
  globalThis.ReadonlyArray<InstrumentBalanceSheetStatement>;

export const InstrumentBalanceSheetStatementList = Schema.Array(
  InstrumentBalanceSheetStatement,
).annotate({ identifier: "InstrumentBalanceSheetStatementList" });

export type InstrumentCashFlowStatement = {
  readonly accepted_date: string;
  readonly accounts_payables?: string | null;
  readonly accounts_receivables?: string | null;
  readonly acquisitions_net?: string | null;
  readonly capital_expenditure?: string | null;
  readonly cash_at_beginning_of_period?: string | null;
  readonly cash_at_end_of_period?: string | null;
  readonly change_in_working_capital?: string | null;
  readonly common_dividends_paid?: string | null;
  readonly common_stock_issuance?: string | null;
  readonly common_stock_repurchased?: string | null;
  readonly deferred_income_tax?: string | null;
  readonly depreciation_and_amortization?: string | null;
  readonly effect_of_forex_changes_on_cash?: string | null;
  readonly filing_date: string;
  readonly free_cash_flow?: string | null;
  readonly income_taxes_paid?: string | null;
  readonly interest_paid?: string | null;
  readonly inventory?: string | null;
  readonly investments_in_property_plant_and_equipment?: string | null;
  readonly long_term_net_debt_issuance?: string | null;
  readonly net_cash_provided_by_financing_activities?: string | null;
  readonly net_cash_provided_by_investing_activities?: string | null;
  readonly net_cash_provided_by_operating_activities?: string | null;
  readonly net_change_in_cash?: string | null;
  readonly net_common_stock_issuance?: string | null;
  readonly net_debt_issuance?: string | null;
  readonly net_dividends_paid?: string | null;
  readonly net_income?: string | null;
  readonly net_preferred_stock_issuance?: string | null;
  readonly net_stock_issuance?: string | null;
  readonly operating_cash_flow?: string | null;
  readonly other_financing_activities?: string | null;
  readonly other_investing_activities?: string | null;
  readonly other_non_cash_items?: string | null;
  readonly other_working_capital?: string | null;
  readonly period: string;
  readonly period_type: FiscalPeriodType;
  readonly preferred_dividends_paid?: string | null;
  readonly purchases_of_investments?: string | null;
  readonly reported_currency: string;
  readonly sales_maturities_of_investments?: string | null;
  readonly short_term_net_debt_issuance?: string | null;
  readonly stock_based_compensation?: string | null;
  readonly year: number;
} & { readonly [x: string]: Schema.Json };

export const InstrumentCashFlowStatement = Schema.StructWithRest(
  Schema.Struct({
    accepted_date: Schema.String.annotate({
      description: "The date and time when the filing was accepted by the SEC",
      examples: ["2025-05-02T14:30:00Z"],
      format: "date-time",
    }),
    accounts_payables: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Change in accounts payables",
      }),
    ),
    accounts_receivables: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Change in accounts receivables",
      }),
    ),
    acquisitions_net: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Net acquisitions",
      }),
    ),
    capital_expenditure: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Capital expenditure",
        examples: ["-2600000000"],
      }),
    ),
    cash_at_beginning_of_period: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Cash and cash equivalents at beginning of period",
        examples: ["33743000000"],
      }),
    ),
    cash_at_end_of_period: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Cash and cash equivalents at end of period",
        examples: ["29943000000"],
      }),
    ),
    change_in_working_capital: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Change in working capital",
        examples: ["-3200000000"],
      }),
    ),
    common_dividends_paid: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Common dividends paid",
      }),
    ),
    common_stock_issuance: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Common stock issuance",
      }),
    ),
    common_stock_repurchased: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Common stock repurchased (buybacks)",
        examples: ["-23000000000"],
      }),
    ),
    deferred_income_tax: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Deferred income tax expense",
      }),
    ),
    depreciation_and_amortization: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Depreciation and amortization expense",
        examples: ["2900000000"],
      }),
    ),
    effect_of_forex_changes_on_cash: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Effect of foreign exchange changes on cash",
      }),
    ),
    filing_date: Schema.String.annotate({
      description: "The date the financial statement was filed",
      examples: ["2025-05-01"],
      format: "date",
    }),
    free_cash_flow: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Free cash flow (operating cash flow minus capital expenditure)",
        examples: ["25800000000"],
      }),
    ),
    income_taxes_paid: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Income taxes paid",
      }),
    ),
    interest_paid: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Interest paid",
      }),
    ),
    inventory: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Change in inventory",
      }),
    ),
    investments_in_property_plant_and_equipment: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Investments in property, plant, and equipment",
        examples: ["-2600000000"],
      }),
    ),
    long_term_net_debt_issuance: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Long-term net debt issuance",
      }),
    ),
    net_cash_provided_by_financing_activities: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Net cash provided by financing activities",
        examples: ["-28300000000"],
      }),
    ),
    net_cash_provided_by_investing_activities: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Net cash provided by investing activities",
        examples: ["-3900000000"],
      }),
    ),
    net_cash_provided_by_operating_activities: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Net cash provided by operating activities",
        examples: ["28400000000"],
      }),
    ),
    net_change_in_cash: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Net change in cash during the period",
        examples: ["-3800000000"],
      }),
    ),
    net_common_stock_issuance: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Net common stock issuance",
      }),
    ),
    net_debt_issuance: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Net debt issuance (long-term + short-term)",
        examples: ["-1500000000"],
      }),
    ),
    net_dividends_paid: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Net dividends paid (common + preferred)",
        examples: ["-3800000000"],
      }),
    ),
    net_income: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Net income for the period",
        examples: ["22200000000"],
      }),
    ),
    net_preferred_stock_issuance: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Net preferred stock issuance",
      }),
    ),
    net_stock_issuance: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Net stock issuance (common + preferred)",
      }),
    ),
    operating_cash_flow: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Operating cash flow (alternative calculation)",
        examples: ["28400000000"],
      }),
    ),
    other_financing_activities: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Other financing activities",
      }),
    ),
    other_investing_activities: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Other investing activities",
      }),
    ),
    other_non_cash_items: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Other non-cash items",
      }),
    ),
    other_working_capital: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Change in other working capital",
      }),
    ),
    period: Schema.String.annotate({
      description:
        'The fiscal period identifier (e.g., "Q1", "Q2", "Q3", "Q4")',
      examples: ["Q1"],
    }),
    period_type: Schema.suspend(
      (): Schema.Codec<FiscalPeriodType> => FiscalPeriodType,
    ).annotate({ description: "The type of fiscal period" }),
    preferred_dividends_paid: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Preferred dividends paid",
      }),
    ),
    purchases_of_investments: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Purchases of investments",
        examples: ["-9500000000"],
      }),
    ),
    reported_currency: Schema.String.annotate({
      description: "The currency in which the statement is reported (ISO 4217)",
      examples: ["USD"],
    }),
    sales_maturities_of_investments: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Sales and maturities of investments",
        examples: ["8200000000"],
      }),
    ),
    short_term_net_debt_issuance: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Short-term net debt issuance",
      }),
    ),
    stock_based_compensation: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Stock-based compensation expense",
        examples: ["2500000000"],
      }),
    ),
    year: Schema.Number.annotate({
      description: "The fiscal year of the statement",
      examples: [2025],
      format: "int32",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "A quarterly cash flow statement for an instrument.",
  examples: [
    {
      accepted_date: "2025-05-02T14:30:00Z",
      capital_expenditure: "-2600000000",
      cash_at_beginning_of_period: "33743000000",
      cash_at_end_of_period: "29943000000",
      change_in_working_capital: "-3200000000",
      common_stock_repurchased: "-23000000000",
      depreciation_and_amortization: "2900000000",
      filing_date: "2025-05-01",
      free_cash_flow: "25800000000",
      investments_in_property_plant_and_equipment: "-2600000000",
      net_cash_provided_by_financing_activities: "-28300000000",
      net_cash_provided_by_investing_activities: "-3900000000",
      net_cash_provided_by_operating_activities: "28400000000",
      net_change_in_cash: "-3800000000",
      net_debt_issuance: "-1500000000",
      net_dividends_paid: "-3800000000",
      net_income: "22200000000",
      operating_cash_flow: "28400000000",
      period: "Q1",
      period_type: "QUARTERLY",
      purchases_of_investments: "-9500000000",
      reported_currency: "USD",
      sales_maturities_of_investments: "8200000000",
      stock_based_compensation: "2500000000",
      year: 2025,
    },
  ],
  identifier: "InstrumentCashFlowStatement",
});

export type InstrumentCashFlowStatementList =
  globalThis.ReadonlyArray<InstrumentCashFlowStatement>;

export const InstrumentCashFlowStatementList = Schema.Array(
  InstrumentCashFlowStatement,
).annotate({ identifier: "InstrumentCashFlowStatementList" });

export type FiscalQuarter = "Q1" | "Q2" | "Q3" | "Q4";

export const FiscalQuarter = Schema.Literals(["Q1", "Q2", "Q3", "Q4"]).annotate(
  {
    description: "Fiscal quarter of a reporting period",
    identifier: "FiscalQuarter",
  },
);

export type InstrumentEarningsTranscript = {
  readonly content: string;
  readonly date: string;
  readonly period: FiscalQuarter;
  readonly period_type: FiscalPeriodType;
  readonly year: number;
} & { readonly [x: string]: Schema.Json };

export const InstrumentEarningsTranscript = Schema.StructWithRest(
  Schema.Struct({
    content: Schema.String.annotate({
      description: "The full text of the transcript",
    }),
    date: Schema.String.annotate({
      description: "The date of the earnings call",
      examples: ["2025-07-31"],
      format: "date",
    }),
    period: Schema.suspend(
      (): Schema.Codec<FiscalQuarter> => FiscalQuarter,
    ).annotate({ description: "The fiscal quarter of the call" }),
    period_type: Schema.suspend(
      (): Schema.Codec<FiscalPeriodType> => FiscalPeriodType,
    ).annotate({
      description: "The type of fiscal period. Always `QUARTERLY`.",
    }),
    year: Schema.Number.annotate({
      description: "The fiscal year of the call",
      examples: [2025],
      format: "int32",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "An earnings call transcript for one fiscal quarter.",
  examples: [
    {
      content:
        "Operator: Good afternoon, and welcome to the Apple Q3 2025 earnings call...",
      date: "2025-07-31",
      period: "Q3",
      period_type: "QUARTERLY",
      year: 2025,
    },
  ],
  identifier: "InstrumentEarningsTranscript",
});

export type InstrumentEarningsTranscriptList =
  globalThis.ReadonlyArray<InstrumentEarningsTranscript>;

export const InstrumentEarningsTranscriptList = Schema.Array(
  InstrumentEarningsTranscript,
).annotate({ identifier: "InstrumentEarningsTranscriptList" });

export type InstrumentIpoEvent = {
  readonly actions?: string | null;
  readonly announced_at?: string | null;
  readonly company?: string | null;
  readonly date: string;
  readonly exchange?: string | null;
  readonly market_cap?: string | null;
  readonly offering_amount?: string | null;
  readonly price_range?: string | null;
  readonly shares?: string | null;
} & { readonly [x: string]: Schema.Json };

export const InstrumentIpoEvent = Schema.StructWithRest(
  Schema.Struct({
    actions: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "IPO action.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    announced_at: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "IPO announced timestamp.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        format: "date-time",
      }),
    ),
    company: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "IPO company name.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    date: Schema.String.annotate({
      description: "The date of the IPO",
      examples: ["2025-01-10"],
      format: "date",
    }),
    exchange: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "IPO exchange.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    market_cap: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Deprecated: use `offering_amount`, which carries the same value. This is not a market capitalization.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    offering_amount: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "IPO maximum aggregate offering value: all offered shares, including over-allotment (greenshoe) shares, at the top of the price range. This is an upper bound. It assumes full exercise of the over-allotment option and pricing at the top of the range.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    price_range: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "IPO price range.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    shares: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "IPO shares offered.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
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
  description: "Represents an IPO event for an instrument",
  examples: [
    {
      actions: "Expected",
      announced_at: "2025-01-05T14:30:00Z",
      company: "Apple Inc.",
      date: "2025-01-10",
      exchange: "NASDAQ",
      market_cap: "2500000000",
      offering_amount: "2500000000",
      price_range: "100.00 - 110.00",
      shares: "1000000",
    },
  ],
  identifier: "InstrumentIpoEvent",
});

export type InstrumentEventsData = {
  readonly dividends: globalThis.ReadonlyArray<InstrumentDividendEvent>;
  readonly earnings: globalThis.ReadonlyArray<InstrumentEarnings>;
  readonly instrument_id: string;
  readonly ipos: globalThis.ReadonlyArray<InstrumentIpoEvent>;
  readonly reporting_currency?: string | null;
  readonly splits: globalThis.ReadonlyArray<InstrumentSplitEvent>;
} & { readonly [x: string]: Schema.Json };

export const InstrumentEventsData = Schema.StructWithRest(
  Schema.Struct({
    dividends: Schema.Array(InstrumentDividendEvent).annotate({
      description: "Dividend distribution events",
    }),
    earnings: Schema.Array(InstrumentEarnings).annotate({
      description: "Earnings announcement events",
    }),
    instrument_id: Schema.String.annotate({
      description: "Instrument identifier",
      format: "uuid",
    }),
    ipos: Schema.Array(InstrumentIpoEvent).annotate({
      description: "IPO events",
    }),
    reporting_currency: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The currency used for reporting financial data\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    splits: Schema.Array(InstrumentSplitEvent).annotate({
      description: "Stock split events",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Grouped instrument events by type",
  examples: [
    {
      dividends: [
        {
          adjusted_dividend_amount: "0.25",
          declaration_date: "2024-10-31",
          dividend_amount: "0.25",
          dividend_yield: "0.44",
          ex_date: "2024-11-08",
          frequency: "Quarterly",
          payment_date: "2024-11-14",
          record_date: "2024-11-11",
        },
      ],
      earnings: [
        {
          date: "2024-10-31",
          eps_actual: "1.64",
          eps_estimate: "1.60",
          eps_surprise_percent: "2.5",
          revenue_actual: "94930000000",
          revenue_estimate: "94500000000",
          revenue_surprise_percent: "0.45",
          transcript_available: true,
        },
      ],
      instrument_id: "a1a2a3a4-b1b2-c1c2-d1d2-d3d4d5d6d7d8",
      ipos: [],
      splits: [
        {
          date: "2020-08-31",
          denominator: "1",
          numerator: "4",
          split_type: "stock-split",
        },
      ],
    },
  ],
  identifier: "InstrumentEventsData",
});

export type InstrumentFundamentals = {
  readonly average_volume?: number | null;
  readonly beta?: string | null;
  readonly description?: string | null;
  readonly dividend_yield?: string | null;
  readonly earnings_per_share?: string | null;
  readonly fifty_two_week_high?: string | null;
  readonly fifty_two_week_low?: string | null;
  readonly industry?: string | null;
  readonly list_date?: string | null;
  readonly logo_url?: string | null;
  readonly market_cap?: string | null;
  readonly previous_close?: string | null;
  readonly price_to_earnings?: string | null;
  readonly reporting_currency?: string | null;
  readonly sector?: string | null;
} & { readonly [x: string]: Schema.Json };

export const InstrumentFundamentals = Schema.StructWithRest(
  Schema.Struct({
    average_volume: Schema.optionalKey(
      Schema.Union([Schema.Int, Schema.Null]).annotate({
        description:
          "The average daily trading volume over the past 30 days\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: [76000000],
        format: "int64",
      }),
    ),
    beta: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The beta value, measuring the instrument's volatility relative to the overall market\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["1.20"],
      }),
    ),
    description: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "A detailed description of the instrument or company\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: [
          "Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide.",
        ],
      }),
    ),
    dividend_yield: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The trailing twelve months (TTM) dividend yield\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["0.005"],
      }),
    ),
    earnings_per_share: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The trailing twelve months (TTM) earnings per share\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["5.61"],
      }),
    ),
    fifty_two_week_high: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The highest price over the last 52 weeks\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["230.00"],
      }),
    ),
    fifty_two_week_low: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The lowest price over the last 52 weeks\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["165.00"],
      }),
    ),
    industry: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The specific industry of the instrument's issuer\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["Consumer Electronics"],
      }),
    ),
    list_date: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The date the instrument was first listed\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["1980-12-12"],
        format: "date",
      }),
    ),
    logo_url: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "URL to a representative logo image for the instrument or issuer\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["https://example.com/logos/aapl.png"],
      }),
    ),
    market_cap: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The total market capitalization\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["2800000000000"],
      }),
    ),
    previous_close: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The closing price from the previous trading day\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["210.87"],
      }),
    ),
    price_to_earnings: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The price-to-earnings (P/E) ratio for the trailing twelve months (TTM)\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["30.5"],
      }),
    ),
    reporting_currency: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The currency used for reporting financial data\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["USD"],
      }),
    ),
    sector: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The business sector of the instrument's issuer\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        examples: ["Technology"],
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
    "Supplemental fundamentals and company profile data for an instrument.",
  examples: [
    {
      average_volume: 76000000,
      beta: "1.20",
      description:
        "Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide.",
      dividend_yield: "0.005",
      earnings_per_share: "5.61",
      fifty_two_week_high: "230.00",
      fifty_two_week_low: "165.00",
      industry: "Consumer Electronics",
      list_date: "1980-12-12",
      logo_url: "https://example.com/logos/aapl.png",
      market_cap: "2800000000000",
      previous_close: "210.87",
      price_to_earnings: "30.5",
      sector: "Technology",
    },
  ],
  identifier: "InstrumentFundamentals",
});

export type InstrumentIncomeStatement = {
  readonly accepted_date: string;
  readonly bottom_line_net_income?: string | null;
  readonly cost_and_expenses?: string | null;
  readonly cost_of_revenue?: string | null;
  readonly depreciation_and_amortization?: string | null;
  readonly ebit?: string | null;
  readonly ebitda?: string | null;
  readonly eps?: string | null;
  readonly eps_diluted?: string | null;
  readonly filing_date: string;
  readonly general_and_administrative_expenses?: string | null;
  readonly gross_profit?: string | null;
  readonly income_before_tax?: string | null;
  readonly income_tax_expense?: string | null;
  readonly interest_expense?: string | null;
  readonly interest_income?: string | null;
  readonly net_income?: string | null;
  readonly net_income_deductions?: string | null;
  readonly net_income_from_continuing_operations?: string | null;
  readonly net_income_from_discontinued_operations?: string | null;
  readonly net_interest_income?: string | null;
  readonly non_operating_income_excluding_interest?: string | null;
  readonly operating_expenses?: string | null;
  readonly operating_income?: string | null;
  readonly other_adjustments_to_net_income?: string | null;
  readonly other_expenses?: string | null;
  readonly period: string;
  readonly period_type: FiscalPeriodType;
  readonly reported_currency: string;
  readonly research_and_development_expenses?: string | null;
  readonly revenue?: string | null;
  readonly selling_and_marketing_expenses?: string | null;
  readonly selling_general_and_administrative_expenses?: string | null;
  readonly total_other_income_expenses_net?: string | null;
  readonly weighted_average_shs_out?: string | null;
  readonly weighted_average_shs_out_dil?: string | null;
  readonly year: number;
} & { readonly [x: string]: Schema.Json };

export const InstrumentIncomeStatement = Schema.StructWithRest(
  Schema.Struct({
    accepted_date: Schema.String.annotate({
      description: "The date and time when the filing was accepted by the SEC",
      examples: ["2025-05-02T14:30:00Z"],
      format: "date-time",
    }),
    bottom_line_net_income: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Bottom line net income after all adjustments",
        examples: ["22200000000"],
      }),
    ),
    cost_and_expenses: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Total costs and expenses",
        examples: ["68380000000"],
      }),
    ),
    cost_of_revenue: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Direct costs attributable to producing goods sold",
        examples: ["52080000000"],
      }),
    ),
    depreciation_and_amortization: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Depreciation and amortization expenses",
        examples: ["2800000000"],
      }),
    ),
    ebit: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Earnings before interest and taxes",
        examples: ["26550000000"],
      }),
    ),
    ebitda: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Earnings before interest, taxes, depreciation, and amortization",
        examples: ["29350000000"],
      }),
    ),
    eps: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Basic earnings per share",
        examples: ["1.40"],
      }),
    ),
    eps_diluted: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Diluted earnings per share",
        examples: ["1.38"],
      }),
    ),
    filing_date: Schema.String.annotate({
      description: "The date the financial statement was filed",
      examples: ["2025-05-01"],
      format: "date",
    }),
    general_and_administrative_expenses: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "General administrative overhead expenses",
        examples: ["2500000000"],
      }),
    ),
    gross_profit: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Revenue minus cost of revenue",
        examples: ["42850000000"],
      }),
    ),
    income_before_tax: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Income before income tax expense",
        examples: ["26400000000"],
      }),
    ),
    income_tax_expense: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Income tax expense for the period",
        examples: ["4200000000"],
      }),
    ),
    interest_expense: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Interest paid on debt",
        examples: ["1450000000"],
      }),
    ),
    interest_income: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Interest earned on investments and cash",
        examples: ["1200000000"],
      }),
    ),
    net_income: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Total net income for the period",
        examples: ["22200000000"],
      }),
    ),
    net_income_deductions: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Deductions from net income",
      }),
    ),
    net_income_from_continuing_operations: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Net income from continuing operations",
        examples: ["22200000000"],
      }),
    ),
    net_income_from_discontinued_operations: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Net income from discontinued operations",
      }),
    ),
    net_interest_income: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Net interest income (interest income minus interest expense)",
        examples: ["-250000000"],
      }),
    ),
    non_operating_income_excluding_interest: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Non-operating income excluding interest",
        examples: ["100000000"],
      }),
    ),
    operating_expenses: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Total operating expenses",
        examples: ["16300000000"],
      }),
    ),
    operating_income: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Income from core business operations",
        examples: ["26550000000"],
      }),
    ),
    other_adjustments_to_net_income: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Other adjustments to net income",
      }),
    ),
    other_expenses: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Other miscellaneous expenses",
        examples: ["0"],
      }),
    ),
    period: Schema.String.annotate({
      description:
        'The fiscal period identifier (e.g., "Q1", "Q2", "Q3", "Q4")',
      examples: ["Q1"],
    }),
    period_type: Schema.suspend(
      (): Schema.Codec<FiscalPeriodType> => FiscalPeriodType,
    ).annotate({ description: "The type of fiscal period" }),
    reported_currency: Schema.String.annotate({
      description: "The currency in which the statement is reported (ISO 4217)",
      examples: ["USD"],
    }),
    research_and_development_expenses: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Expenditure on research and development activities",
        examples: ["7700000000"],
      }),
    ),
    revenue: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Total revenue from sales of goods and services",
        examples: ["94930000000"],
      }),
    ),
    selling_and_marketing_expenses: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Expenditure on marketing and sales activities",
        examples: ["6100000000"],
      }),
    ),
    selling_general_and_administrative_expenses: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Combined selling, general, and administrative expenses",
        examples: ["8600000000"],
      }),
    ),
    total_other_income_expenses_net: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Net of other income and expenses",
        examples: ["-150000000"],
      }),
    ),
    weighted_average_shs_out: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Weighted average shares outstanding (basic)",
        examples: ["15800000000"],
      }),
    ),
    weighted_average_shs_out_dil: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Weighted average shares outstanding (diluted)",
        examples: ["16000000000"],
      }),
    ),
    year: Schema.Number.annotate({
      description: "The fiscal year of the statement",
      examples: [2025],
      format: "int32",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "A quarterly income statement for an instrument.",
  examples: [
    {
      accepted_date: "2025-05-02T14:30:00Z",
      bottom_line_net_income: "22200000000",
      cost_and_expenses: "68380000000",
      cost_of_revenue: "52080000000",
      depreciation_and_amortization: "2800000000",
      ebit: "26550000000",
      ebitda: "29350000000",
      eps: "1.40",
      eps_diluted: "1.38",
      filing_date: "2025-05-01",
      general_and_administrative_expenses: "2500000000",
      gross_profit: "42850000000",
      income_before_tax: "26400000000",
      income_tax_expense: "4200000000",
      interest_expense: "1450000000",
      interest_income: "1200000000",
      net_income: "22200000000",
      net_income_deductions: null,
      net_income_from_continuing_operations: "22200000000",
      net_income_from_discontinued_operations: null,
      net_interest_income: "-250000000",
      non_operating_income_excluding_interest: "100000000",
      operating_expenses: "16300000000",
      operating_income: "26550000000",
      other_adjustments_to_net_income: null,
      other_expenses: "0",
      period: "Q1",
      period_type: "QUARTERLY",
      reported_currency: "USD",
      research_and_development_expenses: "7700000000",
      revenue: "94930000000",
      selling_and_marketing_expenses: "6100000000",
      selling_general_and_administrative_expenses: "8600000000",
      total_other_income_expenses_net: "-150000000",
      weighted_average_shs_out: "15800000000",
      weighted_average_shs_out_dil: "16000000000",
      year: 2025,
    },
  ],
  identifier: "InstrumentIncomeStatement",
});

export type InstrumentIncomeStatementList =
  globalThis.ReadonlyArray<InstrumentIncomeStatement>;

export const InstrumentIncomeStatementList = Schema.Array(
  InstrumentIncomeStatement,
).annotate({ identifier: "InstrumentIncomeStatementList" });

export type LocateRate = {
  readonly as_of?: string | null;
  readonly instrument_id: string;
  readonly rate: string;
} & { readonly [x: string]: Schema.Json };

export const LocateRate = Schema.StructWithRest(
  Schema.Struct({
    as_of: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "When the rate was requested from the locates venue.",
        format: "date-time",
      }),
    ),
    instrument_id: Schema.String.annotate({
      description: "Instrument id the rate applies to.",
      format: "uuid",
    }),
    rate: Schema.String.annotate({
      description:
        "Annualized borrow rate as a signed decimal (e.g. 0.037012 for 3.7012%). A positive rate is\na credit to the account that holds the short position; a negative rate is a charge.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "A locate borrow rate for an instrument.",
  examples: [
    {
      as_of: "2026-09-10T14:33:07.107683Z",
      instrument_id: "528ec5c3-cdbf-447c-b995-ec6c83cfbc02",
      rate: "0.037012",
    },
  ],
  identifier: "LocateRate",
});

export type LocateRateResult = {
  readonly error?: null | ApiErrorDetail;
  readonly instrument: InstrumentIdOrSymbol;
  readonly rate?: null | LocateRate;
} & { readonly [x: string]: Schema.Json };

export const LocateRateResult = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
          ).annotate({
            description:
              "Why no rate is present — a `404` when the instrument is unknown or has\nno cached rate. Omitted when `rate` is present.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    instrument: Schema.suspend(
      (): Schema.Codec<InstrumentIdOrSymbol> => InstrumentIdOrSymbol,
    ).annotate({
      description:
        "The instrument id (UUID) or symbol, echoed exactly as requested, so each\nresult maps back to its request.",
    }),
    rate: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend((): Schema.Codec<LocateRate> => LocateRate).annotate({
            description:
              "The cached borrow rate. Present when a rate was found; omitted when\n`error` is present.",
          }),
        ],
        { mode: "oneOf" },
      ),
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
    "A requested instrument with either its cached borrow rate or an error.",
  examples: [
    {
      instrument: "AAPL",
      rate: {
        as_of: "2026-09-10T14:33:07.107683Z",
        instrument_id: "528ec5c3-cdbf-447c-b995-ec6c83cfbc02",
        rate: "0.037012",
      },
    },
  ],
  identifier: "LocateRateResult",
});

export type LocateRateResultList = globalThis.ReadonlyArray<LocateRateResult>;

export const LocateRateResultList = Schema.Array(LocateRateResult).annotate({
  identifier: "LocateRateResultList",
});

export type DailySummary = {
  readonly high?: string | null;
  readonly instrument_id: string;
  readonly low?: string | null;
  readonly not_applicable?: boolean;
  readonly open?: string | null;
  readonly open_interest?: number | null;
  readonly symbol?: string | null;
  readonly trade_date?: string | null;
  readonly volume?: number | null;
} & { readonly [x: string]: Schema.Json };

export const DailySummary = Schema.StructWithRest(
  Schema.Struct({
    high: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Session high.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    instrument_id: Schema.String.annotate({
      description:
        "Unique instrument identifier. Always populated; echoes the request ID.",
      format: "uuid",
    }),
    low: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Session low.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    not_applicable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "`true` when the instrument type has no daily summary by definition (e.g. an\nindex). Distinguishes an intentional N/A from OHLV that is merely not loaded\nyet. `false` for instruments that can have a summary.",
      }),
    ),
    open: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Opening price for the session. For US equities, this is the listing\nexchange's official opening print. It is absent after the session's\nfirst trade until that print arrives.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    open_interest: Schema.optionalKey(
      Schema.Union([Schema.Int, Schema.Null]).annotate({
        description:
          "Open interest (outstanding contracts). Populated for options only;\n`None` for equities and indices.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        format: "int64",
      }),
    ),
    symbol: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Display symbol for the security. `None` for unresolvable IDs.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    trade_date: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Session date the OHLV represents, US/Eastern.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        format: "date",
      }),
    ),
    volume: Schema.optionalKey(
      Schema.Union([Schema.Int, Schema.Null]).annotate({
        description:
          "Session cumulative trading volume.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        format: "int64",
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
    "Daily aggregate (OHLV) summary for a single instrument.\n\nReturned by `GET /market-data/daily-summary`. Every field except\n`instrument_id` and `not_applicable` is `Option`:\n- Unresolvable `instrument_id` → all other fields `None` (including `symbol`).\n- Resolvable `instrument_id` with no realtime cache entry → `symbol`\n  populated, OHLV/`trade_date`/`open_interest` `None`.\n- `trade_date` is the session of the newest of the open, high and low\n  values (today during trading hours, the last trading date during\n  weekends/holidays, the prior session before the session's first trade).\n- `open_interest` is populated for options only; `None` for equities and\n  indices.\n- `not_applicable` is a non-optional `bool`, always serialized: `true` for\n  instrument types with no daily summary by definition (e.g. an index, whose\n  OHLV/`trade_date` are `None`), `false` otherwise.",
  examples: [
    {
      high: "215.20",
      instrument_id: "a1a2a3a4-b1b2-c1c2-d1d2-d3d4d5d6d7d8",
      low: "210.10",
      not_applicable: false,
      open: "211.00",
      symbol: "AAPL",
      trade_date: "2026-04-23",
      volume: 88000000,
    },
  ],
  identifier: "DailySummary",
});

export type DailySummaryList = globalThis.ReadonlyArray<DailySummary>;

export const DailySummaryList = Schema.Array(DailySummary).annotate({
  identifier: "DailySummaryList",
});

export type SnapshotGreeks = {
  readonly delta: string;
  readonly gamma: string;
  readonly iv: string;
  readonly rho: string;
  readonly theo_price: string;
  readonly theta: string;
  readonly timestamp: string;
  readonly vega: string;
} & { readonly [x: string]: Schema.Json };

export const SnapshotGreeks = Schema.StructWithRest(
  Schema.Struct({
    delta: Schema.String.annotate({
      description: "Delta: ∂V/∂S, range \\[-1, 1\\].",
    }),
    gamma: Schema.String.annotate({ description: "Gamma: ∂²V/∂S²." }),
    iv: Schema.String.annotate({
      description:
        "Implied volatility. Temporarily withheld: always `0`. Do not use this\nvalue; it is not a market implied volatility.",
    }),
    rho: Schema.String.annotate({ description: "Rho per 1.0 rate point." }),
    theo_price: Schema.String.annotate({
      description: "Theoretical option price in USD per share.",
    }),
    theta: Schema.String.annotate({ description: "Theta per trading day." }),
    timestamp: Schema.String.annotate({
      description: "Timestamp when the Greeks were calculated.",
      format: "date-time",
    }),
    vega: Schema.String.annotate({ description: "Vega per 1.0 vol point." }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Theoretical price and Greeks for an options snapshot. All values are\n**per share**; no contract multiplier is applied.",
  identifier: "SnapshotGreeks",
});

export type SnapshotQuote = {
  readonly ask?: string | null;
  readonly ask_size?: number | null;
  readonly ask_timestamp?: string | null;
  readonly ask_venue?: string | null;
  readonly bid?: string | null;
  readonly bid_size?: number | null;
  readonly bid_timestamp?: string | null;
  readonly bid_venue?: string | null;
  readonly midpoint?: string | null;
} & { readonly [x: string]: Schema.Json };

export const SnapshotQuote = Schema.StructWithRest(
  Schema.Struct({
    ask: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Current best ask. Absent when no ask is available (one-sided quote).\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    ask_size: Schema.optionalKey(
      Schema.Union([
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
        Schema.Null,
      ]).annotate({
        description:
          "Size at the best ask, in shares.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        format: "int32",
      }),
    ),
    ask_timestamp: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Exchange timestamp of the best ask. Absent when the ask side carries\nno timestamp.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        format: "date-time",
      }),
    ),
    ask_venue: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "ISO 10383 Market Identifier Code (MIC) of the venue currently holding\nthe national best offer (NBBO). Absent when the ask side carries no\nvenue.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    bid: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Current best bid. Absent when no bid is available (one-sided quote).\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    bid_size: Schema.optionalKey(
      Schema.Union([
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
        Schema.Null,
      ]).annotate({
        description:
          "Size at the best bid, in shares.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        format: "int32",
      }),
    ),
    bid_timestamp: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Exchange timestamp of the best bid. Absent when the bid side carries\nno timestamp.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        format: "date-time",
      }),
    ),
    bid_venue: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "ISO 10383 Market Identifier Code (MIC) of the venue currently holding\nthe national best bid (NBBO). Absent when the bid side carries no\nvenue.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    midpoint: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Midpoint of bid and ask. Absent when either side is missing.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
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
  description: "L1 quote fields for a market data snapshot.",
  identifier: "SnapshotQuote",
});

export type SnapshotLastTrade = {
  readonly price: string;
  readonly size: number;
  readonly timestamp?: string | null;
  readonly venue?: string | null;
} & { readonly [x: string]: Schema.Json };

export const SnapshotLastTrade = Schema.StructWithRest(
  Schema.Struct({
    price: Schema.String.annotate({
      description:
        "Most recent last-sale eligible trade price. For index instruments, the\ncurrent index level.",
    }),
    size: Schema.Number.annotate({
      description:
        "Share quantity of the most recent last-sale eligible trade. Always `0`\nfor index instruments, whose level is computed rather than traded.",
      format: "int32",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    timestamp: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Exchange timestamp of the most recent last-sale eligible trade. For\nindex instruments, the time the index level was computed. Absent when\nthe trade carries no timestamp.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        format: "date-time",
      }),
    ),
    venue: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "ISO 10383 Market Identifier Code (MIC) of the venue where the most\nrecent last-sale eligible trade took place. Absent when the trade\ncarries no venue; index levels are computed rather than traded and\nhave no venue.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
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
    "Last-trade fields for a market data snapshot.\n\nFor index instruments this carries the current index *level* — a computed\nvalue, not a trade: `price` is the level and `size` is always `0` (no\ncontract changes hands).",
  identifier: "SnapshotLastTrade",
});

export type SnapshotSession = {
  readonly change?: string | null;
  readonly change_percent?: string | null;
  readonly cumulative_volume?: number | null;
  readonly high?: string | null;
  readonly low?: string | null;
  readonly ohlv_applicable: boolean;
  readonly ohlv_date?: string | null;
  readonly open?: string | null;
  readonly previous_close?: string | null;
  readonly previous_close_unadjusted?: string | null;
} & { readonly [x: string]: Schema.Json };

export const SnapshotSession = Schema.StructWithRest(
  Schema.Struct({
    change: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Absolute change from previous close to the most recent\nlast-sale-eligible trade. Absent when either side of the computation\nis unavailable.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    change_percent: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Percent change from previous close to the most recent\nlast-sale-eligible trade. Absent under the same conditions as\n`change`.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    cumulative_volume: Schema.optionalKey(
      Schema.Union([
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
        Schema.Null,
      ]).annotate({
        description:
          "Cumulative traded volume for the current session, in shares for\nequities or contracts for options. Always reflects the current\nsession, even when `ohlv_date` trails it. Absent when\n`ohlv_applicable` is `false`, or when no trade is available.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        format: "int64",
      }),
    ),
    high: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Session high.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    low: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Session low.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    ohlv_applicable: Schema.Boolean.annotate({
      description:
        "`false` only for instrument types with no OHLV by definition (e.g. an\nindex instrument, whose price is a computed level rather than a\ntraded security) -- `open`/`high`/`low`/`ohlv_date`/`cumulative_volume`\nare then always absent. `true` otherwise, even when those fields\nsimply haven't loaded yet. Always serialized.",
    }),
    ohlv_date: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Session date of the newest of the open, high and low values,\nUS/Eastern. Before the session's first trade, it is the prior\nsession's date.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        format: "date",
      }),
    ),
    open: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Session opening price. For US equities, this is the listing\nexchange's official opening print. It is absent after the session's\nfirst trade until that print arrives. Before the session's first\ntrade, it is the prior session's open. Absent when `ohlv_applicable`\nis `false`, or when the bar has not loaded yet.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    previous_close: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Previous session close price. Corporate-action-adjusted (stock dividends,\ncash dividends, and forward/reverse splits) when an adjustment exists for\nthe close date; the raw close otherwise. An adjustment can carry the\nprice beyond 2 decimal places. Absent when no previous close is on\nrecord (e.g. an instrument's first session).\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    previous_close_unadjusted: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Unadjusted (raw) previous session close. Present only when a\ncorporate-action adjustment exists for the previous close date; when no\nadjustment exists, `previous_close` is the raw close and this field is\nomitted.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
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
    "Session-level pricing and OHLV metrics for a market data snapshot. Always\npresent on the snapshot row; every field here is independently nullable\nexcept `ohlv_applicable`.",
  identifier: "SnapshotSession",
});

export type MarketDataSnapshot = {
  readonly cumulative_volume?: number | null;
  readonly greeks?: null | SnapshotGreeks;
  readonly indicative_price?: string | null;
  readonly instrument_id: string;
  readonly last_quote?: null | SnapshotQuote;
  readonly last_trade?: null | SnapshotLastTrade;
  readonly name?: string | null;
  readonly open_interest?: number | null;
  readonly session: SnapshotSession;
  readonly short_sale_restricted: boolean | null;
  readonly symbol: string;
} & { readonly [x: string]: Schema.Json };

export const MarketDataSnapshot = Schema.StructWithRest(
  Schema.Struct({
    cumulative_volume: Schema.optionalKey(
      Schema.Union([
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
        Schema.Null,
      ]).annotate({
        description:
          "Cumulative traded volume reported on the most recent trade, in shares for\nequities or contracts for options. Reflects the current session, except\nfor instruments that report their total traded over their life. Absent\nwhen no trade is available.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        format: "int64",
      }),
    ),
    greeks: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<SnapshotGreeks> => SnapshotGreeks,
          ).annotate({
            description:
              "Theoretical price and Greeks for option instruments. `None` for\nequities, and for options whose Greeks have not yet been observed\nWhen a null/undefined value is observed, it indicates that there is no available data.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    indicative_price: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Indicative price for a new issue, in USD. Present only while\nthe instrument is a new issue with no quote, trade or previous close.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    instrument_id: Schema.String.annotate({
      description: "Unique instrument identifier.",
    }),
    last_quote: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<SnapshotQuote> => SnapshotQuote,
          ).annotate({
            description:
              "Most recent quote if available.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    last_trade: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<SnapshotLastTrade> => SnapshotLastTrade,
          ).annotate({
            description:
              "Most recent last-sale-eligible trade if available. Omitted when the\nmost recent known print is ineligible (e.g. an odd lot or an\nout-of-sequence report) rather than showing that print's price.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    name: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Security name if available.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    open_interest: Schema.optionalKey(
      Schema.Union([
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
        Schema.Null,
      ]).annotate({
        description:
          "Open interest (outstanding contracts) as of the most recent OPRA\nRefresh. Populated for options only; absent for equities and indices.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        format: "int64",
      }),
    ),
    session: Schema.suspend(
      (): Schema.Codec<SnapshotSession> => SnapshotSession,
    ).annotate({
      description:
        "Session-level pricing and OHLV metrics. Always present; each inner\nfield is independently nullable.",
    }),
    short_sale_restricted: Schema.Union([Schema.Boolean, Schema.Null]).annotate(
      {
        description:
          "Whether the SEC Rule 201 short-sale price test is currently restricting\nshort sales in this security, from the trading-status feed.\n\n`true` restricts non-exempt short sales at or below the national best\nbid. `null` means we have no answer, either because no trading status\nhas been seen for this security yet or because Rule 201 does not cover\nthis security type. A `null` is not a statement that short selling is\nunrestricted, and must not be treated as clear to short.\n\nThis is the current market condition, not a statement about whether\nClear Street will reject your order. It is also distinct from\n`is_short_prohibited` on the instrument endpoints, which is a standing\nproperty of the security rather than a live circuit breaker.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      },
    ),
    symbol: Schema.String.annotate({
      description: "Display symbol for the security.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Market data snapshot for a single security.",
  examples: [
    {
      cumulative_volume: 12345678,
      instrument_id: "a1a2a3a4-b1b2-c1c2-d1d2-d3d4d5d6d7d8",
      last_quote: {
        ask: "210.14",
        ask_size: 200,
        ask_timestamp: "2026-08-11T14:30:01.987654321Z",
        ask_venue: "XNAS",
        bid: "210.10",
        bid_size: 300,
        bid_timestamp: "2026-08-11T14:30:00.123456789Z",
        bid_venue: "XNAS",
        midpoint: "210.12",
      },
      last_trade: {
        price: "210.12",
        size: 100,
        timestamp: "2026-08-11T14:30:02.123456789Z",
        venue: "XNAS",
      },
      name: "Apple Inc.",
      open_interest: 4520,
      session: {
        change: "4.68",
        change_percent: "2.2780",
        cumulative_volume: 12345678,
        high: "211.30",
        low: "207.55",
        ohlv_applicable: true,
        ohlv_date: "2026-08-11",
        open: "208.00",
        previous_close: "205.44",
        previous_close_unadjusted: "208.30",
      },
      short_sale_restricted: false,
      symbol: "AAPL",
    },
  ],
  identifier: "MarketDataSnapshot",
});

export type MarketDataSnapshotList =
  globalThis.ReadonlyArray<MarketDataSnapshot>;

export const MarketDataSnapshotList = Schema.Array(MarketDataSnapshot).annotate(
  { identifier: "MarketDataSnapshotList" },
);

export type NewsInstrument = {
  readonly instrument_id: string;
  readonly name?: string | null;
  readonly symbol?: string | null;
} & { readonly [x: string]: Schema.Json };

export const NewsInstrument = Schema.StructWithRest(
  Schema.Struct({
    instrument_id: Schema.String.annotate({
      description: "Instrument identifier.",
      format: "uuid",
    }),
    name: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Instrument name/description, if available.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    symbol: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Trading symbol, if available.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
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
  description: "Instrument associated with a news item.",
  examples: [
    {
      instrument_id: "f47ac10b-58cc-4372-a567-0e02b2c3d479",
      name: "Apple Inc.",
      symbol: "AAPL",
    },
  ],
  identifier: "NewsInstrument",
});

export type NewsType = "NEWS" | "PRESS_RELEASE";

export const NewsType = Schema.Literals(["NEWS", "PRESS_RELEASE"]).annotate({
  description: "News item classification.",
  identifier: "NewsType",
});

export type NewsItem = {
  readonly image_url?: string | null;
  readonly instruments: globalThis.ReadonlyArray<NewsInstrument>;
  readonly news_type: NewsType;
  readonly published_at: string;
  readonly publisher: string;
  readonly site?: string | null;
  readonly text?: string | null;
  readonly title: string;
  readonly url: string;
} & { readonly [x: string]: Schema.Json };

export const NewsItem = Schema.StructWithRest(
  Schema.Struct({
    image_url: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "URL of an associated image if provided by the source.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    instruments: Schema.Array(NewsInstrument).annotate({
      description:
        "Instruments associated with this news item. The requested instrument is listed too when the item matched it through another share class or cross-listing of the same issuer.",
    }),
    news_type: Schema.suspend((): Schema.Codec<NewsType> => NewsType).annotate({
      description: "Classification of the item.",
    }),
    published_at: Schema.String.annotate({
      description: "The published date/time of the article in UTC.",
      format: "date-time",
    }),
    publisher: Schema.String.annotate({
      description: "The publisher or newswire source.",
    }),
    site: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The primary domain/site of the publisher.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    text: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The full or excerpted article body.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    title: Schema.String.annotate({
      description: "The headline/title of the article.",
    }),
    url: Schema.String.annotate({
      description: "Canonical URL to the full article.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "A single news item and its associated instruments.",
  identifier: "NewsItem",
});

export type NewsItemList = globalThis.ReadonlyArray<NewsItem>;

export const NewsItemList = Schema.Array(NewsItem).annotate({
  identifier: "NewsItemList",
});

export type EntitlementAgreementKey = "omni_account_data_access";

export const EntitlementAgreementKey = Schema.Literal(
  "omni_account_data_access",
).annotate({
  description: "Stable entitlement agreement family key.",
  identifier: "EntitlementAgreementKey",
});

export type EntitlementCode = "omni.account_data";

export const EntitlementCode = Schema.Literal("omni.account_data").annotate({
  description: "Stable entitlement code granted by an agreement.",
  identifier: "EntitlementCode",
});

export type EntitlementAgreementResource = {
  readonly agreement_id: string;
  readonly agreement_key: EntitlementAgreementKey;
  readonly document_content: string;
  readonly document_sha256: string;
  readonly entitlement_codes: globalThis.ReadonlyArray<EntitlementCode>;
  readonly title: string;
  readonly version: number;
} & { readonly [x: string]: Schema.Json };

export const EntitlementAgreementResource = Schema.StructWithRest(
  Schema.Struct({
    agreement_id: Schema.String,
    agreement_key: EntitlementAgreementKey,
    document_content: Schema.String,
    document_sha256: Schema.String,
    entitlement_codes: Schema.Array(EntitlementCode),
    title: Schema.String,
    version: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "EntitlementAgreementResource" });

export type EntitlementAgreementResourceList =
  globalThis.ReadonlyArray<EntitlementAgreementResource>;

export const EntitlementAgreementResourceList = Schema.Array(
  EntitlementAgreementResource,
).annotate({ identifier: "EntitlementAgreementResourceList" });

export type EntitlementStatusResource = {
  readonly account_id: number;
  readonly enabled: boolean;
  readonly entitlement_code: EntitlementCode;
} & { readonly [x: string]: Schema.Json };

export const EntitlementStatusResource = Schema.StructWithRest(
  Schema.Struct({
    account_id: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
    enabled: Schema.Boolean,
    entitlement_code: EntitlementCode,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Whether an entitlement is enabled for one account. Accounts the user never\nchose for are enabled by default.",
  identifier: "EntitlementStatusResource",
});

export type EntitlementStatusResourceList =
  globalThis.ReadonlyArray<EntitlementStatusResource>;

export const EntitlementStatusResourceList = Schema.Array(
  EntitlementStatusResource,
).annotate({ identifier: "EntitlementStatusResourceList" });

export type EntitlementResource = {
  readonly account_id: number;
  readonly agreement_id: string;
  readonly entitlement_code: EntitlementCode;
  readonly entitlement_id: string;
  readonly granted_at: string;
} & { readonly [x: string]: Schema.Json };

export const EntitlementResource = Schema.StructWithRest(
  Schema.Struct({
    account_id: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
    agreement_id: Schema.String,
    entitlement_code: EntitlementCode,
    entitlement_id: Schema.String,
    granted_at: Schema.String,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "EntitlementResource" });

export type EntitlementResourceList =
  globalThis.ReadonlyArray<EntitlementResource>;

export const EntitlementResourceList = Schema.Array(
  EntitlementResource,
).annotate({ identifier: "EntitlementResourceList" });

export type CreateEntitlementsRequest = {
  readonly account_ids: globalThis.ReadonlyArray<number>;
  readonly agreement_id: string;
  readonly entitlement_codes: globalThis.ReadonlyArray<EntitlementCode>;
} & { readonly [x: string]: Schema.Json };

export const CreateEntitlementsRequest = Schema.StructWithRest(
  Schema.Struct({
    account_ids: Schema.Array(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    agreement_id: Schema.String,
    entitlement_codes: Schema.Array(EntitlementCode),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  examples: [
    {
      account_ids: [100019, 100021],
      agreement_id: "01JZ0000000000000000000000",
      entitlement_codes: ["omni.account_data"],
    },
  ],
  identifier: "CreateEntitlementsRequest",
});

export type OptOutEntitlementsRequest = {
  readonly account_ids: globalThis.ReadonlyArray<number>;
  readonly entitlement_codes: globalThis.ReadonlyArray<EntitlementCode>;
} & { readonly [x: string]: Schema.Json };

export const OptOutEntitlementsRequest = Schema.StructWithRest(
  Schema.Struct({
    account_ids: Schema.Array(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    entitlement_codes: Schema.Array(EntitlementCode),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  examples: [
    { account_ids: [100019, 100021], entitlement_codes: ["omni.account_data"] },
  ],
  identifier: "OptOutEntitlementsRequest",
});

export type DeleteEntitlementResponse = {
  readonly entitlement_id: string;
  readonly revoked: boolean;
} & { readonly [x: string]: Schema.Json };

export const DeleteEntitlementResponse = Schema.StructWithRest(
  Schema.Struct({ entitlement_id: Schema.String, revoked: Schema.Boolean }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "DeleteEntitlementResponse" });

export type PrefillNewOrderRequest = {
  readonly expires_at?: string | null;
  readonly extended_hours?: boolean | null;
  readonly id?: string | null;
  readonly instrument_id?: null | InstrumentIdOrSymbol;
  readonly limit_offset?: string | null;
  readonly limit_price?: string | null;
  readonly order_type: RequestOrderType;
  readonly position_intent?: null | RequestPositionEffect;
  readonly quantity: string;
  readonly side: Side;
  readonly stop_price?: string | null;
  readonly strategy?: null | OrderStrategy;
  readonly symbol?: string | null;
  readonly time_in_force: RequestTimeInForce;
  readonly trailing_offset?: string | null;
  readonly trailing_offset_type?: null | TrailingOffsetType;
  readonly item_id?: string | null;
} & { readonly [x: string]: Schema.Json };

export const PrefillNewOrderRequest = Schema.StructWithRest(
  Schema.Struct({
    expires_at: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The timestamp when the order should expire (UTC). Required when time_in_force is GOOD_TILL_DATE.",
        examples: ["2025-10-15T16:00:00.000000000Z"],
        format: "date-time",
      }),
    ),
    extended_hours: Schema.optionalKey(
      Schema.Union([Schema.Boolean, Schema.Null]).annotate({
        description:
          "Allow trading outside regular trading hours. Some brokers disallow options outside RTH.",
      }),
    ),
    id: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        ),
        Schema.Null,
      ]).annotate({
        description:
          "Optional client-provided unique ID (idempotency). Required to be unique per account.",
        examples: ["my-ref-id-20251001-002"],
      }),
    ),
    instrument_id: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<InstrumentIdOrSymbol> => InstrumentIdOrSymbol,
          ).annotate({
            description:
              "Instrument ID (UUID) or symbol (equity ticker or OSI option symbol). Either `symbol` or `instrument_id` must be provided.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    limit_offset: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Limit offset for trailing stop-limit orders (signed)",
        examples: ["0.50"],
      }),
    ),
    limit_price: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Limit price (required for LIMIT and STOP_LIMIT orders)",
        examples: ["48.00"],
      }),
    ),
    order_type: Schema.suspend(
      (): Schema.Codec<RequestOrderType> => RequestOrderType,
    ).annotate({ description: "Type of order" }),
    position_intent: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<RequestPositionEffect> => RequestPositionEffect,
          ).annotate({
            description:
              "Optional open/close intent for this order. When omitted, the platform\ndetermines the position effect.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    quantity: Schema.String.annotate({
      description:
        "Quantity to trade. For COMMON_STOCK: shares (may be fractional if supported).\nFor OPTION (single-leg): contracts (must be an integer)",
      examples: ["1"],
    }),
    side: Schema.suspend((): Schema.Codec<Side> => Side).annotate({
      description: "Side of the order",
    }),
    stop_price: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Stop price (required for STOP and STOP_LIMIT orders)",
        examples: ["52.00"],
      }),
    ),
    strategy: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<OrderStrategy> => OrderStrategy,
          ).annotate({
            description:
              "Optional execution strategy. One of `SOR`, `VWAP`, `TWAP`, or `DMA`. Defaults\nto `SOR`, the only strategy OTC common-stock orders support. `VWAP` and `TWAP`\nare supported only on `MARKET` and `LIMIT` orders, and `DMA` only on `LIMIT`\norders; all three require `DAY` time-in-force. `VWAP`, `TWAP`, and `DMA` do\nnot support `extended_hours`.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    symbol: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          'Trading symbol. For equities, use the ticker symbol (e.g., "TSLA").\nFor options, use the OSI symbol (e.g., "TSLA  250117C00190000").\nEither `symbol` or `instrument_id` must be provided.',
        examples: ["TSLA"],
      }),
    ),
    time_in_force: Schema.suspend(
      (): Schema.Codec<RequestTimeInForce> => RequestTimeInForce,
    ).annotate({ description: "Time in force" }),
    trailing_offset: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Trailing offset amount (required for trailing orders)",
        examples: ["2.00"],
      }),
    ),
    trailing_offset_type: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<TrailingOffsetType> => TrailingOffsetType,
          ).annotate({
            description: "Trailing offset type (PRICE or PERCENT_BPS)",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    item_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Interaction-tracking identity. Absent on messages created before tracking.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        format: "uuid",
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
  description: "Order fields, flattened to match the order-submission request.",
  examples: [
    {
      order_type: "MARKET",
      quantity: "1",
      side: "BUY",
      symbol: "TSLA",
      time_in_force: "DAY",
    },
  ],
  identifier: "PrefillNewOrderRequest",
});

export type PrefillCancelOrderRequest = {
  readonly account_id: I64;
  readonly order_id: string;
  readonly item_id?: string | null;
} & { readonly [x: string]: Schema.Json };

export const PrefillCancelOrderRequest = Schema.StructWithRest(
  Schema.Struct({
    account_id: Schema.suspend((): Schema.Codec<I64> => I64).annotate({
      description: "Account ID (from path parameter)",
    }),
    order_id: Schema.String.annotate({
      description: "Order ID to cancel (from path parameter)",
    }),
    item_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Interaction-tracking identity. Absent on messages created before tracking.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        format: "uuid",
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
  description: "Cancellation target, flattened for the frontend.",
  identifier: "PrefillCancelOrderRequest",
});

export type PrefillModifyOrderRequest = {
  readonly limit_offset?: string | null;
  readonly limit_price?: string | null;
  readonly quantity?: string | null;
  readonly stop_price?: string | null;
  readonly trailing_offset?: string | null;
  readonly trailing_offset_type?: null | TrailingOffsetType;
  readonly account_id: I64;
  readonly item_id?: string | null;
  readonly order_id: string;
} & { readonly [x: string]: Schema.Json };

export const PrefillModifyOrderRequest = Schema.StructWithRest(
  Schema.Struct({
    limit_offset: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "New limit offset for trailing stop-limit orders (signed)",
        examples: ["0.50"],
      }),
    ),
    limit_price: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "New limit price for the order",
        examples: ["49.00"],
      }),
    ),
    quantity: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "New quantity for the order",
        examples: ["1"],
      }),
    ),
    stop_price: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "New stop price for the order",
        examples: ["52.00"],
      }),
    ),
    trailing_offset: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "New trailing offset for trailing orders",
        examples: ["2.00"],
      }),
    ),
    trailing_offset_type: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<TrailingOffsetType> => TrailingOffsetType,
          ).annotate({
            description: "New trailing offset type (PRICE or BPS)",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    account_id: Schema.suspend((): Schema.Codec<I64> => I64).annotate({
      description: "Account ID that owns the order.",
    }),
    item_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Interaction-tracking identity. Absent on messages created before tracking.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        format: "uuid",
      }),
    ),
    order_id: Schema.String.annotate({ description: "Order ID to modify." }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Fields to replace, flattened to match the replace-order request body.",
  identifier: "PrefillModifyOrderRequest",
});

export type PrefillNewMultilegOrderRequest = {
  readonly id?: string | null;
  readonly legs: globalThis.ReadonlyArray<NewOrderMultilegLegRequest>;
  readonly limit_price?: string | null;
  readonly order_type: RequestOrderType;
  readonly quantity?: string;
  readonly time_in_force: RequestTimeInForce;
  readonly item_id?: string | null;
} & { readonly [x: string]: Schema.Json };

export const PrefillNewMultilegOrderRequest = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        ),
        Schema.Null,
      ]).annotate({
        description:
          "Optional client-provided unique ID (idempotency). Required to be unique per account.",
        examples: ["my-mleg-ref-001"],
      }),
    ),
    legs: Schema.Array(NewOrderMultilegLegRequest)
      .annotate({
        description:
          "Legs that compose the strategy. A strategy has 2 to 4 legs on one underlier\nand must form a supported strategy.",
      })
      .check(
        Schema.isMinLength(2).annotate({
          expected: "a value with a length of at least 2",
        }),
      )
      .check(
        Schema.isMaxLength(4).annotate({
          expected: "a value with a length of at most 4",
        }),
      ),
    limit_price: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Net price per strategy unit. Required for `LIMIT` orders. A positive price is\na debit, a negative price is a credit, and zero is allowed.",
        examples: ["1.25"],
      }),
    ),
    order_type: Schema.suspend(
      (): Schema.Codec<RequestOrderType> => RequestOrderType,
    ).annotate({
      description:
        "Type of order. A multileg order accepts `MARKET` or `LIMIT` only.",
    }),
    quantity: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Number of strategy units to trade. The quantity of each leg is `quantity`\nmultiplied by the leg's `ratio`. Defaults to 1.",
        examples: ["1"],
      }),
    ),
    time_in_force: Schema.suspend(
      (): Schema.Codec<RequestTimeInForce> => RequestTimeInForce,
    ).annotate({
      description:
        "Time in force. `MARKET` orders require `DAY`. `LIMIT` orders accept `DAY`\nor `GOOD_TILL_CANCEL`.",
    }),
    item_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Interaction-tracking identity. Absent on messages created before tracking.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        format: "uuid",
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
  description: "Order fields, flattened to match the order-submission request.",
  identifier: "PrefillNewMultilegOrderRequest",
});

export type PrefillOrderAction =
  | ({
      readonly orders: globalThis.ReadonlyArray<PrefillNewOrderRequest>;
      readonly action_type: "NEW";
    } & { readonly [x: string]: Schema.Json })
  | ({
      readonly orders: globalThis.ReadonlyArray<PrefillCancelOrderRequest>;
      readonly action_type: "CANCEL";
    } & { readonly [x: string]: Schema.Json })
  | ({
      readonly orders: globalThis.ReadonlyArray<PrefillModifyOrderRequest>;
      readonly action_type: "MODIFY";
    } & { readonly [x: string]: Schema.Json })
  | ({
      readonly orders: globalThis.ReadonlyArray<PrefillNewMultilegOrderRequest>;
      readonly action_type: "NEW_MULTILEG";
    } & { readonly [x: string]: Schema.Json });

export const PrefillOrderAction = Schema.Union(
  [
    Schema.StructWithRest(
      Schema.Struct({
        orders: Schema.Array(PrefillNewOrderRequest).annotate({
          description:
            "Orders to prefill using the same shape accepted by the orders API.",
        }),
        action_type: Schema.Literal("NEW"),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      description: "Create one or more new orders.",
      examples: [
        {
          action_type: "NEW",
          orders: [
            {
              limit_price: "150.00",
              order_type: "LIMIT",
              quantity: "100",
              side: "BUY",
              symbol: "AAPL",
              time_in_force: "DAY",
            },
          ],
        },
      ],
      title: "PrefillNewOrderAction",
    }),
    Schema.StructWithRest(
      Schema.Struct({
        orders: Schema.Array(PrefillCancelOrderRequest).annotate({
          description:
            "Orders to cancel using the same identifiers required by the cancel-order API.",
        }),
        action_type: Schema.Literal("CANCEL"),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      description: "Cancel one or more existing orders.",
      examples: [
        {
          action_type: "CANCEL",
          orders: [
            {
              account_id: 100019,
              order_id: "019dfd73-8b49-7d21-8d62-a736fc4199d2",
            },
          ],
        },
      ],
      title: "PrefillCancelOrderAction",
    }),
    Schema.StructWithRest(
      Schema.Struct({
        orders: Schema.Array(PrefillModifyOrderRequest).annotate({
          description:
            "Modification targets and deltas needed to construct replace-order API requests.",
        }),
        action_type: Schema.Literal("MODIFY"),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      description: "Modify one or more existing orders.",
      examples: [
        {
          action_type: "MODIFY",
          orders: [
            {
              account_id: 100019,
              limit_price: "178.00",
              order_id: "019dfd73-8b49-7d21-8d62-a736fc4199d2",
            },
          ],
        },
      ],
      title: "PrefillModifyOrderAction",
    }),
    Schema.StructWithRest(
      Schema.Struct({
        orders: Schema.Array(PrefillNewMultilegOrderRequest).annotate({
          description:
            "Multileg orders to prefill using the same shape accepted by the orders API.",
        }),
        action_type: Schema.Literal("NEW_MULTILEG"),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      description: "Create one or more new multileg strategy orders.",
      title: "PrefillNewMultilegOrderAction",
    }),
  ],
  { mode: "oneOf" },
).annotate({
  description:
    "Action to prefill order details for user confirmation.\n\nThe user must review and authorize the order before submission to the trading API.\nThis action provides parsed order data that can be used to prefill an order ticket UI\nor submitted directly via the orders API after user confirmation.",
  identifier: "PrefillOrderAction",
});

export type OpenChartAction = {
  readonly extras?: { readonly [x: string]: Schema.Json };
  readonly item_id?: string | null;
  readonly symbol: string;
  readonly timeframe?: string | null;
} & { readonly [x: string]: Schema.Json };

export const OpenChartAction = Schema.StructWithRest(
  Schema.Struct({
    extras: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        description:
          "Additional chart configuration (indicators, overlays, etc.)\nWhen a null/undefined value is observed, it indicates it does not apply.",
      }),
    ),
    item_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Interaction-tracking identity. Absent on messages created before tracking.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        format: "uuid",
      }),
    ),
    symbol: Schema.String.annotate({
      description: "Trading symbol to chart",
      examples: ["AAPL"],
    }),
    timeframe: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          'Chart timeframe (e.g., "1D", "1W", "1M", "3M", "1Y", "5Y")\nWhen a null/undefined value is observed, it indicates it does not apply.',
        examples: ["1M"],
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
  description: "Action to open a chart for a symbol.",
  examples: [{ symbol: "AAPL", timeframe: "1M" }],
  identifier: "OpenChartAction",
});

export type FieldLookback =
  | "ONE_DAY"
  | "ONE_WEEK"
  | "ONE_MONTH"
  | "THREE_MONTHS"
  | "SIX_MONTHS"
  | "YEAR_TO_DATE"
  | "ONE_YEAR";

export const FieldLookback = Schema.Literals([
  "ONE_DAY",
  "ONE_WEEK",
  "ONE_MONTH",
  "THREE_MONTHS",
  "SIX_MONTHS",
  "YEAR_TO_DATE",
  "ONE_YEAR",
]).annotate({
  description: "Historical lookback window for price/change fields.",
  identifier: "FieldLookback",
});

export type FieldPeriod = "QUARTER" | "TRAILING_TWELVE_MONTHS" | "ANNUAL";

export const FieldPeriod = Schema.Literals([
  "QUARTER",
  "TRAILING_TWELVE_MONTHS",
  "ANNUAL",
]).annotate({
  description: "Reporting period for financial data fields.",
  identifier: "FieldPeriod",
});

export type FieldType =
  | "DECIMAL"
  | "INTEGER"
  | "STRING"
  | "ANALYST_RATING"
  | "DATE";

export const FieldType = Schema.Literals([
  "DECIMAL",
  "INTEGER",
  "STRING",
  "ANALYST_RATING",
  "DATE",
]).annotate({
  description: "The data type of a screener field value.",
  identifier: "FieldType",
});

export type FieldRef = {
  readonly lookback?: null | FieldLookback;
  readonly name: string;
  readonly period?: null | FieldPeriod;
  readonly value_type?: null | FieldType;
} & { readonly [x: string]: Schema.Json };

export const FieldRef = Schema.StructWithRest(
  Schema.Struct({
    lookback: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<FieldLookback> => FieldLookback,
          ).annotate({ description: "Optional historical lookback window." }),
        ],
        { mode: "oneOf" },
      ),
    ),
    name: Schema.String.annotate({
      description: "The field name.",
      examples: ["market_cap"],
    }),
    period: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend((): Schema.Codec<FieldPeriod> => FieldPeriod).annotate(
            { description: "Optional reporting period (e.g. quarter or TTM)." },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    value_type: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend((): Schema.Codec<FieldType> => FieldType).annotate({
            description:
              "The data type of the field value. Present only in responses.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "A reference to a screener field.",
  examples: [{ name: "market_cap" }],
  identifier: "FieldRef",
});

export type OperatorArg =
  | "LEFT_INCLUSIVE"
  | "RIGHT_INCLUSIVE"
  | "LEFT_EXCLUSIVE"
  | "RIGHT_EXCLUSIVE"
  | "CASE_INSENSITIVE";

export const OperatorArg = Schema.Literals([
  "LEFT_INCLUSIVE",
  "RIGHT_INCLUSIVE",
  "LEFT_EXCLUSIVE",
  "RIGHT_EXCLUSIVE",
  "CASE_INSENSITIVE",
]).annotate({
  description: "Argument that modifies operator behavior.",
  identifier: "OperatorArg",
});

export type FilterOperator =
  | "LESS_THAN"
  | "LESS_OR_EQUAL"
  | "GREATER_THAN"
  | "GREATER_OR_EQUAL"
  | "EQUAL"
  | "BETWEEN"
  | "NOT_BETWEEN"
  | "ONE_OF"
  | "REGEX"
  | "BEGINS_WITH"
  | "ENDS_WITH"
  | "CONTAINS"
  | "IS_NULL"
  | "IS_NOT_NULL";

export const FilterOperator = Schema.Literals([
  "LESS_THAN",
  "LESS_OR_EQUAL",
  "GREATER_THAN",
  "GREATER_OR_EQUAL",
  "EQUAL",
  "BETWEEN",
  "NOT_BETWEEN",
  "ONE_OF",
  "REGEX",
  "BEGINS_WITH",
  "ENDS_WITH",
  "CONTAINS",
  "IS_NULL",
  "IS_NOT_NULL",
]).annotate({
  description:
    "Filter operators supported by the screener.\n\nAbbreviated and lowercase forms are accepted as serde aliases for backward\ncompatibility with earlier API revisions; the canonical wire form is the\nSCREAMING_SNAKE_CASE rendering.",
  identifier: "FilterOperator",
});

export type FilterOpSpec = {
  readonly args?: globalThis.ReadonlyArray<OperatorArg>;
  readonly name: FilterOperator;
} & { readonly [x: string]: Schema.Json };

export const FilterOpSpec = Schema.StructWithRest(
  Schema.Struct({
    args: Schema.optionalKey(
      Schema.Array(OperatorArg).annotate({
        description: "Optional arguments that modify operator behavior.",
      }),
    ),
    name: Schema.suspend(
      (): Schema.Codec<FilterOperator> => FilterOperator,
    ).annotate({ description: "The operator to apply." }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Operator specification with optional behavioral arguments.",
  examples: [{ name: "GREATER_OR_EQUAL" }],
  identifier: "FilterOpSpec",
});

export type ModifierOp = "ADD" | "SUBTRACT";

export const ModifierOp = Schema.Literals(["ADD", "SUBTRACT"]).annotate({
  description: "Modifier operation applied to a variable.",
  identifier: "ModifierOp",
});

export type Modifier = {
  readonly args: globalThis.ReadonlyArray<number | string>;
  readonly name: ModifierOp;
} & { readonly [x: string]: Schema.Json };

export const Modifier = Schema.StructWithRest(
  Schema.Struct({
    args: Schema.Array(
      Schema.Union([Schema.Finite, Schema.String], { mode: "oneOf" }),
    ),
    name: Schema.suspend((): Schema.Codec<ModifierOp> => ModifierOp).annotate({
      description: "The modifier operation.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Arithmetic modifier applied to a variable value.",
  examples: [{ args: [30, "DAY"], name: "SUBTRACT" }],
  identifier: "Modifier",
});

export type Variable = {
  readonly lookback?: null | FieldLookback;
  readonly modifier?: null | Modifier;
  readonly name: string;
  readonly period?: null | FieldPeriod;
} & { readonly [x: string]: Schema.Json };

export const Variable = Schema.StructWithRest(
  Schema.Struct({
    lookback: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<FieldLookback> => FieldLookback,
          ).annotate({ description: "Optional historical lookback window." }),
        ],
        { mode: "oneOf" },
      ),
    ),
    modifier: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend((): Schema.Codec<Modifier> => Modifier).annotate({
            description: "Optional arithmetic modifier.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    name: Schema.String.annotate({
      description: "The variable name.",
      examples: ["today"],
    }),
    period: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend((): Schema.Codec<FieldPeriod> => FieldPeriod).annotate(
            { description: "Optional reporting period." },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "A variable reference (field or built-in like `today`).",
  examples: [
    { modifier: { args: [30, "DAY"], name: "SUBTRACT" }, name: "today" },
  ],
  identifier: "Variable",
});

export type FilterValue = {
  readonly value?: number | string | null;
  readonly variable?: null | Variable;
} & { readonly [x: string]: Schema.Json };

export const FilterValue = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(
      Schema.Union([Schema.Finite, Schema.String, Schema.Null], {
        mode: "oneOf",
      }),
    ),
    variable: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend((): Schema.Codec<Variable> => Variable).annotate({
            description: "A variable reference.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "A filter value: either a literal or a variable reference.",
  examples: [{ value: 1000000000 }],
  identifier: "FilterValue",
});

export type SearchFilter = {
  readonly left: FieldRef;
  readonly op?: null | FilterOpSpec;
  readonly right?: globalThis.ReadonlyArray<FilterValue> | null;
} & { readonly [x: string]: Schema.Json };

export const SearchFilter = Schema.StructWithRest(
  Schema.Struct({
    left: Schema.suspend((): Schema.Codec<FieldRef> => FieldRef).annotate({
      description: "The field to filter on.",
    }),
    op: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<FilterOpSpec> => FilterOpSpec,
          ).annotate({
            description:
              "The operator and optional arguments. Omit together with `right` for an unenabled filter.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    right: Schema.optionalKey(
      Schema.Union([Schema.Array(FilterValue), Schema.Null]).annotate({
        description:
          "The value(s) to compare against. Omit together with `op` for an unenabled filter.",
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
    'A single filter condition.\n\nWhen `op` and `right` are both absent, the filter is "unenabled":\nit persists a `left` field reference without applying any predicate.\nUnenabled filters are skipped during search execution but still\nround-trip through save/load so callers can preserve draft state.',
  examples: [
    {
      left: { name: "market_cap" },
      op: { name: "GREATER_OR_EQUAL" },
      right: [{ value: 1000000000 }],
    },
  ],
  identifier: "SearchFilter",
});

export type SortDirection = "ASC" | "DESC";

export const SortDirection = Schema.Literals(["ASC", "DESC"]).annotate({
  description: "Sort direction for sorted results",
  identifier: "SortDirection",
});

export type SortSpec = {
  readonly direction?: SortDirection;
  readonly field: FieldRef;
} & { readonly [x: string]: Schema.Json };

export const SortSpec = Schema.StructWithRest(
  Schema.Struct({
    direction: Schema.optionalKey(
      Schema.suspend((): Schema.Codec<SortDirection> => SortDirection).annotate(
        { description: "Sort direction (defaults to DESC)." },
      ),
    ),
    field: Schema.suspend((): Schema.Codec<FieldRef> => FieldRef).annotate({
      description: "The field to sort by.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "A sort specification pairing a field with a direction.",
  examples: [{ direction: "DESC", field: { name: "market_cap" } }],
  identifier: "SortSpec",
});

export type OpenScreenerAction = {
  readonly columns?: globalThis.ReadonlyArray<FieldRef> | null;
  readonly filters: globalThis.ReadonlyArray<SearchFilter>;
  readonly item_id?: string | null;
  readonly page_size?: number | null;
  readonly sorts?: globalThis.ReadonlyArray<SortSpec> | null;
} & { readonly [x: string]: Schema.Json };

export const OpenScreenerAction = Schema.StructWithRest(
  Schema.Struct({
    columns: Schema.optionalKey(
      Schema.Union([Schema.Array(FieldRef), Schema.Null]).annotate({
        description:
          "Optional field/column selection for screener results. Absent means the\ndefault column set.\nWhen a null/undefined value is observed, it indicates it does not apply.",
      }),
    ),
    filters: Schema.Array(SearchFilter).annotate({
      description: "Filter criteria for the screener.",
    }),
    item_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Interaction-tracking identity. Absent on messages created before tracking.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        format: "uuid",
      }),
    ),
    page_size: Schema.optionalKey(
      Schema.Union([Schema.Int, Schema.Null]).annotate({
        description:
          "Optional page size.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        format: "int32",
      }),
    ),
    sorts: Schema.optionalKey(
      Schema.Union([Schema.Array(SortSpec), Schema.Null]).annotate({
        description:
          "Optional sort specification. Absent means the screener's default order.\nWhen a null/undefined value is observed, it indicates it does not apply.",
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
    "Action to open a stock screener with filters.\n\n`filters`, `sorts` and `columns` use the same shapes as the\n`POST /saved-screeners` request body, so a client can save the screener\nthe user is looking at by forwarding them unchanged.",
  examples: [
    {
      filters: [
        {
          left: { name: "sector" },
          op: { name: "EQUAL" },
          right: [{ value: "Technology" }],
        },
        {
          left: { name: "market_cap" },
          op: { name: "GREATER_OR_EQUAL" },
          right: [{ value: "10000000000" }],
        },
      ],
      sorts: [{ direction: "DESC", field: { name: "market_cap" } }],
    },
  ],
  identifier: "OpenScreenerAction",
});

export type OpenEntitlementConsentAction = {
  readonly account_ids: globalThis.ReadonlyArray<number>;
  readonly agreement_key: EntitlementAgreementKey;
  readonly entitlement_codes: globalThis.ReadonlyArray<EntitlementCode>;
  readonly item_id?: string | null;
  readonly reason: string;
} & { readonly [x: string]: Schema.Json };

export const OpenEntitlementConsentAction = Schema.StructWithRest(
  Schema.Struct({
    account_ids: Schema.Array(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    agreement_key: EntitlementAgreementKey,
    entitlement_codes: Schema.Array(EntitlementCode),
    item_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Interaction-tracking identity. Absent on messages created before tracking.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        format: "uuid",
      }),
    ),
    reason: Schema.String,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Action to open entitlement consent flow for one or more accounts.",
  examples: [
    {
      account_ids: [100019],
      agreement_key: "omni_account_data_access",
      entitlement_codes: ["omni.account_data"],
      reason:
        "Portfolio analysis requires Omni consent to access account data.",
    },
  ],
  identifier: "OpenEntitlementConsentAction",
});

export type StructuredAction =
  | ({ readonly prefill_order: PrefillOrderAction } & {
      readonly [x: string]: Schema.Json;
    })
  | ({ readonly open_chart: OpenChartAction } & {
      readonly [x: string]: Schema.Json;
    })
  | ({ readonly open_screener: OpenScreenerAction } & {
      readonly [x: string]: Schema.Json;
    })
  | ({ readonly open_entitlement_consent: OpenEntitlementConsentAction } & {
      readonly [x: string]: Schema.Json;
    });

export const StructuredAction = Schema.Union(
  [
    Schema.StructWithRest(
      Schema.Struct({
        prefill_order: Schema.suspend(
          (): Schema.Codec<PrefillOrderAction> => PrefillOrderAction,
        ).annotate({
          description: "Prefill an order ticket for user confirmation",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      title: "PrefillOrder",
      description: "Prefill an order ticket for user confirmation",
    }),
    Schema.StructWithRest(
      Schema.Struct({
        open_chart: Schema.suspend(
          (): Schema.Codec<OpenChartAction> => OpenChartAction,
        ).annotate({ description: "Open a chart for a symbol" }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      title: "OpenChart",
      description: "Open a chart for a symbol",
    }),
    Schema.StructWithRest(
      Schema.Struct({
        open_screener: Schema.suspend(
          (): Schema.Codec<OpenScreenerAction> => OpenScreenerAction,
        ).annotate({ description: "Open a stock screener with filters" }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      title: "OpenScreener",
      description: "Open a stock screener with filters",
    }),
    Schema.StructWithRest(
      Schema.Struct({
        open_entitlement_consent: Schema.suspend(
          (): Schema.Codec<OpenEntitlementConsentAction> =>
            OpenEntitlementConsentAction,
        ).annotate({ description: "Open entitlement consent flow" }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      title: "OpenEntitlementConsent",
      description: "Open entitlement consent flow",
    }),
  ],
  { mode: "oneOf" },
).annotate({
  description:
    "Structured actions that Omni AI can return to clients.\n\nThese actions provide machine-readable instructions for the client to execute,\nsuch as prefilling an order ticket, opening a chart, or navigating to a route.",
  identifier: "StructuredAction",
});

export type PromptButtonAction = { readonly prompt: string } & {
  readonly [x: string]: Schema.Json;
};

export const PromptButtonAction = Schema.StructWithRest(
  Schema.Struct({
    prompt: Schema.String.annotate({
      description: "Prompt text to submit as the next user turn.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Prompt-style button behavior.",
  identifier: "PromptButtonAction",
});

export type StructuredActionButtonAction = {
  readonly actionId?: string | null;
} & { readonly [x: string]: Schema.Json };

export const StructuredActionButtonAction = Schema.StructWithRest(
  Schema.Struct({
    actionId: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "UUID of a `structured_action` content part in the same message.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        format: "uuid",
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
  description: "Structured-action button behavior.",
  identifier: "StructuredActionButtonAction",
});

export type ActionButton = {
  readonly buttonId: string;
  readonly itemId?: string | null;
  readonly label: string;
  readonly prompt?: null | PromptButtonAction;
  readonly structuredAction?: null | StructuredActionButtonAction;
} & { readonly [x: string]: Schema.Json };

export const ActionButton = Schema.StructWithRest(
  Schema.Struct({
    buttonId: Schema.String.annotate({
      description: "Stable button identifier within the content part.",
    }),
    itemId: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Interaction-tracking identity. Absent on messages created before tracking.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        format: "uuid",
      }),
    ),
    label: Schema.String.annotate({ description: "User-visible label." }),
    prompt: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<PromptButtonAction> => PromptButtonAction,
          ).annotate({
            description:
              "Follow-up prompt to submit as the next user message.\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    structuredAction: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<StructuredActionButtonAction> =>
              StructuredActionButtonAction,
          ).annotate({
            description:
              "Structured action in the same message to execute on click.\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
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
    "Button metadata shared by chart and suggested-actions payloads.",
  identifier: "ActionButton",
});

export type ChartPoint = { readonly x: string; readonly y: number } & {
  readonly [x: string]: Schema.Json;
};

export const ChartPoint = Schema.StructWithRest(
  Schema.Struct({
    x: Schema.String,
    y: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Single chart coordinate.",
  identifier: "ChartPoint",
});

export type ChartSeries = {
  readonly name: string;
  readonly points?: globalThis.ReadonlyArray<ChartPoint>;
} & { readonly [x: string]: Schema.Json };

export const ChartSeries = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String,
    points: Schema.optionalKey(Schema.Array(ChartPoint)),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Named data series within a chart.",
  identifier: "ChartSeries",
});

export type DataChart = {
  readonly series?: globalThis.ReadonlyArray<ChartSeries>;
} & { readonly [x: string]: Schema.Json };

export const DataChart = Schema.StructWithRest(
  Schema.Struct({ series: Schema.optionalKey(Schema.Array(ChartSeries)) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Chart represented by explicit data series.",
  identifier: "DataChart",
});

export type ChartPayload = {
  readonly actionButtons?: globalThis.ReadonlyArray<ActionButton>;
  readonly chartId: string;
  readonly clicked: boolean;
  readonly dataChart?: null | DataChart;
  readonly itemId?: string | null;
} & { readonly [x: string]: Schema.Json };

export const ChartPayload = Schema.StructWithRest(
  Schema.Struct({
    actionButtons: Schema.optionalKey(
      Schema.Array(ActionButton).annotate({
        description: "Buttons associated with this chart.",
      }),
    ),
    chartId: Schema.String.annotate({
      description: "Stable chart identifier scoped to the content part.",
    }),
    clicked: Schema.Boolean.annotate({
      description: "Whether the current user clicked this chart.",
    }),
    dataChart: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend((): Schema.Codec<DataChart> => DataChart).annotate({
            description:
              "Explicit series-driven chart definition.\nWhen a null/undefined value is observed, it indicates it does not apply.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    itemId: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Interaction-tracking identity. Absent on messages created before tracking.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
        format: "uuid",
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
  description: "Typed chart payload rendered inline in assistant content.",
  identifier: "ChartPayload",
});

export type SuggestedActionsPayload = {
  readonly actionButtons?: globalThis.ReadonlyArray<ActionButton>;
  readonly clickedItemIds?: globalThis.ReadonlyArray<string>;
} & { readonly [x: string]: Schema.Json };

export const SuggestedActionsPayload = Schema.StructWithRest(
  Schema.Struct({
    actionButtons: Schema.optionalKey(
      Schema.Array(ActionButton).annotate({
        description: "Ordered message-level buttons.",
      }),
    ),
    clickedItemIds: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ format: "uuid" })).annotate({
        description: "IDs of buttons clicked by the current user.",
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
    "Suggested follow-up buttons rendered at the end of an assistant message.",
  examples: [
    {
      actionButtons: [
        {
          buttonId: "btn_show_aapl_1y",
          label: "Show AAPL over 1 year",
          prompt: { prompt: "Show AAPL over the last year" },
        },
        {
          buttonId: "btn_compare_aapl_spy",
          label: "Compare AAPL vs SPY",
          prompt: { prompt: "Compare AAPL vs SPY over 1 year" },
        },
      ],
    },
  ],
  identifier: "SuggestedActionsPayload",
});

export type MessageContentPart =
  | ({ readonly text: string; readonly type: "text" } & {
      readonly [x: string]: Schema.Json;
    })
  | ({
      readonly action: StructuredAction;
      readonly action_id: string;
      readonly clicked: boolean;
      readonly clicked_item_ids?: globalThis.ReadonlyArray<string>;
      readonly item_id?: string | null;
      readonly type: "structured_action";
    } & { readonly [x: string]: Schema.Json })
  | ({ readonly payload: ChartPayload; readonly type: "chart" } & {
      readonly [x: string]: Schema.Json;
    })
  | ({
      readonly payload: SuggestedActionsPayload;
      readonly type: "suggested_actions";
    } & { readonly [x: string]: Schema.Json })
  | ({
      readonly payload: { readonly [x: string]: Schema.Json };
      readonly type: "custom";
    } & { readonly [x: string]: Schema.Json });

export const MessageContentPart = Schema.Union(
  [
    Schema.StructWithRest(
      Schema.Struct({ text: Schema.String, type: Schema.Literal("text") }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ description: "Text content part.", title: "ContentPartText" }),
    Schema.StructWithRest(
      Schema.Struct({
        action: StructuredAction,
        action_id: Schema.String.annotate({ format: "uuid" }),
        clicked: Schema.Boolean.annotate({
          description: "Whether the current user clicked this action.",
        }),
        clicked_item_ids: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ format: "uuid" })).annotate({
            description: "IDs of nested items clicked by the current user.",
          }),
        ),
        item_id: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]).annotate({
            description:
              "Interaction-tracking identity. Absent on messages created before tracking.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
            format: "uuid",
          }),
        ),
        type: Schema.Literal("structured_action"),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      description: "Structured action content part.",
      title: "ContentPartStructuredAction",
    }),
    Schema.StructWithRest(
      Schema.Struct({ payload: ChartPayload, type: Schema.Literal("chart") }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      description: "Chart payload content part.",
      title: "ContentPartChart",
    }),
    Schema.StructWithRest(
      Schema.Struct({
        payload: SuggestedActionsPayload,
        type: Schema.Literal("suggested_actions"),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      description: "Suggested actions payload content part.",
      title: "ContentPartSuggestedActions",
    }),
    Schema.StructWithRest(
      Schema.Struct({
        payload: Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
        type: Schema.Literal("custom"),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      description: "Escape-hatch custom payload content part.",
      title: "ContentPartCustom",
    }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "Final immutable content part visible on persisted messages.",
  identifier: "MessageContentPart",
});

export type MessageContent = {
  readonly parts: globalThis.ReadonlyArray<MessageContentPart>;
} & { readonly [x: string]: Schema.Json };

export const MessageContent = Schema.StructWithRest(
  Schema.Struct({ parts: Schema.Array(MessageContentPart) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Finalized immutable message content container. Never includes thinking parts.",
  identifier: "MessageContent",
});

export type ContextItem = {
  readonly captured_at?: string | null;
  readonly data: { readonly [x: string]: Schema.Json };
  readonly kind: string;
  readonly label: string;
} & { readonly [x: string]: Schema.Json };

export const ContextItem = Schema.StructWithRest(
  Schema.Struct({
    captured_at: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Client-reported snapshot time. Omit when unknown.",
        format: "date-time",
      }),
    ),
    data: Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "Relevant widget data, selections, and units. Use strings for exact decimals and large IDs.",
      examples: [{ change_pct: "-2.4", range: "1d", ticker: "NVDA" }],
    }),
    kind: Schema.String.annotate({
      description:
        "Nonblank descriptive kind. New kinds do not require a backend release.",
      examples: ["chart"],
    }).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
    label: Schema.String.annotate({
      description: "Nonblank attachment label for conversation rendering.",
      examples: ["NVDA intraday performance"],
    }).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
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
  description: "A snapshot of the widget the user asks about.",
  identifier: "ContextItem",
});

export type TurnContext = {
  readonly items: globalThis.ReadonlyArray<ContextItem>;
} & { readonly [x: string]: Schema.Json };

export const TurnContext = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.Array(ContextItem)
      .annotate({
        description:
          "One to four snapshots. Each snapshot's data may contain at most 32 levels of nesting.",
      })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(4).annotate({
          expected: "a value with a length of at most 4",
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
    "Client snapshots attached to one instant-chat user message.\n\nContext is separate from visible message text and does not grant account access.\nThe compact JSON representation must not exceed 64 KiB.",
  identifier: "TurnContext",
});

export type ErrorStatus = {
  readonly code: string;
  readonly details?: { readonly [x: string]: Schema.Json } | null;
  readonly message: string;
} & { readonly [x: string]: Schema.Json };

export const ErrorStatus = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.String.annotate({
      description:
        "`FAILED`, or `execution_interrupted` when Omni lost the worker running the\nresponse; partial content is kept; send the message again.",
    }),
    details: Schema.optionalKey(
      Schema.Union([
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
        Schema.Null,
      ]).annotate({
        description:
          "When a null/undefined value is observed, it indicates it does not apply.",
      }),
    ),
    message: Schema.String,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Shared sanitized error payload.",
  identifier: "ErrorStatus",
});

export type MessageOutcome =
  | "completed"
  | "errored"
  | "canceled"
  | "steered"
  | "merged";

export const MessageOutcome = Schema.Literals([
  "completed",
  "errored",
  "canceled",
  "steered",
  "merged",
]).annotate({
  description:
    "Immutable terminal outcome for a finalized assistant message.\n\n`steered`: the message is complete as written; the user sent a newer\nmessage before it finished. `merged`: the message has no content, and a\nlater answer covers its turn. Hide `merged` messages.",
  identifier: "MessageOutcome",
});

export type MessageRole = "USER" | "ASSISTANT";

export const MessageRole = Schema.Literals(["USER", "ASSISTANT"]).annotate({
  description: "Finalized message role in the public contract.",
  identifier: "MessageRole",
});

export type Message = {
  readonly content: MessageContent;
  readonly context?: null | TurnContext;
  readonly created_at: string;
  readonly error?: null | ErrorStatus;
  readonly id: string;
  readonly outcome: MessageOutcome;
  readonly role: MessageRole;
  readonly seq: number;
  readonly thread_id: string;
} & { readonly [x: string]: Schema.Json };

export const Message = Schema.StructWithRest(
  Schema.Struct({
    content: MessageContent,
    context: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend((): Schema.Codec<TurnContext> => TurnContext).annotate(
            {
              description:
                "Immutable snapshots attached to this user message. Omitted when none were supplied.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
            },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    created_at: Schema.String.annotate({ format: "date-time" }),
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend((): Schema.Codec<ErrorStatus> => ErrorStatus).annotate(
            {
              description:
                "When a null/undefined value is observed, it indicates it does not apply.",
            },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    id: Schema.String.annotate({ format: "uuid" }),
    outcome: MessageOutcome,
    role: MessageRole,
    seq: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
    thread_id: Schema.String.annotate({ format: "uuid" }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ description: "Final immutable message.", identifier: "Message" });

export type CreateFeedbackRequest = {
  readonly account_id?: number | null;
  readonly comment?: string;
  readonly metadata?: { readonly [x: string]: Schema.Json } | null;
  readonly score: number;
} & { readonly [x: string]: Schema.Json };

export const CreateFeedbackRequest = Schema.StructWithRest(
  Schema.Struct({
    account_id: Schema.optionalKey(
      Schema.Union([
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
        Schema.Null,
      ]).annotate({
        description:
          "Optional selection. Feedback always uses the thread's linked account.",
        format: "int64",
      }),
    ),
    comment: Schema.optionalKey(
      Schema.String.annotate({ description: "Optional feedback comment" }),
    ),
    metadata: Schema.optionalKey(
      Schema.Union([
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
        Schema.Null,
      ]).annotate({ description: "Optional metadata" }),
    ),
    score: Schema.Number.annotate({
      description: "Feedback score (-1, 0, +1 or 1-5).",
      format: "int32",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "CreateFeedbackRequest" });

export type CreateFeedbackResponse = {
  readonly created_at: string;
  readonly feedback_id?: string | null;
} & { readonly [x: string]: Schema.Json };

export const CreateFeedbackResponse = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.String,
    feedback_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "When a null/undefined value is observed, it indicates that there is no available data.",
        format: "uuid",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "CreateFeedbackResponse" });

export type ResponseContentPart =
  | ({ readonly text: string; readonly type: "text" } & {
      readonly [x: string]: Schema.Json;
    })
  | ({
      readonly thoughts: globalThis.ReadonlyArray<string>;
      readonly type: "thinking";
    } & { readonly [x: string]: Schema.Json })
  | ({
      readonly action: StructuredAction;
      readonly action_id: string;
      readonly clicked: boolean;
      readonly clicked_item_ids?: globalThis.ReadonlyArray<string>;
      readonly item_id?: string | null;
      readonly type: "structured_action";
    } & { readonly [x: string]: Schema.Json })
  | ({ readonly payload: ChartPayload; readonly type: "chart" } & {
      readonly [x: string]: Schema.Json;
    })
  | ({
      readonly payload: SuggestedActionsPayload;
      readonly type: "suggested_actions";
    } & { readonly [x: string]: Schema.Json })
  | ({
      readonly payload: { readonly [x: string]: Schema.Json };
      readonly type: "custom";
    } & { readonly [x: string]: Schema.Json });

export const ResponseContentPart = Schema.Union(
  [
    Schema.StructWithRest(
      Schema.Struct({ text: Schema.String, type: Schema.Literal("text") }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ description: "Text content part.", title: "ContentPartText" }),
    Schema.StructWithRest(
      Schema.Struct({
        thoughts: Schema.Array(Schema.String),
        type: Schema.Literal("thinking"),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      description: "Thinking content part shown on dynamic response polling.",
      title: "ContentPartThinking",
    }),
    Schema.StructWithRest(
      Schema.Struct({
        action: StructuredAction,
        action_id: Schema.String.annotate({ format: "uuid" }),
        clicked: Schema.Boolean.annotate({
          description: "Whether the current user clicked this action.",
        }),
        clicked_item_ids: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ format: "uuid" })).annotate({
            description: "IDs of nested items clicked by the current user.",
          }),
        ),
        item_id: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]).annotate({
            description:
              "Interaction-tracking identity. Absent on messages created before tracking.\nWhen a null/undefined value is observed, it indicates that there is no available data.",
            format: "uuid",
          }),
        ),
        type: Schema.Literal("structured_action"),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      description: "Structured action content part.",
      title: "ContentPartStructuredAction",
    }),
    Schema.StructWithRest(
      Schema.Struct({ payload: ChartPayload, type: Schema.Literal("chart") }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      description: "Chart payload content part.",
      title: "ContentPartChart",
    }),
    Schema.StructWithRest(
      Schema.Struct({
        payload: SuggestedActionsPayload,
        type: Schema.Literal("suggested_actions"),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      description: "Suggested actions payload content part.",
      title: "ContentPartSuggestedActions",
    }),
    Schema.StructWithRest(
      Schema.Struct({
        payload: Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
        type: Schema.Literal("custom"),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      description: "Escape-hatch custom payload content part.",
      title: "ContentPartCustom",
    }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "Dynamic content part visible on a pollable response.",
  identifier: "ResponseContentPart",
});

export type ResponseContent = {
  readonly parts: globalThis.ReadonlyArray<ResponseContentPart>;
} & { readonly [x: string]: Schema.Json };

export const ResponseContent = Schema.StructWithRest(
  Schema.Struct({ parts: Schema.Array(ResponseContentPart) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Dynamic response content container. May include thinking parts.",
  identifier: "ResponseContent",
});

export type ResponseStatus =
  | "queued"
  | "running"
  | "succeeded"
  | "failed"
  | "canceled"
  | "steered"
  | "merged";

export const ResponseStatus = Schema.Literals([
  "queued",
  "running",
  "succeeded",
  "failed",
  "canceled",
  "steered",
  "merged",
]).annotate({
  description:
    "Dynamic lifecycle status for a pollable response.\n\n`succeeded`, `failed`, `canceled`, `steered` and `merged` are terminal.\n`steered`: the response ended as written because the user sent a newer\nmessage, and a later response in the thread continues the work. `merged`:\nthe response ended without text, and a later response answers its message.\nTreat an unknown status as terminal.",
  identifier: "ResponseStatus",
});

export type Response = {
  readonly content?: null | ResponseContent;
  readonly continued_in_response_id?: string | null;
  readonly error?: null | ErrorStatus;
  readonly id: string;
  readonly output_message_id?: string | null;
  readonly output_message_seq?: number | null;
  readonly status: ResponseStatus;
  readonly thread_id: string;
  readonly user_message_id?: string | null;
  readonly user_message_seq?: number | null;
} & { readonly [x: string]: Schema.Json };

export const Response = Schema.StructWithRest(
  Schema.Struct({
    content: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<ResponseContent> => ResponseContent,
          ).annotate({
            description:
              "When a null/undefined value is observed, it indicates that there is no available data.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    continued_in_response_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The response that continues the work of this response. Present only when `status` is\n`steered` or `merged`. Follow it to keep showing the answer. To stop that work, cancel it,\nor cancel this response: the server follows the link.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        format: "uuid",
      }),
    ),
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend((): Schema.Codec<ErrorStatus> => ErrorStatus).annotate(
            {
              description:
                "When a null/undefined value is observed, it indicates it does not apply.",
            },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    id: Schema.String.annotate({ format: "uuid" }),
    output_message_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "When a null/undefined value is observed, it indicates it does not apply.",
        format: "uuid",
      }),
    ),
    output_message_seq: Schema.optionalKey(
      Schema.Union([Schema.Int, Schema.Null]).annotate({
        description:
          "The `seq` the output message has in the thread's message list. Present once the output\nmessage exists. Omitted while the response is `queued`. Use it to place a response that is\nstill in progress among the listed messages.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        format: "int64",
      }),
    ),
    status: ResponseStatus,
    thread_id: Schema.String.annotate({ format: "uuid" }),
    user_message_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The user message this response answers. Omitted when the response presents a background\nresult, such as a subagent's report, and answers no user message; its output message then\nappears in the thread without a preceding request.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        format: "uuid",
      }),
    ),
    user_message_seq: Schema.optionalKey(
      Schema.Union([Schema.Int, Schema.Null]).annotate({
        description:
          "The `seq` the user message has in the thread's message list. Present exactly when\n`user_message_id` is present. Use it to place the sent prompt among the listed messages\nbefore a list refresh includes it.\nWhen a null/undefined value is observed, it indicates it does not apply.",
        format: "int64",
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
  description: "Dynamic pollable response.",
  identifier: "Response",
});

export type CancelResponsePayload = { readonly canceled: boolean } & {
  readonly [x: string]: Schema.Json;
};

export const CancelResponsePayload = Schema.StructWithRest(
  Schema.Struct({ canceled: Schema.Boolean }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "CancelResponsePayload" });

export type Thread = {
  readonly created_at: string;
  readonly id: string;
  readonly title: string;
  readonly updated_at: string;
} & { readonly [x: string]: Schema.Json };

export const Thread = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.String.annotate({ format: "date-time" }),
    id: Schema.String.annotate({ format: "uuid" }),
    title: Schema.String,
    updated_at: Schema.String.annotate({
      description:
        "Time of the last activity: a new message in the thread or a change to the thread.",
      format: "date-time",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ description: "Thread metadata.", identifier: "Thread" });

export type ThreadList = globalThis.ReadonlyArray<Thread>;

export const ThreadList = Schema.Array(Thread).annotate({
  identifier: "ThreadList",
});

export type Capability =
  | "PREFILL_ORDER"
  | "OPEN_CHART"
  | "OPEN_SCREENER"
  | "OPEN_ENTITLEMENT_CONSENT"
  | "PREFILL_MULTILEG_ORDER";

export const Capability = Schema.Literals([
  "PREFILL_ORDER",
  "OPEN_CHART",
  "OPEN_SCREENER",
  "OPEN_ENTITLEMENT_CONSENT",
  "PREFILL_MULTILEG_ORDER",
]).annotate({
  description:
    "Capability allowlist for structured actions.\n\nClients declare which capabilities they support when starting a run.\nOmni AI will only emit structured actions that match the declared capabilities.",
  identifier: "Capability",
});

export type DeepInsightsTargetType = "ticker";

export const DeepInsightsTargetType = Schema.Literal("ticker").annotate({
  description: "Deep-insights target type. Launch supports ticker-only.",
  identifier: "DeepInsightsTargetType",
});

export type DeepInsightsTarget = {
  readonly ticker: string;
  readonly type: DeepInsightsTargetType;
} & { readonly [x: string]: Schema.Json };

export const DeepInsightsTarget = Schema.StructWithRest(
  Schema.Struct({ ticker: Schema.String, type: DeepInsightsTargetType }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Deep-insights target payload.",
  identifier: "DeepInsightsTarget",
});

export type ConversationMode = "instant" | "deep_insights";

export const ConversationMode = Schema.Literals([
  "instant",
  "deep_insights",
]).annotate({
  description: "Thread creation mode.",
  identifier: "ConversationMode",
});

export type CreateThreadRequest = {
  readonly account_id?: number | null;
  readonly capabilities?: globalThis.ReadonlyArray<Capability>;
  readonly context?: null | TurnContext;
  readonly target?: null | DeepInsightsTarget;
  readonly text?: string | null;
  readonly thesis?: string | null;
  readonly type: ConversationMode;
} & { readonly [x: string]: Schema.Json };

export const CreateThreadRequest = Schema.StructWithRest(
  Schema.Struct({
    account_id: Schema.optionalKey(
      Schema.Union([
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
        Schema.Null,
      ]).annotate({
        description:
          "Selected account for creation or the first account-linked turn. Omit for an unlinked conversation.\nAn existing account link remains authoritative even when another account is selected.",
        examples: [19816],
        format: "int64",
      }),
    ),
    capabilities: Schema.optionalKey(Schema.Array(Capability)),
    context: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend((): Schema.Codec<TurnContext> => TurnContext).annotate(
            {
              description:
                "Snapshots for the first instant-chat message. Omit to attach no new context.",
            },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    target: Schema.optionalKey(
      Schema.Union([Schema.Null, DeepInsightsTarget], { mode: "oneOf" }),
    ),
    text: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    thesis: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    type: ConversationMode,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Create-thread request body.",
  examples: [
    { account_id: 19816, text: "What changed in NVDA today?", type: "instant" },
  ],
  identifier: "CreateThreadRequest",
});

export type CreateThreadResponse = {
  readonly response_id: string;
  readonly thread_id: string;
  readonly user_message_id: string;
  readonly user_message_seq: number;
} & { readonly [x: string]: Schema.Json };

export const CreateThreadResponse = Schema.StructWithRest(
  Schema.Struct({
    response_id: Schema.String.annotate({ format: "uuid" }),
    thread_id: Schema.String.annotate({ format: "uuid" }),
    user_message_id: Schema.String.annotate({ format: "uuid" }),
    user_message_seq: Schema.Number.annotate({
      description:
        "The `seq` the user message has in the thread's message list. Always present. Use it to\nplace the sent prompt among the listed messages before a list refresh includes it.",
      format: "int64",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Response payload for thread creation.",
  identifier: "CreateThreadResponse",
});

export type MessageList = globalThis.ReadonlyArray<Message>;

export const MessageList = Schema.Array(Message).annotate({
  identifier: "MessageList",
});

export type CreateMessageRequest = {
  readonly account_id?: number | null;
  readonly capabilities?: globalThis.ReadonlyArray<Capability>;
  readonly context?: null | TurnContext;
  readonly text: string;
} & { readonly [x: string]: Schema.Json };

export const CreateMessageRequest = Schema.StructWithRest(
  Schema.Struct({
    account_id: Schema.optionalKey(
      Schema.Union([
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
        Schema.Null,
      ]).annotate({
        description:
          "Selected account for creation or the first account-linked turn. Omit for an unlinked conversation.\nAn existing account link remains authoritative even when another account is selected.",
        examples: [19816],
        format: "int64",
      }),
    ),
    capabilities: Schema.optionalKey(Schema.Array(Capability)),
    context: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend((): Schema.Codec<TurnContext> => TurnContext).annotate(
            {
              description:
                "Snapshots for this instant-chat message. Omission does not remove earlier attachments.",
            },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    text: Schema.String,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Continue-thread message creation request body.",
  examples: [{ account_id: 19816, text: "Compare that to AMD." }],
  identifier: "CreateMessageRequest",
});

export type CreateMessageResponse = {
  readonly response_id: string;
  readonly thread_id: string;
  readonly user_message_id: string;
  readonly user_message_seq: number;
} & { readonly [x: string]: Schema.Json };

export const CreateMessageResponse = Schema.StructWithRest(
  Schema.Struct({
    response_id: Schema.String.annotate({ format: "uuid" }),
    thread_id: Schema.String.annotate({ format: "uuid" }),
    user_message_id: Schema.String.annotate({ format: "uuid" }),
    user_message_seq: Schema.Number.annotate({
      description:
        "The `seq` the user message has in the thread's message list. Always present. Use it to\nplace the sent prompt among the listed messages before a list refresh includes it.",
      format: "int64",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Response payload for continuing a thread with a new message.",
  identifier: "CreateMessageResponse",
});

export type CompanyCategory = {
  readonly name: string;
  readonly slug: string;
} & { readonly [x: string]: Schema.Json };

export const CompanyCategory = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({ description: "Display name." }),
    slug: Schema.String.annotate({
      description: "Stable lowercase category slug.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "A company category.",
  identifier: "CompanyCategory",
});

export type CompanyCitation = {
  readonly id: string;
  readonly published_at?: string | null;
  readonly source: string;
  readonly title: string;
  readonly url: string;
} & { readonly [x: string]: Schema.Json };

export const CompanyCitation = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: "Stable profile-local citation identifier.",
    }),
    published_at: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Source publication time, when known.",
        format: "date-time",
      }),
    ),
    source: Schema.String.annotate({
      description: "Source publisher or provider.",
    }),
    title: Schema.String.annotate({
      description: "Human-readable source title.",
    }),
    url: Schema.String.annotate({ description: "Source URL." }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ description: "A cited source.", identifier: "CompanyCitation" });

export type CompanyCustomer = {
  readonly logo_url?: string | null;
  readonly name: string;
} & { readonly [x: string]: Schema.Json };

export const CompanyCustomer = Schema.StructWithRest(
  Schema.Struct({
    logo_url: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Customer logo, when supplied.",
      }),
    ),
    name: Schema.String.annotate({ description: "Customer name." }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "A named company customer.",
  identifier: "CompanyCustomer",
});

export type CompanyDocumentType =
  | "COMPANY_PROFILE"
  | "MARKET_RESEARCH"
  | "INTERVIEW"
  | "DEAL_SHEET"
  | "PRESS_RELEASE"
  | "NEWS"
  | "OTHER";

export const CompanyDocumentType = Schema.Literals([
  "COMPANY_PROFILE",
  "MARKET_RESEARCH",
  "INTERVIEW",
  "DEAL_SHEET",
  "PRESS_RELEASE",
  "NEWS",
  "OTHER",
]).annotate({
  description: "Company document kind.",
  identifier: "CompanyDocumentType",
});

export type CompanyDocumentPreview = {
  readonly description?: string | null;
  readonly image_url?: string | null;
} & { readonly [x: string]: Schema.Json };

export const CompanyDocumentPreview = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Preview description.",
      }),
    ),
    image_url: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Preview image URL.",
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
  description: "Optional document card preview.",
  identifier: "CompanyDocumentPreview",
});

export type CompanyDocumentRelation = "SUBJECT" | "CONNECTED";

export const CompanyDocumentRelation = Schema.Literals([
  "SUBJECT",
  "CONNECTED",
]).annotate({
  description: "How a document relates to the company.",
  identifier: "CompanyDocumentRelation",
});

export type CompanyDocumentResource = {
  readonly document_type: CompanyDocumentType;
  readonly external_id?: string | null;
  readonly preview?: null | CompanyDocumentPreview;
  readonly published_at?: string | null;
  readonly relation: CompanyDocumentRelation;
  readonly title: string;
  readonly url: string;
} & { readonly [x: string]: Schema.Json };

export const CompanyDocumentResource = Schema.StructWithRest(
  Schema.Struct({
    document_type: Schema.suspend(
      (): Schema.Codec<CompanyDocumentType> => CompanyDocumentType,
    ).annotate({ description: "Typed document kind." }),
    external_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Optional source identifier retained for reconciliation.",
      }),
    ),
    preview: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<CompanyDocumentPreview> => CompanyDocumentPreview,
          ).annotate({ description: "Optional card preview." }),
        ],
        { mode: "oneOf" },
      ),
    ),
    published_at: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Publication time, when known.",
        format: "date-time",
      }),
    ),
    relation: Schema.suspend(
      (): Schema.Codec<CompanyDocumentRelation> => CompanyDocumentRelation,
    ).annotate({ description: "Relationship to this company." }),
    title: Schema.String.annotate({ description: "Display title." }),
    url: Schema.String.annotate({ description: "Document URL." }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "A company-level research or source document.",
  identifier: "CompanyDocumentResource",
});

export type CompanyHeadquarters = {
  readonly city: string;
  readonly country: string;
} & { readonly [x: string]: Schema.Json };

export const CompanyHeadquarters = Schema.StructWithRest(
  Schema.Struct({
    city: Schema.String.annotate({ description: "City." }),
    country: Schema.String.annotate({ description: "Country." }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Company headquarters.",
  identifier: "CompanyHeadquarters",
});

export type CompanyLegalEntity = {
  readonly country: string;
  readonly name: string;
} & { readonly [x: string]: Schema.Json };

export const CompanyLegalEntity = Schema.StructWithRest(
  Schema.Struct({
    country: Schema.String.annotate({
      description: "Country name or ISO country code supplied by the source.",
    }),
    name: Schema.String.annotate({ description: "Legal name." }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "A legal entity associated with the company.",
  identifier: "CompanyLegalEntity",
});

export type MetricFrequency = "YEAR" | "QUARTER" | "MONTH" | "POINT_IN_TIME";

export const MetricFrequency = Schema.Literals([
  "YEAR",
  "QUARTER",
  "MONTH",
  "POINT_IN_TIME",
]).annotate({
  description: "Observation cadence for a metric series.",
  identifier: "MetricFrequency",
});

export type MetricKey =
  | "ANNUALIZED_REVENUE"
  | "REVENUE_GROWTH"
  | "VALUATION"
  | "ISSUE_PRICE"
  | "PRICE_PER_SHARE"
  | "AMOUNT_RAISED"
  | "ORDER_VOLUME"
  | "PIPELINE_VALUE"
  | "GROSS_MARGIN"
  | "EBIT_MARGIN"
  | "FCF_CONVERSION"
  | "CONTRACTED_REVENUE_PERCENT"
  | "NET_REVENUE_RETENTION"
  | "CUSTOMER_COUNT"
  | "MARKET_POSITION";

export const MetricKey = Schema.Literals([
  "ANNUALIZED_REVENUE",
  "REVENUE_GROWTH",
  "VALUATION",
  "ISSUE_PRICE",
  "PRICE_PER_SHARE",
  "AMOUNT_RAISED",
  "ORDER_VOLUME",
  "PIPELINE_VALUE",
  "GROSS_MARGIN",
  "EBIT_MARGIN",
  "FCF_CONVERSION",
  "CONTRACTED_REVENUE_PERCENT",
  "NET_REVENUE_RETENTION",
  "CUSTOMER_COUNT",
  "MARKET_POSITION",
]).annotate({
  description: "Canonical company metric key.",
  identifier: "MetricKey",
});

export type MetricValueType = "HISTORICAL" | "ESTIMATED";

export const MetricValueType = Schema.Literals([
  "HISTORICAL",
  "ESTIMATED",
]).annotate({
  description: "Whether a resolved highlight value is observed or estimated.",
  identifier: "MetricValueType",
});

export type CompanyMetricPoint = {
  readonly citation_ids?: globalThis.ReadonlyArray<string>;
  readonly observed_at: string;
  readonly source_event_id?: string | null;
  readonly source_metadata?: { readonly [x: string]: string } | null;
  readonly value: string;
  readonly value_type: MetricValueType;
} & { readonly [x: string]: Schema.Json };

export const CompanyMetricPoint = Schema.StructWithRest(
  Schema.Struct({
    citation_ids: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: "Profile-local citation ids supporting this point.",
      }),
    ),
    observed_at: Schema.String.annotate({
      description: "Observation time.",
      format: "date-time",
    }),
    source_event_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Optional source event identifier.",
      }),
    ),
    source_metadata: Schema.optionalKey(
      Schema.Union([
        Schema.Record(Schema.String, Schema.String).check(
          Schema.isPropertyNames(Schema.String).annotate({
            expected: "an object with property names matching the schema",
          }),
        ),
        Schema.Null,
      ]).annotate({
        description: "Optional provider reconciliation metadata.",
      }),
    ),
    value: Schema.String.annotate({
      description: "Exact decimal value, serialized as a string.",
      examples: ["0.42"],
    }),
    value_type: Schema.suspend(
      (): Schema.Codec<MetricValueType> => MetricValueType,
    ).annotate({ description: "Historical or estimated classification." }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "One metric observation.",
  identifier: "CompanyMetricPoint",
});

export type MetricUnit = "USD" | "PERCENT" | "COUNT" | "RANK";

export const MetricUnit = Schema.Literals([
  "USD",
  "PERCENT",
  "COUNT",
  "RANK",
]).annotate({
  description: "Unit for a resolved highlight metric.",
  identifier: "MetricUnit",
});

export type CompanyMetricSeries = {
  readonly external_id?: string | null;
  readonly frequency: MetricFrequency;
  readonly label: string;
  readonly metric_key: MetricKey;
  readonly points?: globalThis.ReadonlyArray<CompanyMetricPoint>;
  readonly source: string;
  readonly source_url?: string | null;
  readonly unit: MetricUnit;
} & { readonly [x: string]: Schema.Json };

export const CompanyMetricSeries = Schema.StructWithRest(
  Schema.Struct({
    external_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Optional source identifier retained for reconciliation.",
      }),
    ),
    frequency: Schema.suspend(
      (): Schema.Codec<MetricFrequency> => MetricFrequency,
    ).annotate({ description: "Observation cadence." }),
    label: Schema.String.annotate({ description: "Display label." }),
    metric_key: Schema.suspend(
      (): Schema.Codec<MetricKey> => MetricKey,
    ).annotate({ description: "Canonical metric key." }),
    points: Schema.optionalKey(
      Schema.Array(CompanyMetricPoint).annotate({
        description: "Ordered observations.",
      }),
    ),
    source: Schema.String.annotate({ description: "Publisher/provider name." }),
    source_url: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Source URL, when available.",
      }),
    ),
    unit: Schema.suspend((): Schema.Codec<MetricUnit> => MetricUnit).annotate({
      description: "Value unit.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "A historical or estimated company metric series.",
  identifier: "CompanyMetricSeries",
});

export type CompanyNarrativeSection = {
  readonly body: string;
  readonly citation_ids?: globalThis.ReadonlyArray<string>;
  readonly display_order: number;
  readonly title: string;
} & { readonly [x: string]: Schema.Json };

export const CompanyNarrativeSection = Schema.StructWithRest(
  Schema.Struct({
    body: Schema.String.annotate({ description: "Plain-text section body." }),
    citation_ids: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: "Profile-local citation ids supporting this block.",
      }),
    ),
    display_order: Schema.Number.annotate({
      description: "Stable display position within the profile.",
      format: "int32",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
    title: Schema.String.annotate({ description: "Section heading." }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "One ordered durable narrative block.",
  identifier: "CompanyNarrativeSection",
});

export type CompanyPersonRole = "FOUNDER" | "CEO" | "OTHER";

export const CompanyPersonRole = Schema.Literals([
  "FOUNDER",
  "CEO",
  "OTHER",
]).annotate({
  description: "A key person's relationship to the company.",
  identifier: "CompanyPersonRole",
});

export type CompanyPerson = {
  readonly external_id?: string | null;
  readonly name: string;
  readonly roles?: globalThis.ReadonlyArray<CompanyPersonRole>;
} & { readonly [x: string]: Schema.Json };

export const CompanyPerson = Schema.StructWithRest(
  Schema.Struct({
    external_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Optional source identifier retained for reconciliation.",
      }),
    ),
    name: Schema.String.annotate({ description: "Display name." }),
    roles: Schema.optionalKey(
      Schema.Array(CompanyPersonRole).annotate({
        description: "One or more curated company roles.",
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
  description: "A key person associated with the company.",
  identifier: "CompanyPerson",
});

export type CompanySocialType =
  | "WEBSITE"
  | "LINKEDIN"
  | "X"
  | "FACEBOOK"
  | "OTHER";

export const CompanySocialType = Schema.Literals([
  "WEBSITE",
  "LINKEDIN",
  "X",
  "FACEBOOK",
  "OTHER",
]).annotate({
  description: "Kind of company social/profile link.",
  identifier: "CompanySocialType",
});

export type CompanySocialLink = {
  readonly type: CompanySocialType;
  readonly url: string;
} & { readonly [x: string]: Schema.Json };

export const CompanySocialLink = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.suspend(
      (): Schema.Codec<CompanySocialType> => CompanySocialType,
    ).annotate({ description: "Link type." }),
    url: Schema.String.annotate({ description: "Link URL." }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "A company social/profile link.",
  identifier: "CompanySocialLink",
});

export type CompanyProfileResource = {
  readonly categories?: globalThis.ReadonlyArray<CompanyCategory>;
  readonly citations?: globalThis.ReadonlyArray<CompanyCitation>;
  readonly customers?: globalThis.ReadonlyArray<CompanyCustomer>;
  readonly documents?: globalThis.ReadonlyArray<CompanyDocumentResource>;
  readonly headquarters?: null | CompanyHeadquarters;
  readonly legal_entities?: globalThis.ReadonlyArray<CompanyLegalEntity>;
  readonly metric_series?: globalThis.ReadonlyArray<CompanyMetricSeries>;
  readonly narrative_sections?: globalThis.ReadonlyArray<CompanyNarrativeSection>;
  readonly overview?: string | null;
  readonly people?: globalThis.ReadonlyArray<CompanyPerson>;
  readonly social?: globalThis.ReadonlyArray<CompanySocialLink>;
  readonly tagline?: string | null;
} & { readonly [x: string]: Schema.Json };

export const CompanyProfileResource = Schema.StructWithRest(
  Schema.Struct({
    categories: Schema.optionalKey(
      Schema.Array(CompanyCategory).annotate({
        description: "Company categories.",
      }),
    ),
    citations: Schema.optionalKey(
      Schema.Array(CompanyCitation).annotate({
        description: "Sources referenced by narrative sections and metrics.",
      }),
    ),
    customers: Schema.optionalKey(
      Schema.Array(CompanyCustomer).annotate({
        description: "Named customers evidenced by the source material.",
      }),
    ),
    documents: Schema.optionalKey(
      Schema.Array(CompanyDocumentResource).annotate({
        description: "Company-level research and source documents.",
      }),
    ),
    headquarters: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<CompanyHeadquarters> => CompanyHeadquarters,
          ).annotate({ description: "Company headquarters, when known." }),
        ],
        { mode: "oneOf" },
      ),
    ),
    legal_entities: Schema.optionalKey(
      Schema.Array(CompanyLegalEntity).annotate({
        description: "Known legal entities associated with the company.",
      }),
    ),
    metric_series: Schema.optionalKey(
      Schema.Array(CompanyMetricSeries).annotate({
        description: "Historical and estimated metric series.",
      }),
    ),
    narrative_sections: Schema.optionalKey(
      Schema.Array(CompanyNarrativeSection).annotate({
        description: "Ordered durable company fact and thesis blocks.",
      }),
    ),
    overview: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Long company overview.",
      }),
    ),
    people: Schema.optionalKey(
      Schema.Array(CompanyPerson).annotate({
        description: "Key people and their roles.",
      }),
    ),
    social: Schema.optionalKey(
      Schema.Array(CompanySocialLink).annotate({
        description: "Social/profile links.",
      }),
    ),
    tagline: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Short durable positioning line used with the company name.",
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
  description: "The complete versioned company profile (schema version one).",
  identifier: "CompanyProfileResource",
});

export type CompanyDetail = {
  readonly id: string;
  readonly logo_url?: string | null;
  readonly name: string;
  readonly primary_domain?: string | null;
  readonly profile: CompanyProfileResource;
  readonly profile_schema_version: number;
  readonly published_at?: string | null;
  readonly short_description: string;
  readonly slug: string;
} & { readonly [x: string]: Schema.Json };

export const CompanyDetail = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: "Stable company identifier.",
      format: "uuid",
    }),
    logo_url: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Company logo URL, when known.",
      }),
    ),
    name: Schema.String.annotate({ description: "Display name." }),
    primary_domain: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Canonical lowercase domain, when known.",
      }),
    ),
    profile: Schema.suspend(
      (): Schema.Codec<CompanyProfileResource> => CompanyProfileResource,
    ).annotate({ description: "The complete versioned company profile." }),
    profile_schema_version: Schema.Number.annotate({
      description: "Profile schema version discriminator.",
      format: "int32",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
    published_at: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Publication time.",
        format: "date-time",
      }),
    ),
    short_description: Schema.String.annotate({
      description: "Short card/search description.",
    }),
    slug: Schema.String.annotate({ description: "Lowercase URL slug." }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "A company's identity and its complete published profile.",
  identifier: "CompanyDetail",
});

export type Currency = "USD";

export const Currency = Schema.Literal("USD").annotate({
  description: "Terms currency.",
  identifier: "Currency",
});

export type NdaAcceptanceResource = {
  readonly accepted_at: string;
  readonly agreement_id: string;
  readonly version: number;
} & { readonly [x: string]: Schema.Json };

export const NdaAcceptanceResource = Schema.StructWithRest(
  Schema.Struct({
    accepted_at: Schema.String.annotate({ format: "date-time" }),
    agreement_id: Schema.String.annotate({ format: "uuid" }),
    version: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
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
    "Public evidence that an NDA version was accepted. Signing IP and other\nprovenance remain audit-only and are never returned by this API.",
  identifier: "NdaAcceptanceResource",
});

export type IoiCompanyResource = {
  readonly id: string;
  readonly name: string;
} & { readonly [x: string]: Schema.Json };

export const IoiCompanyResource = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ format: "uuid" }),
    name: Schema.String,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Company identity embedded in an IOI list item.",
  identifier: "IoiCompanyResource",
});

export type IoiOfferingResource = {
  readonly headline: string;
  readonly id: string;
} & { readonly [x: string]: Schema.Json };

export const IoiOfferingResource = Schema.StructWithRest(
  Schema.Struct({
    headline: Schema.String,
    id: Schema.String.annotate({ format: "uuid" }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Offering identity embedded in an IOI list item.",
  identifier: "IoiOfferingResource",
});

export type IoiListingResource = {
  readonly account_id: number;
  readonly created_at: string;
  readonly currency: Currency;
  readonly id: string;
  readonly nda_acceptance?: null | NdaAcceptanceResource;
  readonly notional_amount: string;
  readonly offering_id: string;
  readonly updated_at: string;
  readonly company: IoiCompanyResource;
  readonly offering: IoiOfferingResource;
} & { readonly [x: string]: Schema.Json };

export const IoiListingResource = Schema.StructWithRest(
  Schema.Struct({
    account_id: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
    created_at: Schema.String.annotate({ format: "date-time" }),
    currency: Currency,
    id: Schema.String.annotate({ format: "uuid" }),
    nda_acceptance: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<NdaAcceptanceResource> => NdaAcceptanceResource,
          ).annotate({
            description:
              "Most recent NDA acceptance linked to this IOI, if any.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    notional_amount: Schema.String.annotate({ examples: ["100000.00"] }),
    offering_id: Schema.String.annotate({ format: "uuid" }),
    updated_at: Schema.String.annotate({ format: "date-time" }),
    company: IoiCompanyResource,
    offering: IoiOfferingResource,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "IOI list item with the campaign identity needed to render it.",
  identifier: "IoiListingResource",
});

export type IoiListingResourceList =
  globalThis.ReadonlyArray<IoiListingResource>;

export const IoiListingResourceList = Schema.Array(IoiListingResource).annotate(
  { identifier: "IoiListingResourceList" },
);

export type NdaAcceptanceRequest = {
  readonly accepted: boolean;
  readonly agreement_id: string;
  readonly authority_confirmed: boolean;
};

export const NdaAcceptanceRequest = Schema.Struct({
  accepted: Schema.Boolean.annotate({
    description: "Must be true; confirms affirmative assent.",
  }),
  agreement_id: Schema.String.annotate({
    description: "Exact agreement id returned by offering detail.",
    format: "uuid",
  }),
  authority_confirmed: Schema.Boolean.annotate({
    description:
      "Must be true; confirms the signer may bind the account-holder entity.",
  }),
}).annotate({
  description:
    "Explicit electronic acceptance of the NDA rendered by the client.",
  identifier: "NdaAcceptanceRequest",
});

export type CreateIoiRequest = {
  readonly nda_acceptance?: null | NdaAcceptanceRequest;
  readonly notional_amount: string;
  readonly offering_id: string;
};

export const CreateIoiRequest = Schema.Struct({
  nda_acceptance: Schema.optionalKey(
    Schema.Union(
      [
        Schema.Null,
        Schema.suspend(
          (): Schema.Codec<NdaAcceptanceRequest> => NdaAcceptanceRequest,
        ).annotate({
          description:
            "Required only when the offering's attached SPV has an NDA agreement.",
        }),
      ],
      { mode: "oneOf" },
    ),
  ),
  notional_amount: Schema.String.annotate({ examples: ["100000.00"] }),
  offering_id: Schema.String.annotate({ format: "uuid" }),
}).annotate({
  description: "Create an indication of interest.",
  identifier: "CreateIoiRequest",
});

export type UpdateIoiRequest = {
  readonly nda_acceptance?: null | NdaAcceptanceRequest;
  readonly notional_amount: string;
};

export const UpdateIoiRequest = Schema.Struct({
  nda_acceptance: Schema.optionalKey(
    Schema.Union(
      [
        Schema.Null,
        Schema.suspend(
          (): Schema.Codec<NdaAcceptanceRequest> => NdaAcceptanceRequest,
        ).annotate({
          description:
            "Required when the SPV's current NDA version is newer than the IOI's\nlatest acceptance. Irrelevant acceptances are rejected.",
        }),
      ],
      { mode: "oneOf" },
    ),
  ),
  notional_amount: Schema.String.annotate({ examples: ["125000.00"] }),
}).annotate({
  description: "Update an indication of interest.",
  identifier: "UpdateIoiRequest",
});

export type OfferingClass = "UPCOMING" | "ACTIVE";

export const OfferingClass = Schema.Literals(["UPCOMING", "ACTIVE"]).annotate({
  description: "Derived offering classification.",
  identifier: "OfferingClass",
});

export type OfferingCompany = {
  readonly id: string;
  readonly logo_url?: string | null;
  readonly name: string;
  readonly primary_domain?: string | null;
  readonly short_description: string;
  readonly slug: string;
} & { readonly [x: string]: Schema.Json };

export const OfferingCompany = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: "Stable company identifier.",
      format: "uuid",
    }),
    logo_url: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Company logo URL, when known.",
      }),
    ),
    name: Schema.String.annotate({ description: "Display name." }),
    primary_domain: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Canonical lowercase domain, when known.",
      }),
    ),
    short_description: Schema.String.annotate({
      description: "Short card/search description.",
    }),
    slug: Schema.String.annotate({ description: "Lowercase URL slug." }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Company identity carried on an offering card/detail.",
  identifier: "OfferingCompany",
});

export type ValuationBasis =
  | "PRE_MONEY"
  | "POST_MONEY"
  | "REFERENCE"
  | "IMPLIED";

export const ValuationBasis = Schema.Literals([
  "PRE_MONEY",
  "POST_MONEY",
  "REFERENCE",
  "IMPLIED",
]).annotate({
  description: "Meaning of an indicative valuation range or an SPV valuation.",
  identifier: "ValuationBasis",
});

export type NdaAgreementResource = {
  readonly acceptance_text: string;
  readonly acceptance_text_version: number;
  readonly agreement_id: string;
  readonly document_reference: string;
  readonly document_sha256: string;
  readonly effective_at: string;
  readonly version: number;
} & { readonly [x: string]: Schema.Json };

export const NdaAgreementResource = Schema.StructWithRest(
  Schema.Struct({
    acceptance_text: Schema.String.annotate({
      description:
        "Exact assent and authority representation shown to the signer.",
    }),
    acceptance_text_version: Schema.Number.annotate({
      description: "Version of the acceptance representation.",
      format: "int32",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
    agreement_id: Schema.String.annotate({
      description:
        "Stable agreement identifier submitted with an IOI acceptance.",
      format: "uuid",
    }),
    document_reference: Schema.String.annotate({
      description: "Durable reference to the immutable NDA artifact.",
    }),
    document_sha256: Schema.String.annotate({
      description: "Lowercase SHA-256 digest of the artifact bytes.",
    }),
    effective_at: Schema.String.annotate({
      description: "Time this version became effective.",
      format: "date-time",
    }),
    version: Schema.Number.annotate({
      description: "Strictly increasing SPV-local agreement version.",
      format: "int32",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Current NDA agreement for an SPV-backed deal.",
  identifier: "NdaAgreementResource",
});

export type SpvStatus =
  | "DRAFT"
  | "OPEN"
  | "CLOSED"
  | "LIQUIDATING"
  | "DISSOLVED";

export const SpvStatus = Schema.Literals([
  "DRAFT",
  "OPEN",
  "CLOSED",
  "LIQUIDATING",
  "DISSOLVED",
]).annotate({ description: "SPV lifecycle state.", identifier: "SpvStatus" });

export type OfferingSpv = {
  readonly custodian_name?: string | null;
  readonly id: string;
  readonly manager_name?: string | null;
  readonly name: string;
  readonly nda_agreement?: null | NdaAgreementResource;
  readonly share_class?: string | null;
  readonly status: SpvStatus;
  readonly structure_description?: string | null;
} & { readonly [x: string]: Schema.Json };

export const OfferingSpv = Schema.StructWithRest(
  Schema.Struct({
    custodian_name: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Custodian.",
      }),
    ),
    id: Schema.String.annotate({
      description: "Stable SPV identifier.",
      format: "uuid",
    }),
    manager_name: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "SPV manager.",
      }),
    ),
    name: Schema.String.annotate({ description: "Legal/display name." }),
    nda_agreement: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<NdaAgreementResource> => NdaAgreementResource,
          ).annotate({
            description:
              "Current NDA agreement. Absent when this SPV does not require one.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    share_class: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Underlying share class, when specified.",
      }),
    ),
    status: Schema.suspend((): Schema.Codec<SpvStatus> => SpvStatus).annotate({
      description: "Lifecycle state.",
    }),
    structure_description: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Plain-text vehicle structure.",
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
    "The attached SPV's identity and lifecycle. Exact economics surface once the\nSPV opens; an upcoming offering's indicative ranges describe the terms until\nthen.",
  identifier: "OfferingSpv",
});

export type OfferingCard = {
  readonly class: OfferingClass;
  readonly company: OfferingCompany;
  readonly currency: Currency;
  readonly headline: string;
  readonly id: string;
  readonly indicative_price_high?: string | null;
  readonly indicative_price_low?: string | null;
  readonly indicative_valuation_basis?: null | ValuationBasis;
  readonly indicative_valuation_high?: string | null;
  readonly indicative_valuation_low?: string | null;
  readonly ioi_deadline?: string | null;
  readonly minimum_ioi_amount?: string | null;
  readonly spv?: null | OfferingSpv;
  readonly summary: string;
} & { readonly [x: string]: Schema.Json };

export const OfferingCard = Schema.StructWithRest(
  Schema.Struct({
    class: Schema.suspend(
      (): Schema.Codec<OfferingClass> => OfferingClass,
    ).annotate({ description: "Derived classification." }),
    company: Schema.suspend(
      (): Schema.Codec<OfferingCompany> => OfferingCompany,
    ).annotate({ description: "Owning company identity." }),
    currency: Schema.suspend((): Schema.Codec<Currency> => Currency).annotate({
      description: "Terms currency.",
    }),
    headline: Schema.String.annotate({ description: "Card/detail headline." }),
    id: Schema.String.annotate({
      description: "Stable public identifier; IOIs and history hang off it.",
      format: "uuid",
    }),
    indicative_price_high: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Indicative price-per-share range, high endpoint.",
        examples: ["110"],
      }),
    ),
    indicative_price_low: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Indicative price-per-share range, low endpoint.",
        examples: ["90"],
      }),
    ),
    indicative_valuation_basis: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<ValuationBasis> => ValuationBasis,
          ).annotate({
            description: "Meaning of the indicative valuation range.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    indicative_valuation_high: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Indicative valuation range, high endpoint.",
      }),
    ),
    indicative_valuation_low: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Indicative valuation range, low endpoint.",
      }),
    ),
    ioi_deadline: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Deadline for indications of interest.",
        format: "date-time",
      }),
    ),
    minimum_ioi_amount: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Minimum indication-of-interest amount.",
        examples: ["25000"],
      }),
    ),
    spv: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend((): Schema.Codec<OfferingSpv> => OfferingSpv).annotate(
            {
              description:
                "Attached SPV identity and lifecycle, once one exists.",
            },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    summary: Schema.String.annotate({
      description: "Top opportunity paragraph.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "One offering as it appears in a list: its derived class, indicative terms,\na company identity summary, and any attached SPV.",
  identifier: "OfferingCard",
});

export type OfferingCardList = globalThis.ReadonlyArray<OfferingCard>;

export const OfferingCardList = Schema.Array(OfferingCard).annotate({
  identifier: "OfferingCardList",
});

export type OfferingDocumentType =
  | "TEARSHEET"
  | "KEY_TERMS"
  | "RISK_FACTORS"
  | "PPM"
  | "OTHER";

export const OfferingDocumentType = Schema.Literals([
  "TEARSHEET",
  "KEY_TERMS",
  "RISK_FACTORS",
  "PPM",
  "OTHER",
]).annotate({
  description: "Kind of campaign document.",
  identifier: "OfferingDocumentType",
});

export type OfferingDocumentResource = {
  readonly display_order: number;
  readonly document_type: OfferingDocumentType;
  readonly id: string;
  readonly object_key?: string | null;
  readonly published_at?: string | null;
  readonly source?: string | null;
  readonly source_url?: string | null;
  readonly title: string;
  readonly url?: string | null;
} & { readonly [x: string]: Schema.Json };

export const OfferingDocumentResource = Schema.StructWithRest(
  Schema.Struct({
    display_order: Schema.Number.annotate({
      description: "Stable display position.",
      format: "int32",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
    document_type: Schema.suspend(
      (): Schema.Codec<OfferingDocumentType> => OfferingDocumentType,
    ).annotate({ description: "Document kind." }),
    id: Schema.String.annotate({
      description: "Stable identifier.",
      format: "uuid",
    }),
    object_key: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Object-store key, when the document is stored internally.",
      }),
    ),
    published_at: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Publication time, when known.",
        format: "date-time",
      }),
    ),
    source: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Source publisher/provider.",
      }),
    ),
    source_url: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Source URL.",
      }),
    ),
    title: Schema.String.annotate({ description: "Display title." }),
    url: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Externally reachable URL, when the document lives at one.",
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
    "A campaign document's display metadata. Exactly one of `url`/`object_key`\nis set; an object key is resolved and signed elsewhere.",
  identifier: "OfferingDocumentResource",
});

export type OfferingHighlight = {
  readonly label: string;
  readonly metric_key: string;
  readonly observed_at?: string | null;
  readonly unit: MetricUnit;
  readonly value?: string | null;
  readonly value_type?: null | MetricValueType;
} & { readonly [x: string]: Schema.Json };

export const OfferingHighlight = Schema.StructWithRest(
  Schema.Struct({
    label: Schema.String.annotate({
      description:
        "Display label (the highlight's override, else the series' own label).",
    }),
    metric_key: Schema.String.annotate({
      description:
        "Canonical metric key selected by the highlight (e.g. `REVENUE_GROWTH`).",
    }),
    observed_at: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Observation time of the latest value.",
        format: "date-time",
      }),
    ),
    unit: Schema.suspend((): Schema.Codec<MetricUnit> => MetricUnit).annotate({
      description: "Value unit.",
    }),
    value: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Latest observed value, when the series carries any points.",
        examples: ["0.42"],
      }),
    ),
    value_type: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<MetricValueType> => MetricValueType,
          ).annotate({
            description: "Whether the latest value is historical or estimated.",
          }),
        ],
        { mode: "oneOf" },
      ),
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
    "A curated highlight, resolved against the company profile's metric series.",
  identifier: "OfferingHighlight",
});

export type OfferingKeyRisk = {
  readonly body: string;
  readonly citation_ids?: globalThis.ReadonlyArray<string>;
  readonly title: string;
} & { readonly [x: string]: Schema.Json };

export const OfferingKeyRisk = Schema.StructWithRest(
  Schema.Struct({
    body: Schema.String.annotate({ description: "Plain-text risk body." }),
    citation_ids: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: "Profile-local citation ids supporting the risk.",
      }),
    ),
    title: Schema.String.annotate({ description: "Risk heading." }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "One ordered key-risk block.",
  identifier: "OfferingKeyRisk",
});

export type ParticipantRole =
  | "LEAD_INVESTOR"
  | "CO_LEAD"
  | "FUND_MANAGER"
  | "PLACEMENT_AGENT";

export const ParticipantRole = Schema.Literals([
  "LEAD_INVESTOR",
  "CO_LEAD",
  "FUND_MANAGER",
  "PLACEMENT_AGENT",
]).annotate({
  description: "Presentation role of an offering participant.",
  identifier: "ParticipantRole",
});

export type OfferingParticipantResource = {
  readonly display_order: number;
  readonly id: string;
  readonly name: string;
  readonly role: ParticipantRole;
} & { readonly [x: string]: Schema.Json };

export const OfferingParticipantResource = Schema.StructWithRest(
  Schema.Struct({
    display_order: Schema.Number.annotate({
      description: "Stable display position.",
      format: "int32",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
    id: Schema.String.annotate({
      description: "Stable identifier.",
      format: "uuid",
    }),
    name: Schema.String.annotate({ description: "Display name." }),
    role: Schema.suspend(
      (): Schema.Codec<ParticipantRole> => ParticipantRole,
    ).annotate({ description: "Presentation role." }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "An offering participant's display data.",
  identifier: "OfferingParticipantResource",
});

export type OfferingDetail = {
  readonly class: OfferingClass;
  readonly company: OfferingCompany;
  readonly currency: Currency;
  readonly headline: string;
  readonly id: string;
  readonly indicative_price_high?: string | null;
  readonly indicative_price_low?: string | null;
  readonly indicative_valuation_basis?: null | ValuationBasis;
  readonly indicative_valuation_high?: string | null;
  readonly indicative_valuation_low?: string | null;
  readonly ioi_deadline?: string | null;
  readonly minimum_ioi_amount?: string | null;
  readonly spv?: null | OfferingSpv;
  readonly summary: string;
  readonly disclosures?: string | null;
  readonly documents?: globalThis.ReadonlyArray<OfferingDocumentResource>;
  readonly highlights?: globalThis.ReadonlyArray<OfferingHighlight>;
  readonly investment_thesis?: string | null;
  readonly key_risks?: globalThis.ReadonlyArray<OfferingKeyRisk>;
  readonly participants?: globalThis.ReadonlyArray<OfferingParticipantResource>;
  readonly structure_description?: string | null;
  readonly why_now?: string | null;
} & { readonly [x: string]: Schema.Json };

export const OfferingDetail = Schema.StructWithRest(
  Schema.Struct({
    class: Schema.suspend(
      (): Schema.Codec<OfferingClass> => OfferingClass,
    ).annotate({ description: "Derived classification." }),
    company: Schema.suspend(
      (): Schema.Codec<OfferingCompany> => OfferingCompany,
    ).annotate({ description: "Owning company identity." }),
    currency: Schema.suspend((): Schema.Codec<Currency> => Currency).annotate({
      description: "Terms currency.",
    }),
    headline: Schema.String.annotate({ description: "Card/detail headline." }),
    id: Schema.String.annotate({
      description: "Stable public identifier; IOIs and history hang off it.",
      format: "uuid",
    }),
    indicative_price_high: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Indicative price-per-share range, high endpoint.",
        examples: ["110"],
      }),
    ),
    indicative_price_low: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Indicative price-per-share range, low endpoint.",
        examples: ["90"],
      }),
    ),
    indicative_valuation_basis: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<ValuationBasis> => ValuationBasis,
          ).annotate({
            description: "Meaning of the indicative valuation range.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    indicative_valuation_high: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Indicative valuation range, high endpoint.",
      }),
    ),
    indicative_valuation_low: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Indicative valuation range, low endpoint.",
      }),
    ),
    ioi_deadline: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Deadline for indications of interest.",
        format: "date-time",
      }),
    ),
    minimum_ioi_amount: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Minimum indication-of-interest amount.",
        examples: ["25000"],
      }),
    ),
    spv: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend((): Schema.Codec<OfferingSpv> => OfferingSpv).annotate(
            {
              description:
                "Attached SPV identity and lifecycle, once one exists.",
            },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    summary: Schema.String.annotate({
      description: "Top opportunity paragraph.",
    }),
    disclosures: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Important disclosures.",
      }),
    ),
    documents: Schema.optionalKey(
      Schema.Array(OfferingDocumentResource).annotate({
        description: "Campaign documents in display order.",
      }),
    ),
    highlights: Schema.optionalKey(
      Schema.Array(OfferingHighlight).annotate({
        description: "Ordered resolved highlights.",
      }),
    ),
    investment_thesis: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Campaign-specific investment framing.",
      }),
    ),
    key_risks: Schema.optionalKey(
      Schema.Array(OfferingKeyRisk).annotate({
        description: "Ordered key risks.",
      }),
    ),
    participants: Schema.optionalKey(
      Schema.Array(OfferingParticipantResource).annotate({
        description: "Campaign participants in display order.",
      }),
    ),
    structure_description: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Vehicle/structure framing shown before typed SPV terms exist.",
      }),
    ),
    why_now: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Why-now framing.",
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
  description: "The card fields, flattened onto the detail object.",
  identifier: "OfferingDetail",
});

export type ChargedBy = "FUND_MANAGER" | "CLEAR_STREET" | "THIRD_PARTY";

export const ChargedBy = Schema.Literals([
  "FUND_MANAGER",
  "CLEAR_STREET",
  "THIRD_PARTY",
]).annotate({ description: "Party charging a fee.", identifier: "ChargedBy" });

export type FeeType =
  | "MANAGEMENT"
  | "CARRY"
  | "PLACEMENT"
  | "ADMINISTRATIVE"
  | "OTHER";

export const FeeType = Schema.Literals([
  "MANAGEMENT",
  "CARRY",
  "PLACEMENT",
  "ADMINISTRATIVE",
  "OTHER",
]).annotate({ description: "Kind of SPV fee.", identifier: "FeeType" });

export type FeeFrequency = "ONE_TIME" | "ANNUAL" | "AT_EXIT" | "PASS_THROUGH";

export const FeeFrequency = Schema.Literals([
  "ONE_TIME",
  "ANNUAL",
  "AT_EXIT",
  "PASS_THROUGH",
]).annotate({ description: "Fee timing/cadence.", identifier: "FeeFrequency" });

export type SpvFeeTermResource = {
  readonly amount?: string | null;
  readonly charged_by: ChargedBy;
  readonly currency: Currency;
  readonly description: string;
  readonly duration_years?: string | null;
  readonly fee_type: FeeType;
  readonly frequency: FeeFrequency;
  readonly hurdle_rate?: string | null;
  readonly rate?: string | null;
} & { readonly [x: string]: Schema.Json };

export const SpvFeeTermResource = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Exact fixed amount, when amount-based.",
        examples: ["25000"],
      }),
    ),
    charged_by: Schema.suspend(
      (): Schema.Codec<ChargedBy> => ChargedBy,
    ).annotate({ description: "Charging party." }),
    currency: Schema.suspend((): Schema.Codec<Currency> => Currency).annotate({
      description: "Terms currency.",
    }),
    description: Schema.String.annotate({
      description: "Plain-text fee disclosure.",
    }),
    duration_years: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Charge duration in years, when specified.",
        examples: ["10"],
      }),
    ),
    fee_type: Schema.suspend((): Schema.Codec<FeeType> => FeeType).annotate({
      description: "Fee kind.",
    }),
    frequency: Schema.suspend(
      (): Schema.Codec<FeeFrequency> => FeeFrequency,
    ).annotate({ description: "Timing/cadence." }),
    hurdle_rate: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Carry hurdle as a decimal fraction, when specified.",
        examples: ["0.08"],
      }),
    ),
    rate: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Decimal fraction between zero and one, when percentage-based.",
        examples: ["0.02"],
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
  description: "One typed SPV fee term.",
  identifier: "SpvFeeTermResource",
});

export type SpvDetail = {
  readonly all_in_price_per_share?: string | null;
  readonly company_id: string;
  readonly currency: Currency;
  readonly custodian_name?: string | null;
  readonly fee_per_share?: string | null;
  readonly fee_terms?: globalThis.ReadonlyArray<SpvFeeTermResource>;
  readonly funded_percent?: string | null;
  readonly funding_deadline?: string | null;
  readonly id: string;
  readonly manager_name?: string | null;
  readonly minimum_investment_amount?: string | null;
  readonly name: string;
  readonly opened_at?: string | null;
  readonly price_per_share?: string | null;
  readonly remaining_allocation_amount?: string | null;
  readonly remaining_share_allocation?: string | null;
  readonly share_class?: string | null;
  readonly status: SpvStatus;
  readonly structure_description?: string | null;
  readonly total_allocation_amount?: string | null;
  readonly total_share_allocation?: string | null;
  readonly valuation?: string | null;
  readonly valuation_basis?: null | ValuationBasis;
} & { readonly [x: string]: Schema.Json };

export const SpvDetail = Schema.StructWithRest(
  Schema.Struct({
    all_in_price_per_share: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Price per share including fees.",
        examples: ["102.5"],
      }),
    ),
    company_id: Schema.String.annotate({
      description: "Company whose shares the vehicle holds.",
      format: "uuid",
    }),
    currency: Schema.suspend((): Schema.Codec<Currency> => Currency).annotate({
      description: "Terms currency.",
    }),
    custodian_name: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Custodian.",
      }),
    ),
    fee_per_share: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Per-share fee.",
        examples: ["2.5"],
      }),
    ),
    fee_terms: Schema.optionalKey(
      Schema.Array(SpvFeeTermResource).annotate({
        description: "Typed fee schedule.",
      }),
    ),
    funded_percent: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Percentage of dollar allocation funded, derived from the allocation pair.",
        examples: ["70"],
      }),
    ),
    funding_deadline: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Funding deadline.",
        format: "date-time",
      }),
    ),
    id: Schema.String.annotate({
      description: "Stable SPV identifier.",
      format: "uuid",
    }),
    manager_name: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "SPV manager.",
      }),
    ),
    minimum_investment_amount: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Minimum investment amount.",
        examples: ["25000"],
      }),
    ),
    name: Schema.String.annotate({ description: "Legal/display name." }),
    opened_at: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Time the vehicle opened.",
        format: "date-time",
      }),
    ),
    price_per_share: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Price per share excluding fees.",
        examples: ["100"],
      }),
    ),
    remaining_allocation_amount: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Remaining dollar allocation.",
        examples: ["1500000"],
      }),
    ),
    remaining_share_allocation: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Remaining share allocation.",
        examples: ["15000"],
      }),
    ),
    share_class: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Underlying share class, when specified.",
      }),
    ),
    status: Schema.suspend((): Schema.Codec<SpvStatus> => SpvStatus).annotate({
      description: "Lifecycle state.",
    }),
    structure_description: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Plain-text vehicle structure.",
      }),
    ),
    total_allocation_amount: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Total dollar allocation.",
        examples: ["5000000"],
      }),
    ),
    total_share_allocation: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Total share allocation.",
        examples: ["50000"],
      }),
    ),
    valuation: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "Exact company valuation.",
        examples: ["5000000000"],
      }),
    ),
    valuation_basis: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend(
            (): Schema.Codec<ValuationBasis> => ValuationBasis,
          ).annotate({ description: "Meaning of `valuation`." }),
        ],
        { mode: "oneOf" },
      ),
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
    "An OPEN SPV's identity, exact economics, and typed fee schedule.",
  identifier: "SpvDetail",
});

export type ScreenerEntry = {
  readonly columns?: globalThis.ReadonlyArray<FieldRef> | null;
  readonly created_at: string;
  readonly filters: globalThis.ReadonlyArray<SearchFilter>;
  readonly id: string;
  readonly name: string;
  readonly shared: boolean;
  readonly sorts?: globalThis.ReadonlyArray<SortSpec> | null;
  readonly updated_at: string;
} & { readonly [x: string]: Schema.Json };

export const ScreenerEntry = Schema.StructWithRest(
  Schema.Struct({
    columns: Schema.optionalKey(
      Schema.Union([Schema.Array(FieldRef), Schema.Null]).annotate({
        description: "Field references included when running this screener.",
      }),
    ),
    created_at: Schema.String.annotate({ format: "date-time" }),
    filters: Schema.Array(SearchFilter),
    id: Schema.String.annotate({ format: "uuid" }),
    name: Schema.String,
    shared: Schema.Boolean.annotate({
      description: "Whether any user may fetch this screener by id.",
    }),
    sorts: Schema.optionalKey(
      Schema.Union([Schema.Array(SortSpec), Schema.Null]),
    ),
    updated_at: Schema.String.annotate({ format: "date-time" }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "A saved screener configuration entry",
  identifier: "ScreenerEntry",
});

export type ScreenerEntryList = globalThis.ReadonlyArray<ScreenerEntry>;

export const ScreenerEntryList = Schema.Array(ScreenerEntry).annotate({
  identifier: "ScreenerEntryList",
});

export type CreateScreenerRequest = {
  readonly columns?: globalThis.ReadonlyArray<FieldRef> | null;
  readonly filters?: globalThis.ReadonlyArray<SearchFilter> | null;
  readonly name?: string | null;
  readonly shared?: boolean | null;
  readonly sorts?: globalThis.ReadonlyArray<SortSpec> | null;
} & { readonly [x: string]: Schema.Json };

export const CreateScreenerRequest = Schema.StructWithRest(
  Schema.Struct({
    columns: Schema.optionalKey(
      Schema.Union([Schema.Array(FieldRef), Schema.Null]).annotate({
        description:
          "Structured field references to include when running this screener",
      }),
    ),
    filters: Schema.optionalKey(
      Schema.Union([Schema.Array(SearchFilter), Schema.Null]).annotate({
        description: "Structured search filter criteria",
      }),
    ),
    name: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "The name for this screener configuration",
      }),
    ),
    shared: Schema.optionalKey(
      Schema.Union([Schema.Boolean, Schema.Null]).annotate({
        description:
          "Whether any user may fetch this screener by id. Omit to leave the\nexisting value unchanged (defaults to `false` when creating).",
      }),
    ),
    sorts: Schema.optionalKey(
      Schema.Union([Schema.Array(SortSpec), Schema.Null]).annotate({
        description: "Multi-field sort specifications",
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
    "Request body for creating or updating a saved screener configuration",
  identifier: "CreateScreenerRequest",
});

export type PatchScreenerRequest = {
  readonly columns?: globalThis.ReadonlyArray<FieldRef> | null;
  readonly filters?: globalThis.ReadonlyArray<SearchFilter> | null;
  readonly name?: string | null;
  readonly shared?: boolean | null;
  readonly sorts?: globalThis.ReadonlyArray<SortSpec> | null;
};

export const PatchScreenerRequest = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.Union([Schema.Array(FieldRef), Schema.Null]).annotate({
      description:
        "Structured field references to include when running this screener.\nOmit or send `null` to leave unchanged; `[]` clears the stored columns.",
    }),
  ),
  filters: Schema.optionalKey(
    Schema.Union([Schema.Array(SearchFilter), Schema.Null]).annotate({
      description:
        "Structured search filter criteria. Omit or send `null` to leave\nunchanged; `[]` clears the stored filters.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        "The name for this screener configuration. Omit or send `null` to\nleave unchanged. Cannot be set to an empty string.",
    }),
  ),
  shared: Schema.optionalKey(
    Schema.Union([Schema.Boolean, Schema.Null]).annotate({
      description:
        "Whether any user may fetch this screener by id. Omit or send `null`\nto leave unchanged. `false` is a value, not a clear.",
    }),
  ),
  sorts: Schema.optionalKey(
    Schema.Union([Schema.Array(SortSpec), Schema.Null]).annotate({
      description:
        "Multi-field sort specifications. Omit or send `null` to leave\nunchanged; `[]` clears the stored sort.",
    }),
  ),
}).annotate({
  description:
    'Request body for partially updating a saved screener configuration.\n\nEvery field is optional. Omitting a field, or sending it as `null`, leaves\nthe stored value unchanged. Sending a field\'s empty value clears it:\n`columns: []` clears the stored columns, `sorts: []` clears the stored\nsort, and `filters: []` clears the stored filters. `name` has no empty\nvalue that clears it -- `name: ""` is rejected. `shared` has no empty\nvalue either -- `shared: false` sets it to `false`, it does not clear\nanything.\n\nUnknown fields are rejected.',
  identifier: "PatchScreenerRequest",
});

export type Pagination = string;

export const Pagination = Schema.String.annotate({
  description: "Base64URL-encoded pagination token",
  format: "byte",
  identifier: "Pagination",
});

export type ScreenerSearchRequest = {
  readonly page_size?: number | null;
  readonly page_token?: null | Pagination;
  readonly columns?: globalThis.ReadonlyArray<FieldRef> | null;
  readonly filters?: globalThis.ReadonlyArray<SearchFilter> | null;
  readonly sort_case_sensitive?: boolean | null;
  readonly sorts?: globalThis.ReadonlyArray<SortSpec> | null;
} & { readonly [x: string]: Schema.Json };

export const ScreenerSearchRequest = Schema.StructWithRest(
  Schema.Struct({
    page_size: Schema.optionalKey(
      Schema.Union([
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
        Schema.Null,
      ]).annotate({
        description:
          "The number of items to return per page (only used when page_token is not provided)",
      }),
    ),
    page_token: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend((): Schema.Codec<Pagination> => Pagination).annotate({
            description:
              "Token for retrieving the next page of results. Contains encoded pagination state (limit + offset).\nWhen provided, page_size is ignored.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
    columns: Schema.optionalKey(
      Schema.Union([Schema.Array(FieldRef), Schema.Null]).annotate({
        description: "Subset of fields to include in the response.",
      }),
    ),
    filters: Schema.optionalKey(
      Schema.Union([Schema.Array(SearchFilter), Schema.Null]).annotate({
        description: "Filter conditions to apply.",
      }),
    ),
    sort_case_sensitive: Schema.optionalKey(
      Schema.Union([Schema.Boolean, Schema.Null]).annotate({
        description:
          "Whether string sorts should be case-sensitive (default: false).",
      }),
    ),
    sorts: Schema.optionalKey(
      Schema.Union([Schema.Array(SortSpec), Schema.Null]).annotate({
        description: "Multi-field sort specifications.",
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
  description: "Request body for POST /screener.",
  examples: [
    {
      columns: [{ name: "market_cap" }, { name: "price" }, { name: "volume" }],
      filters: [
        {
          left: { name: "market_cap" },
          op: { name: "GREATER_OR_EQUAL" },
          right: [{ value: 1000000000 }],
        },
      ],
      page_size: 25,
      sorts: [{ direction: "DESC", field: { name: "market_cap" } }],
    },
  ],
  identifier: "ScreenerSearchRequest",
});

export type ScreenerColumn = {
  readonly field: FieldRef;
  readonly name: string;
  readonly type?: string | null;
  readonly value: number | string | null;
} & { readonly [x: string]: Schema.Json };

export const ScreenerColumn = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.suspend((): Schema.Codec<FieldRef> => FieldRef).annotate({
      description:
        "Field reference (same shape as filter/sort field references)",
    }),
    name: Schema.String.annotate({
      description: "Human-readable display name for this field",
      examples: ["Market Cap"],
    }),
    type: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          'Value format hint: "CURR_USD", "PERCENT", etc. Omitted when not applicable.\nWhen a null/undefined value is observed, it indicates it does not apply.',
      }),
    ),
    value: Schema.Union([Schema.Finite, Schema.String, Schema.Null], {
      mode: "oneOf",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "A single column in the screener search response.",
  examples: [
    {
      field: { name: "market_cap", value_type: "DECIMAL" },
      name: "Market Cap",
      type: "CURR_USD",
      value: "2890000000000",
    },
  ],
  identifier: "ScreenerColumn",
});

export type ScreenerRow = globalThis.ReadonlyArray<ScreenerColumn>;

export const ScreenerRow = Schema.Array(ScreenerColumn).annotate({
  description: "A single row of screener columns for one instrument.",
  identifier: "ScreenerRow",
});

export type ScreenerRowList = globalThis.ReadonlyArray<ScreenerRow>;

export const ScreenerRowList = Schema.Array(ScreenerRow).annotate({
  identifier: "ScreenerRowList",
});

export type Enums = {
  readonly builtin_variable: globalThis.ReadonlyArray<string>;
  readonly category: globalThis.ReadonlyArray<string>;
  readonly date_unit: globalThis.ReadonlyArray<string>;
  readonly format: globalThis.ReadonlyArray<string>;
  readonly lookback: globalThis.ReadonlyArray<string>;
  readonly modifier_op: globalThis.ReadonlyArray<string>;
  readonly operator: globalThis.ReadonlyArray<string>;
  readonly operator_arg: globalThis.ReadonlyArray<string>;
  readonly period: globalThis.ReadonlyArray<string>;
  readonly value_type: globalThis.ReadonlyArray<string>;
} & { readonly [x: string]: Schema.Json };

export const Enums = Schema.StructWithRest(
  Schema.Struct({
    builtin_variable: Schema.Array(Schema.String).annotate({
      description:
        'The built-in variable names, e.g. `"today"`, `"start_of_year"`.',
    }),
    category: Schema.Array(Schema.String).annotate({
      description: '`FieldCategory` variants, e.g. `"PROFILE"`, `"VALUATION"`.',
    }),
    date_unit: Schema.Array(Schema.String).annotate({
      description: 'The modifier date units, e.g. `"DAY"`, `"YEAR"`.',
    }),
    format: Schema.Array(Schema.String).annotate({
      description: '`FieldFormat` variants, e.g. `"CURRENCY"`, `"PERCENT"`.',
    }),
    lookback: Schema.Array(Schema.String).annotate({
      description:
        '`FieldLookback` variants, e.g. `"ONE_WEEK"`, `"YEAR_TO_DATE"`.',
    }),
    modifier_op: Schema.Array(Schema.String).annotate({
      description: 'The modifier operation names, `"ADD"` and `"SUBTRACT"`.',
    }),
    operator: Schema.Array(Schema.String).annotate({
      description: '`FilterOperator` variants, e.g. `"BETWEEN"`, `"ONE_OF"`.',
    }),
    operator_arg: Schema.Array(Schema.String).annotate({
      description: 'The modifier arg forms, e.g. `"LEFT_INCLUSIVE"`.',
    }),
    period: Schema.Array(Schema.String).annotate({
      description: '`FieldPeriod` variants, e.g. `"QUARTER"`, `"ANNUAL"`.',
    }),
    value_type: Schema.Array(Schema.String).annotate({
      description: '`FieldValueType` variants, e.g. `"DECIMAL"`, `"DATE"`.',
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "The enum universes every other section's values are drawn from.",
  identifier: "Enums",
});

export type FieldColumns = {
  readonly description: globalThis.ReadonlyArray<string>;
  readonly display_name: globalThis.ReadonlyArray<string>;
  readonly kind: globalThis.ReadonlyArray<number>;
  readonly name: globalThis.ReadonlyArray<string>;
} & { readonly [x: string]: Schema.Json };

export const FieldColumns = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.Array(Schema.String).annotate({
      description: "A human-readable description of the field.",
    }),
    display_name: Schema.Array(Schema.String).annotate({
      description:
        "The display name of the column when no `period` / `lookback` is set.",
    }),
    kind: Schema.Array(
      Schema.Number.annotate({ format: "int32" })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
    ).annotate({ description: "Index into `Catalog::kinds`." }),
    name: Schema.Array(Schema.String).annotate({
      description:
        "The base field name, as accepted in a request's `left.name` /\n`right[].variable` field reference.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Struct-of-arrays: all four fields are the same length, index `i` is one\nfield.",
  identifier: "FieldColumns",
});

export type Combination = {
  readonly lookback?: string | null;
  readonly period?: string | null;
} & { readonly [x: string]: Schema.Json };

export const Combination = Schema.StructWithRest(
  Schema.Struct({
    lookback: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "The lookback, a member of `enums.lookback`.",
      }),
    ),
    period: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: "The period, a member of `enums.period`.",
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
    "A single combination, expressed with the API's own parameter names.\n\nAt most one of `period` / `lookback` is set; a combination with neither\nselects the field's current or most recent value.",
  identifier: "Combination",
});

export type FieldKind = {
  readonly category: string;
  readonly combinations: globalThis.ReadonlyArray<Combination>;
  readonly default_combination: Combination;
  readonly format: string;
  readonly value_type: string;
} & { readonly [x: string]: Schema.Json };

export const FieldKind = Schema.StructWithRest(
  Schema.Struct({
    category: Schema.String.annotate({
      description: "The field's category, a member of `enums.category`.",
    }),
    combinations: Schema.Array(Combination).annotate({
      description:
        "Ordered, in declaration order. The empty combination is the current\nor most recent value.",
    }),
    default_combination: Schema.suspend(
      (): Schema.Codec<Combination> => Combination,
    ).annotate({
      description:
        "The combination a bare field reference resolves to: the field's\ncurrent or most recent value when the kind offers it, otherwise the\nkind's default `period` / `lookback`.",
    }),
    format: Schema.String.annotate({
      description: "The field's format, a member of `enums.format`.",
    }),
    value_type: Schema.String.annotate({
      description: "The field's value type, a member of `enums.value_type`.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "One deduplicated `(category, format, value_type, combinations, default\ncombination)` tuple; `fields.kind[i]` indexes into `Catalog::kinds`.",
  identifier: "FieldKind",
});

export type ModifierArg = {
  readonly default?: string | null;
  readonly kind: string;
  readonly note: string;
  readonly position: number;
  readonly ref?: string | null;
  readonly required: boolean;
} & { readonly [x: string]: Schema.Json };

export const ModifierArg = Schema.StructWithRest(
  Schema.Struct({
    default: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "For optional args: the value used when the arg is omitted.",
      }),
    ),
    kind: Schema.String.annotate({ description: '`"NUMBER"` or `"ENUM"`.' }),
    note: Schema.String.annotate({
      description: "The arg's meaning and constraints.",
    }),
    position: Schema.Number.annotate({
      description: "Zero-based position in the `args` array.",
      format: "int32",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ref: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          'For `"ENUM"` args: the `enums` list the value must be a member of.',
      }),
    ),
    required: Schema.Boolean.annotate({
      description: "Whether the arg must be present in every modifier use.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "One positional `modifier.args` slot.",
  identifier: "ModifierArg",
});

export type ModifierDef = {
  readonly args: globalThis.ReadonlyArray<ModifierArg>;
  readonly name: string;
} & { readonly [x: string]: Schema.Json };

export const ModifierDef = Schema.StructWithRest(
  Schema.Struct({
    args: Schema.Array(ModifierArg).annotate({
      description: "The positional `args` slots, in order.",
    }),
    name: Schema.String.annotate({
      description:
        'The modifier operation name: one of `"ADD"` or `"SUBTRACT"`.',
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "A modifier operation and the positional `args` each context accepts.",
  identifier: "ModifierDef",
});

export type Rules = {
  readonly api_name_composition: string;
  readonly axes: string;
  readonly defaults: string;
  readonly modifiers: string;
  readonly operators: string;
  readonly variables: string;
} & { readonly [x: string]: Schema.Json };

export const Rules = Schema.StructWithRest(
  Schema.Struct({
    api_name_composition: Schema.String.annotate({
      description:
        "Requests and response `field` objects use the same reference shape:\nbase name plus at most one of `period` / `lookback`;\n`default_response_fields` (the POST default column set when `columns`\nis omitted) carries api_names, each decoding via `suffixes`.",
    }),
    axes: Schema.String.annotate({
      description:
        "At most one of `period` / `lookback`; the empty combination selects\nthe field's current or most recent value.",
    }),
    defaults: Schema.String.annotate({
      description:
        "Omitting both is always valid; it resolves to the field's current or\nmost recent value when the kind offers it, otherwise to\n`default_combination`.",
    }),
    modifiers: Schema.String.annotate({
      description:
        "Where `modifier` is legal, its `args` forms, and unit semantics.",
    }),
    operators: Schema.String.annotate({
      description: "Filter operator value counts for the `right` array.",
    }),
    variables: Schema.String.annotate({
      description:
        "Built-in variables and field references in `right[].variable`.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Request-side semantics: how to turn the catalog data into a valid\n`POST /screener` call.",
  identifier: "Rules",
});

export type VariableDef = {
  readonly description: string;
  readonly name: string;
  readonly resolves_to: string;
} & { readonly [x: string]: Schema.Json };

export const VariableDef = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.String.annotate({
      description:
        "A human-readable description of what the variable resolves to.",
    }),
    name: Schema.String.annotate({
      description:
        "The variable name as accepted in `filters[].right[].variable`.",
    }),
    resolves_to: Schema.String.annotate({
      description:
        "What the variable resolves to at call time (`DATE` for all built-ins).",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "A built-in variable, as accepted in `filters[].right[].variable`.",
  identifier: "VariableDef",
});

export type Catalog = {
  readonly default_response_fields: globalThis.ReadonlyArray<string>;
  readonly enums: Enums;
  readonly fields: FieldColumns;
  readonly kinds: globalThis.ReadonlyArray<FieldKind>;
  readonly modifiers: globalThis.ReadonlyArray<ModifierDef>;
  readonly operators_by_value_type: {
    readonly [x: string]: globalThis.ReadonlyArray<string>;
  };
  readonly rules: Rules;
  readonly suffixes: { readonly [x: string]: string };
  readonly variables: globalThis.ReadonlyArray<VariableDef>;
} & { readonly [x: string]: Schema.Json };

export const Catalog = Schema.StructWithRest(
  Schema.Struct({
    default_response_fields: Schema.Array(Schema.String).annotate({
      description:
        "The `api_name`s that resolve to the POST default column set when\n`columns` is omitted.",
    }),
    enums: Schema.suspend((): Schema.Codec<Enums> => Enums).annotate({
      description:
        "The enum universes every other section's values are drawn from.",
    }),
    fields: Schema.suspend(
      (): Schema.Codec<FieldColumns> => FieldColumns,
    ).annotate({
      description: "Struct-of-arrays of the remaining per-field scalars.",
    }),
    kinds: Schema.Array(FieldKind).annotate({
      description:
        "The deduplicated `(category, format, value_type, combinations,\ndefault combination)` tuples; `fields.kind[i]` indexes into this.",
    }),
    modifiers: Schema.Array(ModifierDef).annotate({
      description: "The modifier operations and their legal `args` forms.",
    }),
    operators_by_value_type: Schema.Record(
      Schema.String,
      Schema.Array(Schema.String),
    )
      .annotate({
        description: "`value_type` -> canonically-ordered valid operators.",
      })
      .check(
        Schema.isPropertyNames(Schema.String).annotate({
          expected: "an object with property names matching the schema",
        }),
      ),
    rules: Schema.suspend((): Schema.Codec<Rules> => Rules).annotate({
      description:
        "Request-side semantics for turning the data into a valid call.",
    }),
    suffixes: Schema.Record(Schema.String, Schema.String)
      .annotate({
        description:
          "Axis token -> abbreviation, for every token in use in `kinds`.",
      })
      .check(
        Schema.isPropertyNames(Schema.String).annotate({
          expected: "an object with property names matching the schema",
        }),
      ),
    variables: Schema.Array(VariableDef).annotate({
      description:
        "The built-in variables accepted in `filters[].right[].variable`.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "The complete screener field catalog, serialized as the `data` payload of\n`GET /screener/catalog`.",
  identifier: "Catalog",
});

export type Version = { readonly version: string } & {
  readonly [x: string]: Schema.Json;
};

export const Version = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.String.annotate({ description: "API version string" }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ description: "API version information", identifier: "Version" });

export type WatchlistEntry = {
  readonly created_at: string;
  readonly id: string;
  readonly name: string;
} & { readonly [x: string]: Schema.Json };

export const WatchlistEntry = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.String.annotate({
      description: "The timestamp when the watchlist was created.",
      format: "date-time",
    }),
    id: Schema.String.annotate({
      description: "The unique identifier for the watchlist.",
      format: "uuid",
    }),
    name: Schema.String.annotate({
      description: "The user-provided watchlist name.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Represents a user watchlist.",
  identifier: "WatchlistEntry",
});

export type WatchlistEntryList = globalThis.ReadonlyArray<WatchlistEntry>;

export const WatchlistEntryList = Schema.Array(WatchlistEntry).annotate({
  identifier: "WatchlistEntryList",
});

export type CreateWatchlistRequest = { readonly name: string } & {
  readonly [x: string]: Schema.Json;
};

export const CreateWatchlistRequest = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: "The desired watchlist name.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Create watchlist request payload.",
  identifier: "CreateWatchlistRequest",
});

export type WatchlistItemEntry = {
  readonly added_at: string;
  readonly added_price?: string | null;
  readonly id: string;
  readonly instrument?: null | Instrument;
} & { readonly [x: string]: Schema.Json };

export const WatchlistItemEntry = Schema.StructWithRest(
  Schema.Struct({
    added_at: Schema.String.annotate({
      description: "When the item was added",
      format: "date-time",
    }),
    added_price: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Price when the item was added\nWhen a null/undefined value is observed, it indicates that there is no available data.",
      }),
    ),
    id: Schema.String.annotate({ description: "Item ID", format: "uuid" }),
    instrument: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Null,
          Schema.suspend((): Schema.Codec<Instrument> => Instrument).annotate({
            description:
              "Instrument details\nWhen a null/undefined value is observed, it indicates that there is no available data.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "A single item in a watchlist",
  identifier: "WatchlistItemEntry",
});

export type WatchlistDetail = {
  readonly created_at: string;
  readonly id: string;
  readonly items: globalThis.ReadonlyArray<WatchlistItemEntry>;
  readonly name: string;
} & { readonly [x: string]: Schema.Json };

export const WatchlistDetail = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.String.annotate({
      description: "The timestamp when the watchlist was created.",
      format: "date-time",
    }),
    id: Schema.String.annotate({
      description: "The unique identifier for the watchlist.",
      format: "uuid",
    }),
    items: Schema.Array(WatchlistItemEntry).annotate({
      description: "Items in the watchlist",
    }),
    name: Schema.String.annotate({
      description: "The user-provided watchlist name.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Detailed watchlist with all items",
  identifier: "WatchlistDetail",
});

export type AddWatchlistItemRequest = {
  readonly instrument_id: InstrumentIdOrSymbol;
} & { readonly [x: string]: Schema.Json };

export const AddWatchlistItemRequest = Schema.StructWithRest(
  Schema.Struct({
    instrument_id: Schema.suspend(
      (): Schema.Codec<InstrumentIdOrSymbol> => InstrumentIdOrSymbol,
    ).annotate({
      description:
        "Instrument ID (UUID) or symbol (equity ticker or OSI option symbol).",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Request to add an instrument to a watchlist",
  identifier: "AddWatchlistItemRequest",
});

export type AddWatchlistItemData = { readonly item_id: string } & {
  readonly [x: string]: Schema.Json;
};

export const AddWatchlistItemData = Schema.StructWithRest(
  Schema.Struct({
    item_id: Schema.String.annotate({
      description: "ID of the created item",
      format: "uuid",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Response data for adding a watchlist item",
  identifier: "AddWatchlistItemData",
});

export type GetAccountsQuery = {
  readonly page_size?: number;
  readonly page_token?: string;
  readonly account_id?: string;
  readonly account_name?: string;
};

export const GetAccountsQuery = Schema.Struct({
  page_size: Schema.optionalKey(
    Schema.Number.annotate({ default: 1000, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  page_token: Schema.optionalKey(
    Schema.String.annotate({
      description: "Base64URL-encoded pagination token",
      format: "byte",
    }),
  ),
  account_id: Schema.optionalKey(Schema.String),
  account_name: Schema.optionalKey(Schema.String),
});

export type GetAccounts200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: AccountList;
} & { readonly [x: string]: Schema.Json };

export const GetAccounts200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: AccountList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetAccounts403 = ApiError;

export const GetAccounts403 = ApiError;

export type GetAccounts500 = ApiError;

export const GetAccounts500 = ApiError;

export type GetAccountByIdPathParams = { readonly account_id: I64 };

export const GetAccountByIdPathParams = Schema.Struct({ account_id: I64 });

export type GetAccountById200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: AccountWithPersonalDetails;
} & { readonly [x: string]: Schema.Json };

export const GetAccountById200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: AccountWithPersonalDetails,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetAccountById403 = ApiError;

export const GetAccountById403 = ApiError;

export type GetAccountById404 = ApiError;

export const GetAccountById404 = ApiError;

export type GetAccountById500 = ApiError;

export const GetAccountById500 = ApiError;

export type PatchAccountByIdPathParams = { readonly account_id: I64 };

export const PatchAccountByIdPathParams = Schema.Struct({ account_id: I64 });

export type PatchAccountByIdRequestJson = UpdateAccountSettingsRequest;

export const PatchAccountByIdRequestJson = UpdateAccountSettingsRequest;

export type PatchAccountById200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: AccountSettings;
} & { readonly [x: string]: Schema.Json };

export const PatchAccountById200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: AccountSettings,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type PatchAccountById400 = ApiError;

export const PatchAccountById400 = ApiError;

export type PatchAccountById403 = ApiError;

export const PatchAccountById403 = ApiError;

export type PatchAccountById404 = ApiError;

export const PatchAccountById404 = ApiError;

export type PatchAccountById500 = ApiError;

export const PatchAccountById500 = ApiError;

export type GetAccountBalancesPathParams = { readonly account_id: I64 };

export const GetAccountBalancesPathParams = Schema.Struct({ account_id: I64 });

export type GetAccountBalancesQuery = {
  readonly top_margin_contributors_limit?: number;
};

export const GetAccountBalancesQuery = Schema.Struct({
  top_margin_contributors_limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
});

export type GetAccountBalances200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: AccountBalances;
} & { readonly [x: string]: Schema.Json };

export const GetAccountBalances200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: AccountBalances,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetAccountBalances403 = ApiError;

export const GetAccountBalances403 = ApiError;

export type GetAccountBalances404 = ApiError;

export const GetAccountBalances404 = ApiError;

export type GetAccountBalances500 = ApiError;

export const GetAccountBalances500 = ApiError;

export type GetExecutionsPathParams = { readonly account_id: I64 };

export const GetExecutionsPathParams = Schema.Struct({ account_id: I64 });

export type GetExecutionsQuery = {
  readonly instrument_ids?: globalThis.ReadonlyArray<string>;
  readonly order_ids?: globalThis.ReadonlyArray<string>;
  readonly underlying_instrument_ids?: globalThis.ReadonlyArray<string>;
  readonly page_size?: number;
  readonly page_token?: string;
  readonly from?: string;
  readonly to?: string;
};

export const GetExecutionsQuery = Schema.Struct({
  instrument_ids: Schema.optionalKey(
    commaSeparated(
      Schema.Array(
        Schema.String.annotate({
          description:
            "Instrument identifier: either an instrument UUID or a symbol (symbol for equities, OSI for options). Non-UUID inputs are resolved server-side.",
        }).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
      ),
    ),
  ),
  order_ids: Schema.optionalKey(commaSeparated(Schema.Array(Schema.String))),
  underlying_instrument_ids: Schema.optionalKey(
    commaSeparated(
      Schema.Array(
        Schema.String.annotate({
          description:
            "Instrument identifier: either an instrument UUID or a symbol (symbol for equities, OSI for options). Non-UUID inputs are resolved server-side.",
        }).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
      ),
    ),
  ),
  page_size: Schema.optionalKey(
    Schema.Number.annotate({ default: 1000, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  page_token: Schema.optionalKey(
    Schema.String.annotate({
      description: "Base64URL-encoded pagination token",
      format: "byte",
    }),
  ),
  from: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
  to: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
});

export type GetExecutions200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: ExecutionList;
} & { readonly [x: string]: Schema.Json };

export const GetExecutions200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: ExecutionList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetExecutions400 = ApiError;

export const GetExecutions400 = ApiError;

export type GetExecutions403 = ApiError;

export const GetExecutions403 = ApiError;

export type GetExecutions500 = ApiError;

export const GetExecutions500 = ApiError;

export type GetLocatesPathParams = { readonly account_id: number };

export const GetLocatesPathParams = Schema.Struct({
  account_id: Schema.Number.annotate({ format: "int64" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
});

export type GetLocatesQuery = {
  readonly effective_date?: string;
  readonly status?: globalThis.ReadonlyArray<
    "REQUESTED" | "ACCEPTED" | "REJECTED" | "EXPIRED"
  >;
  readonly instrument_ids?: globalThis.ReadonlyArray<InstrumentIdOrSymbol>;
};

export const GetLocatesQuery = Schema.Struct({
  effective_date: Schema.optionalKey(
    Schema.String.annotate({ format: "date" }),
  ),
  status: Schema.optionalKey(
    commaSeparated(
      Schema.Array(
        Schema.Literals([
          "REQUESTED",
          "ACCEPTED",
          "REJECTED",
          "EXPIRED",
        ]).annotate({
          description:
            "The presented status of a locate: the locate-request lifecycle plus\n`EXPIRED` for accepted locates whose effective date has passed.",
        }),
      ),
    ),
  ),
  instrument_ids: Schema.optionalKey(
    commaSeparated(Schema.Array(InstrumentIdOrSymbol)),
  ),
});

export type GetLocates200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: LocateList;
} & { readonly [x: string]: Schema.Json };

export const GetLocates200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: LocateList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetLocates401 = ApiError;

export const GetLocates401 = ApiError;

export type GetLocates403 = ApiError;

export const GetLocates403 = ApiError;

export type GetLocates404 = ApiError;

export const GetLocates404 = ApiError;

export type GetLocates500 = ApiError;

export const GetLocates500 = ApiError;

export type GetLocateByIdPathParams = {
  readonly account_id: number;
  readonly id: string;
};

export const GetLocateByIdPathParams = Schema.Struct({
  account_id: Schema.Number.annotate({ format: "int64" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  id: Schema.String,
});

export type GetLocateById200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: Locate;
} & { readonly [x: string]: Schema.Json };

export const GetLocateById200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: Locate,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetLocateById401 = ApiError;

export const GetLocateById401 = ApiError;

export type GetLocateById403 = ApiError;

export const GetLocateById403 = ApiError;

export type GetLocateById404 = ApiError;

export const GetLocateById404 = ApiError;

export type GetLocateById500 = ApiError;

export const GetLocateById500 = ApiError;

export type GetNonTradeActivitiesPathParams = { readonly account_id: number };

export const GetNonTradeActivitiesPathParams = Schema.Struct({
  account_id: Schema.Number.annotate({ format: "int64" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
});

export type GetNonTradeActivitiesQuery = {
  readonly page_size?: number;
  readonly page_token?: string;
  readonly from?: string;
  readonly to?: string;
  readonly activity_type?: globalThis.ReadonlyArray<
    | "MONEY_MOVEMENT"
    | "INTEREST"
    | "FEE"
    | "DIVIDEND"
    | "OPTION_EVENT"
    | "TRANSFER"
    | "CORPORATE_ACTION"
    | "TAX_WITHHOLDING"
    | "ADJUSTMENT"
    | "REWARDS"
    | "OTHER"
  >;
};

export const GetNonTradeActivitiesQuery = Schema.Struct({
  page_size: Schema.optionalKey(
    Schema.Number.annotate({ default: 50, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
  ),
  page_token: Schema.optionalKey(
    Schema.String.annotate({
      description: "Base64URL-encoded pagination token",
      format: "byte",
    }),
  ),
  from: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
  to: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
  activity_type: Schema.optionalKey(
    commaSeparated(
      Schema.Array(
        Schema.Literals([
          "MONEY_MOVEMENT",
          "INTEREST",
          "FEE",
          "DIVIDEND",
          "OPTION_EVENT",
          "TRANSFER",
          "CORPORATE_ACTION",
          "TAX_WITHHOLDING",
          "ADJUSTMENT",
          "REWARDS",
          "OTHER",
        ]).annotate({ description: "Type of an activity." }),
      ),
    ),
  ),
});

export type GetNonTradeActivities200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: NonTradeActivityList;
} & { readonly [x: string]: Schema.Json };

export const GetNonTradeActivities200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: NonTradeActivityList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetNonTradeActivities403 = ApiError;

export const GetNonTradeActivities403 = ApiError;

export type GetNonTradeActivities404 = ApiError;

export const GetNonTradeActivities404 = ApiError;

export type GetNonTradeActivities500 = ApiError;

export const GetNonTradeActivities500 = ApiError;

export type GetOrdersPathParams = { readonly account_id: I64 };

export const GetOrdersPathParams = Schema.Struct({ account_id: I64 });

export type GetOrdersQuery = {
  readonly page_size?: number;
  readonly page_token?: string;
  readonly order_ids?: globalThis.ReadonlyArray<string>;
  readonly status?: globalThis.ReadonlyArray<
    | "PENDING_NEW"
    | "QUEUED"
    | "PENDING_TRIGGER"
    | "NEW"
    | "PARTIALLY_FILLED"
    | "FILLED"
    | "CANCELED"
    | "REJECTED"
    | "EXPIRED"
    | "PENDING_CANCEL"
    | "PENDING_REPLACE"
    | "REPLACED"
    | "DONE_FOR_DAY"
    | "STOPPED"
    | "SUSPENDED"
    | "CALCULATED"
    | "OTHER"
  >;
  readonly symbol?: string;
  readonly instrument_ids?: globalThis.ReadonlyArray<InstrumentIdOrSymbol>;
  readonly instrument_type?: "COMMON_STOCK" | "INDEX" | "OPTION" | "CASH";
  readonly underlying_instrument_ids?: globalThis.ReadonlyArray<InstrumentIdOrSymbol>;
  readonly is_multi_leg?: boolean;
  readonly "updated_at.gt"?: string;
  readonly "updated_at.gte"?: string;
  readonly "updated_at.lt"?: string;
  readonly "updated_at.lte"?: string;
  readonly from?: string;
  readonly to?: string;
};

export const GetOrdersQuery = Schema.Struct({
  page_size: Schema.optionalKey(
    Schema.Number.annotate({ default: 100, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  page_token: Schema.optionalKey(
    Schema.String.annotate({
      description: "Base64URL-encoded pagination token",
      format: "byte",
    }),
  ),
  order_ids: Schema.optionalKey(commaSeparated(Schema.Array(Schema.String))),
  status: Schema.optionalKey(
    commaSeparated(
      Schema.Array(
        Schema.Literals([
          "PENDING_NEW",
          "QUEUED",
          "PENDING_TRIGGER",
          "NEW",
          "PARTIALLY_FILLED",
          "FILLED",
          "CANCELED",
          "REJECTED",
          "EXPIRED",
          "PENDING_CANCEL",
          "PENDING_REPLACE",
          "REPLACED",
          "DONE_FOR_DAY",
          "STOPPED",
          "SUSPENDED",
          "CALCULATED",
          "OTHER",
        ]).annotate({ description: "Order status" }),
      ),
    ),
  ),
  symbol: Schema.optionalKey(Schema.String),
  instrument_ids: Schema.optionalKey(
    commaSeparated(Schema.Array(InstrumentIdOrSymbol)),
  ),
  instrument_type: Schema.optionalKey(
    Schema.Literals(["COMMON_STOCK", "INDEX", "OPTION", "CASH"]).annotate({
      description: "Security type",
    }),
  ),
  underlying_instrument_ids: Schema.optionalKey(
    commaSeparated(Schema.Array(InstrumentIdOrSymbol)),
  ),
  is_multi_leg: Schema.optionalKey(Schema.Boolean),
  "updated_at.gt": Schema.optionalKey(Schema.String),
  "updated_at.gte": Schema.optionalKey(Schema.String),
  "updated_at.lt": Schema.optionalKey(Schema.String),
  "updated_at.lte": Schema.optionalKey(Schema.String),
  from: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
  to: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
});

export type GetOrders200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: OrderList;
} & { readonly [x: string]: Schema.Json };

export const GetOrders200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: OrderList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetOrders403 = ApiError;

export const GetOrders403 = ApiError;

export type GetOrders404 = ApiError;

export const GetOrders404 = ApiError;

export type GetOrders500 = ApiError;

export const GetOrders500 = ApiError;

export type SubmitOrdersPathParams = { readonly account_id: I64 };

export const SubmitOrdersPathParams = Schema.Struct({ account_id: I64 });

export type SubmitOrdersRequestJson =
  globalThis.ReadonlyArray<OrderSubmissionRequest>;

export const SubmitOrdersRequestJson = Schema.Array(OrderSubmissionRequest);

export type SubmitOrders200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: OrderList;
} & { readonly [x: string]: Schema.Json };

export const SubmitOrders200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: OrderList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type SubmitOrders400 = ApiError;

export const SubmitOrders400 = ApiError;

export type SubmitOrders403 = ApiError;

export const SubmitOrders403 = ApiError;

export type SubmitOrders422 = ApiError;

export const SubmitOrders422 = ApiError;

export type SubmitOrders500 = ApiError;

export const SubmitOrders500 = ApiError;

export type CancelAllOpenOrdersPathParams = { readonly account_id: I64 };

export const CancelAllOpenOrdersPathParams = Schema.Struct({ account_id: I64 });

export type CancelAllOpenOrdersQuery = {
  readonly side?: "BUY" | "SELL";
  readonly type?:
    | "MARKET"
    | "LIMIT"
    | "STOP"
    | "STOP_LIMIT"
    | "TRAILING_STOP"
    | "TRAILING_STOP_LIMIT"
    | "OTHER";
  readonly instrument_type?: "COMMON_STOCK" | "INDEX" | "OPTION" | "CASH";
  readonly instrument_ids?: globalThis.ReadonlyArray<InstrumentIdOrSymbol>;
};

export const CancelAllOpenOrdersQuery = Schema.Struct({
  side: Schema.optionalKey(
    Schema.Literals(["BUY", "SELL"]).annotate({
      description: "Side of the order (BUY or SELL).",
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      "MARKET",
      "LIMIT",
      "STOP",
      "STOP_LIMIT",
      "TRAILING_STOP",
      "TRAILING_STOP_LIMIT",
      "OTHER",
    ]).annotate({ description: "Order type" }),
  ),
  instrument_type: Schema.optionalKey(
    Schema.Literals(["COMMON_STOCK", "INDEX", "OPTION", "CASH"]).annotate({
      description: "Security type",
    }),
  ),
  instrument_ids: Schema.optionalKey(
    commaSeparated(Schema.Array(InstrumentIdOrSymbol)),
  ),
});

export type CancelAllOpenOrders200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: OrderList;
} & { readonly [x: string]: Schema.Json };

export const CancelAllOpenOrders200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: OrderList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CancelAllOpenOrders400 = ApiError;

export const CancelAllOpenOrders400 = ApiError;

export type CancelAllOpenOrders403 = ApiError;

export const CancelAllOpenOrders403 = ApiError;

export type CancelAllOpenOrders404 = ApiError;

export const CancelAllOpenOrders404 = ApiError;

export type CancelAllOpenOrders500 = ApiError;

export const CancelAllOpenOrders500 = ApiError;

export type PreviewOrdersPathParams = { readonly account_id: number };

export const PreviewOrdersPathParams = Schema.Struct({
  account_id: Schema.Number.annotate({ format: "int64" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
});

export type PreviewOrdersRequestJson =
  globalThis.ReadonlyArray<OrderSubmissionRequest>;

export const PreviewOrdersRequestJson = Schema.Array(OrderSubmissionRequest);

export type PreviewOrders200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: OrderPreviewEntryList;
} & { readonly [x: string]: Schema.Json };

export const PreviewOrders200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: OrderPreviewEntryList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type PreviewOrders400 = ApiError;

export const PreviewOrders400 = ApiError;

export type PreviewOrders403 = ApiError;

export const PreviewOrders403 = ApiError;

export type PreviewOrders422 = ApiError;

export const PreviewOrders422 = ApiError;

export type PreviewOrders500 = ApiError;

export const PreviewOrders500 = ApiError;

export type PreviewOrders503 = ApiError;

export const PreviewOrders503 = ApiError;

export type GetOrderByIdPathParams = {
  readonly account_id: I64;
  readonly order_id: string;
};

export const GetOrderByIdPathParams = Schema.Struct({
  account_id: I64,
  order_id: Schema.String,
});

export type GetOrderById200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: Order;
} & { readonly [x: string]: Schema.Json };

export const GetOrderById200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: Order,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetOrderById403 = ApiError;

export const GetOrderById403 = ApiError;

export type GetOrderById404 = ApiError;

export const GetOrderById404 = ApiError;

export type GetOrderById500 = ApiError;

export const GetOrderById500 = ApiError;

export type CancelOpenOrderPathParams = {
  readonly account_id: I64;
  readonly order_id: string;
};

export const CancelOpenOrderPathParams = Schema.Struct({
  account_id: I64,
  order_id: Schema.String,
});

export type CancelOpenOrder200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: Order;
} & { readonly [x: string]: Schema.Json };

export const CancelOpenOrder200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: Order,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CancelOpenOrder403 = ApiError;

export const CancelOpenOrder403 = ApiError;

export type CancelOpenOrder404 = ApiError;

export const CancelOpenOrder404 = ApiError;

export type CancelOpenOrder500 = ApiError;

export const CancelOpenOrder500 = ApiError;

export type ReplaceOrderPathParams = {
  readonly account_id: I64;
  readonly order_id: string;
};

export const ReplaceOrderPathParams = Schema.Struct({
  account_id: I64,
  order_id: Schema.String,
});

export type ReplaceOrderRequestJson = ReplaceOrderRequest;

export const ReplaceOrderRequestJson = ReplaceOrderRequest;

export type ReplaceOrder200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: Order;
} & { readonly [x: string]: Schema.Json };

export const ReplaceOrder200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: Order,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ReplaceOrder400 = ApiError;

export const ReplaceOrder400 = ApiError;

export type ReplaceOrder403 = ApiError;

export const ReplaceOrder403 = ApiError;

export type ReplaceOrder404 = ApiError;

export const ReplaceOrder404 = ApiError;

export type ReplaceOrder500 = ApiError;

export const ReplaceOrder500 = ApiError;

export type GetPortfolioHistoryPathParams = { readonly account_id: number };

export const GetPortfolioHistoryPathParams = Schema.Struct({
  account_id: Schema.Number.annotate({ format: "int64" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
});

export type GetPortfolioHistoryQuery = {
  readonly start_date: string;
  readonly end_date?: string;
};

export const GetPortfolioHistoryQuery = Schema.Struct({
  start_date: Schema.String.annotate({ format: "date" }),
  end_date: Schema.optionalKey(Schema.String.annotate({ format: "date" })),
});

export type GetPortfolioHistory200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: PortfolioHistoryResponse;
} & { readonly [x: string]: Schema.Json };

export const GetPortfolioHistory200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: PortfolioHistoryResponse,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetPortfolioHistory207 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: PortfolioHistoryResponse;
} & { readonly [x: string]: Schema.Json };

export const GetPortfolioHistory207 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: PortfolioHistoryResponse,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetPortfolioHistory403 = ApiError;

export const GetPortfolioHistory403 = ApiError;

export type GetPortfolioHistory500 = ApiError;

export const GetPortfolioHistory500 = ApiError;

export type GetPositionsPathParams = { readonly account_id: I64 };

export const GetPositionsPathParams = Schema.Struct({ account_id: I64 });

export type GetPositionsQuery = {
  readonly page_size?: number;
  readonly page_token?: string;
  readonly instrument_ids?: globalThis.ReadonlyArray<string>;
  readonly instrument_type?: "COMMON_STOCK" | "INDEX" | "OPTION" | "CASH";
  readonly sort_by?:
    | "SYMBOL"
    | "INSTRUMENT_TYPE"
    | "QUANTITY"
    | "MARKET_VALUE"
    | "POSITION_TYPE"
    | "UNREALIZED_PNL"
    | "DAILY_UNREALIZED_PNL"
    | "DAILY_REALIZED_PNL";
  readonly sort_direction?: "ASC" | "DESC";
};

export const GetPositionsQuery = Schema.Struct({
  page_size: Schema.optionalKey(
    Schema.Number.annotate({ default: 1000, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  page_token: Schema.optionalKey(
    Schema.String.annotate({
      description: "Base64URL-encoded pagination token",
      format: "byte",
    }),
  ),
  instrument_ids: Schema.optionalKey(
    commaSeparated(Schema.Array(Schema.String.annotate({ format: "uuid" }))),
  ),
  instrument_type: Schema.optionalKey(
    Schema.Literals(["COMMON_STOCK", "INDEX", "OPTION", "CASH"]).annotate({
      description: "Security type",
    }),
  ),
  sort_by: Schema.optionalKey(
    Schema.Literals([
      "SYMBOL",
      "INSTRUMENT_TYPE",
      "QUANTITY",
      "MARKET_VALUE",
      "POSITION_TYPE",
      "UNREALIZED_PNL",
      "DAILY_UNREALIZED_PNL",
      "DAILY_REALIZED_PNL",
    ]),
  ),
  sort_direction: Schema.optionalKey(
    Schema.Literals(["ASC", "DESC"]).annotate({
      description: "Sort direction for sorted results",
    }),
  ),
});

export type GetPositions200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: PositionList;
} & { readonly [x: string]: Schema.Json };

export const GetPositions200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: PositionList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetPositions403 = ApiError;

export const GetPositions403 = ApiError;

export type GetPositions404 = ApiError;

export const GetPositions404 = ApiError;

export type GetPositions500 = ApiError;

export const GetPositions500 = ApiError;

export type ClosePositionsPathParams = { readonly account_id: I64 };

export const ClosePositionsPathParams = Schema.Struct({ account_id: I64 });

export type ClosePositionsRequestJson = null | ClosePositionRequest;

export const ClosePositionsRequestJson = Schema.Union(
  [Schema.Null, ClosePositionRequest],
  { mode: "oneOf" },
);

export type ClosePositions200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: OrderList;
} & { readonly [x: string]: Schema.Json };

export const ClosePositions200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: OrderList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ClosePositions400 = ApiError;

export const ClosePositions400 = ApiError;

export type ClosePositions403 = ApiError;

export const ClosePositions403 = ApiError;

export type ClosePositions500 = ApiError;

export const ClosePositions500 = ApiError;

export type GetPositionInstructionsPathParams = { readonly account_id: I64 };

export const GetPositionInstructionsPathParams = Schema.Struct({
  account_id: I64,
});

export type GetPositionInstructionsQuery = {
  readonly instrument_id?: InstrumentIdOrSymbol;
  readonly underlying_instrument_id?: InstrumentIdOrSymbol;
};

export const GetPositionInstructionsQuery = Schema.Struct({
  instrument_id: Schema.optionalKey(InstrumentIdOrSymbol),
  underlying_instrument_id: Schema.optionalKey(InstrumentIdOrSymbol),
});

export type GetPositionInstructions200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: PositionInstructionList;
} & { readonly [x: string]: Schema.Json };

export const GetPositionInstructions200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: PositionInstructionList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetPositionInstructions400 = ApiError;

export const GetPositionInstructions400 = ApiError;

export type GetPositionInstructions403 = ApiError;

export const GetPositionInstructions403 = ApiError;

export type GetPositionInstructions404 = ApiError;

export const GetPositionInstructions404 = ApiError;

export type GetPositionInstructions503 = ApiError;

export const GetPositionInstructions503 = ApiError;

export type SubmitPositionInstructionsPathParams = { readonly account_id: I64 };

export const SubmitPositionInstructionsPathParams = Schema.Struct({
  account_id: I64,
});

export type SubmitPositionInstructionsRequestJson =
  globalThis.ReadonlyArray<PositionInstructionSubmissionRequest>;

export const SubmitPositionInstructionsRequestJson = Schema.Array(
  PositionInstructionSubmissionRequest,
);

export type SubmitPositionInstructions200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: PositionInstructionList;
} & { readonly [x: string]: Schema.Json };

export const SubmitPositionInstructions200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: PositionInstructionList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type SubmitPositionInstructions207 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: PositionInstructionList;
} & { readonly [x: string]: Schema.Json };

export const SubmitPositionInstructions207 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: PositionInstructionList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type SubmitPositionInstructions400 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: PositionInstructionList;
} & { readonly [x: string]: Schema.Json };

export const SubmitPositionInstructions400 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: PositionInstructionList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type SubmitPositionInstructions403 = ApiError;

export const SubmitPositionInstructions403 = ApiError;

export type SubmitPositionInstructions404 = ApiError;

export const SubmitPositionInstructions404 = ApiError;

export type SubmitPositionInstructions409 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: PositionInstructionList;
} & { readonly [x: string]: Schema.Json };

export const SubmitPositionInstructions409 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: PositionInstructionList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type SubmitPositionInstructions500 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: PositionInstructionList;
} & { readonly [x: string]: Schema.Json };

export const SubmitPositionInstructions500 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: PositionInstructionList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type SubmitPositionInstructions503 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: PositionInstructionList;
} & { readonly [x: string]: Schema.Json };

export const SubmitPositionInstructions503 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: PositionInstructionList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CancelPositionInstructionPathParams = {
  readonly account_id: I64;
  readonly instruction_id: string;
};

export const CancelPositionInstructionPathParams = Schema.Struct({
  account_id: I64,
  instruction_id: Schema.String.annotate({ format: "uuid" }),
});

export type CancelPositionInstruction200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: PositionInstruction;
} & { readonly [x: string]: Schema.Json };

export const CancelPositionInstruction200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: PositionInstruction,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CancelPositionInstruction403 = ApiError;

export const CancelPositionInstruction403 = ApiError;

export type CancelPositionInstruction404 = ApiError;

export const CancelPositionInstruction404 = ApiError;

export type CancelPositionInstruction422 = ApiError;

export const CancelPositionInstruction422 = ApiError;

export type CancelPositionInstruction503 = ApiError;

export const CancelPositionInstruction503 = ApiError;

export type ClosePositionPathParams = {
  readonly account_id: I64;
  readonly instrument_id: InstrumentIdOrSymbol;
};

export const ClosePositionPathParams = Schema.Struct({
  account_id: I64,
  instrument_id: InstrumentIdOrSymbol,
});

export type ClosePositionRequestJson = null | ClosePositionRequest;

export const ClosePositionRequestJson = Schema.Union(
  [Schema.Null, ClosePositionRequest],
  { mode: "oneOf" },
);

export type ClosePosition200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: OrderList;
} & { readonly [x: string]: Schema.Json };

export const ClosePosition200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: OrderList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ClosePosition400 = ApiError;

export const ClosePosition400 = ApiError;

export type ClosePosition403 = ApiError;

export const ClosePosition403 = ApiError;

export type ClosePosition500 = ApiError;

export const ClosePosition500 = ApiError;

export type GetEconomicEventsCalendarQuery = {
  readonly country?: string;
  readonly impact?: globalThis.ReadonlyArray<
    "NONE" | "LOW" | "MEDIUM" | "HIGH"
  >;
  readonly "timestamp.gt"?: string;
  readonly "timestamp.gte"?: string;
  readonly "timestamp.lt"?: string;
  readonly "timestamp.lte"?: string;
  readonly page_size?: number;
  readonly page_token?: string;
};

export const GetEconomicEventsCalendarQuery = Schema.Struct({
  country: Schema.optionalKey(Schema.String),
  impact: Schema.optionalKey(
    commaSeparated(
      Schema.Array(
        Schema.Literals(["NONE", "LOW", "MEDIUM", "HIGH"]).annotate({
          description: "Market impact of an economic calendar event.",
        }),
      ),
    ),
  ),
  "timestamp.gt": Schema.optionalKey(Schema.String),
  "timestamp.gte": Schema.optionalKey(Schema.String),
  "timestamp.lt": Schema.optionalKey(Schema.String),
  "timestamp.lte": Schema.optionalKey(Schema.String),
  page_size: Schema.optionalKey(
    Schema.Number.annotate({ default: 1000, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
  ),
  page_token: Schema.optionalKey(
    Schema.String.annotate({
      description: "Base64URL-encoded pagination token",
      format: "byte",
    }),
  ),
});

export type GetEconomicEventsCalendar200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: EconomicEventList;
} & { readonly [x: string]: Schema.Json };

export const GetEconomicEventsCalendar200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: EconomicEventList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetEconomicEventsCalendar400 = ApiError;

export const GetEconomicEventsCalendar400 = ApiError;

export type GetEconomicEventsCalendar500 = ApiError;

export const GetEconomicEventsCalendar500 = ApiError;

export type GetMarketHoursCalendarQuery = {
  readonly date?: string;
  readonly market?: "us_equities" | "us_options";
};

export const GetMarketHoursCalendarQuery = Schema.Struct({
  date: Schema.optionalKey(Schema.String),
  market: Schema.optionalKey(
    Schema.Literals(["us_equities", "us_options"]).annotate({
      description: "Market type for market hours calendar endpoint",
    }),
  ),
});

export type GetMarketHoursCalendar200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: MarketHoursDetailList;
} & { readonly [x: string]: Schema.Json };

export const GetMarketHoursCalendar200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: MarketHoursDetailList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetClock200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: ClockDetail;
} & { readonly [x: string]: Schema.Json };

export const GetClock200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: ClockDetail,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetInstrumentsQuery = {
  readonly instrument_type?: "COMMON_STOCK" | "INDEX" | "OPTION" | "CASH";
  readonly instrument_ids?: globalThis.ReadonlyArray<string>;
  readonly is_marginable?: boolean;
  readonly easy_to_borrow?: boolean;
  readonly is_short_prohibited?: boolean;
  readonly is_threshold_security?: boolean;
  readonly is_liquidation_only?: boolean;
  readonly is_ptp?: boolean;
  readonly page_size?: number;
  readonly page_token?: string;
};

export const GetInstrumentsQuery = Schema.Struct({
  instrument_type: Schema.optionalKey(
    Schema.Literals(["COMMON_STOCK", "INDEX", "OPTION", "CASH"]).annotate({
      description: "Security type",
    }),
  ),
  instrument_ids: Schema.optionalKey(
    commaSeparated(
      Schema.Array(
        Schema.String.annotate({
          description:
            "Instrument identifier: either an instrument UUID or a symbol (symbol for equities, OSI for options). Non-UUID inputs are resolved server-side.",
        }).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
      ),
    ),
  ),
  is_marginable: Schema.optionalKey(Schema.Boolean),
  easy_to_borrow: Schema.optionalKey(Schema.Boolean),
  is_short_prohibited: Schema.optionalKey(Schema.Boolean),
  is_threshold_security: Schema.optionalKey(Schema.Boolean),
  is_liquidation_only: Schema.optionalKey(Schema.Boolean),
  is_ptp: Schema.optionalKey(Schema.Boolean),
  page_size: Schema.optionalKey(
    Schema.Number.annotate({ default: 1000, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  page_token: Schema.optionalKey(
    Schema.String.annotate({
      description: "Base64URL-encoded pagination token",
      format: "byte",
    }),
  ),
});

export type GetInstruments200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: InstrumentCoreList;
} & { readonly [x: string]: Schema.Json };

export const GetInstruments200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: InstrumentCoreList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetInstruments500 = ApiError;

export const GetInstruments500 = ApiError;

export type GetAllInstrumentEventsQuery = {
  readonly event_types?: globalThis.ReadonlyArray<AllEventsEventType>;
  readonly instrument_ids?: globalThis.ReadonlyArray<InstrumentIdOrSymbol>;
  readonly from_date?: string;
  readonly to_date?: string;
  readonly "market_cap.gt"?: number;
  readonly "market_cap.gte"?: number;
  readonly "market_cap.lt"?: number;
  readonly "market_cap.lte"?: number;
  readonly page_size?: number;
  readonly page_token?: string;
};

export const GetAllInstrumentEventsQuery = Schema.Struct({
  event_types: Schema.optionalKey(
    commaSeparated(Schema.Array(AllEventsEventType)),
  ),
  instrument_ids: Schema.optionalKey(
    commaSeparated(Schema.Array(InstrumentIdOrSymbol)),
  ),
  from_date: Schema.optionalKey(Schema.String),
  to_date: Schema.optionalKey(Schema.String),
  "market_cap.gt": Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  ),
  "market_cap.gte": Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  ),
  "market_cap.lt": Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  ),
  "market_cap.lte": Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  ),
  page_size: Schema.optionalKey(
    Schema.Number.annotate({ default: 1000, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
  ),
  page_token: Schema.optionalKey(
    Schema.String.annotate({
      description: "Base64URL-encoded pagination token",
      format: "byte",
    }),
  ),
});

export type GetAllInstrumentEvents200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: InstrumentAllEventsData;
} & { readonly [x: string]: Schema.Json };

export const GetAllInstrumentEvents200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: InstrumentAllEventsData,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetAllInstrumentEvents207 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: InstrumentAllEventsData;
} & { readonly [x: string]: Schema.Json };

export const GetAllInstrumentEvents207 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: InstrumentAllEventsData,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetAllInstrumentEvents400 = ApiError;

export const GetAllInstrumentEvents400 = ApiError;

export type GetAllInstrumentEvents404 = ApiError;

export const GetAllInstrumentEvents404 = ApiError;

export type GetAllInstrumentEvents500 = ApiError;

export const GetAllInstrumentEvents500 = ApiError;

export type GetOptionContractsQuery = {
  readonly root?: string;
  readonly underlier?: string;
  readonly underlying_instrument_id?: string;
  readonly contract_ids?: globalThis.ReadonlyArray<InstrumentIdOrSymbol>;
  readonly expiry?: string;
  readonly contract_type?: "CALL" | "PUT";
  readonly is_settle_on_open?: boolean;
  readonly page_size?: number;
  readonly page_token?: string;
};

export const GetOptionContractsQuery = Schema.Struct({
  root: Schema.optionalKey(Schema.String),
  underlier: Schema.optionalKey(Schema.String),
  underlying_instrument_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Instrument identifier: either an instrument UUID or a symbol (symbol for equities, OSI for options). Non-UUID inputs are resolved server-side.",
    }).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  contract_ids: Schema.optionalKey(
    commaSeparated(Schema.Array(InstrumentIdOrSymbol)),
  ),
  expiry: Schema.optionalKey(Schema.String.annotate({ format: "date" })),
  contract_type: Schema.optionalKey(
    Schema.Literals(["CALL", "PUT"]).annotate({
      description: "The type of options contract",
    }),
  ),
  is_settle_on_open: Schema.optionalKey(Schema.Boolean),
  page_size: Schema.optionalKey(
    Schema.Number.annotate({ default: 1000, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  page_token: Schema.optionalKey(
    Schema.String.annotate({
      description: "Base64URL-encoded pagination token",
      format: "byte",
    }),
  ),
});

export type GetOptionContracts200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: OptionsContractList;
} & { readonly [x: string]: Schema.Json };

export const GetOptionContracts200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: OptionsContractList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetOptionContracts400 = ApiError;

export const GetOptionContracts400 = ApiError;

export type GetOptionContracts404 = ApiError;

export const GetOptionContracts404 = ApiError;

export type GetOptionContracts500 = ApiError;

export const GetOptionContracts500 = ApiError;

export type SearchInstrumentsQuery = {
  readonly q: string;
  readonly asset_class?: string;
  readonly include_inactive?: boolean;
  readonly include_ptp?: boolean;
  readonly currency?: string;
  readonly country?: string;
  readonly page_size?: number;
  readonly page_token?: string;
};

export const SearchInstrumentsQuery = Schema.Struct({
  q: Schema.String,
  asset_class: Schema.optionalKey(Schema.String),
  include_inactive: Schema.optionalKey(Schema.Boolean),
  include_ptp: Schema.optionalKey(Schema.Boolean),
  currency: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  page_size: Schema.optionalKey(
    Schema.Number.annotate({ default: 100, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  page_token: Schema.optionalKey(
    Schema.String.annotate({
      description: "Base64URL-encoded pagination token",
      format: "byte",
    }),
  ),
});

export type SearchInstruments200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: InstrumentCoreList;
} & { readonly [x: string]: Schema.Json };

export const SearchInstruments200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: InstrumentCoreList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type SearchInstruments400 = ApiError;

export const SearchInstruments400 = ApiError;

export type SearchInstruments500 = ApiError;

export const SearchInstruments500 = ApiError;

export type SearchInstruments503 = ApiError;

export const SearchInstruments503 = ApiError;

export type GetInstrumentByIdPathParams = { readonly instrument_id: string };

export const GetInstrumentByIdPathParams = Schema.Struct({
  instrument_id: Schema.String.annotate({
    description:
      "Instrument identifier: either an instrument UUID or a symbol (symbol for equities, OSI for options). Non-UUID inputs are resolved server-side.",
  }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
});

export type GetInstrumentByIdQuery = {
  readonly include_options_expiry_dates?: boolean | null;
};

export const GetInstrumentByIdQuery = Schema.Struct({
  include_options_expiry_dates: Schema.optionalKey(
    Schema.Union([Schema.Boolean, Schema.Null]),
  ),
});

export type GetInstrumentById200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: Instrument;
} & { readonly [x: string]: Schema.Json };

export const GetInstrumentById200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: Instrument,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetInstrumentById404 = ApiError;

export const GetInstrumentById404 = ApiError;

export type GetInstrumentById500 = ApiError;

export const GetInstrumentById500 = ApiError;

export type GetInstrumentAnalystConsensusPathParams = {
  readonly instrument_id: string;
};

export const GetInstrumentAnalystConsensusPathParams = Schema.Struct({
  instrument_id: Schema.String.annotate({
    description:
      "Instrument identifier: either an instrument UUID or a symbol (symbol for equities, OSI for options). Non-UUID inputs are resolved server-side.",
  }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
});

export type GetInstrumentAnalystConsensusQuery = {
  readonly from?: string;
  readonly to?: string;
};

export const GetInstrumentAnalystConsensusQuery = Schema.Struct({
  from: Schema.optionalKey(Schema.String.annotate({ format: "date" })),
  to: Schema.optionalKey(Schema.String.annotate({ format: "date" })),
});

export type GetInstrumentAnalystConsensus200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: InstrumentAnalystConsensus;
} & { readonly [x: string]: Schema.Json };

export const GetInstrumentAnalystConsensus200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: InstrumentAnalystConsensus,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetInstrumentAnalystConsensus404 = ApiError;

export const GetInstrumentAnalystConsensus404 = ApiError;

export type GetInstrumentAnalystConsensus500 = ApiError;

export const GetInstrumentAnalystConsensus500 = ApiError;

export type GetInstrumentBalanceSheetStatementsPathParams = {
  readonly instrument_id: string;
};

export const GetInstrumentBalanceSheetStatementsPathParams = Schema.Struct({
  instrument_id: Schema.String.annotate({
    description:
      "Instrument identifier: either an instrument UUID or a symbol (symbol for equities, OSI for options). Non-UUID inputs are resolved server-side.",
  }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
});

export type GetInstrumentBalanceSheetStatementsQuery = {
  readonly page_size?: number;
  readonly page_token?: string;
  readonly from_date?: string;
  readonly to_date?: string;
};

export const GetInstrumentBalanceSheetStatementsQuery = Schema.Struct({
  page_size: Schema.optionalKey(
    Schema.Number.annotate({ default: 1000, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  page_token: Schema.optionalKey(
    Schema.String.annotate({
      description: "Base64URL-encoded pagination token",
      format: "byte",
    }),
  ),
  from_date: Schema.optionalKey(Schema.String),
  to_date: Schema.optionalKey(Schema.String),
});

export type GetInstrumentBalanceSheetStatements200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: InstrumentBalanceSheetStatementList;
} & { readonly [x: string]: Schema.Json };

export const GetInstrumentBalanceSheetStatements200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: InstrumentBalanceSheetStatementList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetInstrumentBalanceSheetStatements404 = ApiError;

export const GetInstrumentBalanceSheetStatements404 = ApiError;

export type GetInstrumentBalanceSheetStatements500 = ApiError;

export const GetInstrumentBalanceSheetStatements500 = ApiError;

export type GetInstrumentCashFlowStatementsPathParams = {
  readonly instrument_id: string;
};

export const GetInstrumentCashFlowStatementsPathParams = Schema.Struct({
  instrument_id: Schema.String.annotate({
    description:
      "Instrument identifier: either an instrument UUID or a symbol (symbol for equities, OSI for options). Non-UUID inputs are resolved server-side.",
  }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
});

export type GetInstrumentCashFlowStatementsQuery = {
  readonly page_size?: number;
  readonly page_token?: string;
  readonly from_date?: string;
  readonly to_date?: string;
};

export const GetInstrumentCashFlowStatementsQuery = Schema.Struct({
  page_size: Schema.optionalKey(
    Schema.Number.annotate({ default: 1000, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  page_token: Schema.optionalKey(
    Schema.String.annotate({
      description: "Base64URL-encoded pagination token",
      format: "byte",
    }),
  ),
  from_date: Schema.optionalKey(Schema.String),
  to_date: Schema.optionalKey(Schema.String),
});

export type GetInstrumentCashFlowStatements200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: InstrumentCashFlowStatementList;
} & { readonly [x: string]: Schema.Json };

export const GetInstrumentCashFlowStatements200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: InstrumentCashFlowStatementList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetInstrumentCashFlowStatements404 = ApiError;

export const GetInstrumentCashFlowStatements404 = ApiError;

export type GetInstrumentCashFlowStatements500 = ApiError;

export const GetInstrumentCashFlowStatements500 = ApiError;

export type GetInstrumentEarningsTranscriptsPathParams = {
  readonly instrument_id: string;
};

export const GetInstrumentEarningsTranscriptsPathParams = Schema.Struct({
  instrument_id: Schema.String.annotate({
    description:
      "Instrument identifier: either an instrument UUID or a symbol (symbol for equities, OSI for options). Non-UUID inputs are resolved server-side.",
  }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
});

export type GetInstrumentEarningsTranscriptsQuery = {
  readonly year?: number;
  readonly period?: "Q1" | "Q2" | "Q3" | "Q4";
  readonly event_date?: string;
  readonly "date.gt"?: string;
  readonly "date.gte"?: string;
  readonly "date.lt"?: string;
  readonly "date.lte"?: string;
  readonly page_size?: number;
  readonly page_token?: string;
};

export const GetInstrumentEarningsTranscriptsQuery = Schema.Struct({
  year: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  period: Schema.optionalKey(
    Schema.Literals(["Q1", "Q2", "Q3", "Q4"]).annotate({
      description: "Fiscal quarter of a reporting period",
    }),
  ),
  event_date: Schema.optionalKey(Schema.String.annotate({ format: "date" })),
  "date.gt": Schema.optionalKey(Schema.String),
  "date.gte": Schema.optionalKey(Schema.String),
  "date.lt": Schema.optionalKey(Schema.String),
  "date.lte": Schema.optionalKey(Schema.String),
  page_size: Schema.optionalKey(
    Schema.Number.annotate({ default: 1, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(5).annotate({
          expected: "a value less than or equal to 5",
        }),
      ),
  ),
  page_token: Schema.optionalKey(
    Schema.String.annotate({
      description: "Base64URL-encoded pagination token",
      format: "byte",
    }),
  ),
});

export type GetInstrumentEarningsTranscripts200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: InstrumentEarningsTranscriptList;
} & { readonly [x: string]: Schema.Json };

export const GetInstrumentEarningsTranscripts200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: InstrumentEarningsTranscriptList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetInstrumentEarningsTranscripts400 = ApiError;

export const GetInstrumentEarningsTranscripts400 = ApiError;

export type GetInstrumentEarningsTranscripts404 = ApiError;

export const GetInstrumentEarningsTranscripts404 = ApiError;

export type GetInstrumentEarningsTranscripts500 = ApiError;

export const GetInstrumentEarningsTranscripts500 = ApiError;

export type GetInstrumentEventsPathParams = { readonly instrument_id: string };

export const GetInstrumentEventsPathParams = Schema.Struct({
  instrument_id: Schema.String.annotate({
    description:
      "Instrument identifier: either an instrument UUID or a symbol (symbol for equities, OSI for options). Non-UUID inputs are resolved server-side.",
  }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
});

export type GetInstrumentEventsQuery = {
  readonly event_types?: globalThis.ReadonlyArray<AllEventsEventType>;
  readonly from_date?: string;
  readonly to_date?: string;
};

export const GetInstrumentEventsQuery = Schema.Struct({
  event_types: Schema.optionalKey(
    commaSeparated(Schema.Array(AllEventsEventType)),
  ),
  from_date: Schema.optionalKey(Schema.String),
  to_date: Schema.optionalKey(Schema.String),
});

export type GetInstrumentEvents200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: InstrumentEventsData;
} & { readonly [x: string]: Schema.Json };

export const GetInstrumentEvents200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: InstrumentEventsData,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetInstrumentEvents404 = ApiError;

export const GetInstrumentEvents404 = ApiError;

export type GetInstrumentEvents500 = ApiError;

export const GetInstrumentEvents500 = ApiError;

export type GetInstrumentFundamentalsPathParams = {
  readonly instrument_id: string;
};

export const GetInstrumentFundamentalsPathParams = Schema.Struct({
  instrument_id: Schema.String.annotate({
    description:
      "Instrument identifier: either an instrument UUID or a symbol (symbol for equities, OSI for options). Non-UUID inputs are resolved server-side.",
  }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
});

export type GetInstrumentFundamentals200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: InstrumentFundamentals;
} & { readonly [x: string]: Schema.Json };

export const GetInstrumentFundamentals200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: InstrumentFundamentals,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetInstrumentFundamentals400 = ApiError;

export const GetInstrumentFundamentals400 = ApiError;

export type GetInstrumentFundamentals404 = ApiError;

export const GetInstrumentFundamentals404 = ApiError;

export type GetInstrumentFundamentals500 = ApiError;

export const GetInstrumentFundamentals500 = ApiError;

export type GetInstrumentIncomeStatementsPathParams = {
  readonly instrument_id: string;
};

export const GetInstrumentIncomeStatementsPathParams = Schema.Struct({
  instrument_id: Schema.String.annotate({
    description:
      "Instrument identifier: either an instrument UUID or a symbol (symbol for equities, OSI for options). Non-UUID inputs are resolved server-side.",
  }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
});

export type GetInstrumentIncomeStatementsQuery = {
  readonly page_size?: number;
  readonly page_token?: string;
  readonly from_date?: string;
  readonly to_date?: string;
};

export const GetInstrumentIncomeStatementsQuery = Schema.Struct({
  page_size: Schema.optionalKey(
    Schema.Number.annotate({ default: 1000, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  page_token: Schema.optionalKey(
    Schema.String.annotate({
      description: "Base64URL-encoded pagination token",
      format: "byte",
    }),
  ),
  from_date: Schema.optionalKey(Schema.String),
  to_date: Schema.optionalKey(Schema.String),
});

export type GetInstrumentIncomeStatements200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: InstrumentIncomeStatementList;
} & { readonly [x: string]: Schema.Json };

export const GetInstrumentIncomeStatements200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: InstrumentIncomeStatementList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetInstrumentIncomeStatements404 = ApiError;

export const GetInstrumentIncomeStatements404 = ApiError;

export type GetInstrumentIncomeStatements500 = ApiError;

export const GetInstrumentIncomeStatements500 = ApiError;

export type GetLocateRatesQuery = {
  readonly instrument_ids: globalThis.ReadonlyArray<InstrumentIdOrSymbol>;
};

export const GetLocateRatesQuery = Schema.Struct({
  instrument_ids: commaSeparated(Schema.Array(InstrumentIdOrSymbol)),
});

export type GetLocateRates200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: LocateRateResultList;
} & { readonly [x: string]: Schema.Json };

export const GetLocateRates200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: LocateRateResultList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetLocateRates207 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: LocateRateResultList;
} & { readonly [x: string]: Schema.Json };

export const GetLocateRates207 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: LocateRateResultList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetLocateRates400 = ApiError;

export const GetLocateRates400 = ApiError;

export type GetLocateRates401 = ApiError;

export const GetLocateRates401 = ApiError;

export type GetLocateRates500 = ApiError;

export const GetLocateRates500 = ApiError;

export type GetLocateRateByIdPathParams = {
  readonly instrument_id: InstrumentIdOrSymbol;
};

export const GetLocateRateByIdPathParams = Schema.Struct({
  instrument_id: InstrumentIdOrSymbol,
});

export type GetLocateRateById200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: LocateRate;
} & { readonly [x: string]: Schema.Json };

export const GetLocateRateById200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: LocateRate,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetLocateRateById401 = ApiError;

export const GetLocateRateById401 = ApiError;

export type GetLocateRateById404 = ApiError;

export const GetLocateRateById404 = ApiError;

export type GetLocateRateById500 = ApiError;

export const GetLocateRateById500 = ApiError;

export type GetDailySummariesQuery = { readonly instrument_ids: string };

export const GetDailySummariesQuery = Schema.Struct({
  instrument_ids: Schema.String,
});

export type GetDailySummaries200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: DailySummaryList;
} & { readonly [x: string]: Schema.Json };

export const GetDailySummaries200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: DailySummaryList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetDailySummaries207 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: DailySummaryList;
} & { readonly [x: string]: Schema.Json };

export const GetDailySummaries207 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: DailySummaryList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetDailySummaries400 = ApiError;

export const GetDailySummaries400 = ApiError;

export type GetDailySummaries404 = ApiError;

export const GetDailySummaries404 = ApiError;

export type GetSnapshotsQuery = {
  readonly instrument_ids?: globalThis.ReadonlyArray<InstrumentIdOrSymbol>;
  readonly underlying_instrument_id?: string;
  readonly expiry?: string;
};

export const GetSnapshotsQuery = Schema.Struct({
  instrument_ids: Schema.optionalKey(
    commaSeparated(Schema.Array(InstrumentIdOrSymbol)),
  ),
  underlying_instrument_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Instrument identifier: either an instrument UUID or a symbol (symbol for equities, OSI for options). Non-UUID inputs are resolved server-side.",
    }).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  expiry: Schema.optionalKey(Schema.String.annotate({ format: "date" })),
});

export type GetSnapshots200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: MarketDataSnapshotList;
} & { readonly [x: string]: Schema.Json };

export const GetSnapshots200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: MarketDataSnapshotList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetSnapshots207 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: MarketDataSnapshotList;
} & { readonly [x: string]: Schema.Json };

export const GetSnapshots207 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: MarketDataSnapshotList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetSnapshots400 = ApiError;

export const GetSnapshots400 = ApiError;

export type GetSnapshots404 = ApiError;

export const GetSnapshots404 = ApiError;

export type GetSnapshots500 = ApiError;

export const GetSnapshots500 = ApiError;

export type GetSnapshots503 = ApiError;

export const GetSnapshots503 = ApiError;

export type GetNewsQuery = {
  readonly page_size?: number;
  readonly page_token?: string;
  readonly from?: string;
  readonly to?: string;
  readonly include_publishers?: string;
  readonly exclude_publishers?: string;
  readonly news_type?: "NEWS" | "PRESS_RELEASE";
  readonly search_query?: string;
  readonly instrument_ids?: globalThis.ReadonlyArray<string>;
  readonly sectors?: globalThis.ReadonlyArray<
    | "BASIC_MATERIALS"
    | "COMMUNICATION_SERVICES"
    | "CONSUMER_CYCLICAL"
    | "CONSUMER_DEFENSIVE"
    | "ENERGY"
    | "FINANCIAL_SERVICES"
    | "HEALTHCARE"
    | "INDUSTRIALS"
    | "REAL_ESTATE"
    | "TECHNOLOGY"
    | "UTILITIES"
  >;
};

export const GetNewsQuery = Schema.Struct({
  page_size: Schema.optionalKey(
    Schema.Number.annotate({ default: 100, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  page_token: Schema.optionalKey(
    Schema.String.annotate({
      description: "Base64URL-encoded pagination token",
      format: "byte",
    }),
  ),
  from: Schema.optionalKey(Schema.String),
  to: Schema.optionalKey(Schema.String),
  include_publishers: Schema.optionalKey(Schema.String),
  exclude_publishers: Schema.optionalKey(Schema.String),
  news_type: Schema.optionalKey(
    Schema.Literals(["NEWS", "PRESS_RELEASE"]).annotate({
      description: "News item classification.",
    }),
  ),
  search_query: Schema.optionalKey(Schema.String),
  instrument_ids: Schema.optionalKey(
    commaSeparated(Schema.Array(Schema.String)),
  ),
  sectors: Schema.optionalKey(
    commaSeparated(
      Schema.Array(
        Schema.Literals([
          "BASIC_MATERIALS",
          "COMMUNICATION_SERVICES",
          "CONSUMER_CYCLICAL",
          "CONSUMER_DEFENSIVE",
          "ENERGY",
          "FINANCIAL_SERVICES",
          "HEALTHCARE",
          "INDUSTRIALS",
          "REAL_ESTATE",
          "TECHNOLOGY",
          "UTILITIES",
        ]).annotate({ description: "Market sector classification." }),
      ),
    ),
  ),
});

export type GetNews200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: NewsItemList;
} & { readonly [x: string]: Schema.Json };

export const GetNews200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: NewsItemList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetNews207 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: NewsItemList;
} & { readonly [x: string]: Schema.Json };

export const GetNews207 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: NewsItemList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetNews400 = ApiError;

export const GetNews400 = ApiError;

export type GetNews404 = ApiError;

export const GetNews404 = ApiError;

export type GetNews500 = ApiError;

export const GetNews500 = ApiError;

export type GetEntitlementAgreements200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: EntitlementAgreementResourceList;
} & { readonly [x: string]: Schema.Json };

export const GetEntitlementAgreements200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: EntitlementAgreementResourceList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetEntitlementAgreements404 = ApiError;

export const GetEntitlementAgreements404 = ApiError;

export type GetEntitlementAgreements500 = ApiError;

export const GetEntitlementAgreements500 = ApiError;

export type GetEntitlementStatusQuery = { readonly account_id?: number };

export const GetEntitlementStatusQuery = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
});

export type GetEntitlementStatus200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: EntitlementStatusResourceList;
} & { readonly [x: string]: Schema.Json };

export const GetEntitlementStatus200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: EntitlementStatusResourceList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetEntitlementStatus403 = ApiError;

export const GetEntitlementStatus403 = ApiError;

export type GetEntitlementStatus500 = ApiError;

export const GetEntitlementStatus500 = ApiError;

export type GetEntitlementsQuery = { readonly account_id?: number };

export const GetEntitlementsQuery = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
});

export type GetEntitlements200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: EntitlementResourceList;
} & { readonly [x: string]: Schema.Json };

export const GetEntitlements200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: EntitlementResourceList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetEntitlements403 = ApiError;

export const GetEntitlements403 = ApiError;

export type GetEntitlements500 = ApiError;

export const GetEntitlements500 = ApiError;

export type CreateEntitlementsRequestJson = CreateEntitlementsRequest;

export const CreateEntitlementsRequestJson = CreateEntitlementsRequest;

export type CreateEntitlements200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: EntitlementResourceList;
} & { readonly [x: string]: Schema.Json };

export const CreateEntitlements200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: EntitlementResourceList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateEntitlements400 = ApiError;

export const CreateEntitlements400 = ApiError;

export type CreateEntitlements403 = ApiError;

export const CreateEntitlements403 = ApiError;

export type CreateEntitlements500 = ApiError;

export const CreateEntitlements500 = ApiError;

export type OptOutEntitlementsRequestJson = OptOutEntitlementsRequest;

export const OptOutEntitlementsRequestJson = OptOutEntitlementsRequest;

export type OptOutEntitlements200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: EntitlementStatusResourceList;
} & { readonly [x: string]: Schema.Json };

export const OptOutEntitlements200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: EntitlementStatusResourceList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type OptOutEntitlements400 = ApiError;

export const OptOutEntitlements400 = ApiError;

export type OptOutEntitlements403 = ApiError;

export const OptOutEntitlements403 = ApiError;

export type OptOutEntitlements500 = ApiError;

export const OptOutEntitlements500 = ApiError;

export type DeleteEntitlementPathParams = { readonly entitlement_id: string };

export const DeleteEntitlementPathParams = Schema.Struct({
  entitlement_id: Schema.String,
});

export type DeleteEntitlement200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: DeleteEntitlementResponse;
} & { readonly [x: string]: Schema.Json };

export const DeleteEntitlement200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: DeleteEntitlementResponse,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeleteEntitlement404 = ApiError;

export const DeleteEntitlement404 = ApiError;

export type DeleteEntitlement409 = ApiError;

export const DeleteEntitlement409 = ApiError;

export type DeleteEntitlement500 = ApiError;

export const DeleteEntitlement500 = ApiError;

export type GetMessageByIdPathParams = { readonly message_id: string };

export const GetMessageByIdPathParams = Schema.Struct({
  message_id: Schema.String.annotate({ format: "uuid" }),
});

export type GetMessageByIdQuery = { readonly account_id?: number };

export const GetMessageByIdQuery = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
});

export type GetMessageById200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: Message;
} & { readonly [x: string]: Schema.Json };

export const GetMessageById200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: Message,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetMessageById400 = ApiErrorResponse;

export const GetMessageById400 = ApiErrorResponse;

export type GetMessageById401 = ApiErrorResponse;

export const GetMessageById401 = ApiErrorResponse;

export type GetMessageById403 = ApiErrorResponse;

export const GetMessageById403 = ApiErrorResponse;

export type GetMessageById404 = ApiErrorResponse;

export const GetMessageById404 = ApiErrorResponse;

export type GetMessageById409 = ApiErrorResponse;

export const GetMessageById409 = ApiErrorResponse;

export type GetMessageById500 = ApiErrorResponse;

export const GetMessageById500 = ApiErrorResponse;

export type SubmitFeedbackPathParams = { readonly message_id: string };

export const SubmitFeedbackPathParams = Schema.Struct({
  message_id: Schema.String.annotate({ format: "uuid" }),
});

export type SubmitFeedbackRequestJson = CreateFeedbackRequest;

export const SubmitFeedbackRequestJson = CreateFeedbackRequest;

export type SubmitFeedback200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: CreateFeedbackResponse;
} & { readonly [x: string]: Schema.Json };

export const SubmitFeedback200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: CreateFeedbackResponse,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type SubmitFeedback400 = ApiErrorResponse;

export const SubmitFeedback400 = ApiErrorResponse;

export type SubmitFeedback401 = ApiErrorResponse;

export const SubmitFeedback401 = ApiErrorResponse;

export type SubmitFeedback403 = ApiErrorResponse;

export const SubmitFeedback403 = ApiErrorResponse;

export type SubmitFeedback404 = ApiErrorResponse;

export const SubmitFeedback404 = ApiErrorResponse;

export type SubmitFeedback409 = ApiErrorResponse;

export const SubmitFeedback409 = ApiErrorResponse;

export type SubmitFeedback422 = ApiErrorResponse;

export const SubmitFeedback422 = ApiErrorResponse;

export type SubmitFeedback500 = ApiErrorResponse;

export const SubmitFeedback500 = ApiErrorResponse;

export type GetResponseByIdPathParams = { readonly response_id: string };

export const GetResponseByIdPathParams = Schema.Struct({
  response_id: Schema.String.annotate({ format: "uuid" }),
});

export type GetResponseByIdQuery = { readonly account_id?: number };

export const GetResponseByIdQuery = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
});

export type GetResponseById200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: Response;
} & { readonly [x: string]: Schema.Json };

export const GetResponseById200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: Response,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetResponseById400 = ApiErrorResponse;

export const GetResponseById400 = ApiErrorResponse;

export type GetResponseById401 = ApiErrorResponse;

export const GetResponseById401 = ApiErrorResponse;

export type GetResponseById403 = ApiErrorResponse;

export const GetResponseById403 = ApiErrorResponse;

export type GetResponseById404 = ApiErrorResponse;

export const GetResponseById404 = ApiErrorResponse;

export type GetResponseById409 = ApiErrorResponse;

export const GetResponseById409 = ApiErrorResponse;

export type GetResponseById500 = ApiErrorResponse;

export const GetResponseById500 = ApiErrorResponse;

export type CancelResponsePathParams = { readonly response_id: string };

export const CancelResponsePathParams = Schema.Struct({
  response_id: Schema.String.annotate({ format: "uuid" }),
});

export type CancelResponseQuery = { readonly account_id?: number };

export const CancelResponseQuery = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
});

export type CancelResponse200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: CancelResponsePayload;
} & { readonly [x: string]: Schema.Json };

export const CancelResponse200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: CancelResponsePayload,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CancelResponse400 = ApiErrorResponse;

export const CancelResponse400 = ApiErrorResponse;

export type CancelResponse401 = ApiErrorResponse;

export const CancelResponse401 = ApiErrorResponse;

export type CancelResponse403 = ApiErrorResponse;

export const CancelResponse403 = ApiErrorResponse;

export type CancelResponse404 = ApiErrorResponse;

export const CancelResponse404 = ApiErrorResponse;

export type CancelResponse409 = ApiErrorResponse;

export const CancelResponse409 = ApiErrorResponse;

export type CancelResponse500 = ApiErrorResponse;

export const CancelResponse500 = ApiErrorResponse;

export type GetThreadsQuery = {
  readonly account_id?: number;
  readonly page_size?: number;
  readonly page_token?: string;
};

export const GetThreadsQuery = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  page_size: Schema.optionalKey(
    Schema.Number.annotate({ default: 100, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  page_token: Schema.optionalKey(
    Schema.String.annotate({
      description: "Base64URL-encoded pagination token",
      format: "byte",
    }),
  ),
});

export type GetThreads200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: ThreadList;
} & { readonly [x: string]: Schema.Json };

export const GetThreads200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: ThreadList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetThreads400 = ApiErrorResponse;

export const GetThreads400 = ApiErrorResponse;

export type GetThreads401 = ApiErrorResponse;

export const GetThreads401 = ApiErrorResponse;

export type GetThreads403 = ApiErrorResponse;

export const GetThreads403 = ApiErrorResponse;

export type GetThreads404 = ApiErrorResponse;

export const GetThreads404 = ApiErrorResponse;

export type GetThreads409 = ApiErrorResponse;

export const GetThreads409 = ApiErrorResponse;

export type GetThreads500 = ApiErrorResponse;

export const GetThreads500 = ApiErrorResponse;

export type CreateThreadRequestJson = CreateThreadRequest;

export const CreateThreadRequestJson = CreateThreadRequest;

export type CreateThread200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: CreateThreadResponse;
} & { readonly [x: string]: Schema.Json };

export const CreateThread200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: CreateThreadResponse,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateThread400 = ApiErrorResponse;

export const CreateThread400 = ApiErrorResponse;

export type CreateThread401 = ApiErrorResponse;

export const CreateThread401 = ApiErrorResponse;

export type CreateThread403 = ApiErrorResponse;

export const CreateThread403 = ApiErrorResponse;

export type CreateThread404 = ApiErrorResponse;

export const CreateThread404 = ApiErrorResponse;

export type CreateThread409 = ApiErrorResponse;

export const CreateThread409 = ApiErrorResponse;

export type CreateThread422 = ApiErrorResponse;

export const CreateThread422 = ApiErrorResponse;

export type CreateThread500 = ApiErrorResponse;

export const CreateThread500 = ApiErrorResponse;

export type GetThreadByIdPathParams = { readonly thread_id: string };

export const GetThreadByIdPathParams = Schema.Struct({
  thread_id: Schema.String.annotate({ format: "uuid" }),
});

export type GetThreadByIdQuery = { readonly account_id?: number };

export const GetThreadByIdQuery = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
});

export type GetThreadById200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: Thread;
} & { readonly [x: string]: Schema.Json };

export const GetThreadById200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: Thread,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetThreadById400 = ApiErrorResponse;

export const GetThreadById400 = ApiErrorResponse;

export type GetThreadById401 = ApiErrorResponse;

export const GetThreadById401 = ApiErrorResponse;

export type GetThreadById403 = ApiErrorResponse;

export const GetThreadById403 = ApiErrorResponse;

export type GetThreadById404 = ApiErrorResponse;

export const GetThreadById404 = ApiErrorResponse;

export type GetThreadById409 = ApiErrorResponse;

export const GetThreadById409 = ApiErrorResponse;

export type GetThreadById500 = ApiErrorResponse;

export const GetThreadById500 = ApiErrorResponse;

export type GetMessagesPathParams = { readonly thread_id: string };

export const GetMessagesPathParams = Schema.Struct({
  thread_id: Schema.String.annotate({ format: "uuid" }),
});

export type GetMessagesQuery = {
  readonly account_id?: number;
  readonly page_size?: number;
  readonly page_token?: string;
};

export const GetMessagesQuery = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  page_size: Schema.optionalKey(
    Schema.Number.annotate({ default: 100, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  page_token: Schema.optionalKey(
    Schema.String.annotate({
      description: "Base64URL-encoded pagination token",
      format: "byte",
    }),
  ),
});

export type GetMessages200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: MessageList;
} & { readonly [x: string]: Schema.Json };

export const GetMessages200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: MessageList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetMessages400 = ApiErrorResponse;

export const GetMessages400 = ApiErrorResponse;

export type GetMessages401 = ApiErrorResponse;

export const GetMessages401 = ApiErrorResponse;

export type GetMessages403 = ApiErrorResponse;

export const GetMessages403 = ApiErrorResponse;

export type GetMessages404 = ApiErrorResponse;

export const GetMessages404 = ApiErrorResponse;

export type GetMessages409 = ApiErrorResponse;

export const GetMessages409 = ApiErrorResponse;

export type GetMessages500 = ApiErrorResponse;

export const GetMessages500 = ApiErrorResponse;

export type CreateMessagePathParams = { readonly thread_id: string };

export const CreateMessagePathParams = Schema.Struct({
  thread_id: Schema.String.annotate({ format: "uuid" }),
});

export type CreateMessageRequestJson = CreateMessageRequest;

export const CreateMessageRequestJson = CreateMessageRequest;

export type CreateMessage200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: CreateMessageResponse;
} & { readonly [x: string]: Schema.Json };

export const CreateMessage200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: CreateMessageResponse,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateMessage400 = ApiErrorResponse;

export const CreateMessage400 = ApiErrorResponse;

export type CreateMessage401 = ApiErrorResponse;

export const CreateMessage401 = ApiErrorResponse;

export type CreateMessage403 = ApiErrorResponse;

export const CreateMessage403 = ApiErrorResponse;

export type CreateMessage404 = ApiErrorResponse;

export const CreateMessage404 = ApiErrorResponse;

export type CreateMessage409 = ApiErrorResponse;

export const CreateMessage409 = ApiErrorResponse;

export type CreateMessage422 = ApiErrorResponse;

export const CreateMessage422 = ApiErrorResponse;

export type CreateMessage500 = ApiErrorResponse;

export const CreateMessage500 = ApiErrorResponse;

export type GetThreadResponsePathParams = { readonly thread_id: string };

export const GetThreadResponsePathParams = Schema.Struct({
  thread_id: Schema.String.annotate({ format: "uuid" }),
});

export type GetThreadResponseQuery = { readonly account_id?: number };

export const GetThreadResponseQuery = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
});

export type GetThreadResponse200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: Response | null;
} & { readonly [x: string]: Schema.Json };

export const GetThreadResponse200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: Schema.Union([Response, Schema.Null], { mode: "oneOf" }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetThreadResponse400 = ApiErrorResponse;

export const GetThreadResponse400 = ApiErrorResponse;

export type GetThreadResponse401 = ApiErrorResponse;

export const GetThreadResponse401 = ApiErrorResponse;

export type GetThreadResponse403 = ApiErrorResponse;

export const GetThreadResponse403 = ApiErrorResponse;

export type GetThreadResponse404 = ApiErrorResponse;

export const GetThreadResponse404 = ApiErrorResponse;

export type GetThreadResponse409 = ApiErrorResponse;

export const GetThreadResponse409 = ApiErrorResponse;

export type GetThreadResponse500 = ApiErrorResponse;

export const GetThreadResponse500 = ApiErrorResponse;

export type GetCompanyByIdPathParams = { readonly company_id: string };

export const GetCompanyByIdPathParams = Schema.Struct({
  company_id: Schema.String.annotate({ format: "uuid" }),
});

export type GetCompanyByIdQuery = { readonly account_id: number };

export const GetCompanyByIdQuery = Schema.Struct({
  account_id: Schema.Number.annotate({ format: "int64" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
});

export type GetCompanyById200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: CompanyDetail;
} & { readonly [x: string]: Schema.Json };

export const GetCompanyById200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: CompanyDetail,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetCompanyById401 = ApiError;

export const GetCompanyById401 = ApiError;

export type GetCompanyById403 = ApiError;

export const GetCompanyById403 = ApiError;

export type GetCompanyById404 = ApiError;

export const GetCompanyById404 = ApiError;

export type GetCompanyById500 = ApiError;

export const GetCompanyById500 = ApiError;

export type GetIoisQuery = { readonly account_id: number };

export const GetIoisQuery = Schema.Struct({
  account_id: Schema.Number.annotate({ format: "int64" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
});

export type GetIois200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: IoiListingResourceList;
} & { readonly [x: string]: Schema.Json };

export const GetIois200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: IoiListingResourceList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetIois401 = ApiError;

export const GetIois401 = ApiError;

export type GetIois403 = ApiError;

export const GetIois403 = ApiError;

export type GetIois404 = ApiError;

export const GetIois404 = ApiError;

export type GetIois500 = ApiError;

export const GetIois500 = ApiError;

export type CreateIoiQuery = { readonly account_id: number };

export const CreateIoiQuery = Schema.Struct({
  account_id: Schema.Number.annotate({ format: "int64" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
});

export type CreateIoiRequestJson = CreateIoiRequest;

export const CreateIoiRequestJson = CreateIoiRequest;

export type CreateIoi201 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: IoiListingResource;
} & { readonly [x: string]: Schema.Json };

export const CreateIoi201 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: IoiListingResource,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateIoi400 = ApiError;

export const CreateIoi400 = ApiError;

export type CreateIoi401 = ApiError;

export const CreateIoi401 = ApiError;

export type CreateIoi403 = ApiError;

export const CreateIoi403 = ApiError;

export type CreateIoi404 = ApiError;

export const CreateIoi404 = ApiError;

export type CreateIoi409 = ApiError;

export const CreateIoi409 = ApiError;

export type CreateIoi422 = ApiError;

export const CreateIoi422 = ApiError;

export type CreateIoi500 = ApiError;

export const CreateIoi500 = ApiError;

export type DeleteIoiPathParams = { readonly ioi_id: string };

export const DeleteIoiPathParams = Schema.Struct({
  ioi_id: Schema.String.annotate({ format: "uuid" }),
});

export type DeleteIoiQuery = { readonly account_id: number };

export const DeleteIoiQuery = Schema.Struct({
  account_id: Schema.Number.annotate({ format: "int64" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
});

export type DeleteIoi401 = ApiError;

export const DeleteIoi401 = ApiError;

export type DeleteIoi403 = ApiError;

export const DeleteIoi403 = ApiError;

export type DeleteIoi404 = ApiError;

export const DeleteIoi404 = ApiError;

export type DeleteIoi500 = ApiError;

export const DeleteIoi500 = ApiError;

export type UpdateIoiPathParams = { readonly ioi_id: string };

export const UpdateIoiPathParams = Schema.Struct({
  ioi_id: Schema.String.annotate({ format: "uuid" }),
});

export type UpdateIoiQuery = { readonly account_id: number };

export const UpdateIoiQuery = Schema.Struct({
  account_id: Schema.Number.annotate({ format: "int64" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
});

export type UpdateIoiRequestJson = UpdateIoiRequest;

export const UpdateIoiRequestJson = UpdateIoiRequest;

export type UpdateIoi200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: IoiListingResource;
} & { readonly [x: string]: Schema.Json };

export const UpdateIoi200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: IoiListingResource,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UpdateIoi400 = ApiError;

export const UpdateIoi400 = ApiError;

export type UpdateIoi401 = ApiError;

export const UpdateIoi401 = ApiError;

export type UpdateIoi403 = ApiError;

export const UpdateIoi403 = ApiError;

export type UpdateIoi404 = ApiError;

export const UpdateIoi404 = ApiError;

export type UpdateIoi409 = ApiError;

export const UpdateIoi409 = ApiError;

export type UpdateIoi422 = ApiError;

export const UpdateIoi422 = ApiError;

export type UpdateIoi500 = ApiError;

export const UpdateIoi500 = ApiError;

export type GetOfferingsQuery = { readonly account_id: number };

export const GetOfferingsQuery = Schema.Struct({
  account_id: Schema.Number.annotate({ format: "int64" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
});

export type GetOfferings200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: OfferingCardList;
} & { readonly [x: string]: Schema.Json };

export const GetOfferings200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: OfferingCardList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetOfferings401 = ApiError;

export const GetOfferings401 = ApiError;

export type GetOfferings403 = ApiError;

export const GetOfferings403 = ApiError;

export type GetOfferings404 = ApiError;

export const GetOfferings404 = ApiError;

export type GetOfferings500 = ApiError;

export const GetOfferings500 = ApiError;

export type GetOfferingByIdPathParams = { readonly offering_id: string };

export const GetOfferingByIdPathParams = Schema.Struct({
  offering_id: Schema.String.annotate({ format: "uuid" }),
});

export type GetOfferingByIdQuery = { readonly account_id: number };

export const GetOfferingByIdQuery = Schema.Struct({
  account_id: Schema.Number.annotate({ format: "int64" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
});

export type GetOfferingById200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: OfferingDetail;
} & { readonly [x: string]: Schema.Json };

export const GetOfferingById200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: OfferingDetail,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetOfferingById401 = ApiError;

export const GetOfferingById401 = ApiError;

export type GetOfferingById403 = ApiError;

export const GetOfferingById403 = ApiError;

export type GetOfferingById404 = ApiError;

export const GetOfferingById404 = ApiError;

export type GetOfferingById500 = ApiError;

export const GetOfferingById500 = ApiError;

export type GetSpvByIdPathParams = { readonly spv_id: string };

export const GetSpvByIdPathParams = Schema.Struct({
  spv_id: Schema.String.annotate({ format: "uuid" }),
});

export type GetSpvByIdQuery = { readonly account_id: number };

export const GetSpvByIdQuery = Schema.Struct({
  account_id: Schema.Number.annotate({ format: "int64" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
});

export type GetSpvById200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: SpvDetail;
} & { readonly [x: string]: Schema.Json };

export const GetSpvById200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: SpvDetail,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetSpvById401 = ApiError;

export const GetSpvById401 = ApiError;

export type GetSpvById403 = ApiError;

export const GetSpvById403 = ApiError;

export type GetSpvById404 = ApiError;

export const GetSpvById404 = ApiError;

export type GetSpvById500 = ApiError;

export const GetSpvById500 = ApiError;

export type GetScreeners200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: ScreenerEntryList;
} & { readonly [x: string]: Schema.Json };

export const GetScreeners200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: ScreenerEntryList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetScreeners500 = ApiError;

export const GetScreeners500 = ApiError;

export type CreateScreenerRequestJson = CreateScreenerRequest;

export const CreateScreenerRequestJson = CreateScreenerRequest;

export type CreateScreener200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: ScreenerEntry;
} & { readonly [x: string]: Schema.Json };

export const CreateScreener200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: ScreenerEntry,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateScreener400 = ApiError;

export const CreateScreener400 = ApiError;

export type CreateScreener500 = ApiError;

export const CreateScreener500 = ApiError;

export type GetScreenerByIdPathParams = { readonly screener_id: string };

export const GetScreenerByIdPathParams = Schema.Struct({
  screener_id: Schema.String.annotate({ format: "uuid" }),
});

export type GetScreenerById200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: ScreenerEntry;
} & { readonly [x: string]: Schema.Json };

export const GetScreenerById200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: ScreenerEntry,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetScreenerById400 = ApiError;

export const GetScreenerById400 = ApiError;

export type GetScreenerById404 = ApiError;

export const GetScreenerById404 = ApiError;

export type GetScreenerById500 = ApiError;

export const GetScreenerById500 = ApiError;

export type ReplaceScreenerPathParams = { readonly screener_id: string };

export const ReplaceScreenerPathParams = Schema.Struct({
  screener_id: Schema.String.annotate({ format: "uuid" }),
});

export type ReplaceScreenerRequestJson = CreateScreenerRequest;

export const ReplaceScreenerRequestJson = CreateScreenerRequest;

export type ReplaceScreener200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: ScreenerEntry;
} & { readonly [x: string]: Schema.Json };

export const ReplaceScreener200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: ScreenerEntry,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ReplaceScreener400 = ApiError;

export const ReplaceScreener400 = ApiError;

export type ReplaceScreener404 = ApiError;

export const ReplaceScreener404 = ApiError;

export type ReplaceScreener500 = ApiError;

export const ReplaceScreener500 = ApiError;

export type DeleteScreenerPathParams = { readonly screener_id: string };

export const DeleteScreenerPathParams = Schema.Struct({
  screener_id: Schema.String.annotate({ format: "uuid" }),
});

export type DeleteScreener404 = ApiError;

export const DeleteScreener404 = ApiError;

export type DeleteScreener500 = ApiError;

export const DeleteScreener500 = ApiError;

export type PatchScreenerPathParams = { readonly screener_id: string };

export const PatchScreenerPathParams = Schema.Struct({
  screener_id: Schema.String.annotate({ format: "uuid" }),
});

export type PatchScreenerRequestJson = PatchScreenerRequest;

export const PatchScreenerRequestJson = PatchScreenerRequest;

export type PatchScreener200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: ScreenerEntry;
} & { readonly [x: string]: Schema.Json };

export const PatchScreener200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: ScreenerEntry,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type PatchScreener400 = ApiError;

export const PatchScreener400 = ApiError;

export type PatchScreener404 = ApiError;

export const PatchScreener404 = ApiError;

export type PatchScreener422 = ApiError;

export const PatchScreener422 = ApiError;

export type PatchScreener500 = ApiError;

export const PatchScreener500 = ApiError;

export type SearchScreenerRequestJson = ScreenerSearchRequest;

export const SearchScreenerRequestJson = ScreenerSearchRequest;

export type SearchScreener200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: ScreenerRowList;
} & { readonly [x: string]: Schema.Json };

export const SearchScreener200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: ScreenerRowList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type SearchScreener400 = ApiError;

export const SearchScreener400 = ApiError;

export type SearchScreener422 = ApiError;

export const SearchScreener422 = ApiError;

export type SearchScreener500 = ApiError;

export const SearchScreener500 = ApiError;

export type GetScreenerCatalog200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: Catalog;
} & { readonly [x: string]: Schema.Json };

export const GetScreenerCatalog200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: Catalog,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetScreenerCatalog500 = ApiError;

export const GetScreenerCatalog500 = ApiError;

export type GetVersion200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: Version;
} & { readonly [x: string]: Schema.Json };

export const GetVersion200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: Version,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetVersion500 = ApiError;

export const GetVersion500 = ApiError;

export type GetWatchlistsQuery = {
  readonly page_size?: number;
  readonly page_token?: string;
};

export const GetWatchlistsQuery = Schema.Struct({
  page_size: Schema.optionalKey(
    Schema.Number.annotate({ default: 1000, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  page_token: Schema.optionalKey(
    Schema.String.annotate({
      description: "Base64URL-encoded pagination token",
      format: "byte",
    }),
  ),
});

export type GetWatchlists200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: WatchlistEntryList;
} & { readonly [x: string]: Schema.Json };

export const GetWatchlists200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: WatchlistEntryList,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetWatchlists500 = ApiError;

export const GetWatchlists500 = ApiError;

export type CreateWatchlistRequestJson = CreateWatchlistRequest;

export const CreateWatchlistRequestJson = CreateWatchlistRequest;

export type CreateWatchlist200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: WatchlistEntry;
} & { readonly [x: string]: Schema.Json };

export const CreateWatchlist200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: WatchlistEntry,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateWatchlist400 = ApiError;

export const CreateWatchlist400 = ApiError;

export type CreateWatchlist409 = ApiError;

export const CreateWatchlist409 = ApiError;

export type CreateWatchlist500 = ApiError;

export const CreateWatchlist500 = ApiError;

export type GetWatchlistByIdPathParams = { readonly watchlist_id: string };

export const GetWatchlistByIdPathParams = Schema.Struct({
  watchlist_id: Schema.String.annotate({ format: "uuid" }),
});

export type GetWatchlistById200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: WatchlistDetail;
} & { readonly [x: string]: Schema.Json };

export const GetWatchlistById200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: WatchlistDetail,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetWatchlistById404 = ApiError;

export const GetWatchlistById404 = ApiError;

export type GetWatchlistById500 = ApiError;

export const GetWatchlistById500 = ApiError;

export type DeleteWatchlistPathParams = { readonly watchlist_id: string };

export const DeleteWatchlistPathParams = Schema.Struct({
  watchlist_id: Schema.String.annotate({ format: "uuid" }),
});

export type DeleteWatchlist200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: null;
} & { readonly [x: string]: Schema.Json };

export const DeleteWatchlist200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: Schema.Null,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeleteWatchlist404 = ApiError;

export const DeleteWatchlist404 = ApiError;

export type DeleteWatchlist500 = ApiError;

export const DeleteWatchlist500 = ApiError;

export type AddWatchlistItemPathParams = { readonly watchlist_id: string };

export const AddWatchlistItemPathParams = Schema.Struct({
  watchlist_id: Schema.String.annotate({ format: "uuid" }),
});

export type AddWatchlistItemRequestJson = AddWatchlistItemRequest;

export const AddWatchlistItemRequestJson = AddWatchlistItemRequest;

export type AddWatchlistItem200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: AddWatchlistItemData;
} & { readonly [x: string]: Schema.Json };

export const AddWatchlistItem200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: AddWatchlistItemData,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type AddWatchlistItem400 = ApiError;

export const AddWatchlistItem400 = ApiError;

export type AddWatchlistItem404 = ApiError;

export const AddWatchlistItem404 = ApiError;

export type AddWatchlistItem409 = ApiError;

export const AddWatchlistItem409 = ApiError;

export type AddWatchlistItem500 = ApiError;

export const AddWatchlistItem500 = ApiError;

export type DeleteWatchlistItemPathParams = {
  readonly watchlist_id: string;
  readonly item_id: string;
};

export const DeleteWatchlistItemPathParams = Schema.Struct({
  watchlist_id: Schema.String.annotate({ format: "uuid" }),
  item_id: Schema.String.annotate({ format: "uuid" }),
});

export type DeleteWatchlistItem200 = {
  readonly error?: null | ApiErrorDetail;
  readonly metadata: ResponseMetadata;
  readonly data: null;
} & { readonly [x: string]: Schema.Json };

export const DeleteWatchlistItem200 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Union(
            [
              Schema.Null,
              Schema.suspend(
                (): Schema.Codec<ApiErrorDetail> => ApiErrorDetail,
              ).annotate({
                description:
                  "Structured error details when the request is unsuccessful.",
              }),
            ],
            { mode: "oneOf" },
          ),
        ],
        { mode: "oneOf" },
      ),
    ),
    metadata: Schema.suspend(
      (): Schema.Codec<ResponseMetadata> => ResponseMetadata,
    ).annotate({
      description:
        "Response metadata, including the request ID and optional pagination info.",
    }),
    data: Schema.Null,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeleteWatchlistItem404 = ApiError;

export const DeleteWatchlistItem404 = ApiError;

export type DeleteWatchlistItem500 = ApiError;

export const DeleteWatchlistItem500 = ApiError;

export const BearerAuthSecurity = HttpApiSecurity.bearer.pipe(
  HttpApiSecurity.annotate(OpenApi.Format, "JWT"),
);

export class BearerAuthSecurityMiddleware extends HttpApiMiddleware.Service<BearerAuthSecurityMiddleware>()(
  "BearerAuth security",
  { security: { BearerAuth: BearerAuthSecurity } },
) {}

class AccountsGroup extends HttpApiGroup.make("Accounts")
  .add(
    HttpApiEndpoint.get("getAccounts", "/v1/accounts", {
      query: GetAccountsQuery,
      success: GetAccounts200,
      error: [GetAccounts403.pipe(HttpApiSchema.status(403)), GetAccounts500],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_accounts")
      .annotate(OpenApi.Summary, "Get Accounts")
      .annotate(
        OpenApi.Description,
        "List accounts the authenticated user has permission to access.\n\nResults can be narrowed with the optional `account_id` and `account_name`\nfilters. `account_id` is a lexicographic prefix match on the decimal account\nid (e.g. `100` matches `100345` and `100567`); `account_name` is a\ncase-insensitive substring match on the account's full name. When both are\nsupplied an account must match both. When neither is supplied every\naccessible account is returned.",
      ),
    HttpApiEndpoint.get("getAccountById", "/v1/accounts/:account_id", {
      params: GetAccountByIdPathParams,
      success: GetAccountById200,
      error: [
        GetAccountById403.pipe(HttpApiSchema.status(403)),
        GetAccountById404.pipe(HttpApiSchema.status(404)),
        GetAccountById500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_account_by_id")
      .annotate(OpenApi.Summary, "Get Account By ID")
      .annotate(
        OpenApi.Description,
        "Fetch account details by ID, including the mailing address, date of\nbirth, phone number, and country of tax residency of the account-holder\nentity when on file.",
      ),
    HttpApiEndpoint.patch("patchAccountById", "/v1/accounts/:account_id", {
      params: PatchAccountByIdPathParams,
      payload: PatchAccountByIdRequestJson,
      success: PatchAccountById200,
      error: [
        PatchAccountById400.pipe(HttpApiSchema.status(400)),
        PatchAccountById403.pipe(HttpApiSchema.status(403)),
        PatchAccountById404.pipe(HttpApiSchema.status(404)),
        PatchAccountById500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "patch_account_by_id")
      .annotate(OpenApi.Summary, "Patch Account By ID")
      .annotate(OpenApi.Description, "Update account risk settings"),
    HttpApiEndpoint.get(
      "getAccountBalances",
      "/v1/accounts/:account_id/balances",
      {
        params: GetAccountBalancesPathParams,
        query: GetAccountBalancesQuery,
        success: GetAccountBalances200,
        error: [
          GetAccountBalances403.pipe(HttpApiSchema.status(403)),
          GetAccountBalances404.pipe(HttpApiSchema.status(404)),
          GetAccountBalances500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_account_balances")
      .annotate(OpenApi.Summary, "Get Account Balances")
      .annotate(OpenApi.Description, "Fetch account balance information"),
    HttpApiEndpoint.get(
      "getNonTradeActivities",
      "/v1/accounts/:account_id/non-trade-activities",
      {
        params: GetNonTradeActivitiesPathParams,
        query: GetNonTradeActivitiesQuery,
        success: GetNonTradeActivities200,
        error: [
          GetNonTradeActivities403.pipe(HttpApiSchema.status(403)),
          GetNonTradeActivities404.pipe(HttpApiSchema.status(404)),
          GetNonTradeActivities500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_non_trade_activities")
      .annotate(OpenApi.Summary, "List non-trade activities")
      .annotate(OpenApi.Description, "Results are paginated."),
    HttpApiEndpoint.get(
      "getPortfolioHistory",
      "/v1/accounts/:account_id/portfolio-history",
      {
        params: GetPortfolioHistoryPathParams,
        query: GetPortfolioHistoryQuery,
        success: [
          GetPortfolioHistory200,
          GetPortfolioHistory207.pipe(HttpApiSchema.status(207)),
        ],
        error: [
          GetPortfolioHistory403.pipe(HttpApiSchema.status(403)),
          GetPortfolioHistory500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_portfolio_history")
      .annotate(OpenApi.Summary, "Get Portfolio History")
      .annotate(
        OpenApi.Description,
        "Retrieves daily portfolio history for the specified account.",
      ),
  )
  .annotate(
    OpenApi.Description,
    "Manage trading accounts, balances, and portfolio history.",
  ) {}

class OrdersGroup extends HttpApiGroup.make("Orders")
  .add(
    HttpApiEndpoint.get(
      "getExecutions",
      "/v1/accounts/:account_id/executions",
      {
        params: GetExecutionsPathParams,
        query: GetExecutionsQuery,
        success: GetExecutions200,
        error: [
          GetExecutions400.pipe(HttpApiSchema.status(400)),
          GetExecutions403.pipe(HttpApiSchema.status(403)),
          GetExecutions500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_executions")
      .annotate(OpenApi.Summary, "Get Executions")
      .annotate(
        OpenApi.Description,
        "Retrieves filled and partially-filled execution reports for the specified\ntrading account, ordered by transaction time (nanosecond precision) descending.",
      ),
    HttpApiEndpoint.get("getOrders", "/v1/accounts/:account_id/orders", {
      params: GetOrdersPathParams,
      query: GetOrdersQuery,
      success: GetOrders200,
      error: [
        GetOrders403.pipe(HttpApiSchema.status(403)),
        GetOrders404.pipe(HttpApiSchema.status(404)),
        GetOrders500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_orders")
      .annotate(OpenApi.Summary, "Get Orders")
      .annotate(
        OpenApi.Description,
        "List orders for an account with optional filtering",
      ),
    HttpApiEndpoint.post("submitOrders", "/v1/accounts/:account_id/orders", {
      params: SubmitOrdersPathParams,
      payload: SubmitOrdersRequestJson,
      success: SubmitOrders200,
      error: [
        SubmitOrders400.pipe(HttpApiSchema.status(400)),
        SubmitOrders403.pipe(HttpApiSchema.status(403)),
        SubmitOrders422.pipe(HttpApiSchema.status(422)),
        SubmitOrders500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "submit_orders")
      .annotate(OpenApi.Summary, "Submit Orders")
      .annotate(OpenApi.Description, "Submit new orders"),
    HttpApiEndpoint.delete(
      "cancelAllOpenOrders",
      "/v1/accounts/:account_id/orders",
      {
        params: CancelAllOpenOrdersPathParams,
        query: CancelAllOpenOrdersQuery,
        success: CancelAllOpenOrders200,
        error: [
          CancelAllOpenOrders400.pipe(HttpApiSchema.status(400)),
          CancelAllOpenOrders403.pipe(HttpApiSchema.status(403)),
          CancelAllOpenOrders404.pipe(HttpApiSchema.status(404)),
          CancelAllOpenOrders500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "cancel_all_open_orders")
      .annotate(OpenApi.Summary, "Cancel All Open Orders")
      .annotate(OpenApi.Description, "Cancel all orders for an account"),
    HttpApiEndpoint.post(
      "previewOrders",
      "/v1/accounts/:account_id/orders/preview",
      {
        params: PreviewOrdersPathParams,
        payload: PreviewOrdersRequestJson,
        success: PreviewOrders200,
        error: [
          PreviewOrders400.pipe(HttpApiSchema.status(400)),
          PreviewOrders403.pipe(HttpApiSchema.status(403)),
          PreviewOrders422.pipe(HttpApiSchema.status(422)),
          PreviewOrders500,
          PreviewOrders503.pipe(HttpApiSchema.status(503)),
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "preview_orders")
      .annotate(OpenApi.Summary, "Preview Orders")
      .annotate(
        OpenApi.Description,
        "Preview the impact of orders without submitting them. For each order the\nengine evaluates every pre-trade risk check and projects the account's\nbalances and positions as if the order were fully filled — at the limit\nprice for limit orders and at the current reference price for market\norders. Orders are evaluated independently: they do not see each other's\nprojected fills. Nothing is submitted and no account state changes.\n\nThe response carries one result per requested order, in request order.\nWhen the request contains more than one order, every order must carry a\nunique `id`, which is echoed on its result. An order that cannot be\npreviewed gets an `error` on its own result without affecting the rest of\nthe batch; the response is still `200 OK` — per-order outcomes live only\nin the rows, and non-2xx statuses are reserved for request-level failures\n(invalid batch, authorization, engine unavailable).",
      ),
    HttpApiEndpoint.get(
      "getOrderById",
      "/v1/accounts/:account_id/orders/:order_id",
      {
        params: GetOrderByIdPathParams,
        success: GetOrderById200,
        error: [
          GetOrderById403.pipe(HttpApiSchema.status(403)),
          GetOrderById404.pipe(HttpApiSchema.status(404)),
          GetOrderById500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_order_by_id")
      .annotate(OpenApi.Summary, "Get Order By ID")
      .annotate(
        OpenApi.Description,
        "Fetch a single order. The `{order_id}` path parameter accepts either the\norder's `id` or its `client_order_id`. A `client_order_id` can only be used\nwhile the order is open; after that, use the `id` returned in every order\nresponse, or find the order with the list-orders endpoint's `order_ids`\nfilter, which accepts both identifiers at any time.",
      ),
    HttpApiEndpoint.delete(
      "cancelOpenOrder",
      "/v1/accounts/:account_id/orders/:order_id",
      {
        params: CancelOpenOrderPathParams,
        success: CancelOpenOrder200,
        error: [
          CancelOpenOrder403.pipe(HttpApiSchema.status(403)),
          CancelOpenOrder404.pipe(HttpApiSchema.status(404)),
          CancelOpenOrder500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "cancel_open_order")
      .annotate(OpenApi.Summary, "Cancel Open Order")
      .annotate(OpenApi.Description, "Cancel a specific order"),
    HttpApiEndpoint.patch(
      "replaceOrder",
      "/v1/accounts/:account_id/orders/:order_id",
      {
        params: ReplaceOrderPathParams,
        payload: ReplaceOrderRequestJson,
        success: ReplaceOrder200,
        error: [
          ReplaceOrder400.pipe(HttpApiSchema.status(400)),
          ReplaceOrder403.pipe(HttpApiSchema.status(403)),
          ReplaceOrder404.pipe(HttpApiSchema.status(404)),
          ReplaceOrder500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "replace_order")
      .annotate(OpenApi.Summary, "Replace Order")
      .annotate(OpenApi.Description, "Replace an order with new parameters"),
  )
  .annotate(
    OpenApi.Description,
    "Place, monitor, and manage trading orders.",
  ) {}

class LocatesGroup extends HttpApiGroup.make("Locates")
  .add(
    HttpApiEndpoint.get("getLocates", "/v1/accounts/:account_id/locates", {
      params: GetLocatesPathParams,
      query: GetLocatesQuery,
      success: GetLocates200,
      error: [
        GetLocates401.pipe(HttpApiSchema.status(401)),
        GetLocates403.pipe(HttpApiSchema.status(403)),
        GetLocates404.pipe(HttpApiSchema.status(404)),
        GetLocates500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_locates")
      .annotate(OpenApi.Summary, "List Locates")
      .annotate(
        OpenApi.Description,
        "List locates for the account on one effective date, which defaults to today's\nNew York calendar date. Filter by comma-separated statuses and instrument ids or symbols.",
      ),
    HttpApiEndpoint.get(
      "getLocateById",
      "/v1/accounts/:account_id/locates/:id",
      {
        params: GetLocateByIdPathParams,
        success: GetLocateById200,
        error: [
          GetLocateById401.pipe(HttpApiSchema.status(401)),
          GetLocateById403.pipe(HttpApiSchema.status(403)),
          GetLocateById404.pipe(HttpApiSchema.status(404)),
          GetLocateById500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_locate_by_id")
      .annotate(OpenApi.Summary, "Get Locate")
      .annotate(
        OpenApi.Description,
        "Fetch one locate by id, matched against the locate request id, locate id,\nand client request id, across all days in force.",
      ),
    HttpApiEndpoint.get("getLocateRates", "/v1/locates/rates", {
      query: GetLocateRatesQuery,
      success: [
        GetLocateRates200,
        GetLocateRates207.pipe(HttpApiSchema.status(207)),
      ],
      error: [
        GetLocateRates400.pipe(HttpApiSchema.status(400)),
        GetLocateRates401.pipe(HttpApiSchema.status(401)),
        GetLocateRates500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_locate_rates")
      .annotate(OpenApi.Summary, "List Locate Rates")
      .annotate(
        OpenApi.Description,
        "Fetch the cached locate borrow rates for up to 1,000 instruments. The\nresponse returns one row per requested instrument, in request order. Each\nrow carries either the `rate` or an `error` — a `404` when the instrument\nis unknown or has no cached rate. The status is `207` when any row has an\nerror, `200` when every instrument resolved to a rate.",
      ),
    HttpApiEndpoint.get(
      "getLocateRateById",
      "/v1/locates/rates/:instrument_id",
      {
        params: GetLocateRateByIdPathParams,
        success: GetLocateRateById200,
        error: [
          GetLocateRateById401.pipe(HttpApiSchema.status(401)),
          GetLocateRateById404.pipe(HttpApiSchema.status(404)),
          GetLocateRateById500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_locate_rate_by_id")
      .annotate(OpenApi.Summary, "Get Locate Rate")
      .annotate(
        OpenApi.Description,
        "Fetch the cached locate borrow rate for one instrument. Rates refresh\nperiodically; `404` means no rate is currently cached for the instrument.",
      ),
  )
  .annotate(
    OpenApi.Description,
    "Query locate requests, granted locates, and cached locate borrow rates.",
  ) {}

class PositionsGroup extends HttpApiGroup.make("Positions")
  .add(
    HttpApiEndpoint.get("getPositions", "/v1/accounts/:account_id/positions", {
      params: GetPositionsPathParams,
      query: GetPositionsQuery,
      success: GetPositions200,
      error: [
        GetPositions403.pipe(HttpApiSchema.status(403)),
        GetPositions404.pipe(HttpApiSchema.status(404)),
        GetPositions500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_positions")
      .annotate(OpenApi.Summary, "Get Positions")
      .annotate(
        OpenApi.Description,
        "Retrieves all positions for the specified trading account.",
      ),
    HttpApiEndpoint.delete(
      "closePositions",
      "/v1/accounts/:account_id/positions",
      {
        params: ClosePositionsPathParams,
        payload: [HttpApiSchema.NoContent, ClosePositionsRequestJson],
        success: ClosePositions200,
        error: [
          ClosePositions400.pipe(HttpApiSchema.status(400)),
          ClosePositions403.pipe(HttpApiSchema.status(403)),
          ClosePositions500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "close_positions")
      .annotate(OpenApi.Summary, "Close Positions")
      .annotate(
        OpenApi.Description,
        "Delete all positions within an account.\n\nCloses all positions for the specified trading account.",
      ),
    HttpApiEndpoint.get(
      "getPositionInstructions",
      "/v1/accounts/:account_id/positions/instructions",
      {
        params: GetPositionInstructionsPathParams,
        query: GetPositionInstructionsQuery,
        success: GetPositionInstructions200,
        error: [
          GetPositionInstructions400.pipe(HttpApiSchema.status(400)),
          GetPositionInstructions403.pipe(HttpApiSchema.status(403)),
          GetPositionInstructions404.pipe(HttpApiSchema.status(404)),
          GetPositionInstructions503.pipe(HttpApiSchema.status(503)),
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_position_instructions")
      .annotate(OpenApi.Summary, "Get Position Instructions")
      .annotate(
        OpenApi.Description,
        "Returns the current lifecycle state of the account's position\ninstructions. Optionally filter by a specific contract.\n\nNote: instructions that fail pre-acceptance validation on `POST` —\nduplicates, `DO_NOT_EXERCISE` / `CONTRARY_EXERCISE` on a non-expiry day,\ninsufficient position, or an unresolvable instrument — are rejected\n(with `status = REJECTED` and a `rejection_reason`) without being\npersisted, so they surface only in the `POST` response and never appear\nin this list.",
      ),
    HttpApiEndpoint.post(
      "submitPositionInstructions",
      "/v1/accounts/:account_id/positions/instructions",
      {
        params: SubmitPositionInstructionsPathParams,
        payload: SubmitPositionInstructionsRequestJson,
        success: [
          SubmitPositionInstructions200,
          SubmitPositionInstructions207.pipe(HttpApiSchema.status(207)),
        ],
        error: [
          SubmitPositionInstructions400.pipe(HttpApiSchema.status(400)),
          SubmitPositionInstructions403.pipe(HttpApiSchema.status(403)),
          SubmitPositionInstructions404.pipe(HttpApiSchema.status(404)),
          SubmitPositionInstructions409.pipe(HttpApiSchema.status(409)),
          SubmitPositionInstructions500,
          SubmitPositionInstructions503.pipe(HttpApiSchema.status(503)),
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "submit_position_instructions")
      .annotate(OpenApi.Summary, "Submit Position Instructions")
      .annotate(
        OpenApi.Description,
        "Submit one or more position instructions (Exercise, Do-Not-Exercise,\nContrary Exercise Advice) against the account.\n\nBatch semantics:\n- **All rows accepted** → `200 OK`. Every row is in `data` with\n  `status = SENT`.\n- **Partial success** → `207 Multi-Status`. `data` contains every\n  row; rejected rows carry `status = REJECTED` and\n  `rejection_reason`. The top-level `error` summarizes the batch\n  failure.\n- **All rows rejected** → `4xx`/`5xx`. The HTTP status reflects\n  the aggregate cause: `409` when every row was a duplicate, `400`\n  for validation failures like DNE/CEA on a non-expiry day, `503`\n  if the clearing service is unavailable. `data` still contains\n  every row carrying `status = REJECTED` and `rejection_reason`\n  so callers can attribute failures by `client_instruction_id`; the\n  top-level `error` summarizes the batch.",
      ),
    HttpApiEndpoint.delete(
      "cancelPositionInstruction",
      "/v1/accounts/:account_id/positions/instructions/:instruction_id",
      {
        params: CancelPositionInstructionPathParams,
        success: CancelPositionInstruction200,
        error: [
          CancelPositionInstruction403.pipe(HttpApiSchema.status(403)),
          CancelPositionInstruction404.pipe(HttpApiSchema.status(404)),
          CancelPositionInstruction422.pipe(HttpApiSchema.status(422)),
          CancelPositionInstruction503.pipe(HttpApiSchema.status(503)),
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "cancel_position_instruction")
      .annotate(OpenApi.Summary, "Cancel Position Instruction")
      .annotate(
        OpenApi.Description,
        "Cancel an outstanding position instruction by its server-assigned `id`.\nReturns the updated instruction with status `CANCEL_REQUESTED`. The\nterminal `CANCELLED` or `CANCEL_FAILED` state arrives asynchronously and\nis observable via subsequent GETs.\n\nOnly an `EXERCISE` can be cancelled. `DO_NOT_EXERCISE` and\n`CONTRARY_EXERCISE` instructions go to the clearing house as soon as they\nare submitted and are final; cancelling one is rejected with reason\n`CANCEL_NOT_PERMITTED`.",
      ),
    HttpApiEndpoint.delete(
      "closePosition",
      "/v1/accounts/:account_id/positions/:instrument_id",
      {
        params: ClosePositionPathParams,
        payload: [HttpApiSchema.NoContent, ClosePositionRequestJson],
        success: ClosePosition200,
        error: [
          ClosePosition400.pipe(HttpApiSchema.status(400)),
          ClosePosition403.pipe(HttpApiSchema.status(403)),
          ClosePosition500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "close_position")
      .annotate(OpenApi.Summary, "Close Position")
      .annotate(
        OpenApi.Description,
        "Delete a position within an account for an instrument.\n\nRetrieves orders generated to close the position.",
      ),
  )
  .annotate(
    OpenApi.Description,
    "View positions and manage position instructions.",
  ) {}

class CalendarGroup extends HttpApiGroup.make("Calendar")
  .add(
    HttpApiEndpoint.get(
      "getEconomicEventsCalendar",
      "/v1/calendars/economic-events",
      {
        query: GetEconomicEventsCalendarQuery,
        success: GetEconomicEventsCalendar200,
        error: [
          GetEconomicEventsCalendar400.pipe(HttpApiSchema.status(400)),
          GetEconomicEventsCalendar500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_economic_events_calendar")
      .annotate(OpenApi.Summary, "Get Economic Calendar Events")
      .annotate(
        OpenApi.Description,
        "Retrieves macroeconomic calendar events (e.g. CPI, jobs reports, central\nbank rate decisions), optionally filtered by country, impact, and event\ntime range.\n\nAbsent a `timestamp` lower bound, results default to events from the\nstart of the previous trading day (America/New_York); absent an upper\nbound, results default through 7 days from today (America/New_York).",
      ),
    HttpApiEndpoint.get(
      "getMarketHoursCalendar",
      "/v1/calendars/market-hours",
      {
        query: GetMarketHoursCalendarQuery,
        success: GetMarketHoursCalendar200,
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_market_hours_calendar")
      .annotate(OpenApi.Summary, "Get Market Hours Calendar.")
      .annotate(
        OpenApi.Description,
        "Retrieves comprehensive trading hours including pre-market, regular, and after-hours sessions.\nReturns market status, session times, and next session schedules.",
      ),
    HttpApiEndpoint.get("getClock", "/v1/clock", { success: GetClock200 })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_clock")
      .annotate(OpenApi.Summary, "Get Clock")
      .annotate(OpenApi.Description, "Returns the current server time in UTC."),
  )
  .annotate(
    OpenApi.Description,
    "Access clocks and financial calendars for market sessions and events.",
  ) {}

class InstrumentsGroup extends HttpApiGroup.make("Instruments")
  .add(
    HttpApiEndpoint.get("getInstruments", "/v1/instruments", {
      query: GetInstrumentsQuery,
      success: GetInstruments200,
      error: GetInstruments500,
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_instruments")
      .annotate(OpenApi.Summary, "Get Instruments")
      .annotate(
        OpenApi.Description,
        "Retrieves a list of tradeable instruments.",
      ),
    HttpApiEndpoint.get(
      "getOptionContracts",
      "/v1/instruments/options/contracts",
      {
        query: GetOptionContractsQuery,
        success: GetOptionContracts200,
        error: [
          GetOptionContracts400.pipe(HttpApiSchema.status(400)),
          GetOptionContracts404.pipe(HttpApiSchema.status(404)),
          GetOptionContracts500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_option_contracts")
      .annotate(OpenApi.Summary, "Get Option Contracts")
      .annotate(
        OpenApi.Description,
        "List options contracts.\n\nReturns options contracts with options-specific metadata. Exactly one\nidentifier must be provided: `root`/`underlying_instrument_id` (list\nall contracts for that underlier) or `contract_ids` (look up specific\ncontracts directly). `expiry`/`contract_type` apply as filters in either\ncase.",
      ),
    HttpApiEndpoint.get("searchInstruments", "/v1/instruments/search", {
      query: SearchInstrumentsQuery,
      success: SearchInstruments200,
      error: [
        SearchInstruments400.pipe(HttpApiSchema.status(400)),
        SearchInstruments500,
        SearchInstruments503.pipe(HttpApiSchema.status(503)),
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "search_instruments")
      .annotate(OpenApi.Summary, "Search Instruments")
      .annotate(
        OpenApi.Description,
        "Search instruments by symbol, alternate identifier, or company name.\n\nThe `q` parameter is case-insensitive and supports ticker symbols,\nalternate identifiers such as CUSIP, ISIN, and OPRA root,\nand company names for non-option instruments. Results are ranked by match\nquality plus instrument quality signals and relevance. Defaults to the `EQUITY` asset class (common\nstocks, preferred shares, ADRs, ETFs, and exchange-traded mutual funds).\nPass `asset_class=OPTION` to search option contracts: by full OSI symbol, by\nan OSI prefix (root + `YYMMDD` expiry, e.g. `AAPL  261217`), or by a\nroot-scoped phrase such as `AAPL Dec 250 call`.",
      ),
    HttpApiEndpoint.get("getInstrumentById", "/v1/instruments/:instrument_id", {
      params: GetInstrumentByIdPathParams,
      query: GetInstrumentByIdQuery,
      success: GetInstrumentById200,
      error: [
        GetInstrumentById404.pipe(HttpApiSchema.status(404)),
        GetInstrumentById500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_instrument_by_id")
      .annotate(OpenApi.Summary, "Get Instrument By ID")
      .annotate(
        OpenApi.Description,
        "Retrieves detailed information for a specific instrument.",
      ),
  )
  .annotate(
    OpenApi.Description,
    "Retrieve core details and discovery endpoints for tradable instruments.",
  ) {}

class InstrumentDataGroup extends HttpApiGroup.make("Instrument Data")
  .add(
    HttpApiEndpoint.get("getAllInstrumentEvents", "/v1/instruments/events", {
      query: GetAllInstrumentEventsQuery,
      success: [
        GetAllInstrumentEvents200,
        GetAllInstrumentEvents207.pipe(HttpApiSchema.status(207)),
      ],
      error: [
        GetAllInstrumentEvents400.pipe(HttpApiSchema.status(400)),
        GetAllInstrumentEvents404.pipe(HttpApiSchema.status(404)),
        GetAllInstrumentEvents500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_all_instrument_events")
      .annotate(OpenApi.Summary, "Get All Instrument Events")
      .annotate(
        OpenApi.Description,
        "List instrument events across all securities, grouped by date. Results are\npaginated via `page_size` / `page_token`; a date's events may span two pages.\n\nDate range defaults (anchored on the current trading day, or the next trading day\nif today is a weekend or US market holiday):\n- Unfiltered (no `instrument_ids`): a single trading day\n  (`from_date` = `to_date` = anchor). If only one bound is given, the other\n  defaults to 6 days from it; there is no maximum span once both bounds are given.\n- Filtered (with `instrument_ids`): a 30-day lookback ending on the anchor\n  (`from_date` = anchor − 30 days, `to_date` = anchor).\n\nPagination metadata does not include `total_items` or `total_pages` for this\nendpoint. Use `next_page_token` to detect whether more results exist.",
      ),
    HttpApiEndpoint.get(
      "getInstrumentAnalystConsensus",
      "/v1/instruments/:instrument_id/analyst-reporting",
      {
        params: GetInstrumentAnalystConsensusPathParams,
        query: GetInstrumentAnalystConsensusQuery,
        success: GetInstrumentAnalystConsensus200,
        error: [
          GetInstrumentAnalystConsensus404.pipe(HttpApiSchema.status(404)),
          GetInstrumentAnalystConsensus500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_instrument_analyst_consensus")
      .annotate(OpenApi.Summary, "Get Instrument Analyst Consensus")
      .annotate(
        OpenApi.Description,
        "Retrieves analyst ratings and price targets for an instrument.",
      ),
    HttpApiEndpoint.get(
      "getInstrumentBalanceSheetStatements",
      "/v1/instruments/:instrument_id/balance-sheets",
      {
        params: GetInstrumentBalanceSheetStatementsPathParams,
        query: GetInstrumentBalanceSheetStatementsQuery,
        success: GetInstrumentBalanceSheetStatements200,
        error: [
          GetInstrumentBalanceSheetStatements404.pipe(
            HttpApiSchema.status(404),
          ),
          GetInstrumentBalanceSheetStatements500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_instrument_balance_sheet_statements")
      .annotate(OpenApi.Summary, "Get Instrument Balance Sheet Statements")
      .annotate(
        OpenApi.Description,
        "Get balance sheet statements for an instrument.\n\nRetrieves quarterly balance sheet statements for a specific instrument, sorted by fiscal period\n(most recent first).\n\nDate range defaults:\n- `from_date`: None (no lower bound)\n- `to_date`: None (no upper bound)\n\nPagination metadata does not include `total_items` or `total_pages` for this\nendpoint. Use `next_page_token` to detect whether more results exist.",
      ),
    HttpApiEndpoint.get(
      "getInstrumentCashFlowStatements",
      "/v1/instruments/:instrument_id/cash-flow-statements",
      {
        params: GetInstrumentCashFlowStatementsPathParams,
        query: GetInstrumentCashFlowStatementsQuery,
        success: GetInstrumentCashFlowStatements200,
        error: [
          GetInstrumentCashFlowStatements404.pipe(HttpApiSchema.status(404)),
          GetInstrumentCashFlowStatements500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_instrument_cash_flow_statements")
      .annotate(OpenApi.Summary, "Get Instrument Cash Flow Statements")
      .annotate(
        OpenApi.Description,
        "Get cash flow statements for an instrument.\n\nRetrieves historical cash flow statements for the specified instrument.\nCash flow statements show cash inflows and outflows from operating, investing,\nand financing activities.\n\nPagination metadata does not include `total_items` or `total_pages` for this\nendpoint. Use `next_page_token` to detect whether more results exist.",
      ),
    HttpApiEndpoint.get(
      "getInstrumentEarningsTranscripts",
      "/v1/instruments/:instrument_id/earnings-transcripts",
      {
        params: GetInstrumentEarningsTranscriptsPathParams,
        query: GetInstrumentEarningsTranscriptsQuery,
        success: GetInstrumentEarningsTranscripts200,
        error: [
          GetInstrumentEarningsTranscripts400.pipe(HttpApiSchema.status(400)),
          GetInstrumentEarningsTranscripts404.pipe(HttpApiSchema.status(404)),
          GetInstrumentEarningsTranscripts500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_instrument_earnings_transcripts")
      .annotate(OpenApi.Summary, "Get Instrument Earnings Transcripts")
      .annotate(
        OpenApi.Description,
        "Retrieves earnings call transcripts for a specific instrument, newest fiscal period first.\n\nDefaults: `page_size` is 1 and is capped at 5, because each transcript is large.\nSend `event_date` with the `date` of an earnings event from the events endpoints to fetch\nthat event's transcript. The `date.gt`, `date.gte`, `date.lt`, and `date.lte` filters compare the\ncall date itself. An instrument without transcripts returns an empty list.\n\nPagination metadata does not include `total_items` or `total_pages` for this\nendpoint. Use `next_page_token` to detect whether more results exist. The token does not\ncarry filters: send the same filters with every page request.",
      ),
    HttpApiEndpoint.get(
      "getInstrumentEvents",
      "/v1/instruments/:instrument_id/events",
      {
        params: GetInstrumentEventsPathParams,
        query: GetInstrumentEventsQuery,
        success: GetInstrumentEvents200,
        error: [
          GetInstrumentEvents404.pipe(HttpApiSchema.status(404)),
          GetInstrumentEvents500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_instrument_events")
      .annotate(OpenApi.Summary, "Get Instrument Events")
      .annotate(
        OpenApi.Description,
        "Retrieves corporate events (earnings, dividends, splits, IPO) for an instrument, grouped by\nevent type. Filter to specific types via `event_types`.\n\nDate range defaults:\n- `from_date`: today - 365 days\n- `to_date`: today + 60 days",
      ),
    HttpApiEndpoint.get(
      "getInstrumentFundamentals",
      "/v1/instruments/:instrument_id/fundamentals",
      {
        params: GetInstrumentFundamentalsPathParams,
        success: GetInstrumentFundamentals200,
        error: [
          GetInstrumentFundamentals400.pipe(HttpApiSchema.status(400)),
          GetInstrumentFundamentals404.pipe(HttpApiSchema.status(404)),
          GetInstrumentFundamentals500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_instrument_fundamentals")
      .annotate(OpenApi.Summary, "Get Instrument Fundamentals")
      .annotate(
        OpenApi.Description,
        "Retrieves supplemental fundamentals and company profile data for an instrument.",
      ),
    HttpApiEndpoint.get(
      "getInstrumentIncomeStatements",
      "/v1/instruments/:instrument_id/income-statements",
      {
        params: GetInstrumentIncomeStatementsPathParams,
        query: GetInstrumentIncomeStatementsQuery,
        success: GetInstrumentIncomeStatements200,
        error: [
          GetInstrumentIncomeStatements404.pipe(HttpApiSchema.status(404)),
          GetInstrumentIncomeStatements500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_instrument_income_statements")
      .annotate(OpenApi.Summary, "Get Instrument Income Statements")
      .annotate(
        OpenApi.Description,
        "Retrieves quarterly income statements for a specific instrument, sorted by fiscal period\n(most recent first).\n\nDate range defaults:\n- `from_date`: None (no lower bound)\n- `to_date`: None (no upper bound)\n\nPagination metadata does not include `total_items` or `total_pages` for this\nendpoint. Use `next_page_token` to detect whether more results exist.",
      ),
    HttpApiEndpoint.get("getDailySummaries", "/v1/market-data/daily-summary", {
      query: GetDailySummariesQuery,
      success: [
        GetDailySummaries200,
        GetDailySummaries207.pipe(HttpApiSchema.status(207)),
      ],
      error: [
        GetDailySummaries400.pipe(HttpApiSchema.status(400)),
        GetDailySummaries404.pipe(HttpApiSchema.status(404)),
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_daily_summaries")
      .annotate(OpenApi.Summary, "Get Daily Aggregate Summaries")
      .annotate(
        OpenApi.Description,
        "**Deprecated**: use `GET /market-data/snapshot` instead, which now reports\nthe same open/high/low/volume/open-interest fields under `session` and\ntop-level `open_interest`.\n\nReturns the most recent open, high, low, volume (OHLV) and current price\nfor the requested instruments.\n\nResponse contract: every request returns one row per **unique** resolved\n`instrument_id`, in first-seen request order. Resolvable ids with no\navailable data come back with `symbol` populated but market-data fields\n`null`. Ids that fail to resolve are omitted from `data` and reported in\n`error` instead (see the 207/404 responses below).",
      )
      .annotate(OpenApi.Deprecated, true),
    HttpApiEndpoint.get("getSnapshots", "/v1/market-data/snapshot", {
      query: GetSnapshotsQuery,
      success: [
        GetSnapshots200,
        GetSnapshots207.pipe(HttpApiSchema.status(207)),
      ],
      error: [
        GetSnapshots400.pipe(HttpApiSchema.status(400)),
        GetSnapshots404.pipe(HttpApiSchema.status(404)),
        GetSnapshots500,
        GetSnapshots503.pipe(HttpApiSchema.status(503)),
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_snapshots")
      .annotate(OpenApi.Summary, "Get Snapshots")
      .annotate(
        OpenApi.Description,
        "Get market data snapshots for one or more securities.\n\nTargeting modes are mutually exclusive: `instrument_ids` (1-100 ids), or\n`underlying_instrument_id` + `expiry` together, which resolves the\nunderlier's option chain for that expiry and returns a snapshot for every\ncontract in it (uncapped).",
      ),
    HttpApiEndpoint.get("getNews", "/v1/news", {
      query: GetNewsQuery,
      success: [GetNews200, GetNews207.pipe(HttpApiSchema.status(207))],
      error: [
        GetNews400.pipe(HttpApiSchema.status(400)),
        GetNews404.pipe(HttpApiSchema.status(404)),
        GetNews500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_news")
      .annotate(OpenApi.Summary, "Get News")
      .annotate(
        OpenApi.Description,
        "Retrieves news items with optional filtering by security IDs, time range, publisher,\ntype, and text query.\n\nPagination metadata does not include `total_items` or `total_pages` for this\nendpoint. Use `next_page_token` to detect whether more results exist.",
      ),
  )
  .annotate(
    OpenApi.Description,
    "Retrieve instrument analytics, market data, news, and related reference data.",
  ) {}

class OmniAIGroup extends HttpApiGroup.make("Omni AI")
  .add(
    HttpApiEndpoint.get(
      "getEntitlementAgreements",
      "/v1/omni-ai/entitlement-agreements",
      {
        success: GetEntitlementAgreements200,
        error: [
          GetEntitlementAgreements404.pipe(HttpApiSchema.status(404)),
          GetEntitlementAgreements500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_entitlement_agreements")
      .annotate(OpenApi.Summary, "Get Entitlement Agreements")
      .annotate(
        OpenApi.Description,
        "List current signable entitlement agreements for consent UX.",
      ),
    HttpApiEndpoint.get(
      "getEntitlementStatus",
      "/v1/omni-ai/entitlement-status",
      {
        query: GetEntitlementStatusQuery,
        success: GetEntitlementStatus200,
        error: [
          GetEntitlementStatus403.pipe(HttpApiSchema.status(403)),
          GetEntitlementStatus500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_entitlement_status")
      .annotate(OpenApi.Summary, "Get Entitlement Status")
      .annotate(
        OpenApi.Description,
        "Whether each entitlement is enabled, per account. Accounts with no recorded\nchoice are enabled by default. Without `account_id`, covers every account\nthe caller can access.",
      ),
    HttpApiEndpoint.get("getEntitlements", "/v1/omni-ai/entitlements", {
      query: GetEntitlementsQuery,
      success: GetEntitlements200,
      error: [
        GetEntitlements403.pipe(HttpApiSchema.status(403)),
        GetEntitlements500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_entitlements")
      .annotate(OpenApi.Summary, "Get Entitlements")
      .annotate(
        OpenApi.Description,
        "List caller's active entitlement grants.\n\nDeprecated -- use `GET /omni-ai/entitlement-status`; this lists explicit\ngrants only and omits accounts that are enabled by default.",
      )
      .annotate(OpenApi.Deprecated, true),
    HttpApiEndpoint.post("createEntitlements", "/v1/omni-ai/entitlements", {
      payload: CreateEntitlementsRequestJson,
      success: CreateEntitlements200,
      error: [
        CreateEntitlements400.pipe(HttpApiSchema.status(400)),
        CreateEntitlements403.pipe(HttpApiSchema.status(403)),
        CreateEntitlements500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "create_entitlements")
      .annotate(OpenApi.Summary, "Create Entitlements")
      .annotate(
        OpenApi.Description,
        "Record consent and upsert one-or-more active grants.",
      ),
    HttpApiEndpoint.post(
      "optOutEntitlements",
      "/v1/omni-ai/entitlements/opt-out",
      {
        payload: OptOutEntitlementsRequestJson,
        success: OptOutEntitlements200,
        error: [
          OptOutEntitlements400.pipe(HttpApiSchema.status(400)),
          OptOutEntitlements403.pipe(HttpApiSchema.status(403)),
          OptOutEntitlements500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "opt_out_entitlements")
      .annotate(OpenApi.Summary, "Opt Out Of Entitlements")
      .annotate(
        OpenApi.Description,
        "Turn off one-or-more entitlements for the given accounts. Idempotent:\naccounts that are already opted out are left as they are. To turn an\nentitlement back on, sign the agreement with `POST /omni-ai/entitlements`.",
      ),
    HttpApiEndpoint.delete(
      "deleteEntitlement",
      "/v1/omni-ai/entitlements/:entitlement_id",
      {
        params: DeleteEntitlementPathParams,
        success: DeleteEntitlement200,
        error: [
          DeleteEntitlement404.pipe(HttpApiSchema.status(404)),
          DeleteEntitlement409.pipe(HttpApiSchema.status(409)),
          DeleteEntitlement500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "delete_entitlement")
      .annotate(OpenApi.Summary, "Delete Entitlement")
      .annotate(
        OpenApi.Description,
        "Revoke one entitlement grant by id.\n\nDeprecated -- use `POST /omni-ai/entitlements/opt-out`.",
      )
      .annotate(OpenApi.Deprecated, true),
    HttpApiEndpoint.get("getMessageById", "/v1/omni-ai/messages/:message_id", {
      params: GetMessageByIdPathParams,
      query: GetMessageByIdQuery,
      success: GetMessageById200,
      error: [
        GetMessageById400.pipe(HttpApiSchema.status(400)),
        GetMessageById401.pipe(HttpApiSchema.status(401)),
        GetMessageById403.pipe(HttpApiSchema.status(403)),
        GetMessageById404.pipe(HttpApiSchema.status(404)),
        GetMessageById409.pipe(HttpApiSchema.status(409)),
        GetMessageById500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_message_by_id")
      .annotate(OpenApi.Summary, "Get Message")
      .annotate(
        OpenApi.Description,
        "Read a finalized message using its parent thread for ownership and\nlinked-account authorization. In-progress assistant messages are not\navailable here; use the response polling endpoint instead.",
      ),
    HttpApiEndpoint.post(
      "submitFeedback",
      "/v1/omni-ai/messages/:message_id/feedback",
      {
        params: SubmitFeedbackPathParams,
        payload: SubmitFeedbackRequestJson,
        success: SubmitFeedback200,
        error: [
          SubmitFeedback400.pipe(HttpApiSchema.status(400)),
          SubmitFeedback401.pipe(HttpApiSchema.status(401)),
          SubmitFeedback403.pipe(HttpApiSchema.status(403)),
          SubmitFeedback404.pipe(HttpApiSchema.status(404)),
          SubmitFeedback409.pipe(HttpApiSchema.status(409)),
          SubmitFeedback422.pipe(HttpApiSchema.status(422)),
          SubmitFeedback500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "submit_feedback")
      .annotate(OpenApi.Summary, "Submit Feedback")
      .annotate(
        OpenApi.Description,
        "Attach a score and optional comment to a finalized assistant message.\nFeedback is only valid for messages with role `ASSISTANT` that have reached\na terminal outcome.\n\nThe current thread account governs access even when the message predates\nits account link.",
      ),
    HttpApiEndpoint.get(
      "getResponseById",
      "/v1/omni-ai/responses/:response_id",
      {
        params: GetResponseByIdPathParams,
        query: GetResponseByIdQuery,
        success: GetResponseById200,
        error: [
          GetResponseById400.pipe(HttpApiSchema.status(400)),
          GetResponseById401.pipe(HttpApiSchema.status(401)),
          GetResponseById403.pipe(HttpApiSchema.status(403)),
          GetResponseById404.pipe(HttpApiSchema.status(404)),
          GetResponseById409.pipe(HttpApiSchema.status(409)),
          GetResponseById500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_response_by_id")
      .annotate(OpenApi.Summary, "Get Response By ID")
      .annotate(
        OpenApi.Description,
        "Poll the current snapshot of an in-progress or completed assistant response.\nWhile its status is `queued` or `running`, content may be partial and include\nthinking parts. Continue polling until it becomes `succeeded`, `failed`,\n`canceled`, `steered`, or `merged`. Treat an unknown status as terminal.\nOn `steered` or `merged`, poll the response in `continued_in_response_id`\nat once: it continues the work.\n\nOnce terminal, the finalized message is available through\n`GET /omni-ai/threads/{thread_id}/messages`; refresh messages when a\nresponse ends. Authorization uses the current\nparent thread account, including for responses created before the account link.",
      ),
    HttpApiEndpoint.delete(
      "cancelResponse",
      "/v1/omni-ai/responses/:response_id",
      {
        params: CancelResponsePathParams,
        query: CancelResponseQuery,
        success: CancelResponse200,
        error: [
          CancelResponse400.pipe(HttpApiSchema.status(400)),
          CancelResponse401.pipe(HttpApiSchema.status(401)),
          CancelResponse403.pipe(HttpApiSchema.status(403)),
          CancelResponse404.pipe(HttpApiSchema.status(404)),
          CancelResponse409.pipe(HttpApiSchema.status(409)),
          CancelResponse500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "cancel_response")
      .annotate(OpenApi.Summary, "Cancel Response")
      .annotate(
        OpenApi.Description,
        "Cancel a queued or running response. Canceling a running response (Stop)\nalso cancels every queued response in the thread that answers a user\nmessage. Canceling a queued response (withdraw) cancels only that response;\nthe running response and other queued responses continue. Cancellation is\nidempotent after the response becomes terminal. Each canceled response\nstill produces a finalized assistant message with outcome `canceled` in the\nthread history. Canceling a response that ended `steered` or `merged`\nfollows its `continued_in_response_id` and stops the response that\ncontinues its work, with the same effect as Stop.\n\nAuthorization uses the linked account before any cancellation.",
      ),
    HttpApiEndpoint.get("getThreads", "/v1/omni-ai/threads", {
      query: GetThreadsQuery,
      success: GetThreads200,
      error: [
        GetThreads400.pipe(HttpApiSchema.status(400)),
        GetThreads401.pipe(HttpApiSchema.status(401)),
        GetThreads403.pipe(HttpApiSchema.status(403)),
        GetThreads404.pipe(HttpApiSchema.status(404)),
        GetThreads409.pipe(HttpApiSchema.status(409)),
        GetThreads500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_threads")
      .annotate(OpenApi.Summary, "Get Threads")
      .annotate(
        OpenApi.Description,
        "List authorized conversation metadata, most recently active first (by\n`updated_at`, which a new message moves). Use `page_size` and `page_token` for\npagination, and the messages endpoint for conversation history. A thread that\ngets a message while you page moves to the first page.\n\nWith `account_id`, list only conversations linked to that account and require\ncurrent account access. Without it, list only conversations with no linked account.",
      ),
    HttpApiEndpoint.post("createThread", "/v1/omni-ai/threads", {
      payload: CreateThreadRequestJson,
      success: CreateThread200,
      error: [
        CreateThread400.pipe(HttpApiSchema.status(400)),
        CreateThread401.pipe(HttpApiSchema.status(401)),
        CreateThread403.pipe(HttpApiSchema.status(403)),
        CreateThread404.pipe(HttpApiSchema.status(404)),
        CreateThread409.pipe(HttpApiSchema.status(409)),
        CreateThread422.pipe(HttpApiSchema.status(422)),
        CreateThread500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "create_thread")
      .annotate(OpenApi.Summary, "Create Thread")
      .annotate(
        OpenApi.Description,
        "Atomically create a conversation and submit its first user turn.\nUse `instant` with `text` for a prompt, or `deep_insights` with a ticker\n`target` and optional `thesis` for long-form research.\n\nPoll the returned `response_id` via `GET /omni-ai/responses/{response_id}`\nfor assistant output.\n\nOmit `account_id` to start without an account. The first accepted turn with\na selected account links that account permanently. Reuse `Idempotency-Key`\nonly for an identical request.",
      ),
    HttpApiEndpoint.get("getThreadById", "/v1/omni-ai/threads/:thread_id", {
      params: GetThreadByIdPathParams,
      query: GetThreadByIdQuery,
      success: GetThreadById200,
      error: [
        GetThreadById400.pipe(HttpApiSchema.status(400)),
        GetThreadById401.pipe(HttpApiSchema.status(401)),
        GetThreadById403.pipe(HttpApiSchema.status(403)),
        GetThreadById404.pipe(HttpApiSchema.status(404)),
        GetThreadById409.pipe(HttpApiSchema.status(409)),
        GetThreadById500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_thread_by_id")
      .annotate(OpenApi.Summary, "Get Thread")
      .annotate(
        OpenApi.Description,
        "Read an owned thread's metadata.\nUse `GET /omni-ai/threads/{thread_id}/messages` for conversation history.\n\nOmission or another account selection does not change authorization.",
      ),
    HttpApiEndpoint.get(
      "getMessages",
      "/v1/omni-ai/threads/:thread_id/messages",
      {
        params: GetMessagesPathParams,
        query: GetMessagesQuery,
        success: GetMessages200,
        error: [
          GetMessages400.pipe(HttpApiSchema.status(400)),
          GetMessages401.pipe(HttpApiSchema.status(401)),
          GetMessages403.pipe(HttpApiSchema.status(403)),
          GetMessages404.pipe(HttpApiSchema.status(404)),
          GetMessages409.pipe(HttpApiSchema.status(409)),
          GetMessages500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_messages")
      .annotate(OpenApi.Summary, "Get Messages")
      .annotate(
        OpenApi.Description,
        "List finalized messages, including messages created before the account link.\nReturn the latest page by default, in chronological order within each page.\nUse the returned page token to navigate history.\n\nIn-progress assistant output is not included. Poll\n`GET /omni-ai/threads/{thread_id}/response` and refresh messages when a\nresponse ends to read its finalized message here. Some answers start\nwithout a request: a response with no `user_message_id` presents a\nbackground result, such as a subagent's report, so keep polling the thread\nresponse while the thread is open rather than only after sending a message.\n\nHide assistant messages with outcome `merged`. They have no content, and a\nlater answer covers their turn.",
      ),
    HttpApiEndpoint.post(
      "createMessage",
      "/v1/omni-ai/threads/:thread_id/messages",
      {
        params: CreateMessagePathParams,
        payload: CreateMessageRequestJson,
        success: CreateMessage200,
        error: [
          CreateMessage400.pipe(HttpApiSchema.status(400)),
          CreateMessage401.pipe(HttpApiSchema.status(401)),
          CreateMessage403.pipe(HttpApiSchema.status(403)),
          CreateMessage404.pipe(HttpApiSchema.status(404)),
          CreateMessage409.pipe(HttpApiSchema.status(409)),
          CreateMessage422.pipe(HttpApiSchema.status(422)),
          CreateMessage500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "create_message")
      .annotate(OpenApi.Summary, "Create Message")
      .annotate(
        OpenApi.Description,
        "Append a user message to an existing thread and start an assistant response.\nPoll the returned `response_id` via `GET /omni-ai/responses/{response_id}`\nfor assistant output.\n\nA message sent while another response is active is accepted, and its\nresponse is `queued`. Omni reads the message at the next safe point of the\nactive response. The active response then ends `steered` if it showed\ntext, or `merged` if it did not, and the response for the newest message\nanswers everything sent so far. Earlier queued responses that it answers\nalso end `merged`. Some requests, such as research, do not steer: their\nresponses, and the responses for messages sent after them, start in order\nafter the earlier responses end.\n\nThe first accepted selected-account message links an unlinked thread.\nA linked thread keeps its account regardless of omission or another\nselection. A changed scope also returns 409 without accepting a turn.",
      ),
    HttpApiEndpoint.get(
      "getThreadResponse",
      "/v1/omni-ai/threads/:thread_id/response",
      {
        params: GetThreadResponsePathParams,
        query: GetThreadResponseQuery,
        success: GetThreadResponse200,
        error: [
          GetThreadResponse400.pipe(HttpApiSchema.status(400)),
          GetThreadResponse401.pipe(HttpApiSchema.status(401)),
          GetThreadResponse403.pipe(HttpApiSchema.status(403)),
          GetThreadResponse404.pipe(HttpApiSchema.status(404)),
          GetThreadResponse409.pipe(HttpApiSchema.status(409)),
          GetThreadResponse500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_thread_response")
      .annotate(OpenApi.Summary, "Get Thread Response")
      .annotate(
        OpenApi.Description,
        "Returns the running response, or else the next queued response. Poll it\nwhile a thread is open to follow every response in order, including answers\nthat start without a request: a response with no `user_message_id` presents\na background result, such as a subagent's report. Refresh messages when any\nresponse ends. An idle owned thread returns HTTP 200 with `data: null`.",
      ),
  )
  .annotate(
    OpenApi.Description,
    "Thread-centric AI assistant for conversational trading. Create threads to start conversations, poll response objects for in-progress output, and read finalized messages from thread history. Thread/message/response endpoints require an explicit account_id. Entitlement endpoints are caller-scoped and use account_ids.",
  ) {}

class PrivateMarketsGroup extends HttpApiGroup.make("Private Markets")
  .add(
    HttpApiEndpoint.get(
      "getCompanyById",
      "/v1/private-markets/companies/:company_id",
      {
        params: GetCompanyByIdPathParams,
        query: GetCompanyByIdQuery,
        success: GetCompanyById200,
        error: [
          GetCompanyById401.pipe(HttpApiSchema.status(401)),
          GetCompanyById403.pipe(HttpApiSchema.status(403)),
          GetCompanyById404.pipe(HttpApiSchema.status(404)),
          GetCompanyById500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_company_by_id")
      .annotate(OpenApi.Summary, "Get Company")
      .annotate(
        OpenApi.Description,
        "Fetch one published private-market company with its complete versioned\nprofile. Requires the account holder to have attested. Returns `404` when\nthe company does not exist or is not yet published.",
      ),
    HttpApiEndpoint.get("getIois", "/v1/private-markets/iois", {
      query: GetIoisQuery,
      success: GetIois200,
      error: [
        GetIois401.pipe(HttpApiSchema.status(401)),
        GetIois403.pipe(HttpApiSchema.status(403)),
        GetIois404.pipe(HttpApiSchema.status(404)),
        GetIois500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_iois")
      .annotate(
        OpenApi.Summary,
        "List every live IOI for the caller's account-holder entity.",
      ),
    HttpApiEndpoint.post("createIoi", "/v1/private-markets/iois", {
      query: CreateIoiQuery,
      payload: CreateIoiRequestJson,
      success: CreateIoi201.pipe(HttpApiSchema.status(201)),
      error: [
        CreateIoi400.pipe(HttpApiSchema.status(400)),
        CreateIoi401.pipe(HttpApiSchema.status(401)),
        CreateIoi403.pipe(HttpApiSchema.status(403)),
        CreateIoi404.pipe(HttpApiSchema.status(404)),
        CreateIoi409.pipe(HttpApiSchema.status(409)),
        CreateIoi422.pipe(HttpApiSchema.status(422)),
        CreateIoi500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "create_ioi")
      .annotate(
        OpenApi.Summary,
        "Create an IOI for a visible upcoming offering.",
      ),
    HttpApiEndpoint.delete("deleteIoi", "/v1/private-markets/iois/:ioi_id", {
      params: DeleteIoiPathParams,
      query: DeleteIoiQuery,
      success: HttpApiSchema.Empty(204).annotate({
        description: "IOI withdrawn",
      }),
      error: [
        DeleteIoi401.pipe(HttpApiSchema.status(401)),
        DeleteIoi403.pipe(HttpApiSchema.status(403)),
        DeleteIoi404.pipe(HttpApiSchema.status(404)),
        DeleteIoi500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "delete_ioi")
      .annotate(
        OpenApi.Summary,
        "Withdraw a live IOI. Repeating a withdrawal returns 404.",
      ),
    HttpApiEndpoint.patch("updateIoi", "/v1/private-markets/iois/:ioi_id", {
      params: UpdateIoiPathParams,
      query: UpdateIoiQuery,
      payload: UpdateIoiRequestJson,
      success: UpdateIoi200,
      error: [
        UpdateIoi400.pipe(HttpApiSchema.status(400)),
        UpdateIoi401.pipe(HttpApiSchema.status(401)),
        UpdateIoi403.pipe(HttpApiSchema.status(403)),
        UpdateIoi404.pipe(HttpApiSchema.status(404)),
        UpdateIoi409.pipe(HttpApiSchema.status(409)),
        UpdateIoi422.pipe(HttpApiSchema.status(422)),
        UpdateIoi500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "update_ioi")
      .annotate(
        OpenApi.Summary,
        "Update an IOI's notional, accepting the current NDA revision when required.",
      ),
    HttpApiEndpoint.get("getOfferings", "/v1/private-markets/offerings", {
      query: GetOfferingsQuery,
      success: GetOfferings200,
      error: [
        GetOfferings401.pipe(HttpApiSchema.status(401)),
        GetOfferings403.pipe(HttpApiSchema.status(403)),
        GetOfferings404.pipe(HttpApiSchema.status(404)),
        GetOfferings500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_offerings")
      .annotate(OpenApi.Summary, "List Offerings")
      .annotate(
        OpenApi.Description,
        "List every visible private-market offering as a card, with its derived\nclass, company and SPV identity, and indicative terms. Requires the account\nholder to have attested.",
      ),
    HttpApiEndpoint.get(
      "getOfferingById",
      "/v1/private-markets/offerings/:offering_id",
      {
        params: GetOfferingByIdPathParams,
        query: GetOfferingByIdQuery,
        success: GetOfferingById200,
        error: [
          GetOfferingById401.pipe(HttpApiSchema.status(401)),
          GetOfferingById403.pipe(HttpApiSchema.status(403)),
          GetOfferingById404.pipe(HttpApiSchema.status(404)),
          GetOfferingById500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_offering_by_id")
      .annotate(OpenApi.Summary, "Get Offering")
      .annotate(
        OpenApi.Description,
        "Fetch one visible private-market offering with its documents, participants,\nand any attached SPV. Requires the account holder to have attested. Returns\n`404` when the offering does not exist or is not currently visible.",
      ),
    HttpApiEndpoint.get("getSpvById", "/v1/private-markets/spvs/:spv_id", {
      params: GetSpvByIdPathParams,
      query: GetSpvByIdQuery,
      success: GetSpvById200,
      error: [
        GetSpvById401.pipe(HttpApiSchema.status(401)),
        GetSpvById403.pipe(HttpApiSchema.status(403)),
        GetSpvById404.pipe(HttpApiSchema.status(404)),
        GetSpvById500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_spv_by_id")
      .annotate(OpenApi.Summary, "Get SPV")
      .annotate(
        OpenApi.Description,
        "Fetch one private-market SPV's complete economics and fee schedule. Requires\nthe account holder to have attested. Returns `404` unless the SPV is `OPEN`\nand attached to a currently visible `ACTIVE` offering.",
      ),
  )
  .annotate(
    OpenApi.Description,
    "Browse private-market offerings and their indicative terms. Access requires the account holder to hold an accreditation attestation.",
  ) {}

class ScreenerGroup extends HttpApiGroup.make("Screener")
  .add(
    HttpApiEndpoint.get("getScreeners", "/v1/saved-screeners", {
      success: GetScreeners200,
      error: GetScreeners500,
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_screeners")
      .annotate(OpenApi.Summary, "Get Screeners")
      .annotate(
        OpenApi.Description,
        "List saved screener configurations.\n\nReturns all screener configurations for the authenticated user.",
      ),
    HttpApiEndpoint.post("createScreener", "/v1/saved-screeners", {
      payload: CreateScreenerRequestJson,
      success: CreateScreener200,
      error: [
        CreateScreener400.pipe(HttpApiSchema.status(400)),
        CreateScreener500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "create_screener")
      .annotate(OpenApi.Summary, "Create Screener")
      .annotate(
        OpenApi.Description,
        "Create a saved screener configuration.\n\nPersists a screener configuration for the authenticated user.",
      ),
    HttpApiEndpoint.get("getScreenerById", "/v1/saved-screeners/:screener_id", {
      params: GetScreenerByIdPathParams,
      success: GetScreenerById200,
      error: [
        GetScreenerById400.pipe(HttpApiSchema.status(400)),
        GetScreenerById404.pipe(HttpApiSchema.status(404)),
        GetScreenerById500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_screener_by_id")
      .annotate(OpenApi.Summary, "Get Screener By ID")
      .annotate(
        OpenApi.Description,
        "Get a saved screener configuration by ID.\n\nReturns a single screener configuration for the authenticated user.",
      ),
    HttpApiEndpoint.put("replaceScreener", "/v1/saved-screeners/:screener_id", {
      params: ReplaceScreenerPathParams,
      payload: ReplaceScreenerRequestJson,
      success: ReplaceScreener200,
      error: [
        ReplaceScreener400.pipe(HttpApiSchema.status(400)),
        ReplaceScreener404.pipe(HttpApiSchema.status(404)),
        ReplaceScreener500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "replace_screener")
      .annotate(OpenApi.Summary, "Replace Screener")
      .annotate(
        OpenApi.Description,
        "Update a saved screener configuration.\n\nReplaces the screener configuration for the authenticated user.\nIf `name` is null, the existing name is preserved.\n\nDeprecated -- use `PATCH /saved-screeners/{screener_id}`; PUT replaces\nomitted `columns`, `filters` and `sorts` with empty values.",
      )
      .annotate(OpenApi.Deprecated, true),
    HttpApiEndpoint.delete(
      "deleteScreener",
      "/v1/saved-screeners/:screener_id",
      {
        params: DeleteScreenerPathParams,
        success: HttpApiSchema.Empty(200).annotate({
          description: "Screener deleted successfully",
        }),
        error: [
          DeleteScreener404.pipe(HttpApiSchema.status(404)),
          DeleteScreener500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "delete_screener")
      .annotate(OpenApi.Summary, "Delete Screener")
      .annotate(
        OpenApi.Description,
        "Delete a saved screener configuration.\n\nDeletes the screener configuration for the authenticated user.",
      ),
    HttpApiEndpoint.patch("patchScreener", "/v1/saved-screeners/:screener_id", {
      params: PatchScreenerPathParams,
      payload: PatchScreenerRequestJson,
      success: PatchScreener200,
      error: [
        PatchScreener400.pipe(HttpApiSchema.status(400)),
        PatchScreener404.pipe(HttpApiSchema.status(404)),
        PatchScreener422.pipe(HttpApiSchema.status(422)),
        PatchScreener500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "patch_screener")
      .annotate(OpenApi.Summary, "Patch Screener")
      .annotate(
        OpenApi.Description,
        "Partially update a saved screener configuration.\n\nEvery field is optional. Omitting a field, or sending it as `null`,\nleaves the stored value unchanged. Sending a field's empty value clears\nit: `columns: []` clears the stored columns, `sorts: []` clears the\nstored sort, and `filters: []` clears the stored filters. `name: \"\"` is\nrejected -- a screener's name cannot be cleared. `shared: false` sets it\nto `false`; it is a value, not a clear.\n\nUnknown fields are rejected with a 422.",
      ),
    HttpApiEndpoint.post("searchScreener", "/v1/screener", {
      payload: SearchScreenerRequestJson,
      success: SearchScreener200,
      error: [
        SearchScreener400.pipe(HttpApiSchema.status(400)),
        SearchScreener422.pipe(HttpApiSchema.status(422)),
        SearchScreener500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "search_screener")
      .annotate(OpenApi.Summary, "Search Screener")
      .annotate(
        OpenApi.Description,
        "Search instruments using structured filters.\n\nCompose a request with `filters`, plus optional `sorts`, `columns`, and\n`page_size`/`page_token` for pagination. Each filter pairs a field reference\n(`left`) with an operator (`op`, e.g. `GREATER_OR_EQUAL`, `BETWEEN`) and\ncomparison values (`right`), which can be literals or date variables such as\n`today` with a modifier. Field names, periods, and lookbacks come from the\nscreener field catalog. `sorts` order results; `columns` selects which\nfields appear in each row (the default field set when omitted).\n\nThe response is a paginated, columnar list of matching instruments. Each row\nis an array of column objects, each with a display `name`, the `field`\nreference, an optional value `type` hint (e.g. `CURR_USD`, `PERCENT`), and\nthe `value`. An `instrument_id` column is always prepended. Metadata carries\n`total_items`, `total_pages`, and `next_page_token` for paging.\n\nScreener results can shuffle between calls; reconcile by re-checking rows\nacross pages rather than assuming stable ordering.",
      ),
    HttpApiEndpoint.get("getScreenerCatalog", "/v1/screener/catalog", {
      success: GetScreenerCatalog200,
      error: GetScreenerCatalog500,
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_screener_catalog")
      .annotate(OpenApi.Summary, "Get Screener Catalog")
      .annotate(
        OpenApi.Description,
        "Returns the complete screener field catalog: the field `kinds`, the\nper-field data, the enum universes, the request-side `rules`, the built-in\nvariables and modifiers, and the `POST /screener` default response fields.\n\n`POST /screener` field references are validated against this catalog; its\n`rules` object documents how to compose a valid request.",
      ),
  )
  .annotate(
    OpenApi.Description,
    "Search instruments and manage saved screeners.",
  ) {}

class APIVersionGroup extends HttpApiGroup.make("API version")
  .add(
    HttpApiEndpoint.get("getVersion", "/v1/version", {
      success: GetVersion200,
      error: GetVersion500,
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_version")
      .annotate(OpenApi.Summary, "Get the API version.")
      .annotate(
        OpenApi.Description,
        "Returns the current version string for this API endpoint.",
      ),
  )
  .annotate(OpenApi.Description, "Endpoints for API service metadata.") {}

class WatchlistGroup extends HttpApiGroup.make("Watchlist")
  .add(
    HttpApiEndpoint.get("getWatchlists", "/v1/watchlists", {
      query: GetWatchlistsQuery,
      success: GetWatchlists200,
      error: GetWatchlists500,
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_watchlists")
      .annotate(OpenApi.Summary, "Get Watchlists")
      .annotate(
        OpenApi.Description,
        "List watchlists for the authenticated user",
      ),
    HttpApiEndpoint.post("createWatchlist", "/v1/watchlists", {
      payload: CreateWatchlistRequestJson,
      success: CreateWatchlist200,
      error: [
        CreateWatchlist400.pipe(HttpApiSchema.status(400)),
        CreateWatchlist409.pipe(HttpApiSchema.status(409)),
        CreateWatchlist500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "create_watchlist")
      .annotate(OpenApi.Summary, "Create Watchlist"),
    HttpApiEndpoint.get("getWatchlistById", "/v1/watchlists/:watchlist_id", {
      params: GetWatchlistByIdPathParams,
      success: GetWatchlistById200,
      error: [
        GetWatchlistById404.pipe(HttpApiSchema.status(404)),
        GetWatchlistById500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "get_watchlist_by_id")
      .annotate(OpenApi.Summary, "Get Watchlist By ID")
      .annotate(
        OpenApi.Description,
        "Get a watchlist by ID with all its items",
      ),
    HttpApiEndpoint.delete("deleteWatchlist", "/v1/watchlists/:watchlist_id", {
      params: DeleteWatchlistPathParams,
      success: DeleteWatchlist200,
      error: [
        DeleteWatchlist404.pipe(HttpApiSchema.status(404)),
        DeleteWatchlist500,
      ],
    })
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "delete_watchlist")
      .annotate(OpenApi.Summary, "Delete Watchlist")
      .annotate(OpenApi.Description, "Delete a watchlist and all its items"),
    HttpApiEndpoint.post(
      "addWatchlistItem",
      "/v1/watchlists/:watchlist_id/items",
      {
        params: AddWatchlistItemPathParams,
        payload: AddWatchlistItemRequestJson,
        success: AddWatchlistItem200,
        error: [
          AddWatchlistItem400.pipe(HttpApiSchema.status(400)),
          AddWatchlistItem404.pipe(HttpApiSchema.status(404)),
          AddWatchlistItem409.pipe(HttpApiSchema.status(409)),
          AddWatchlistItem500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "add_watchlist_item")
      .annotate(OpenApi.Summary, "Add Watchlist Item")
      .annotate(OpenApi.Description, "Add an instrument to a watchlist"),
    HttpApiEndpoint.delete(
      "deleteWatchlistItem",
      "/v1/watchlists/:watchlist_id/items/:item_id",
      {
        params: DeleteWatchlistItemPathParams,
        success: DeleteWatchlistItem200,
        error: [
          DeleteWatchlistItem404.pipe(HttpApiSchema.status(404)),
          DeleteWatchlistItem500,
        ],
      },
    )
      .middleware(BearerAuthSecurityMiddleware)
      .annotate(OpenApi.Identifier, "delete_watchlist_item")
      .annotate(OpenApi.Summary, "Delete Watchlist Item")
      .annotate(OpenApi.Description, "Delete an instrument from a watchlist"),
  )
  .annotate(OpenApi.Description, "Create and manage watchlists.") {}

export class ClearStreetApi extends HttpApi.make("ClearStreetApi")
  .annotate(OpenApi.Title, "Clear Street Trading API")
  .annotate(OpenApi.Version, "2025-10-31")
  .annotate(
    OpenApi.Description,
    "A unified, secure, and high-performance RESTful API for all client interactions with the Active trading platform.\nThis specification provides a single source of truth for the API surface, covering order management, trade execution, market data, and account services.\n\n### Authentication\nAll endpoints require authentication via a JWT Bearer token provided in the `Authorization` header.\n\n### Response Structure\nAll responses, both for success and error, adhere to a standard envelope structure:\n- `data`: Contains the response payload on success, or `null` on error.\n- `error`: Contains a structured error object on failure, or `null` on success.\n- `metadata`: Contains the `request_id` and pagination information.",
  )
  .annotate(OpenApi.License, {
    name: "Proprietary",
    url: "https://clearstreet.io/terms",
  })
  .annotate(OpenApi.Servers, [
    { url: "https://api.clearstreet.com", description: "Clear Street API" },
    {
      url: "https://api-dev.clearstreet.com",
      description: "Clear Street Development API",
    },
    { url: "http://localhost:5001", description: "Clear Street Local API" },
  ])
  .add(
    AccountsGroup,
    OrdersGroup,
    LocatesGroup,
    PositionsGroup,
    CalendarGroup,
    InstrumentsGroup,
    InstrumentDataGroup,
    OmniAIGroup,
    PrivateMarketsGroup,
    ScreenerGroup,
    APIVersionGroup,
    WatchlistGroup,
  ) {}
