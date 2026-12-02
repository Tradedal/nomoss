import { Schema } from "effect";
import {
  HttpApi,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
  OpenApi,
} from "effect/http-api";

export type QuoteStreamerTokenAuthResult = {
  readonly "dxlink-url"?: string;
  readonly "expires-at"?: string;
  readonly "issued-at"?: string;
  readonly level?: string;
  readonly token?: string;
  readonly "websocket-url"?: string;
} & { readonly [x: string]: Schema.Json };

export const QuoteStreamerTokenAuthResult = Schema.StructWithRest(
  Schema.Struct({
    "dxlink-url": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "WebSocket URL of the DXLink streamer to connect to for market data.",
        examples: ["wss://dxlink.example.com/realtime"],
      }),
    ),
    "expires-at": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ISO-8601 timestamp at which the quote token expires. Refresh the token before this time.",
        examples: ["2026-06-09T14:54:59.000Z"],
        format: "date-time",
      }),
    ),
    "issued-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "ISO-8601 timestamp at which the quote token was issued.",
        examples: ["2026-06-09T14:30:00.000Z"],
        format: "date-time",
      }),
    ),
    level: Schema.optionalKey(
      Schema.String.annotate({
        description: "Market-data entitlement level granted to the token.",
        examples: ["api"],
      }),
    ),
    token: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Identification token presented when authenticating to the streamer. The token is unique to the customer and identifies the customer to tastytrade's quote provider, DXLink. Valid for 24 hours.",
        examples: ["eyJhbGciOiJIUzI1NiJ9.example.quote.streamer.token"],
      }),
    ),
    "websocket-url": Schema.optionalKey(
      Schema.String.annotate({ description: "WebSocket streamer URL." }),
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
    "Credentials and connection details the current customer uses to subscribe to real-time market data over the DXLink quote streamer. Returned by GET /api-quote-tokens.",
  identifier: "QuoteStreamerTokenAuthResult",
});

export type Customer = {
  readonly id?: string;
  readonly "first-name"?: string;
  readonly "first-surname"?: string;
  readonly "last-name"?: string;
  readonly "middle-name"?: string;
  readonly "prefix-name"?: string;
  readonly "second-surname"?: string;
  readonly "suffix-name"?: string;
  readonly "cherry-club-date"?: string;
  readonly address?: {
    readonly city?: string;
    readonly country?: string;
    readonly "is-domestic"?: string;
    readonly "is-foreign"?: string;
    readonly "postal-code"?: string;
    readonly "state-region"?: string;
    readonly "street-one"?: string;
    readonly "street-three"?: string;
    readonly "street-two"?: string;
  } & { readonly [x: string]: Schema.Json };
  readonly "customer-suitability"?: {
    readonly id?: string;
    readonly "annual-net-income"?: number;
    readonly "covered-options-trading-experience"?: string;
    readonly "customer-id"?: number;
    readonly "employer-name"?: string;
    readonly "employment-status"?: string;
    readonly "futures-trading-experience"?: string;
    readonly "job-title"?: string;
    readonly "liquid-net-worth"?: number;
    readonly "marital-status"?: string;
    readonly "net-worth"?: number;
    readonly "number-of-dependents"?: number;
    readonly occupation?: string;
    readonly "stock-trading-experience"?: string;
    readonly "tax-bracket"?: string;
    readonly "uncovered-options-trading-experience"?: string;
  } & { readonly [x: string]: Schema.Json };
  readonly "mailing-address"?: {
    readonly city?: string;
    readonly country?: string;
    readonly "is-domestic"?: string;
    readonly "is-foreign"?: string;
    readonly "postal-code"?: string;
    readonly "state-region"?: string;
    readonly "street-one"?: string;
    readonly "street-three"?: string;
    readonly "street-two"?: string;
  } & { readonly [x: string]: Schema.Json };
  readonly "is-foreign"?: string;
  readonly "regulatory-domain"?: string;
  readonly "usa-citizenship-type"?: string;
  readonly "home-phone-number"?: string;
  readonly "home-phone-number-details"?: string;
  readonly "mobile-phone-number"?: string;
  readonly "mobile-phone-number-details"?: string;
  readonly "work-phone-number"?: string;
  readonly "work-phone-number-details"?: string;
  readonly "birth-date"?: string;
  readonly email?: string;
  readonly "external-id"?: string;
  readonly "foreign-tax-number"?: string;
  readonly "tax-number"?: string;
  readonly "tax-number-type"?: string;
  readonly "birth-country"?: string;
  readonly "citizenship-country"?: string;
  readonly "visa-expiration-date"?: string;
  readonly "visa-type"?: string;
  readonly "agreed-to-margining"?: boolean;
  readonly "subject-to-tax-withholding"?: boolean;
  readonly "agreed-to-terms"?: boolean;
  readonly "signature-of-agreement"?: boolean;
  readonly "desk-customer-id"?: string;
  readonly "ext-crm-id"?: string;
  readonly "family-member-names"?: string;
  readonly gender?: string;
  readonly "has-industry-affiliation"?: boolean;
  readonly "has-institutional-assets"?: string;
  readonly "has-listed-affiliation"?: boolean;
  readonly "has-political-affiliation"?: boolean;
  readonly "industry-affiliation-firm"?: string;
  readonly "is-investment-adviser"?: string;
  readonly "listed-affiliation-symbol"?: string;
  readonly "political-organization"?: string;
  readonly "user-id"?: string;
  readonly "has-delayed-quotes"?: boolean;
  readonly "has-pending-or-approved-application"?: string;
  readonly "is-professional"?: boolean;
  readonly "permitted-account-types"?: string;
  readonly "created-at"?: string;
  readonly entity?: {
    readonly id?: string;
    readonly address?: {
      readonly city?: string;
      readonly country?: string;
      readonly "is-domestic"?: string;
      readonly "is-foreign"?: string;
      readonly "postal-code"?: string;
      readonly "state-region"?: string;
      readonly "street-one"?: string;
      readonly "street-three"?: string;
      readonly "street-two"?: string;
    } & { readonly [x: string]: Schema.Json };
    readonly "business-nature"?: string;
    readonly "date-of-trust-creation"?: string;
    readonly email?: string;
    readonly "entity-officers"?: globalThis.ReadonlyArray<
      {
        readonly id?: string;
        readonly "external-id"?: string;
        readonly "first-name"?: string;
        readonly "last-name"?: string;
        readonly "middle-name"?: string;
        readonly "prefix-name"?: string;
        readonly "suffix-name"?: string;
        readonly address?: {
          readonly city?: string;
          readonly country?: string;
          readonly "is-domestic"?: string;
          readonly "is-foreign"?: string;
          readonly "postal-code"?: string;
          readonly "state-region"?: string;
          readonly "street-one"?: string;
          readonly "street-three"?: string;
          readonly "street-two"?: string;
        } & { readonly [x: string]: Schema.Json };
        readonly "birth-country"?: string;
        readonly "birth-date"?: string;
        readonly "citizenship-country"?: string;
        readonly email?: string;
        readonly "employer-name"?: string;
        readonly "employment-status"?: string;
        readonly "home-phone-number"?: string;
        readonly "is-foreign"?: string;
        readonly "job-title"?: string;
        readonly "marital-status"?: string;
        readonly "mobile-phone-number"?: string;
        readonly "number-of-dependents"?: string;
        readonly occupation?: string;
        readonly "owner-of-record"?: boolean;
        readonly "relationship-to-entity"?: string;
        readonly "tax-number"?: string;
        readonly "tax-number-type"?: string;
        readonly "usa-citizenship-type"?: string;
        readonly "visa-expiration-date"?: string;
        readonly "visa-type"?: string;
        readonly "work-phone-number"?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
    readonly "entity-suitability"?: {
      readonly id?: string;
      readonly "annual-net-income"?: number;
      readonly "covered-options-trading-experience"?: string;
      readonly "entity-id"?: number;
      readonly "futures-trading-experience"?: string;
      readonly "liquid-net-worth"?: number;
      readonly "net-worth"?: number;
      readonly "stock-trading-experience"?: string;
      readonly "tax-bracket"?: string;
      readonly "uncovered-options-trading-experience"?: string;
    } & { readonly [x: string]: Schema.Json };
    readonly "entity-type"?: string;
    readonly "foreign-institution"?: string;
    readonly "grantor-birth-date"?: string;
    readonly "grantor-email"?: string;
    readonly "grantor-first-name"?: string;
    readonly "grantor-last-name"?: string;
    readonly "grantor-middle-name"?: string;
    readonly "grantor-tax-number"?: string;
    readonly "has-foreign-bank-affiliation"?: string;
    readonly "has-foreign-institution-affiliation"?: string;
    readonly "is-domestic"?: string;
    readonly "is-hedge-fund"?: string;
    readonly "legal-name"?: string;
    readonly "mailing-address"?: {
      readonly city?: string;
      readonly country?: string;
      readonly "is-domestic"?: string;
      readonly "is-foreign"?: string;
      readonly "postal-code"?: string;
      readonly "state-region"?: string;
      readonly "street-one"?: string;
      readonly "street-three"?: string;
      readonly "street-two"?: string;
    } & { readonly [x: string]: Schema.Json };
    readonly "phone-number"?: string;
    readonly "secretary-name"?: string;
    readonly "tax-election"?: string;
    readonly "tax-number"?: string;
  } & { readonly [x: string]: Schema.Json };
  readonly "identifiable-type"?: string;
  readonly person?: {
    readonly "external-id"?: string;
    readonly "first-name"?: string;
    readonly "last-name"?: string;
    readonly "middle-name"?: string;
    readonly "prefix-name"?: string;
    readonly "suffix-name"?: string;
    readonly "birth-country"?: string;
    readonly "birth-date"?: string;
    readonly "citizenship-country"?: string;
    readonly "usa-citizenship-type"?: string;
    readonly "visa-expiration-date"?: string;
    readonly "visa-type"?: string;
    readonly "employer-name"?: string;
    readonly "employment-status"?: string;
    readonly "job-title"?: string;
    readonly "marital-status"?: string;
    readonly "number-of-dependents"?: string;
    readonly occupation?: string;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const Customer = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Customer identifier. The API returns `me` rather than the internal id.",
        examples: ["me"],
      }),
    ),
    "first-name": Schema.optionalKey(
      Schema.String.annotate({
        description: "Customer's first name.",
        examples: ["John"],
      }),
    ),
    "first-surname": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "last-name": Schema.optionalKey(
      Schema.String.annotate({
        description: "Customer's last name.",
        examples: ["Doe"],
      }),
    ),
    "middle-name": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "prefix-name": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "second-surname": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "suffix-name": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "cherry-club-date": Schema.optionalKey(
      Schema.String.annotate({ description: "", format: "date" }),
    ),
    address: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          city: Schema.optionalKey(Schema.String.annotate({ description: "" })),
          country: Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "is-domestic": Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Note: the wire value is a JSON boolean (e.g. true), although this schema declares a string.",
            }),
          ),
          "is-foreign": Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Note: the wire value is a JSON boolean (e.g. false), although this schema declares a string.",
            }),
          ),
          "postal-code": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "state-region": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "street-one": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "street-three": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "street-two": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ description: "" }),
    ),
    "customer-suitability": Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Note: the wire value is a JSON number (e.g. 3), although this schema declares a string.",
            }),
          ),
          "annual-net-income": Schema.optionalKey(
            Schema.Number.annotate({ description: "", format: "int32" }).check(
              Schema.isInt().annotate({ expected: "an integer" }),
            ),
          ),
          "covered-options-trading-experience": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "customer-id": Schema.optionalKey(
            Schema.Number.annotate({ description: "", format: "int32" }).check(
              Schema.isInt().annotate({ expected: "an integer" }),
            ),
          ),
          "employer-name": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "employment-status": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "futures-trading-experience": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "job-title": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "liquid-net-worth": Schema.optionalKey(
            Schema.Number.annotate({ description: "", format: "int32" }).check(
              Schema.isInt().annotate({ expected: "an integer" }),
            ),
          ),
          "marital-status": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "net-worth": Schema.optionalKey(
            Schema.Number.annotate({ description: "", format: "int32" }).check(
              Schema.isInt().annotate({ expected: "an integer" }),
            ),
          ),
          "number-of-dependents": Schema.optionalKey(
            Schema.Number.annotate({ description: "", format: "int32" }).check(
              Schema.isInt().annotate({ expected: "an integer" }),
            ),
          ),
          occupation: Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "stock-trading-experience": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "tax-bracket": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "uncovered-options-trading-experience": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ description: "" }),
    ),
    "mailing-address": Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          city: Schema.optionalKey(Schema.String.annotate({ description: "" })),
          country: Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "is-domestic": Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Note: the wire value is a JSON boolean (e.g. true), although this schema declares a string.",
            }),
          ),
          "is-foreign": Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Note: the wire value is a JSON boolean (e.g. false), although this schema declares a string.",
            }),
          ),
          "postal-code": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "state-region": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "street-one": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "street-three": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "street-two": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ description: "" }),
    ),
    "is-foreign": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Whether the customer is classified as foreign. Note: the wire value is a JSON boolean (e.g. false), although this schema declares a string.",
      }),
    ),
    "regulatory-domain": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "usa-citizenship-type": Schema.optionalKey(
      Schema.String.annotate({
        description: "U.S. citizenship classification, for example Citizen.",
        examples: ["Citizen"],
      }),
    ),
    "home-phone-number": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "home-phone-number-details": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "mobile-phone-number": Schema.optionalKey(
      Schema.String.annotate({
        description: "Customer's mobile phone number, e.g. +11231234567.",
        examples: ["+11231234567"],
      }),
    ),
    "mobile-phone-number-details": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "work-phone-number": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "work-phone-number-details": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "birth-date": Schema.optionalKey(
      Schema.String.annotate({
        description: "Customer's date of birth (YYYY-MM-DD).",
        examples: ["2000-01-01"],
      }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({
        description: "Customer's email address.",
        examples: ["johndoe@nowhere.com"],
      }),
    ),
    "external-id": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "External customer identifier used by tastytrade's backoffice systems.",
        examples: ["C0000037211"],
      }),
    ),
    "foreign-tax-number": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "tax-number": Schema.optionalKey(
      Schema.String.annotate({
        description: "Masked tax identification number on file.",
        examples: ["*****1234"],
      }),
    ),
    "tax-number-type": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Type of tax identification number on file, for example SSN.",
        examples: ["SSN"],
      }),
    ),
    "birth-country": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "citizenship-country": Schema.optionalKey(
      Schema.String.annotate({
        description: "Country of citizenship.",
        examples: ["USA"],
      }),
    ),
    "visa-expiration-date": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "visa-type": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "agreed-to-margining": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the customer has agreed to margining.",
        examples: [true],
      }),
    ),
    "subject-to-tax-withholding": Schema.optionalKey(
      Schema.Boolean.annotate({ description: "" }),
    ),
    "agreed-to-terms": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the customer has agreed to the account terms.",
        examples: [true],
      }),
    ),
    "signature-of-agreement": Schema.optionalKey(
      Schema.Boolean.annotate({ description: "" }),
    ),
    "desk-customer-id": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "ext-crm-id": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "family-member-names": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    gender: Schema.optionalKey(Schema.String.annotate({ description: "" })),
    "has-industry-affiliation": Schema.optionalKey(
      Schema.Boolean.annotate({ description: "" }),
    ),
    "has-institutional-assets": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "has-listed-affiliation": Schema.optionalKey(
      Schema.Boolean.annotate({ description: "" }),
    ),
    "has-political-affiliation": Schema.optionalKey(
      Schema.Boolean.annotate({ description: "" }),
    ),
    "industry-affiliation-firm": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "is-investment-adviser": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "listed-affiliation-symbol": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "political-organization": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "user-id": Schema.optionalKey(Schema.String.annotate({ description: "" })),
    "has-delayed-quotes": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the customer receives delayed market data quotes.",
        examples: [false],
      }),
    ),
    "has-pending-or-approved-application": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "is-professional": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the customer is classified as a professional for market-data purposes.",
        examples: [false],
      }),
    ),
    "permitted-account-types": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "created-at": Schema.optionalKey(
      Schema.String.annotate({ description: "", format: "date-time" }),
    ),
    entity: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
          address: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                city: Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                country: Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "is-domestic": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "is-foreign": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "postal-code": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "state-region": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "street-one": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "street-three": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "street-two": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ description: "" }),
          ),
          "business-nature": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "date-of-trust-creation": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "entity-officers": Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "external-id": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "first-name": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "last-name": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "middle-name": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "prefix-name": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "suffix-name": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  address: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        city: Schema.optionalKey(
                          Schema.String.annotate({ description: "" }),
                        ),
                        country: Schema.optionalKey(
                          Schema.String.annotate({ description: "" }),
                        ),
                        "is-domestic": Schema.optionalKey(
                          Schema.String.annotate({ description: "" }),
                        ),
                        "is-foreign": Schema.optionalKey(
                          Schema.String.annotate({ description: "" }),
                        ),
                        "postal-code": Schema.optionalKey(
                          Schema.String.annotate({ description: "" }),
                        ),
                        "state-region": Schema.optionalKey(
                          Schema.String.annotate({ description: "" }),
                        ),
                        "street-one": Schema.optionalKey(
                          Schema.String.annotate({ description: "" }),
                        ),
                        "street-three": Schema.optionalKey(
                          Schema.String.annotate({ description: "" }),
                        ),
                        "street-two": Schema.optionalKey(
                          Schema.String.annotate({ description: "" }),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ description: "" }),
                  ),
                  "birth-country": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "birth-date": Schema.optionalKey(
                    Schema.String.annotate({ description: "", format: "date" }),
                  ),
                  "citizenship-country": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  email: Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "employer-name": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "employment-status": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "home-phone-number": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "is-foreign": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "job-title": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "marital-status": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "mobile-phone-number": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "number-of-dependents": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  occupation: Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "owner-of-record": Schema.optionalKey(
                    Schema.Boolean.annotate({ description: "" }),
                  ),
                  "relationship-to-entity": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "tax-number": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "tax-number-type": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "usa-citizenship-type": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "visa-expiration-date": Schema.optionalKey(
                    Schema.String.annotate({ description: "", format: "date" }),
                  ),
                  "visa-type": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "work-phone-number": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ description: "" }),
            ),
          ),
          "entity-suitability": Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "annual-net-income": Schema.optionalKey(
                  Schema.Number.annotate({
                    description: "",
                    format: "int32",
                  }).check(Schema.isInt().annotate({ expected: "an integer" })),
                ),
                "covered-options-trading-experience": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "entity-id": Schema.optionalKey(
                  Schema.Number.annotate({
                    description: "",
                    format: "int32",
                  }).check(Schema.isInt().annotate({ expected: "an integer" })),
                ),
                "futures-trading-experience": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "liquid-net-worth": Schema.optionalKey(
                  Schema.Number.annotate({
                    description: "",
                    format: "int32",
                  }).check(Schema.isInt().annotate({ expected: "an integer" })),
                ),
                "net-worth": Schema.optionalKey(
                  Schema.Number.annotate({
                    description: "",
                    format: "int32",
                  }).check(Schema.isInt().annotate({ expected: "an integer" })),
                ),
                "stock-trading-experience": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "tax-bracket": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "uncovered-options-trading-experience": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ description: "" }),
          ),
          "entity-type": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "foreign-institution": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "grantor-birth-date": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "grantor-email": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "grantor-first-name": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "grantor-last-name": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "grantor-middle-name": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "grantor-tax-number": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "has-foreign-bank-affiliation": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "has-foreign-institution-affiliation": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "is-domestic": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "is-hedge-fund": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "legal-name": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "mailing-address": Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                city: Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                country: Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "is-domestic": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "is-foreign": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "postal-code": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "state-region": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "street-one": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "street-three": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "street-two": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ description: "" }),
          ),
          "phone-number": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "secretary-name": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "tax-election": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "tax-number": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ description: "" }),
    ),
    "identifiable-type": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Whether the customer is identified as a Person or an Entity.",
        examples: ["Person"],
      }),
    ),
    person: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          "external-id": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "first-name": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "last-name": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "middle-name": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "prefix-name": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "suffix-name": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "birth-country": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "birth-date": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date" }),
          ),
          "citizenship-country": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "usa-citizenship-type": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "visa-expiration-date": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date" }),
          ),
          "visa-type": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "employer-name": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "employment-status": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "job-title": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "marital-status": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "number-of-dependents": Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Note: the wire value is a JSON number (e.g. 4), although this schema declares a string.",
            }),
          ),
          occupation: Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ description: "" }),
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
    "A tastytrade customer, including name, residential and mailing addresses, suitability profile, and either personal or entity details. Fetched via GET /customers/{customer_id} using `me` as the identifier.",
  identifier: "Customer",
});

export type AccountAuthorityDecorator = {
  readonly account?: {
    readonly "account-number"?: string;
    readonly "account-type-name"?: string;
    readonly "closed-at"?: string;
    readonly "created-at"?: string;
    readonly "day-trader-status"?: string;
    readonly "ext-account-id"?: string;
    readonly "ext-crm-id"?: string;
    readonly "external-accounts"?: string;
    readonly "external-fdid"?: string;
    readonly "external-id"?: string;
    readonly "funding-date"?: string;
    readonly "futures-account-purpose"?: string;
    readonly "investment-objective"?: string;
    readonly "investment-time-horizon"?: string;
    readonly "is-closed"?: boolean;
    readonly "is-firm-error"?: boolean;
    readonly "is-firm-proprietary"?: boolean;
    readonly "is-foreign"?: string;
    readonly "is-futures-approved"?: boolean;
    readonly "liquidity-needs"?: string;
    readonly "margin-or-cash"?: string;
    readonly nickname?: string;
    readonly "opened-at"?: string;
    readonly "regulatory-domain"?: string;
    readonly "risk-tolerance"?: string;
    readonly "submitting-user-id"?: string;
    readonly "suitable-options-level"?: string;
  } & { readonly [x: string]: Schema.Json };
  readonly "authority-level"?: string;
} & { readonly [x: string]: Schema.Json };

export const AccountAuthorityDecorator = Schema.StructWithRest(
  Schema.Struct({
    account: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          "account-number": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "account-type-name": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "closed-at": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
          ),
          "created-at": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
          ),
          "day-trader-status": Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Whether the account is flagged as a pattern day trader. Note: the wire value is a JSON boolean (e.g. false), although this schema declares a string.",
            }),
          ),
          "ext-account-id": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "ext-crm-id": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "external-accounts": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "external-fdid": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "external-id": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "funding-date": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date" }),
          ),
          "futures-account-purpose": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "investment-objective": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "investment-time-horizon": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "is-closed": Schema.optionalKey(
            Schema.Boolean.annotate({ description: "" }),
          ),
          "is-firm-error": Schema.optionalKey(
            Schema.Boolean.annotate({ description: "" }),
          ),
          "is-firm-proprietary": Schema.optionalKey(
            Schema.Boolean.annotate({ description: "" }),
          ),
          "is-foreign": Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Whether the account is associated with a foreign address. Note: the wire value is a JSON boolean (e.g. false), although this schema declares a string.",
            }),
          ),
          "is-futures-approved": Schema.optionalKey(
            Schema.Boolean.annotate({ description: "" }),
          ),
          "liquidity-needs": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "margin-or-cash": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          nickname: Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "opened-at": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
          ),
          "regulatory-domain": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "risk-tolerance": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "submitting-user-id": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "suitable-options-level": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ description: "" }),
    ),
    "authority-level": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The customer's privilege over this account: `owner` (full privileges), `trade-only` (can trade but cannot deposit/withdraw cash), or `read-only` (GET endpoints only).",
        examples: ["owner"],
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
    "Pairs an account with the current customer's authority over it. Returned for each entry of GET /customers/{customer_id}/accounts.",
  identifier: "AccountAuthorityDecorator",
});

export type Account = {
  readonly "account-number"?: string;
  readonly "account-type-name"?: string;
  readonly "closed-at"?: string;
  readonly "created-at"?: string;
  readonly "day-trader-status"?: string;
  readonly "ext-account-id"?: string;
  readonly "ext-crm-id"?: string;
  readonly "external-accounts"?: string;
  readonly "external-fdid"?: string;
  readonly "external-id"?: string;
  readonly "funding-date"?: string;
  readonly "futures-account-purpose"?: string;
  readonly "investment-objective"?: string;
  readonly "investment-time-horizon"?: string;
  readonly "is-closed"?: boolean;
  readonly "is-firm-error"?: boolean;
  readonly "is-firm-proprietary"?: boolean;
  readonly "is-foreign"?: string;
  readonly "is-futures-approved"?: boolean;
  readonly "liquidity-needs"?: string;
  readonly "margin-or-cash"?: string;
  readonly nickname?: string;
  readonly "opened-at"?: string;
  readonly "regulatory-domain"?: string;
  readonly "risk-tolerance"?: string;
  readonly "submitting-user-id"?: string;
  readonly "suitable-options-level"?: string;
} & { readonly [x: string]: Schema.Json };

export const Account = Schema.StructWithRest(
  Schema.Struct({
    "account-number": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The unique tastytrade account number. Use this in account-scoped endpoint paths.",
        examples: ["5WT00001"],
      }),
    ),
    "account-type-name": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Human-readable account type, for example Individual, Roth IRA, or Traditional IRA.",
        examples: ["Individual"],
      }),
    ),
    "closed-at": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ISO-8601 timestamp at which the account was closed, if applicable.",
        examples: ["2024-12-31T23:59:59.000+00:00"],
        format: "date-time",
      }),
    ),
    "created-at": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ISO-8601 timestamp at which the account record was created.",
        examples: ["2019-03-14T15:39:31.265+00:00"],
        format: "date-time",
      }),
    ),
    "day-trader-status": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Whether the account is flagged as a pattern day trader. Note: the wire value is a JSON boolean (e.g. false), although this schema declares a string.",
      }),
    ),
    "ext-account-id": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "ext-crm-id": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "external-accounts": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "external-fdid": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "external-id": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "External account identifier used by tastytrade's backoffice systems.",
        examples: ["A0000196557"],
      }),
    ),
    "funding-date": Schema.optionalKey(
      Schema.String.annotate({
        description: "Date the account was first funded (YYYY-MM-DD).",
        examples: ["2017-01-02"],
        format: "date",
      }),
    ),
    "futures-account-purpose": Schema.optionalKey(
      Schema.String.annotate({
        description: "Stated purpose for futures trading on the account.",
        examples: ["SPECULATING"],
      }),
    ),
    "investment-objective": Schema.optionalKey(
      Schema.String.annotate({
        description: "The account's stated investment objective.",
        examples: ["SPECULATION"],
      }),
    ),
    "investment-time-horizon": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "is-closed": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the account is closed.",
        examples: [false],
      }),
    ),
    "is-firm-error": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the account is a firm error account.",
        examples: [false],
      }),
    ),
    "is-firm-proprietary": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the account is a firm proprietary account.",
        examples: [false],
      }),
    ),
    "is-foreign": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Whether the account is associated with a foreign address. Note: the wire value is a JSON boolean (e.g. false), although this schema declares a string.",
      }),
    ),
    "is-futures-approved": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the account is approved to trade futures.",
        examples: [true],
      }),
    ),
    "liquidity-needs": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "margin-or-cash": Schema.optionalKey(
      Schema.String.annotate({
        description: "Whether the account is a Margin or Cash account.",
        examples: ["Margin"],
      }),
    ),
    nickname: Schema.optionalKey(
      Schema.String.annotate({
        description: "Customer-assigned nickname for the account.",
        examples: ["Individual"],
      }),
    ),
    "opened-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "ISO-8601 timestamp at which the account was opened.",
        examples: ["2019-03-14T15:39:31.265+00:00"],
        format: "date-time",
      }),
    ),
    "regulatory-domain": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "risk-tolerance": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "submitting-user-id": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "suitable-options-level": Schema.optionalKey(
      Schema.String.annotate({
        description: "The options trading level the account is approved for.",
        examples: ["No Restrictions"],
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
    "A tastytrade brokerage account, including its identifiers, type, status flags, and suitability attributes.",
  identifier: "Account",
});

export type GetApiQuoteTokens200 = {
  readonly data: QuoteStreamerTokenAuthResult;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetApiQuoteTokens200 = Schema.StructWithRest(
  Schema.Struct({
    data: QuoteStreamerTokenAuthResult,
    context: Schema.String.annotate({ examples: ["/api-quote-tokens"] }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetApiQuoteTokens401 = {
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

export const GetApiQuoteTokens401 = Schema.StructWithRest(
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

export type GetApiQuoteTokens429 = {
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

export const GetApiQuoteTokens429 = Schema.StructWithRest(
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

export type GetCustomersCustomerIdPathParams = { readonly customer_id: string };

export const GetCustomersCustomerIdPathParams = Schema.Struct({
  customer_id: Schema.String.annotate({ format: "int32" }),
});

export type GetCustomersCustomerIdQuery = {
  readonly "allow-missing"?: boolean;
};

export const GetCustomersCustomerIdQuery = Schema.Struct({
  "allow-missing": Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
});

export type GetCustomersCustomerId200 = {
  readonly data: Customer;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetCustomersCustomerId200 = Schema.StructWithRest(
  Schema.Struct({
    data: Customer,
    context: Schema.String.annotate({ examples: ["/customers/{customer_id}"] }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetCustomersCustomerId401 = {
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

export const GetCustomersCustomerId401 = Schema.StructWithRest(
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

export type GetCustomersCustomerId404 = {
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

export const GetCustomersCustomerId404 = Schema.StructWithRest(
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

export type GetCustomersCustomerId429 = {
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

export const GetCustomersCustomerId429 = Schema.StructWithRest(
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

export type GetCustomersCustomerIdAccountsPathParams = {
  readonly customer_id: string;
};

export const GetCustomersCustomerIdAccountsPathParams = Schema.Struct({
  customer_id: Schema.String.annotate({ format: "int32" }),
});

export type GetCustomersCustomerIdAccounts200 = {
  readonly data: {
    readonly items: globalThis.ReadonlyArray<AccountAuthorityDecorator>;
  } & { readonly [x: string]: Schema.Json };
  readonly context: string;
  readonly pagination?: {
    readonly "per-page"?: number;
    readonly "page-offset"?: number;
    readonly "item-offset"?: number;
    readonly "total-items"?: number;
    readonly "total-pages"?: number;
    readonly "current-item-count"?: number;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetCustomersCustomerIdAccounts200 = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(
      Schema.Struct({ items: Schema.Array(AccountAuthorityDecorator) }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
    context: Schema.String.annotate({
      examples: ["/customers/{customer_id}/accounts"],
    }),
    pagination: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          "per-page": Schema.optionalKey(Schema.Int),
          "page-offset": Schema.optionalKey(Schema.Int),
          "item-offset": Schema.optionalKey(Schema.Int),
          "total-items": Schema.optionalKey(Schema.Int),
          "total-pages": Schema.optionalKey(Schema.Int),
          "current-item-count": Schema.optionalKey(Schema.Int),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        description: "Paging metadata, present on paginated list responses.",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetCustomersCustomerIdAccounts401 = {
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

export const GetCustomersCustomerIdAccounts401 = Schema.StructWithRest(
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

export type GetCustomersCustomerIdAccounts404 = {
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

export const GetCustomersCustomerIdAccounts404 = Schema.StructWithRest(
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

export type GetCustomersCustomerIdAccounts429 = {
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

export const GetCustomersCustomerIdAccounts429 = Schema.StructWithRest(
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

export type GetCustomersCustomerIdAccountsAccountNumberPathParams = {
  readonly customer_id: string;
  readonly account_number: string;
};

export const GetCustomersCustomerIdAccountsAccountNumberPathParams =
  Schema.Struct({
    customer_id: Schema.String.annotate({ format: "int32" }),
    account_number: Schema.String,
  });

export type GetCustomersCustomerIdAccountsAccountNumber200 = {
  readonly data: Account;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetCustomersCustomerIdAccountsAccountNumber200 =
  Schema.StructWithRest(
    Schema.Struct({
      data: Account,
      context: Schema.String.annotate({
        examples: ["/customers/{customer_id}/accounts/{account_number}"],
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  );

export type GetCustomersCustomerIdAccountsAccountNumber401 = {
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

export const GetCustomersCustomerIdAccountsAccountNumber401 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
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

export type GetCustomersCustomerIdAccountsAccountNumber404 = {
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

export const GetCustomersCustomerIdAccountsAccountNumber404 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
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

export type GetCustomersCustomerIdAccountsAccountNumber429 = {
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

export const GetCustomersCustomerIdAccountsAccountNumber429 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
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

class ApiQuoteTokensGroup extends HttpApiGroup.make("api-quote-tokens").add(
  HttpApiEndpoint.get("getApiQuoteTokens", "/api-quote-tokens", {
    success: GetApiQuoteTokens200,
    error: [
      GetApiQuoteTokens401.pipe(HttpApiSchema.status(401)),
      GetApiQuoteTokens429.pipe(HttpApiSchema.status(429)),
    ],
  })
    .annotate(OpenApi.Identifier, "getApiQuoteTokens")
    .annotate(OpenApi.Summary, "Get API Quote Token")
    .annotate(
      OpenApi.Description,
      "Returns the streamer endpoint, entitlement level, and identification token the current customer needs to subscribe to real-time market data over the DXLink streamer. The token identifies the customer to tastytrade's quote provider, DXLink, and is valid for 24 hours. Call this before opening a quote streamer connection.",
    ),
) {}

class CustomersGroup extends HttpApiGroup.make("customers").add(
  HttpApiEndpoint.get("getCustomersCustomerId", "/customers/:customer_id", {
    params: GetCustomersCustomerIdPathParams,
    query: GetCustomersCustomerIdQuery,
    success: GetCustomersCustomerId200,
    error: [
      GetCustomersCustomerId401.pipe(HttpApiSchema.status(401)),
      GetCustomersCustomerId404.pipe(HttpApiSchema.status(404)),
      GetCustomersCustomerId429.pipe(HttpApiSchema.status(429)),
    ],
  })
    .annotate(OpenApi.Identifier, "getCustomersCustomerId")
    .annotate(OpenApi.Summary, "Get Customer")
    .annotate(
      OpenApi.Description,
      "Returns the full customer resource, including name, addresses, suitability profile, and personal or entity details. For simplicity and security the customer's internal identifier is not exposed: pass `me` as the `customer_id` to fetch the customer linked to the current access token. Set `allow-missing=true` to avoid a 404 when the customer does not exist.",
    ),
  HttpApiEndpoint.get(
    "getCustomersCustomerIdAccounts",
    "/customers/:customer_id/accounts",
    {
      params: GetCustomersCustomerIdAccountsPathParams,
      success: GetCustomersCustomerIdAccounts200,
      error: [
        GetCustomersCustomerIdAccounts401.pipe(HttpApiSchema.status(401)),
        GetCustomersCustomerIdAccounts404.pipe(HttpApiSchema.status(404)),
        GetCustomersCustomerIdAccounts429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getCustomersCustomerIdAccounts")
    .annotate(OpenApi.Summary, "List Customer Accounts")
    .annotate(
      OpenApi.Description,
      "Returns every account the current customer has access to, each wrapped with the customer's authority level over it. After authenticating, this is typically the first call a client makes to discover account numbers for subsequent requests. Authority levels are `owner` (full privileges), `trade-only` (can trade but not move cash), and `read-only` (GET access only). Pass `me` as the `customer_id`.",
    ),
  HttpApiEndpoint.get(
    "getCustomersCustomerIdAccountsAccountNumber",
    "/customers/:customer_id/accounts/:account_number",
    {
      params: GetCustomersCustomerIdAccountsAccountNumberPathParams,
      success: GetCustomersCustomerIdAccountsAccountNumber200,
      error: [
        GetCustomersCustomerIdAccountsAccountNumber401.pipe(
          HttpApiSchema.status(401),
        ),
        GetCustomersCustomerIdAccountsAccountNumber404.pipe(
          HttpApiSchema.status(404),
        ),
        GetCustomersCustomerIdAccountsAccountNumber429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getCustomersCustomerIdAccountsAccountNumber")
    .annotate(OpenApi.Summary, "Get Account")
    .annotate(
      OpenApi.Description,
      "Returns a single account resource by account number for the given customer. Use the account numbers returned by the list-accounts endpoint. Pass `me` as the `customer_id` to scope the lookup to the current customer.",
    ),
) {}

export class TastytradeAccountsApi extends HttpApi.make("TastytradeAccountsApi")
  .annotate(OpenApi.Title, "Accounts and Customers")
  .annotate(OpenApi.Version, "10.74.7")
  .annotate(OpenApi.Description, "tastytrade Accounts and Customers API.")
  .annotate(OpenApi.Servers, [
    { url: "https://api.cert.tastyworks.com", description: "Sandbox" },
    { url: "https://api.tastyworks.com", description: "Production" },
  ])
  .add(ApiQuoteTokensGroup, CustomersGroup) {}
