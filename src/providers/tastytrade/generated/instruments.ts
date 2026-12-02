import { Schema } from "effect";
import {
  HttpApi,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
  OpenApi,
} from "effect/http-api";

export type FutureOption = {
  readonly active?: boolean;
  readonly "days-to-expiration"?: number;
  readonly "display-factor"?: string;
  readonly exchange?: string;
  readonly "exercise-style"?: string;
  readonly "expiration-date"?: string;
  readonly "expires-at"?: string;
  readonly "future-price-ratio"?: string;
  readonly "is-closing-only"?: boolean;
  readonly "is-confirmed"?: boolean;
  readonly "is-exercisable-weekly"?: boolean;
  readonly "is-fraud-risk"?: boolean;
  readonly "is-primary-deliverable"?: boolean;
  readonly "is-vanilla"?: boolean;
  readonly "last-trade-time"?: string;
  readonly "maturity-date"?: string;
  readonly multiplier?: string;
  readonly "notional-value"?: string;
  readonly "option-root-symbol"?: string;
  readonly "option-type"?: string;
  readonly "product-code"?: string;
  readonly "root-symbol"?: string;
  readonly "security-id"?: string;
  readonly "settlement-type"?: string;
  readonly "stops-trading-at"?: string;
  readonly "streamer-symbol"?: string;
  readonly "strike-factor"?: string;
  readonly "strike-price"?: string;
  readonly symbol?: string;
  readonly "underlying-count"?: string;
  readonly "underlying-symbol"?: string;
  readonly "future-option-product"?: {
    readonly "cash-settled"?: boolean;
    readonly code?: string;
    readonly "display-factor"?: string;
    readonly exchange?: string;
    readonly "expiration-type"?: string;
    readonly "is-am-settled"?: boolean;
    readonly "itm-rule"?: string;
    readonly "market-sector"?: string;
    readonly "product-subtype"?: string;
    readonly "product-type"?: string;
    readonly "root-symbol"?: string;
    readonly "settlement-delay-days"?: number;
    readonly supported?: boolean;
  } & { readonly [x: string]: Schema.Json };
  readonly "exchange-symbol"?: string;
  readonly "security-exchange"?: string;
  readonly "sx-id"?: string;
} & { readonly [x: string]: Schema.Json };

export const FutureOption = Schema.StructWithRest(
  Schema.Struct({
    active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the option is currently available for trading.",
        examples: [true],
      }),
    ),
    "days-to-expiration": Schema.optionalKey(
      Schema.Number.annotate({
        description: "Number of days remaining until the option expires.",
        examples: [4],
        format: "int32",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    "display-factor": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Factor applied to convert raw prices to display prices. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.01"],
        format: "decimal",
      }),
    ),
    exchange: Schema.optionalKey(
      Schema.String.annotate({
        description: "Exchange on which the option trades.",
        examples: ["CME"],
      }),
    ),
    "exercise-style": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Exercise style of the option, e.g. `American` or `European`.",
        examples: ["American"],
      }),
    ),
    "expiration-date": Schema.optionalKey(
      Schema.String.annotate({
        description: "Calendar date on which the option expires (ISO-8601).",
        examples: ["2023-08-03"],
        format: "date",
      }),
    ),
    "expires-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "Exact timestamp at which the option expires (ISO-8601).",
        examples: ["2023-08-03T20:00:00.000+00:00"],
        format: "date-time",
      }),
    ),
    "future-price-ratio": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "is-closing-only": Schema.optionalKey(
      Schema.Boolean.annotate({ description: "" }),
    ),
    "is-confirmed": Schema.optionalKey(
      Schema.Boolean.annotate({ description: "" }),
    ),
    "is-exercisable-weekly": Schema.optionalKey(
      Schema.Boolean.annotate({ description: "" }),
    ),
    "is-fraud-risk": Schema.optionalKey(
      Schema.Boolean.annotate({ description: "" }),
    ),
    "is-primary-deliverable": Schema.optionalKey(
      Schema.Boolean.annotate({ description: "" }),
    ),
    "is-vanilla": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the option is a standard (vanilla) contract.",
        examples: [true],
      }),
    ),
    "last-trade-time": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "maturity-date": Schema.optionalKey(
      Schema.String.annotate({
        description: "Maturity date of the option (ISO-8601).",
        examples: ["2023-08-03"],
        format: "date",
      }),
    ),
    multiplier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Contract multiplier. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["1.0"],
        format: "decimal",
      }),
    ),
    "notional-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Notional value associated with the contract. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.5"],
        format: "decimal",
      }),
    ),
    "option-root-symbol": Schema.optionalKey(
      Schema.String.annotate({
        description: "Root symbol of the future option product (e.g. `E1D`).",
        examples: ["E1D"],
      }),
    ),
    "option-type": Schema.optionalKey(
      Schema.String.annotate({
        description: "Whether the option is a call (`C`) or a put (`P`).",
        examples: ["P"],
      }),
    ),
    "product-code": Schema.optionalKey(
      Schema.String.annotate({
        description: "Product code of the underlying future (e.g. `ES`).",
        examples: ["ES"],
      }),
    ),
    "root-symbol": Schema.optionalKey(
      Schema.String.annotate({
        description: "Root symbol of the underlying future (e.g. `/ES`).",
        examples: ["/ES"],
      }),
    ),
    "security-id": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "settlement-type": Schema.optionalKey(
      Schema.String.annotate({
        description: "Settlement type, e.g. `Future`.",
        examples: ["Future"],
      }),
    ),
    "stops-trading-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "Timestamp at which the option stops trading (ISO-8601).",
        examples: ["2023-08-03T20:00:00.000+00:00"],
        format: "date-time",
      }),
    ),
    "streamer-symbol": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Symbol used to subscribe to market data on the DXLink streamer.",
        examples: ["./E1DQ23P3860:XCME"],
      }),
    ),
    "strike-factor": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "strike-price": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Strike price of the option. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["3860.0"],
        format: "decimal",
      }),
    ),
    symbol: Schema.optionalKey(
      Schema.String.annotate({
        description: "The future option symbol in tastytrade symbology.",
        examples: ["./ESU3 E1DQ3 230803P3860"],
      }),
    ),
    "underlying-count": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "underlying-symbol": Schema.optionalKey(
      Schema.String.annotate({
        description: "Symbol of the underlying future contract (e.g. `/ESU3`).",
        examples: ["/ESU3"],
      }),
    ),
    "future-option-product": Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          "cash-settled": Schema.optionalKey(
            Schema.Boolean.annotate({ description: "" }),
          ),
          code: Schema.optionalKey(Schema.String.annotate({ description: "" })),
          "display-factor": Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Decimal value serialized as a JSON string (e.g. "150.25").',
              format: "decimal",
            }),
          ),
          exchange: Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "expiration-type": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "is-am-settled": Schema.optionalKey(
            Schema.Boolean.annotate({ description: "" }),
          ),
          "itm-rule": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "market-sector": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "product-subtype": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "product-type": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "root-symbol": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "settlement-delay-days": Schema.optionalKey(
            Schema.Number.annotate({ description: "", format: "int32" }).check(
              Schema.isInt().annotate({ expected: "an integer" }),
            ),
          ),
          supported: Schema.optionalKey(
            Schema.Boolean.annotate({ description: "" }),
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
    "exchange-symbol": Schema.optionalKey(
      Schema.String.annotate({
        description: "Exchange-format symbol for the contract.",
        examples: ["E1DQ3 P3860"],
      }),
    ),
    "security-exchange": Schema.optionalKey(
      Schema.String.annotate({
        description: "Security exchange identifier.",
        examples: ["2"],
      }),
    ),
    "sx-id": Schema.optionalKey(
      Schema.String.annotate({
        description: "SX identifier.",
        examples: ["0"],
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
    "A future option contract identified by tastytrade symbology (e.g. `./ESZ9 EW4U9 190927P2975`). Includes the associated product metadata nested under `future-option-product`.",
  identifier: "FutureOption",
});

export type FuturesNestedOptionChainSerializer = {
  readonly futures?: globalThis.ReadonlyArray<
    {
      readonly symbol?: string;
      readonly "root-symbol"?: string;
      readonly "maturity-date"?: string;
      readonly "expiration-date"?: string;
      readonly "days-to-expiration"?: number;
      readonly "active-month"?: boolean;
      readonly "next-active-month"?: boolean;
      readonly "stops-trading-at"?: string;
      readonly "expires-at"?: string;
    } & { readonly [x: string]: Schema.Json }
  >;
  readonly "option-chains"?: globalThis.ReadonlyArray<
    {
      readonly "underlying-symbol"?: string;
      readonly "root-symbol"?: string;
      readonly "exercise-style"?: string;
      readonly expirations?: globalThis.ReadonlyArray<
        {
          readonly "underlying-symbol"?: string;
          readonly "root-symbol"?: string;
          readonly "option-root-symbol"?: string;
          readonly "option-contract-symbol"?: string;
          readonly asset?: string;
          readonly "expiration-date"?: string;
          readonly "days-to-expiration"?: number;
          readonly "expiration-type"?: string;
          readonly "settlement-type"?: string;
          readonly "notional-value"?: string;
          readonly "display-factor"?: string;
          readonly "strike-factor"?: string;
          readonly "stops-trading-at"?: string;
          readonly "expires-at"?: string;
          readonly "tick-sizes"?: globalThis.ReadonlyArray<
            {
              readonly symbol?: string;
              readonly threshold?: string;
              readonly value?: string;
            } & { readonly [x: string]: Schema.Json }
          >;
          readonly strikes?: globalThis.ReadonlyArray<
            {
              readonly "strike-price"?: string;
              readonly call?: string;
              readonly "call-streamer-symbol"?: string;
              readonly put?: string;
              readonly "put-streamer-symbol"?: string;
            } & { readonly [x: string]: Schema.Json }
          >;
        } & { readonly [x: string]: Schema.Json }
      >;
    } & { readonly [x: string]: Schema.Json }
  >;
} & { readonly [x: string]: Schema.Json };

export const FuturesNestedOptionChainSerializer = Schema.StructWithRest(
  Schema.Struct({
    futures: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            symbol: Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "root-symbol": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "maturity-date": Schema.optionalKey(
              Schema.String.annotate({ description: "", format: "date" }),
            ),
            "expiration-date": Schema.optionalKey(
              Schema.String.annotate({ description: "", format: "date" }),
            ),
            "days-to-expiration": Schema.optionalKey(
              Schema.Number.annotate({
                description: "",
                format: "int32",
              }).check(Schema.isInt().annotate({ expected: "an integer" })),
            ),
            "active-month": Schema.optionalKey(
              Schema.Boolean.annotate({ description: "" }),
            ),
            "next-active-month": Schema.optionalKey(
              Schema.Boolean.annotate({ description: "" }),
            ),
            "stops-trading-at": Schema.optionalKey(
              Schema.String.annotate({ description: "", format: "date-time" }),
            ),
            "expires-at": Schema.optionalKey(
              Schema.String.annotate({ description: "", format: "date-time" }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ),
      ).annotate({
        description: "Futures contracts associated with the option chain.",
      }),
    ),
    "option-chains": Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            "underlying-symbol": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "root-symbol": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "exercise-style": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            expirations: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    "underlying-symbol": Schema.optionalKey(
                      Schema.String.annotate({ description: "" }),
                    ),
                    "root-symbol": Schema.optionalKey(
                      Schema.String.annotate({ description: "" }),
                    ),
                    "option-root-symbol": Schema.optionalKey(
                      Schema.String.annotate({ description: "" }),
                    ),
                    "option-contract-symbol": Schema.optionalKey(
                      Schema.String.annotate({ description: "" }),
                    ),
                    asset: Schema.optionalKey(
                      Schema.String.annotate({ description: "" }),
                    ),
                    "expiration-date": Schema.optionalKey(
                      Schema.String.annotate({
                        description: "",
                        format: "date",
                      }),
                    ),
                    "days-to-expiration": Schema.optionalKey(
                      Schema.Number.annotate({
                        description: "",
                        format: "int32",
                      }).check(
                        Schema.isInt().annotate({ expected: "an integer" }),
                      ),
                    ),
                    "expiration-type": Schema.optionalKey(
                      Schema.String.annotate({ description: "" }),
                    ),
                    "settlement-type": Schema.optionalKey(
                      Schema.String.annotate({ description: "" }),
                    ),
                    "notional-value": Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Decimal value serialized as a JSON string (e.g. "150.25").',
                        format: "decimal",
                      }),
                    ),
                    "display-factor": Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Decimal value serialized as a JSON string (e.g. "150.25").',
                        format: "decimal",
                      }),
                    ),
                    "strike-factor": Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Decimal value serialized as a JSON string (e.g. "150.25").',
                        format: "decimal",
                      }),
                    ),
                    "stops-trading-at": Schema.optionalKey(
                      Schema.String.annotate({
                        description: "",
                        format: "date-time",
                      }),
                    ),
                    "expires-at": Schema.optionalKey(
                      Schema.String.annotate({
                        description: "",
                        format: "date-time",
                      }),
                    ),
                    "tick-sizes": Schema.optionalKey(
                      Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            symbol: Schema.optionalKey(
                              Schema.String.annotate({ description: "" }),
                            ),
                            threshold: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Decimal value serialized as a JSON string (e.g. "150.25").',
                                format: "decimal",
                              }),
                            ),
                            value: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Decimal value serialized as a JSON string (e.g. "150.25").',
                                format: "decimal",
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
                      ).annotate({
                        description: "Tick sizes for the expiration.",
                      }),
                    ),
                    strikes: Schema.optionalKey(
                      Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            "strike-price": Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Decimal value serialized as a JSON string (e.g. "150.25").',
                                format: "decimal",
                              }),
                            ),
                            call: Schema.optionalKey(
                              Schema.String.annotate({ description: "" }),
                            ),
                            "call-streamer-symbol": Schema.optionalKey(
                              Schema.String.annotate({ description: "" }),
                            ),
                            put: Schema.optionalKey(
                              Schema.String.annotate({ description: "" }),
                            ),
                            "put-streamer-symbol": Schema.optionalKey(
                              Schema.String.annotate({ description: "" }),
                            ),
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
                          "Strikes for the expiration. Each strike provides its call and put symbols.",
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
              ).annotate({
                description:
                  "Expirations for the chain, each grouping its tick sizes and strikes.",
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
      ).annotate({
        description:
          "Option chains grouped by expiration and strike for each underlying future.",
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
    "Nested representation of a futures option chain, grouping futures, expirations, and strikes to minimize redundant processing.",
  identifier: "FuturesNestedOptionChainSerializer",
});

export type Cryptocurrency = {
  readonly id?: number;
  readonly active?: boolean;
  readonly description?: string;
  readonly "instrument-type"?: string;
  readonly "is-closing-only"?: boolean;
  readonly "short-description"?: string;
  readonly "streamer-symbol"?: string;
  readonly symbol?: string;
  readonly "tick-size"?: string;
  readonly "destination-venue-symbols"?: globalThis.ReadonlyArray<
    {
      readonly id?: number;
      readonly symbol?: string;
      readonly "destination-venue"?: string;
      readonly "max-quantity-precision"?: number;
      readonly "max-price-precision"?: number;
      readonly routable?: boolean;
    } & { readonly [x: string]: Schema.Json }
  >;
} & { readonly [x: string]: Schema.Json };

export const Cryptocurrency = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Unique numeric identifier for the cryptocurrency instrument.",
        examples: [1],
        format: "int32",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the instrument is currently active and available for trading.",
        examples: [true],
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Full human-readable description of the cryptocurrency pair.",
        examples: ["Bitcoin to USD"],
      }),
    ),
    "instrument-type": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Instrument type discriminator; always `Cryptocurrency` for this model.",
        examples: ["Cryptocurrency"],
      }),
    ),
    "is-closing-only": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the instrument is restricted to closing transactions only.",
        examples: [false],
      }),
    ),
    "short-description": Schema.optionalKey(
      Schema.String.annotate({
        description: "Short human-readable name for the cryptocurrency.",
        examples: ["Bitcoin"],
      }),
    ),
    "streamer-symbol": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Symbol used to subscribe to market data on the DXLink streamer.",
        examples: ["BTC/USD:CXTALP"],
      }),
    ),
    symbol: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The cryptocurrency symbol (e.g. `BTC/USD`). URL-encode the forward slash when used in a URL.",
        examples: ["BTC/USD"],
      }),
    ),
    "tick-size": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Minimum price increment for the instrument. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.01"],
        format: "decimal",
      }),
    ),
    "destination-venue-symbols": Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.Number.annotate({ examples: [1] }).check(
                Schema.isInt().annotate({ expected: "an integer" }),
              ),
            ),
            symbol: Schema.optionalKey(
              Schema.String.annotate({
                description: "Symbol used at the destination venue.",
                examples: ["BTC"],
              }),
            ),
            "destination-venue": Schema.optionalKey(
              Schema.String.annotate({
                description: "Name of the destination venue.",
                examples: ["CITADEL_CRYPTOCURRENCY"],
              }),
            ),
            "max-quantity-precision": Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  "Maximum number of decimal places allowed in a quantity at this venue.",
                examples: [8],
              }).check(Schema.isInt().annotate({ expected: "an integer" })),
            ),
            "max-price-precision": Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  "Maximum number of decimal places allowed in a price at this venue.",
                examples: [8],
              }).check(Schema.isInt().annotate({ expected: "an integer" })),
            ),
            routable: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: "Whether orders can be routed to this venue.",
                examples: [true],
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
      ).annotate({
        description:
          "Symbol listings at each destination venue, including the venue's precision limits and whether the venue is routable.",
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
    "A tradeable cryptocurrency instrument such as BTC/USD. Cryptocurrency symbols contain a forward slash and are most often traded in fractional quantities.",
  identifier: "Cryptocurrency",
});

export type Equity = {
  readonly active?: boolean;
  readonly "borrow-rate"?: string;
  readonly "bypass-manual-review"?: boolean;
  readonly "country-of-incorporation"?: string;
  readonly "country-of-taxation"?: string;
  readonly description?: string;
  readonly "halted-at"?: string;
  readonly "instrument-sub-type"?: string;
  readonly "instrument-type"?: string;
  readonly "is-closing-only"?: boolean;
  readonly "is-etf"?: boolean;
  readonly "is-fractional-quantity-eligible"?: boolean;
  readonly "is-illiquid"?: boolean;
  readonly "is-index"?: boolean;
  readonly "is-options-closing-only"?: boolean;
  readonly lendability?: string;
  readonly "listed-market"?: string;
  readonly "market-time-instrument-collection"?: string;
  readonly "overnight-trading-permitted"?: boolean;
  readonly "pre-ipo"?: boolean;
  readonly "short-description"?: string;
  readonly "stops-trading-at"?: string;
  readonly "streamer-symbol"?: string;
  readonly symbol?: string;
  readonly "underlying-product-type"?: string;
  readonly "option-tick-sizes"?: globalThis.ReadonlyArray<
    {
      readonly symbol?: string;
      readonly threshold?: string;
      readonly value?: string;
    } & { readonly [x: string]: Schema.Json }
  >;
  readonly "tick-sizes"?: globalThis.ReadonlyArray<
    {
      readonly symbol?: string;
      readonly threshold?: string;
      readonly value?: string;
    } & { readonly [x: string]: Schema.Json }
  >;
  readonly id?: number;
  readonly cusip?: string;
} & { readonly [x: string]: Schema.Json };

export const Equity = Schema.StructWithRest(
  Schema.Struct({
    active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the equity is currently active and tradeable.",
        examples: [true],
      }),
    ),
    "borrow-rate": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Current rate charged to borrow shares for short selling. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.0"],
        format: "decimal",
      }),
    ),
    "bypass-manual-review": Schema.optionalKey(
      Schema.Boolean.annotate({ description: "" }),
    ),
    "country-of-incorporation": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "country-of-taxation": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "Full company or fund description.",
        examples: ["APPLE INC"],
      }),
    ),
    "halted-at": Schema.optionalKey(
      Schema.String.annotate({ description: "", format: "date-time" }),
    ),
    "instrument-sub-type": Schema.optionalKey(
      Schema.String.annotate({
        description: "Optional sub-classification of the equity instrument.",
        examples: ["Index"],
      }),
    ),
    "instrument-type": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Instrument type discriminator; always `Equity` for this model.",
        examples: ["Equity"],
      }),
    ),
    "is-closing-only": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the equity is restricted to closing transactions only.",
        examples: [false],
      }),
    ),
    "is-etf": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the equity is an exchange-traded fund.",
        examples: [false],
      }),
    ),
    "is-fractional-quantity-eligible": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the equity can be traded in fractional share quantities.",
        examples: [true],
      }),
    ),
    "is-illiquid": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the equity is flagged as illiquid.",
        examples: [false],
      }),
    ),
    "is-index": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the equity is an index instrument.",
        examples: [false],
      }),
    ),
    "is-options-closing-only": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether options on this equity are restricted to closing transactions only.",
        examples: [false],
      }),
    ),
    lendability: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Borrowing classification for short selling: `Easy To Borrow`, `Locate Required`, or `Preborrow`.",
        examples: ["Easy To Borrow"],
      }),
    ),
    "listed-market": Schema.optionalKey(
      Schema.String.annotate({
        description: "Market identifier code (MIC) of the listing exchange.",
        examples: ["XNAS"],
      }),
    ),
    "market-time-instrument-collection": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Market-time collection used to determine trading hours for the instrument.",
        examples: ["Equity"],
      }),
    ),
    "overnight-trading-permitted": Schema.optionalKey(
      Schema.Boolean.annotate({ description: "" }),
    ),
    "pre-ipo": Schema.optionalKey(Schema.Boolean.annotate({ description: "" })),
    "short-description": Schema.optionalKey(
      Schema.String.annotate({
        description: "Short human-readable name for the equity.",
        examples: ["APPLE INC"],
      }),
    ),
    "stops-trading-at": Schema.optionalKey(
      Schema.String.annotate({ description: "", format: "date-time" }),
    ),
    "streamer-symbol": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Symbol used to subscribe to market data on the DXLink streamer.",
        examples: ["AAPL"],
      }),
    ),
    symbol: Schema.optionalKey(
      Schema.String.annotate({
        description: "The equity ticker symbol (e.g. `AAPL`).",
        examples: ["AAPL"],
      }),
    ),
    "underlying-product-type": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "option-tick-sizes": Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            symbol: Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            threshold: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Decimal value serialized as a JSON string (e.g. "150.25").',
                format: "decimal",
              }),
            ),
            value: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Decimal value serialized as a JSON string (e.g. "150.25").',
                format: "decimal",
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
      ).annotate({
        description: "Tick sizes for options on the equity.",
        examples: [[{ value: "0.01", threshold: "3.0" }, { value: "0.05" }]],
      }),
    ),
    "tick-sizes": Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            symbol: Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            threshold: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Decimal value serialized as a JSON string (e.g. "150.25").',
                format: "decimal",
              }),
            ),
            value: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Decimal value serialized as a JSON string (e.g. "150.25").',
                format: "decimal",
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
      ).annotate({
        description:
          "Tick sizes for the equity. Each entry gives a tick `value` and, when the tick applies only below a price level, a `threshold`.",
        examples: [[{ value: "0.0001", threshold: "1.0" }, { value: "0.01" }]],
      }),
    ),
    id: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Unique numeric identifier of the equity instrument.",
        examples: [726],
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    cusip: Schema.optionalKey(
      Schema.String.annotate({
        description: "CUSIP identifier of the equity.",
        examples: ["037833100"],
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
    "An equity instrument (common stock, ETF, or index) identified by its ticker symbol.",
  identifier: "Equity",
});

export type EquityOption = {
  readonly active?: boolean;
  readonly "days-to-expiration"?: number;
  readonly "exercise-style"?: string;
  readonly "expiration-date"?: string;
  readonly "expiration-type"?: string;
  readonly "expires-at"?: string;
  readonly "halted-at"?: string;
  readonly "instrument-type"?: string;
  readonly "is-closing-only"?: boolean;
  readonly "listed-market"?: string;
  readonly "market-time-instrument-collection"?: string;
  readonly "old-security-number"?: string;
  readonly "option-chain-type"?: string;
  readonly "option-type"?: string;
  readonly "root-symbol"?: string;
  readonly "settlement-type"?: string;
  readonly "shares-per-contract"?: number;
  readonly "stops-trading-at"?: string;
  readonly "streamer-symbol"?: string;
  readonly "strike-price"?: string;
  readonly symbol?: string;
  readonly "underlying-symbol"?: string;
} & { readonly [x: string]: Schema.Json };

export const EquityOption = Schema.StructWithRest(
  Schema.Struct({
    active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the option is currently available for trading with the broker.",
        examples: [true],
      }),
    ),
    "days-to-expiration": Schema.optionalKey(
      Schema.Number.annotate({
        description: "Number of days remaining until the option expires.",
        examples: [1],
        format: "int32",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    "exercise-style": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Exercise style of the option, e.g. `American` or `European`.",
        examples: ["American"],
      }),
    ),
    "expiration-date": Schema.optionalKey(
      Schema.String.annotate({
        description: "Calendar date on which the option expires (ISO-8601).",
        examples: ["2023-07-31"],
        format: "date",
      }),
    ),
    "expiration-type": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Expiration classification, e.g. `Regular`, `Weekly`, or `Quarterly`.",
        examples: ["Weekly"],
      }),
    ),
    "expires-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "Exact timestamp at which the option expires (ISO-8601).",
        examples: ["2023-07-31T20:15:00.000+00:00"],
        format: "date-time",
      }),
    ),
    "halted-at": Schema.optionalKey(
      Schema.String.annotate({ description: "", format: "date-time" }),
    ),
    "instrument-type": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Instrument type discriminator; always `Equity Option` for this model.",
        examples: ["Equity Option"],
      }),
    ),
    "is-closing-only": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the option is restricted to closing transactions only.",
        examples: [false],
      }),
    ),
    "listed-market": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "market-time-instrument-collection": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "old-security-number": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "option-chain-type": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Type of option chain the contract belongs to, e.g. `Standard`.",
        examples: ["Standard"],
      }),
    ),
    "option-type": Schema.optionalKey(
      Schema.String.annotate({
        description: "Whether the option is a call (`C`) or a put (`P`).",
        examples: ["C"],
      }),
    ),
    "root-symbol": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Root symbol of the option, typically the underlying ticker.",
        examples: ["SPY"],
      }),
    ),
    "settlement-type": Schema.optionalKey(
      Schema.String.annotate({
        description: "Settlement type, e.g. `PM` or `AM`.",
        examples: ["PM"],
      }),
    ),
    "shares-per-contract": Schema.optionalKey(
      Schema.Number.annotate({
        description: "Number of underlying shares deliverable per contract.",
        examples: [100],
        format: "int32",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    "stops-trading-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "Timestamp at which the option stops trading (ISO-8601).",
        examples: ["2023-07-31T20:15:00.000+00:00"],
        format: "date-time",
      }),
    ),
    "streamer-symbol": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Symbol used to subscribe to market data on the DXLink streamer.",
        examples: [".SPY230731C393"],
      }),
    ),
    "strike-price": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Strike price of the option. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["393.0"],
        format: "decimal",
      }),
    ),
    symbol: Schema.optionalKey(
      Schema.String.annotate({
        description: "The equity option symbol in OCC format.",
        examples: ["SPY   230731C00393000"],
      }),
    ),
    "underlying-symbol": Schema.optionalKey(
      Schema.String.annotate({
        description: "Ticker symbol of the underlying equity.",
        examples: ["SPY"],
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
    "An equity option contract identified by its OCC symbol (e.g. `SPY   230731C00393000`).",
  identifier: "EquityOption",
});

export type FutureProduct = {
  readonly "active-months"?: globalThis.ReadonlyArray<string>;
  readonly "back-month-first-calendar-symbol"?: boolean;
  readonly "base-tick"?: number;
  readonly "cash-settled"?: boolean;
  readonly code?: string;
  readonly "contract-limit"?: number;
  readonly description?: string;
  readonly "display-factor"?: string;
  readonly exchange?: string;
  readonly "first-notice"?: boolean;
  readonly "listed-months"?: globalThis.ReadonlyArray<string>;
  readonly "market-sector"?: string;
  readonly "notional-multiplier"?: string;
  readonly "price-format"?: string;
  readonly "product-subtype"?: string;
  readonly "product-type"?: string;
  readonly "security-group"?: string;
  readonly "small-notional"?: boolean;
  readonly "streamer-exchange-code"?: string;
  readonly "sub-tick"?: number;
  readonly supported?: boolean;
  readonly "root-symbol"?: string;
  readonly "tick-size"?: string;
  readonly "true-underlying-code"?: string;
  readonly "underlying-description"?: string;
  readonly "underlying-identifier"?: string;
  readonly "clearing-code"?: string;
  readonly "clearing-exchange-code"?: string;
  readonly "clearport-code"?: string;
  readonly "legacy-code"?: string;
  readonly "legacy-exchange-code"?: string;
  readonly "option-products"?: globalThis.ReadonlyArray<FutureOptionProduct>;
  readonly roll?: {
    readonly name?: string;
    readonly "active-count"?: number;
    readonly "cash-settled"?: boolean;
    readonly "business-days-offset"?: number;
    readonly "first-notice"?: boolean;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const FutureProduct = Schema.StructWithRest(
  Schema.Struct({
    "active-months": Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: "Month codes with currently active contracts.",
        examples: [["H", "M", "U", "Z"]],
      }),
    ),
    "back-month-first-calendar-symbol": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the back month is the first calendar symbol for spreads.",
        examples: [true],
      }),
    ),
    "base-tick": Schema.optionalKey(
      Schema.Number.annotate({ description: "", format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    "cash-settled": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether contracts of this product settle in cash.",
        examples: [true],
      }),
    ),
    code: Schema.optionalKey(
      Schema.String.annotate({
        description: "Product code (e.g. `ES`).",
        examples: ["ES"],
      }),
    ),
    "contract-limit": Schema.optionalKey(
      Schema.Number.annotate({ description: "", format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "Human-readable description of the product.",
        examples: ["E Mini S&P"],
      }),
    ),
    "display-factor": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Factor applied to convert raw prices to display prices. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.01"],
        format: "decimal",
      }),
    ),
    exchange: Schema.optionalKey(
      Schema.String.annotate({
        description: "Exchange on which the product trades.",
        examples: ["CME"],
      }),
    ),
    "first-notice": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the product observes a first-notice date.",
        examples: [false],
      }),
    ),
    "listed-months": Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "Month codes for which contracts of this product are listed.",
        examples: [["H", "M", "U", "Z"]],
      }),
    ),
    "market-sector": Schema.optionalKey(
      Schema.String.annotate({
        description: "Market sector classification.",
        examples: ["Equity Index"],
      }),
    ),
    "notional-multiplier": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Multiplier used to compute notional value from price. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["50.0"],
        format: "decimal",
      }),
    ),
    "price-format": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "product-subtype": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "product-type": Schema.optionalKey(
      Schema.String.annotate({
        description: "Product type, e.g. `Financial` or `Physical`.",
        examples: ["Financial"],
      }),
    ),
    "security-group": Schema.optionalKey(
      Schema.String.annotate({
        description: "Security group identifier.",
        examples: ["ES"],
      }),
    ),
    "small-notional": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether this is a small-notional (micro) product.",
        examples: [false],
      }),
    ),
    "streamer-exchange-code": Schema.optionalKey(
      Schema.String.annotate({
        description: "Exchange code used by the DXLink streamer.",
        examples: ["XCME"],
      }),
    ),
    "sub-tick": Schema.optionalKey(
      Schema.Number.annotate({ description: "", format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    supported: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the product is supported by tastytrade.",
        examples: [true],
      }),
    ),
    "root-symbol": Schema.optionalKey(
      Schema.String.annotate({
        description: "Root symbol of the product (e.g. `/ES`).",
        examples: ["/ES"],
      }),
    ),
    "tick-size": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Minimum price increment for contracts of this product. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.25"],
        format: "decimal",
      }),
    ),
    "true-underlying-code": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "underlying-description": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "underlying-identifier": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "clearing-code": Schema.optionalKey(
      Schema.String.annotate({
        description: "Clearing code of the product.",
        examples: ["ES"],
      }),
    ),
    "clearing-exchange-code": Schema.optionalKey(
      Schema.String.annotate({
        description: "Clearing exchange code of the product.",
        examples: ["16"],
      }),
    ),
    "clearport-code": Schema.optionalKey(
      Schema.String.annotate({
        description: "ClearPort code of the product.",
        examples: ["ES"],
      }),
    ),
    "legacy-code": Schema.optionalKey(
      Schema.String.annotate({
        description: "Legacy code of the product.",
        examples: ["ES"],
      }),
    ),
    "legacy-exchange-code": Schema.optionalKey(
      Schema.String.annotate({
        description: "Legacy exchange code of the product.",
        examples: ["CME"],
      }),
    ),
    "option-products": Schema.optionalKey(
      Schema.Array(
        Schema.suspend(
          (): Schema.Codec<FutureOptionProduct> => FutureOptionProduct,
        ),
      ).annotate({
        description:
          "Future option products associated with this product. Missing or empty when tastytrade does not offer options for the product.",
      }),
    ),
    roll: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ examples: ["equity_index"] }),
          ),
          "active-count": Schema.optionalKey(
            Schema.Number.annotate({ examples: [3] }).check(
              Schema.isInt().annotate({ expected: "an integer" }),
            ),
          ),
          "cash-settled": Schema.optionalKey(
            Schema.Boolean.annotate({ examples: [true] }),
          ),
          "business-days-offset": Schema.optionalKey(
            Schema.Number.annotate({ examples: [4] }).check(
              Schema.isInt().annotate({ expected: "an integer" }),
            ),
          ),
          "first-notice": Schema.optionalKey(
            Schema.Boolean.annotate({ examples: [false] }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ description: "Contract roll attributes for the product." }),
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
    "Metadata describing a futures product. A future product is not tradeable; it describes attributes such as the contract code, listed months, and tick size.",
  identifier: "FutureProduct",
});

export type FutureOptionProduct = {
  readonly "cash-settled"?: boolean;
  readonly code?: string;
  readonly "display-factor"?: string;
  readonly exchange?: string;
  readonly "expiration-type"?: string;
  readonly "is-am-settled"?: boolean;
  readonly "itm-rule"?: string;
  readonly "market-sector"?: string;
  readonly "product-subtype"?: string;
  readonly "product-type"?: string;
  readonly "root-symbol"?: string;
  readonly "settlement-delay-days"?: number;
  readonly supported?: boolean;
  readonly "legacy-code"?: string;
  readonly "clearport-code"?: string;
  readonly "clearing-code"?: string;
  readonly "clearing-exchange-code"?: string;
  readonly "clearing-price-multiplier"?: string;
  readonly "is-rollover"?: boolean;
  readonly "future-product"?: FutureProduct;
} & { readonly [x: string]: Schema.Json };

export const FutureOptionProduct = Schema.StructWithRest(
  Schema.Struct({
    "cash-settled": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether options on this product settle in cash rather than physical delivery.",
        examples: [false],
      }),
    ),
    code: Schema.optionalKey(
      Schema.String.annotate({
        description: "Product code.",
        examples: ["EW1"],
      }),
    ),
    "display-factor": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Factor applied to convert raw prices to display prices. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.01"],
        format: "decimal",
      }),
    ),
    exchange: Schema.optionalKey(
      Schema.String.annotate({
        description: "Exchange on which the product trades.",
        examples: ["CME"],
      }),
    ),
    "expiration-type": Schema.optionalKey(
      Schema.String.annotate({
        description: "Expiration cadence, e.g. `Weekly` or `Monthly`.",
        examples: ["Weekly"],
      }),
    ),
    "is-am-settled": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the product settles in the morning (AM settlement).",
        examples: [false],
      }),
    ),
    "itm-rule": Schema.optionalKey(Schema.String.annotate({ description: "" })),
    "market-sector": Schema.optionalKey(
      Schema.String.annotate({
        description: "Market sector classification.",
        examples: ["Equity Index"],
      }),
    ),
    "product-subtype": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "product-type": Schema.optionalKey(
      Schema.String.annotate({
        description: "Product type, e.g. `Physical` or `Financial`.",
        examples: ["Physical"],
      }),
    ),
    "root-symbol": Schema.optionalKey(
      Schema.String.annotate({
        description: "Root (contract) symbol of the future option product.",
        examples: ["EW1"],
      }),
    ),
    "settlement-delay-days": Schema.optionalKey(
      Schema.Number.annotate({
        description: "Number of days between expiration and settlement.",
        examples: [0],
        format: "int32",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    supported: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the product is supported by tastytrade.",
        examples: [true],
      }),
    ),
    "legacy-code": Schema.optionalKey(
      Schema.String.annotate({
        description: "Legacy code of the option product.",
        examples: ["EW1"],
      }),
    ),
    "clearport-code": Schema.optionalKey(
      Schema.String.annotate({
        description: "ClearPort code of the option product.",
        examples: ["EW1"],
      }),
    ),
    "clearing-code": Schema.optionalKey(
      Schema.String.annotate({
        description: "Clearing code of the option product.",
        examples: ["W1"],
      }),
    ),
    "clearing-exchange-code": Schema.optionalKey(
      Schema.String.annotate({
        description: "Clearing exchange code of the option product.",
        examples: ["9C"],
      }),
    ),
    "clearing-price-multiplier": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Multiplier applied to clearing prices. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["1.0"],
        format: "decimal",
      }),
    ),
    "is-rollover": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the option product is a rollover product.",
        examples: [false],
      }),
    ),
    "future-product": Schema.optionalKey(
      Schema.suspend((): Schema.Codec<FutureProduct> => FutureProduct).annotate(
        {
          description:
            "The parent future product this option product belongs to. Always present.",
        },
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
    "Metadata describing a future option product. A future option product is not tradeable; it describes the option contract code and expiration characteristics.",
  identifier: "FutureOptionProduct",
});

export type Future = {
  readonly active?: boolean;
  readonly "active-month"?: boolean;
  readonly "back-month-first-calendar-symbol"?: boolean;
  readonly "closing-only-date"?: string;
  readonly "contract-size"?: string;
  readonly "display-factor"?: string;
  readonly exchange?: string;
  readonly "exchange-data"?: { readonly [x: string]: Schema.Json };
  readonly "expiration-date"?: string;
  readonly "expires-at"?: string;
  readonly "first-notice-date"?: string;
  readonly "product-group"?: string;
  readonly "is-closing-only"?: boolean;
  readonly "is-fraud-risk"?: boolean;
  readonly "last-trade-date"?: string;
  readonly "main-fraction"?: string;
  readonly "next-active-month"?: boolean;
  readonly "notional-multiplier"?: string;
  readonly "product-code"?: string;
  readonly "roll-target-symbol"?: string;
  readonly "security-id"?: string;
  readonly "stops-trading-at"?: string;
  readonly "streamer-exchange-code"?: string;
  readonly "streamer-symbol"?: string;
  readonly "sub-fraction"?: string;
  readonly symbol?: string;
  readonly "tick-size"?: string;
  readonly "is-tradeable"?: boolean;
  readonly "true-underlying-symbol"?: string;
  readonly "future-etf-equivalent"?: {
    readonly "share-quantity"?: number;
    readonly symbol?: string;
  } & { readonly [x: string]: Schema.Json };
  readonly "future-product"?: {
    readonly "active-months"?: string;
    readonly "back-month-first-calendar-symbol"?: boolean;
    readonly "base-tick"?: number;
    readonly "cash-settled"?: boolean;
    readonly code?: string;
    readonly "contract-limit"?: number;
    readonly description?: string;
    readonly "display-factor"?: string;
    readonly exchange?: string;
    readonly "first-notice"?: boolean;
    readonly "listed-months"?: string;
    readonly "market-sector"?: string;
    readonly "notional-multiplier"?: string;
    readonly "price-format"?: string;
    readonly "product-subtype"?: string;
    readonly "product-type"?: string;
    readonly "security-group"?: string;
    readonly "small-notional"?: boolean;
    readonly "streamer-exchange-code"?: string;
    readonly "sub-tick"?: number;
    readonly supported?: boolean;
    readonly "root-symbol"?: string;
    readonly "tick-size"?: string;
    readonly "true-underlying-code"?: string;
    readonly "underlying-description"?: string;
    readonly "underlying-identifier"?: string;
  } & { readonly [x: string]: Schema.Json };
  readonly "option-tick-sizes"?: globalThis.ReadonlyArray<
    {
      readonly symbol?: string;
      readonly threshold?: string;
      readonly value?: string;
    } & { readonly [x: string]: Schema.Json }
  >;
  readonly "spread-tick-sizes"?: globalThis.ReadonlyArray<
    {
      readonly symbol?: string;
      readonly threshold?: string;
      readonly value?: string;
    } & { readonly [x: string]: Schema.Json }
  >;
  readonly "tick-sizes"?: globalThis.ReadonlyArray<
    {
      readonly symbol?: string;
      readonly threshold?: string;
      readonly value?: string;
    } & { readonly [x: string]: Schema.Json }
  >;
} & { readonly [x: string]: Schema.Json };

export const Future = Schema.StructWithRest(
  Schema.Struct({
    active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the contract is currently active.",
        examples: [true],
      }),
    ),
    "active-month": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether this contract is in the currently active (front) month.",
        examples: [true],
      }),
    ),
    "back-month-first-calendar-symbol": Schema.optionalKey(
      Schema.Boolean.annotate({ description: "" }),
    ),
    "closing-only-date": Schema.optionalKey(
      Schema.String.annotate({ description: "", format: "date" }),
    ),
    "contract-size": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Size of the contract in underlying units. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["50.0"],
        format: "decimal",
      }),
    ),
    "display-factor": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Factor applied to convert raw prices to display prices. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.01"],
        format: "decimal",
      }),
    ),
    exchange: Schema.optionalKey(
      Schema.String.annotate({
        description: "Exchange on which the future trades.",
        examples: ["CME"],
      }),
    ),
    "exchange-data": Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({ description: "" }),
    ),
    "expiration-date": Schema.optionalKey(
      Schema.String.annotate({
        description: "Calendar date on which the contract expires (ISO-8601).",
        examples: ["2023-09-15"],
        format: "date",
      }),
    ),
    "expires-at": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Exact timestamp at which the contract expires (ISO-8601).",
        examples: ["2023-09-15T13:30:00.000+00:00"],
        format: "date-time",
      }),
    ),
    "first-notice-date": Schema.optionalKey(
      Schema.String.annotate({ description: "", format: "date" }),
    ),
    "product-group": Schema.optionalKey(
      Schema.String.annotate({
        description: "Internal grouping identifier for the product.",
        examples: ["CME_ES"],
      }),
    ),
    "is-closing-only": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the contract is restricted to closing transactions only.",
        examples: [false],
      }),
    ),
    "is-fraud-risk": Schema.optionalKey(
      Schema.Boolean.annotate({ description: "" }),
    ),
    "last-trade-date": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Last date on which the contract may be traded (ISO-8601).",
        examples: ["2023-09-15"],
        format: "date",
      }),
    ),
    "main-fraction": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "next-active-month": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether this contract is the next active month.",
        examples: [false],
      }),
    ),
    "notional-multiplier": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Multiplier used to compute notional value from price. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["50.0"],
        format: "decimal",
      }),
    ),
    "product-code": Schema.optionalKey(
      Schema.String.annotate({
        description: "Product code of the future (e.g. `ES`).",
        examples: ["ES"],
      }),
    ),
    "roll-target-symbol": Schema.optionalKey(
      Schema.String.annotate({
        description: "Symbol of the contract this one rolls into.",
        examples: ["/ESZ3"],
      }),
    ),
    "security-id": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "stops-trading-at": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Timestamp at which the contract stops trading (ISO-8601).",
        examples: ["2023-09-15T13:30:00.000+00:00"],
        format: "date-time",
      }),
    ),
    "streamer-exchange-code": Schema.optionalKey(
      Schema.String.annotate({
        description: "Exchange code used by the DXLink streamer.",
        examples: ["XCME"],
      }),
    ),
    "streamer-symbol": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Symbol used to subscribe to market data on the DXLink streamer.",
        examples: ["/ESU23:XCME"],
      }),
    ),
    "sub-fraction": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    symbol: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The future contract symbol, beginning with a forward slash (e.g. `/ESU3`).",
        examples: ["/ESU3"],
      }),
    ),
    "tick-size": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Minimum price increment for the contract. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.25"],
        format: "decimal",
      }),
    ),
    "is-tradeable": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the contract is currently tradeable.",
        examples: [true],
      }),
    ),
    "true-underlying-symbol": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "future-etf-equivalent": Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          "share-quantity": Schema.optionalKey(
            Schema.Number.annotate({ description: "", format: "int32" }).check(
              Schema.isInt().annotate({ expected: "an integer" }),
            ),
          ),
          symbol: Schema.optionalKey(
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
    "future-product": Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          "active-months": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "back-month-first-calendar-symbol": Schema.optionalKey(
            Schema.Boolean.annotate({ description: "" }),
          ),
          "base-tick": Schema.optionalKey(
            Schema.Number.annotate({ description: "", format: "int32" }).check(
              Schema.isInt().annotate({ expected: "an integer" }),
            ),
          ),
          "cash-settled": Schema.optionalKey(
            Schema.Boolean.annotate({ description: "" }),
          ),
          code: Schema.optionalKey(Schema.String.annotate({ description: "" })),
          "contract-limit": Schema.optionalKey(
            Schema.Number.annotate({ description: "", format: "int32" }).check(
              Schema.isInt().annotate({ expected: "an integer" }),
            ),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "display-factor": Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Decimal value serialized as a JSON string (e.g. "150.25").',
              format: "decimal",
            }),
          ),
          exchange: Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "first-notice": Schema.optionalKey(
            Schema.Boolean.annotate({ description: "" }),
          ),
          "listed-months": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "market-sector": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "notional-multiplier": Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Decimal value serialized as a JSON string (e.g. "150.25").',
              format: "decimal",
            }),
          ),
          "price-format": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "product-subtype": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "product-type": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "security-group": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "small-notional": Schema.optionalKey(
            Schema.Boolean.annotate({ description: "" }),
          ),
          "streamer-exchange-code": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "sub-tick": Schema.optionalKey(
            Schema.Number.annotate({ description: "", format: "int32" }).check(
              Schema.isInt().annotate({ expected: "an integer" }),
            ),
          ),
          supported: Schema.optionalKey(
            Schema.Boolean.annotate({ description: "" }),
          ),
          "root-symbol": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "tick-size": Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Decimal value serialized as a JSON string (e.g. "150.25").',
              format: "decimal",
            }),
          ),
          "true-underlying-code": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "underlying-description": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "underlying-identifier": Schema.optionalKey(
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
    "option-tick-sizes": Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            symbol: Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            threshold: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Decimal value serialized as a JSON string (e.g. "150.25").',
                format: "decimal",
              }),
            ),
            value: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Decimal value serialized as a JSON string (e.g. "150.25").',
                format: "decimal",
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
      ).annotate({
        description: "Tick sizes for options on the contract.",
        examples: [[{ value: "0.05", threshold: "5.0" }, { value: "0.25" }]],
      }),
    ),
    "spread-tick-sizes": Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            symbol: Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            threshold: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Decimal value serialized as a JSON string (e.g. "150.25").',
                format: "decimal",
              }),
            ),
            value: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Decimal value serialized as a JSON string (e.g. "150.25").',
                format: "decimal",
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
      ).annotate({
        description:
          "Tick sizes for spreads on the contract; entries may be scoped to a `symbol`.",
        examples: [
          [
            { value: "0.05", symbol: "/ESH4" },
            { value: "0.05", symbol: "/ESZ3" },
          ],
        ],
      }),
    ),
    "tick-sizes": Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            symbol: Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            threshold: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Decimal value serialized as a JSON string (e.g. "150.25").',
                format: "decimal",
              }),
            ),
            value: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Decimal value serialized as a JSON string (e.g. "150.25").',
                format: "decimal",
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
      ).annotate({
        description: "Tick sizes for the contract.",
        examples: [[{ value: "0.25" }]],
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
    "An outright futures contract (e.g. `/ESU3`). Includes the associated product metadata nested under `future-product`.",
  identifier: "Future",
});

export type QuantityDecimalPrecision = {
  readonly "instrument-type"?: string;
  readonly "minimum-increment-precision"?: number;
  readonly symbol?: string;
  readonly value?: number;
} & { readonly [x: string]: Schema.Json };

export const QuantityDecimalPrecision = Schema.StructWithRest(
  Schema.Struct({
    "instrument-type": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The instrument type the precision applies to, e.g. `Cryptocurrency` or `Equity`.",
        examples: ["Cryptocurrency"],
      }),
    ),
    "minimum-increment-precision": Schema.optionalKey(
      Schema.Number.annotate({
        description: "Decimal precision of the minimum tradeable increment.",
        examples: [8],
        format: "int32",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    symbol: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Specific symbol the precision applies to, when scoped to a single instrument.",
        examples: ["BTC/USD"],
      }),
    ),
    value: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Number of decimal places allowed in a quantity. A value of 0 means whole numbers only.",
        examples: [8],
        format: "int32",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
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
    "Defines the decimal precision allowed for an instrument type or symbol's quantity. Mostly relevant for cryptocurrencies and fractional-eligible equities.",
  identifier: "QuantityDecimalPrecision",
});

export type SearchableInstrumentDeserializer = {
  readonly category?: string;
  readonly description?: string;
  readonly "event-product-external-id"?: string;
  readonly exchange?: string;
  readonly "expiration-value"?: string;
  readonly "external-id"?: string;
  readonly "has-options"?: boolean;
  readonly "instrument-sub-type"?: string;
  readonly "instrument-type"?: string;
  readonly "stops-trading-at"?: string;
  readonly "strike-types"?: string;
  readonly "sub-category"?: string;
  readonly symbol?: string;
  readonly "underlying-product"?: string;
  readonly "underlying-product-type"?: string;
  readonly "underlying-streamer-symbol"?: string;
} & { readonly [x: string]: Schema.Json };

export const SearchableInstrumentDeserializer = Schema.StructWithRest(
  Schema.Struct({
    category: Schema.optionalKey(Schema.String.annotate({ description: "" })),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "event-product-external-id": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    exchange: Schema.optionalKey(Schema.String.annotate({ description: "" })),
    "expiration-value": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "external-id": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "has-options": Schema.optionalKey(
      Schema.Boolean.annotate({ description: "" }),
    ),
    "instrument-sub-type": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "instrument-type": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "stops-trading-at": Schema.optionalKey(
      Schema.String.annotate({ description: "", format: "date-time" }),
    ),
    "strike-types": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "sub-category": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    symbol: Schema.optionalKey(Schema.String.annotate({ description: "" })),
    "underlying-product": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "underlying-product-type": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "underlying-streamer-symbol": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "SearchableInstrumentDeserializer model",
  identifier: "SearchableInstrumentDeserializer",
});

export type Warrant = {
  readonly active?: boolean;
  readonly cusip?: string;
  readonly description?: string;
  readonly "instrument-type"?: string;
  readonly "is-closing-only"?: boolean;
  readonly "listed-market"?: string;
  readonly symbol?: string;
} & { readonly [x: string]: Schema.Json };

export const Warrant = Schema.StructWithRest(
  Schema.Struct({
    active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the warrant is currently active.",
        examples: [true],
      }),
    ),
    cusip: Schema.optionalKey(
      Schema.String.annotate({
        description: "CUSIP identifier for the warrant.",
        examples: ["021304206"],
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "Full human-readable description of the warrant.",
        examples: ["AlphaTime Acquisition Corp - Warrant"],
      }),
    ),
    "instrument-type": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Instrument type discriminator; always `Warrant` for this model.",
        examples: ["Warrant"],
      }),
    ),
    "is-closing-only": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the warrant is restricted to closing transactions only.",
        examples: [false],
      }),
    ),
    "listed-market": Schema.optionalKey(
      Schema.String.annotate({
        description: "Market identifier code (MIC) of the listing exchange.",
        examples: ["XNAS"],
      }),
    ),
    symbol: Schema.optionalKey(
      Schema.String.annotate({
        description: "The warrant ticker symbol.",
        examples: ["ATMCW"],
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
    "A warrant instrument identified by its ticker symbol (e.g. `ATMCW`).",
  identifier: "Warrant",
});

export type CompactOptionChainSerializer = {
  readonly "underlying-symbol"?: string;
  readonly "root-symbol"?: string;
  readonly "option-chain-type"?: string;
  readonly "settlement-type"?: string;
  readonly "shares-per-contract"?: number;
  readonly "expiration-type"?: string;
  readonly deliverables?: globalThis.ReadonlyArray<
    {
      readonly id?: number;
      readonly amount?: string;
      readonly "deliverable-type"?: string;
      readonly description?: string;
      readonly "instrument-type"?: string;
      readonly percent?: string;
      readonly "root-symbol"?: string;
      readonly symbol?: string;
    } & { readonly [x: string]: Schema.Json }
  >;
  readonly symbols?: globalThis.ReadonlyArray<string>;
  readonly "streamer-symbols"?: globalThis.ReadonlyArray<string>;
} & { readonly [x: string]: Schema.Json };

export const CompactOptionChainSerializer = Schema.StructWithRest(
  Schema.Struct({
    "underlying-symbol": Schema.optionalKey(
      Schema.String.annotate({
        description: "Ticker symbol of the underlying equity.",
        examples: ["SPY"],
      }),
    ),
    "root-symbol": Schema.optionalKey(
      Schema.String.annotate({
        description: "Root symbol of the option chain.",
        examples: ["SPY"],
      }),
    ),
    "option-chain-type": Schema.optionalKey(
      Schema.String.annotate({
        description: "Type of option chain, e.g. `Standard`.",
        examples: ["Standard"],
      }),
    ),
    "settlement-type": Schema.optionalKey(
      Schema.String.annotate({
        description: "Settlement type, e.g. `PM`.",
        examples: ["PM"],
      }),
    ),
    "shares-per-contract": Schema.optionalKey(
      Schema.Number.annotate({
        description: "Number of underlying shares deliverable per contract.",
        examples: [100],
        format: "int32",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    "expiration-type": Schema.optionalKey(
      Schema.String.annotate({
        description: "Expiration classification, e.g. `Weekly`.",
        examples: ["Weekly"],
      }),
    ),
    deliverables: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.Number.annotate({
                description: "",
                format: "int32",
              }).check(Schema.isInt().annotate({ expected: "an integer" })),
            ),
            amount: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Decimal value serialized as a JSON string (e.g. "150.25").',
                format: "decimal",
              }),
            ),
            "deliverable-type": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "instrument-type": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            percent: Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "root-symbol": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            symbol: Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ),
      ).annotate({
        description: "Deliverables for the option chain.",
        examples: [
          [
            {
              id: 114830,
              "root-symbol": "SPY",
              "deliverable-type": "Shares",
              description: "100 shares of SPY",
              amount: "100.0",
              symbol: "SPY",
              "instrument-type": "Equity",
              percent: "100",
            },
          ],
        ],
      }),
    ),
    symbols: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "All option symbols (OCC format) across every expiration and strike, concatenated into a single array.",
        examples: [
          [
            "SPY   230731C00370000",
            "SPY   230731P00370000",
            "SPY   230731C00380000",
            "SPY   230731P00380000",
          ],
        ],
      }),
    ),
    "streamer-symbols": Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "Streamer symbols corresponding to each option symbol, concatenated into a single array.",
        examples: [[".SPY230706C370", ".SPY230706P370"]],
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
    "Compact representation of an equity option chain that concatenates all strike symbols across expirations into a single array to minimize content size.",
  identifier: "CompactOptionChainSerializer",
});

export type CompactOptionChainList = {
  readonly items: globalThis.ReadonlyArray<CompactOptionChainSerializer>;
} & { readonly [x: string]: Schema.Json };

export const CompactOptionChainList = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.Array(CompactOptionChainSerializer).annotate({
      description: "Compact option chain objects for the underlying symbol.",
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
    "Container for the compact equity option chain. The chain objects are returned in an `items` array.",
  identifier: "CompactOptionChainList",
});

export type NestedOptionChainSerializer = {
  readonly "underlying-symbol"?: string;
  readonly "root-symbol"?: string;
  readonly "option-chain-type"?: string;
  readonly "shares-per-contract"?: number;
  readonly "tick-sizes"?: globalThis.ReadonlyArray<
    {
      readonly symbol?: string;
      readonly threshold?: string;
      readonly value?: string;
    } & { readonly [x: string]: Schema.Json }
  >;
  readonly deliverables?: globalThis.ReadonlyArray<
    {
      readonly id?: number;
      readonly amount?: string;
      readonly "deliverable-type"?: string;
      readonly description?: string;
      readonly "instrument-type"?: string;
      readonly percent?: string;
      readonly "root-symbol"?: string;
      readonly symbol?: string;
    } & { readonly [x: string]: Schema.Json }
  >;
  readonly expirations?: globalThis.ReadonlyArray<
    {
      readonly "expiration-type"?: string;
      readonly "expiration-date"?: string;
      readonly "days-to-expiration"?: number;
      readonly "settlement-type"?: string;
      readonly strikes?: globalThis.ReadonlyArray<
        {
          readonly "strike-price"?: string;
          readonly call?: string;
          readonly "call-streamer-symbol"?: string;
          readonly put?: string;
          readonly "put-streamer-symbol"?: string;
        } & { readonly [x: string]: Schema.Json }
      >;
    } & { readonly [x: string]: Schema.Json }
  >;
} & { readonly [x: string]: Schema.Json };

export const NestedOptionChainSerializer = Schema.StructWithRest(
  Schema.Struct({
    "underlying-symbol": Schema.optionalKey(
      Schema.String.annotate({
        description: "Ticker symbol of the underlying equity.",
        examples: ["SPY"],
      }),
    ),
    "root-symbol": Schema.optionalKey(
      Schema.String.annotate({
        description: "Root symbol of the option chain.",
        examples: ["SPY"],
      }),
    ),
    "option-chain-type": Schema.optionalKey(
      Schema.String.annotate({
        description: "Type of option chain, e.g. `Standard`.",
        examples: ["Standard"],
      }),
    ),
    "shares-per-contract": Schema.optionalKey(
      Schema.Number.annotate({
        description: "Number of underlying shares deliverable per contract.",
        examples: [100],
        format: "int32",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    "tick-sizes": Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            symbol: Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            threshold: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Decimal value serialized as a JSON string (e.g. "150.25").',
                format: "decimal",
              }),
            ),
            value: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Decimal value serialized as a JSON string (e.g. "150.25").',
                format: "decimal",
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
      ).annotate({ description: "Tick sizes for the option chain." }),
    ),
    deliverables: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.Number.annotate({
                description: "",
                format: "int32",
              }).check(Schema.isInt().annotate({ expected: "an integer" })),
            ),
            amount: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Decimal value serialized as a JSON string (e.g. "150.25").',
                format: "decimal",
              }),
            ),
            "deliverable-type": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "instrument-type": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            percent: Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "root-symbol": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            symbol: Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ),
      ).annotate({ description: "Deliverables for the option chain." }),
    ),
    expirations: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            "expiration-type": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "expiration-date": Schema.optionalKey(
              Schema.String.annotate({ description: "", format: "date" }),
            ),
            "days-to-expiration": Schema.optionalKey(
              Schema.Number.annotate({
                description: "",
                format: "int32",
              }).check(Schema.isInt().annotate({ expected: "an integer" })),
            ),
            "settlement-type": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            strikes: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    "strike-price": Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Decimal value serialized as a JSON string (e.g. "150.25").',
                        format: "decimal",
                      }),
                    ),
                    call: Schema.optionalKey(
                      Schema.String.annotate({ description: "" }),
                    ),
                    "call-streamer-symbol": Schema.optionalKey(
                      Schema.String.annotate({ description: "" }),
                    ),
                    put: Schema.optionalKey(
                      Schema.String.annotate({ description: "" }),
                    ),
                    "put-streamer-symbol": Schema.optionalKey(
                      Schema.String.annotate({ description: "" }),
                    ),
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
                  "Strikes for the expiration. Each strike provides its call and put symbols.",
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
      ).annotate({
        description: "Expirations in the chain, each grouping its strikes.",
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
    "Nested representation of an equity option chain, grouping expirations and strikes together. Each strike provides its call and put symbols.",
  identifier: "NestedOptionChainSerializer",
});

export type NestedOptionChainList = {
  readonly items: globalThis.ReadonlyArray<NestedOptionChainSerializer>;
} & { readonly [x: string]: Schema.Json };

export const NestedOptionChainList = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.Array(NestedOptionChainSerializer).annotate({
      description: "Nested option chain objects for the underlying symbol.",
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
    "Container for the nested equity option chain. The chain objects are returned in an `items` array.",
  identifier: "NestedOptionChainList",
});

export type GetFuturesOptionChainsSymbolPathParams = {
  readonly symbol: string;
};

export const GetFuturesOptionChainsSymbolPathParams = Schema.Struct({
  symbol: Schema.String,
});

export type GetFuturesOptionChainsSymbol200 = {
  readonly data: { readonly items: globalThis.ReadonlyArray<FutureOption> } & {
    readonly [x: string]: Schema.Json;
  };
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

export const GetFuturesOptionChainsSymbol200 = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(
      Schema.Struct({ items: Schema.Array(FutureOption) }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
    context: Schema.String.annotate({
      examples: ["/futures-option-chains/{symbol}"],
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

export type GetFuturesOptionChainsSymbol401 = {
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

export const GetFuturesOptionChainsSymbol401 = Schema.StructWithRest(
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

export type GetFuturesOptionChainsSymbol404 = {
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

export const GetFuturesOptionChainsSymbol404 = Schema.StructWithRest(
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

export type GetFuturesOptionChainsSymbol429 = {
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

export const GetFuturesOptionChainsSymbol429 = Schema.StructWithRest(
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

export type GetFuturesOptionChainsSymbolNestedPathParams = {
  readonly symbol: string;
};

export const GetFuturesOptionChainsSymbolNestedPathParams = Schema.Struct({
  symbol: Schema.String,
});

export type GetFuturesOptionChainsSymbolNested200 = {
  readonly data: FuturesNestedOptionChainSerializer;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetFuturesOptionChainsSymbolNested200 = Schema.StructWithRest(
  Schema.Struct({
    data: FuturesNestedOptionChainSerializer,
    context: Schema.String.annotate({
      examples: ["/futures-option-chains/{symbol}/nested"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetFuturesOptionChainsSymbolNested401 = {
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

export const GetFuturesOptionChainsSymbolNested401 = Schema.StructWithRest(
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

export type GetFuturesOptionChainsSymbolNested404 = {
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

export const GetFuturesOptionChainsSymbolNested404 = Schema.StructWithRest(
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

export type GetFuturesOptionChainsSymbolNested429 = {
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

export const GetFuturesOptionChainsSymbolNested429 = Schema.StructWithRest(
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

export type GetInstrumentsCryptocurrenciesQuery = {
  readonly symbol?: globalThis.ReadonlyArray<string>;
};

export const GetInstrumentsCryptocurrenciesQuery = Schema.Struct({
  symbol: Schema.optionalKey(Schema.Array(Schema.String)),
});

export type GetInstrumentsCryptocurrencies200 = {
  readonly data: {
    readonly items: globalThis.ReadonlyArray<Cryptocurrency>;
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

export const GetInstrumentsCryptocurrencies200 = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(
      Schema.Struct({ items: Schema.Array(Cryptocurrency) }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
    context: Schema.String.annotate({
      examples: ["/instruments/cryptocurrencies"],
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

export type GetInstrumentsCryptocurrencies401 = {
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

export const GetInstrumentsCryptocurrencies401 = Schema.StructWithRest(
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

export type GetInstrumentsCryptocurrencies429 = {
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

export const GetInstrumentsCryptocurrencies429 = Schema.StructWithRest(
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

export type GetInstrumentsCryptocurrenciesSymbolPathParams = {
  readonly symbol: string;
};

export const GetInstrumentsCryptocurrenciesSymbolPathParams = Schema.Struct({
  symbol: Schema.String,
});

export type GetInstrumentsCryptocurrenciesSymbol200 = {
  readonly data: Cryptocurrency;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetInstrumentsCryptocurrenciesSymbol200 = Schema.StructWithRest(
  Schema.Struct({
    data: Cryptocurrency,
    context: Schema.String.annotate({
      examples: ["/instruments/cryptocurrencies/{symbol}"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetInstrumentsCryptocurrenciesSymbol401 = {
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

export const GetInstrumentsCryptocurrenciesSymbol401 = Schema.StructWithRest(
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

export type GetInstrumentsCryptocurrenciesSymbol404 = {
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

export const GetInstrumentsCryptocurrenciesSymbol404 = Schema.StructWithRest(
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

export type GetInstrumentsCryptocurrenciesSymbol429 = {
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

export const GetInstrumentsCryptocurrenciesSymbol429 = Schema.StructWithRest(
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

export type GetInstrumentsEquitiesQuery = {
  readonly "page-offset"?: number;
  readonly "per-page"?: number;
  readonly "is-etf"?: boolean;
  readonly "is-index"?: boolean;
  readonly lendability?: "Easy To Borrow" | "Locate Required" | "Preborrow";
  readonly symbol?: globalThis.ReadonlyArray<string>;
};

export const GetInstrumentsEquitiesQuery = Schema.Struct({
  "page-offset": Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  "per-page": Schema.optionalKey(
    Schema.Number.annotate({ default: 1000, format: "int32" })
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
  "is-etf": Schema.optionalKey(Schema.Boolean),
  "is-index": Schema.optionalKey(Schema.Boolean),
  lendability: Schema.optionalKey(
    Schema.Literals(["Easy To Borrow", "Locate Required", "Preborrow"]),
  ),
  symbol: Schema.optionalKey(Schema.Array(Schema.String)),
});

export type GetInstrumentsEquities200 = {
  readonly data: { readonly items: globalThis.ReadonlyArray<Equity> } & {
    readonly [x: string]: Schema.Json;
  };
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

export const GetInstrumentsEquities200 = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(
      Schema.Struct({ items: Schema.Array(Equity) }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
    context: Schema.String.annotate({ examples: ["/instruments/equities"] }),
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

export type GetInstrumentsEquities401 = {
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

export const GetInstrumentsEquities401 = Schema.StructWithRest(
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

export type GetInstrumentsEquities429 = {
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

export const GetInstrumentsEquities429 = Schema.StructWithRest(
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

export type GetInstrumentsEquitiesActiveQuery = {
  readonly "page-offset"?: number;
  readonly "per-page"?: number;
  readonly lendability?: "Easy To Borrow" | "Locate Required" | "Preborrow";
};

export const GetInstrumentsEquitiesActiveQuery = Schema.Struct({
  "page-offset": Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  "per-page": Schema.optionalKey(
    Schema.Number.annotate({ default: 1000, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(5000).annotate({
          expected: "a value less than or equal to 5000",
        }),
      ),
  ),
  lendability: Schema.optionalKey(
    Schema.Literals(["Easy To Borrow", "Locate Required", "Preborrow"]),
  ),
});

export type GetInstrumentsEquitiesActive200 = {
  readonly data: { readonly items: globalThis.ReadonlyArray<Equity> } & {
    readonly [x: string]: Schema.Json;
  };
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

export const GetInstrumentsEquitiesActive200 = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(
      Schema.Struct({ items: Schema.Array(Equity) }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
    context: Schema.String.annotate({
      examples: ["/instruments/equities/active"],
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

export type GetInstrumentsEquitiesActive401 = {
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

export const GetInstrumentsEquitiesActive401 = Schema.StructWithRest(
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

export type GetInstrumentsEquitiesActive429 = {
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

export const GetInstrumentsEquitiesActive429 = Schema.StructWithRest(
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

export type GetInstrumentsEquitiesSymbolPathParams = {
  readonly symbol: string;
};

export const GetInstrumentsEquitiesSymbolPathParams = Schema.Struct({
  symbol: Schema.String,
});

export type GetInstrumentsEquitiesSymbol200 = {
  readonly data: Equity;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetInstrumentsEquitiesSymbol200 = Schema.StructWithRest(
  Schema.Struct({
    data: Equity,
    context: Schema.String.annotate({
      examples: ["/instruments/equities/{symbol}"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetInstrumentsEquitiesSymbol401 = {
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

export const GetInstrumentsEquitiesSymbol401 = Schema.StructWithRest(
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

export type GetInstrumentsEquitiesSymbol404 = {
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

export const GetInstrumentsEquitiesSymbol404 = Schema.StructWithRest(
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

export type GetInstrumentsEquitiesSymbol429 = {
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

export const GetInstrumentsEquitiesSymbol429 = Schema.StructWithRest(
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

export type GetInstrumentsEquityOptionsSymbolPathParams = {
  readonly symbol: string;
};

export const GetInstrumentsEquityOptionsSymbolPathParams = Schema.Struct({
  symbol: Schema.String,
});

export type GetInstrumentsEquityOptionsSymbolQuery = {
  readonly active?: boolean;
};

export const GetInstrumentsEquityOptionsSymbolQuery = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean),
});

export type GetInstrumentsEquityOptionsSymbol200 = {
  readonly data: EquityOption;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetInstrumentsEquityOptionsSymbol200 = Schema.StructWithRest(
  Schema.Struct({
    data: EquityOption,
    context: Schema.String.annotate({
      examples: ["/instruments/equity-options/{symbol}"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetInstrumentsEquityOptionsSymbol401 = {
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

export const GetInstrumentsEquityOptionsSymbol401 = Schema.StructWithRest(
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

export type GetInstrumentsEquityOptionsSymbol404 = {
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

export const GetInstrumentsEquityOptionsSymbol404 = Schema.StructWithRest(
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

export type GetInstrumentsEquityOptionsSymbol429 = {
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

export const GetInstrumentsEquityOptionsSymbol429 = Schema.StructWithRest(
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

export type GetInstrumentsFutureOptionProductsQuery = {
  readonly "page-offset"?: number;
  readonly "per-page"?: number;
};

export const GetInstrumentsFutureOptionProductsQuery = Schema.Struct({
  "page-offset": Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  "per-page": Schema.optionalKey(
    Schema.Number.annotate({ default: 1000, format: "int32" })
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
});

export type GetInstrumentsFutureOptionProducts200 = {
  readonly data: {
    readonly items: globalThis.ReadonlyArray<FutureOptionProduct>;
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

export const GetInstrumentsFutureOptionProducts200 = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(
      Schema.Struct({ items: Schema.Array(FutureOptionProduct) }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
    context: Schema.String.annotate({
      examples: ["/instruments/future-option-products"],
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

export type GetInstrumentsFutureOptionProducts401 = {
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

export const GetInstrumentsFutureOptionProducts401 = Schema.StructWithRest(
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

export type GetInstrumentsFutureOptionProducts429 = {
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

export const GetInstrumentsFutureOptionProducts429 = Schema.StructWithRest(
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

export type GetInstrumentsFutureOptionProductsExchangeRootSymbolPathParams = {
  readonly exchange: string;
  readonly root_symbol: string;
};

export const GetInstrumentsFutureOptionProductsExchangeRootSymbolPathParams =
  Schema.Struct({ exchange: Schema.String, root_symbol: Schema.String });

export type GetInstrumentsFutureOptionProductsExchangeRootSymbol200 = {
  readonly data: FutureOptionProduct;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetInstrumentsFutureOptionProductsExchangeRootSymbol200 =
  Schema.StructWithRest(
    Schema.Struct({
      data: FutureOptionProduct,
      context: Schema.String.annotate({
        examples: [
          "/instruments/future-option-products/{exchange}/{root_symbol}",
        ],
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  );

export type GetInstrumentsFutureOptionProductsExchangeRootSymbol401 = {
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

export const GetInstrumentsFutureOptionProductsExchangeRootSymbol401 =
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

export type GetInstrumentsFutureOptionProductsExchangeRootSymbol404 = {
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

export const GetInstrumentsFutureOptionProductsExchangeRootSymbol404 =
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

export type GetInstrumentsFutureOptionProductsExchangeRootSymbol429 = {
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

export const GetInstrumentsFutureOptionProductsExchangeRootSymbol429 =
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

export type GetInstrumentsFutureOptionProductsRootSymbolPathParams = {
  readonly root_symbol: string;
};

export const GetInstrumentsFutureOptionProductsRootSymbolPathParams =
  Schema.Struct({ root_symbol: Schema.String });

export type GetInstrumentsFutureOptionProductsRootSymbol200 = {
  readonly data: FutureOptionProduct;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetInstrumentsFutureOptionProductsRootSymbol200 =
  Schema.StructWithRest(
    Schema.Struct({
      data: FutureOptionProduct,
      context: Schema.String.annotate({
        examples: ["/instruments/future-option-products/{root_symbol}"],
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  );

export type GetInstrumentsFutureOptionProductsRootSymbol401 = {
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

export const GetInstrumentsFutureOptionProductsRootSymbol401 =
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

export type GetInstrumentsFutureOptionProductsRootSymbol404 = {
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

export const GetInstrumentsFutureOptionProductsRootSymbol404 =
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

export type GetInstrumentsFutureOptionProductsRootSymbol429 = {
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

export const GetInstrumentsFutureOptionProductsRootSymbol429 =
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

export type GetInstrumentsFutureOptionsSymbolPathParams = {
  readonly symbol: string;
};

export const GetInstrumentsFutureOptionsSymbolPathParams = Schema.Struct({
  symbol: Schema.String,
});

export type GetInstrumentsFutureOptionsSymbol200 = {
  readonly data: FutureOption;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetInstrumentsFutureOptionsSymbol200 = Schema.StructWithRest(
  Schema.Struct({
    data: FutureOption,
    context: Schema.String.annotate({
      examples: ["/instruments/future-options/{symbol}"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetInstrumentsFutureOptionsSymbol401 = {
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

export const GetInstrumentsFutureOptionsSymbol401 = Schema.StructWithRest(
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

export type GetInstrumentsFutureOptionsSymbol404 = {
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

export const GetInstrumentsFutureOptionsSymbol404 = Schema.StructWithRest(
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

export type GetInstrumentsFutureOptionsSymbol429 = {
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

export const GetInstrumentsFutureOptionsSymbol429 = Schema.StructWithRest(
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

export type GetInstrumentsFutureProductsQuery = {
  readonly "page-offset"?: number;
  readonly "per-page"?: number;
};

export const GetInstrumentsFutureProductsQuery = Schema.Struct({
  "page-offset": Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  "per-page": Schema.optionalKey(
    Schema.Number.annotate({ default: 1000, format: "int32" })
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
});

export type GetInstrumentsFutureProducts200 = {
  readonly data: { readonly items: globalThis.ReadonlyArray<FutureProduct> } & {
    readonly [x: string]: Schema.Json;
  };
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

export const GetInstrumentsFutureProducts200 = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(
      Schema.Struct({ items: Schema.Array(FutureProduct) }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
    context: Schema.String.annotate({
      examples: ["/instruments/future-products"],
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

export type GetInstrumentsFutureProducts401 = {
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

export const GetInstrumentsFutureProducts401 = Schema.StructWithRest(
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

export type GetInstrumentsFutureProducts429 = {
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

export const GetInstrumentsFutureProducts429 = Schema.StructWithRest(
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

export type GetInstrumentsFutureProductsExchangeCodePathParams = {
  readonly exchange: "CBOED" | "CFE" | "CME" | "SMALLS";
  readonly code: string;
};

export const GetInstrumentsFutureProductsExchangeCodePathParams = Schema.Struct(
  {
    exchange: Schema.Literals(["CBOED", "CFE", "CME", "SMALLS"]),
    code: Schema.String,
  },
);

export type GetInstrumentsFutureProductsExchangeCode200 = {
  readonly data: FutureProduct;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetInstrumentsFutureProductsExchangeCode200 =
  Schema.StructWithRest(
    Schema.Struct({
      data: FutureProduct,
      context: Schema.String.annotate({
        examples: ["/instruments/future-products/{exchange}/{code}"],
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  );

export type GetInstrumentsFutureProductsExchangeCode401 = {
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

export const GetInstrumentsFutureProductsExchangeCode401 =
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

export type GetInstrumentsFutureProductsExchangeCode404 = {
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

export const GetInstrumentsFutureProductsExchangeCode404 =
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

export type GetInstrumentsFutureProductsExchangeCode429 = {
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

export const GetInstrumentsFutureProductsExchangeCode429 =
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

export type GetInstrumentsFuturesQuery = {
  readonly "page-offset"?: number;
  readonly "per-page"?: number;
  readonly exchange?: string;
  readonly "only-active-futures"?: boolean;
  readonly "product-code"?: globalThis.ReadonlyArray<string>;
  readonly "security-id"?: globalThis.ReadonlyArray<string>;
  readonly symbol?: globalThis.ReadonlyArray<string>;
};

export const GetInstrumentsFuturesQuery = Schema.Struct({
  "page-offset": Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  "per-page": Schema.optionalKey(
    Schema.Number.annotate({ default: 1000, format: "int32" })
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
  exchange: Schema.optionalKey(Schema.String),
  "only-active-futures": Schema.optionalKey(Schema.Boolean),
  "product-code": Schema.optionalKey(Schema.Array(Schema.String)),
  "security-id": Schema.optionalKey(Schema.Array(Schema.String)),
  symbol: Schema.optionalKey(Schema.Array(Schema.String)),
});

export type GetInstrumentsFutures200 = {
  readonly data: { readonly items: globalThis.ReadonlyArray<Future> } & {
    readonly [x: string]: Schema.Json;
  };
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

export const GetInstrumentsFutures200 = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(
      Schema.Struct({ items: Schema.Array(Future) }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
    context: Schema.String.annotate({ examples: ["/instruments/futures"] }),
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

export type GetInstrumentsFutures401 = {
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

export const GetInstrumentsFutures401 = Schema.StructWithRest(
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

export type GetInstrumentsFutures429 = {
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

export const GetInstrumentsFutures429 = Schema.StructWithRest(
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

export type GetInstrumentsFuturesSymbolPathParams = { readonly symbol: string };

export const GetInstrumentsFuturesSymbolPathParams = Schema.Struct({
  symbol: Schema.String,
});

export type GetInstrumentsFuturesSymbol200 = {
  readonly data: Future;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetInstrumentsFuturesSymbol200 = Schema.StructWithRest(
  Schema.Struct({
    data: Future,
    context: Schema.String.annotate({
      examples: ["/instruments/futures/{symbol}"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetInstrumentsFuturesSymbol401 = {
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

export const GetInstrumentsFuturesSymbol401 = Schema.StructWithRest(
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

export type GetInstrumentsFuturesSymbol404 = {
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

export const GetInstrumentsFuturesSymbol404 = Schema.StructWithRest(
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

export type GetInstrumentsFuturesSymbol429 = {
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

export const GetInstrumentsFuturesSymbol429 = Schema.StructWithRest(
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

export type GetInstrumentsQuantityDecimalPrecisions200 = {
  readonly data: {
    readonly items: globalThis.ReadonlyArray<QuantityDecimalPrecision>;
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

export const GetInstrumentsQuantityDecimalPrecisions200 = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(
      Schema.Struct({ items: Schema.Array(QuantityDecimalPrecision) }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
    context: Schema.String.annotate({
      examples: ["/instruments/quantity-decimal-precisions"],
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

export type GetInstrumentsQuantityDecimalPrecisions401 = {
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

export const GetInstrumentsQuantityDecimalPrecisions401 = Schema.StructWithRest(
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

export type GetInstrumentsQuantityDecimalPrecisions429 = {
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

export const GetInstrumentsQuantityDecimalPrecisions429 = Schema.StructWithRest(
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

export type GetInstrumentsSearchQuery = {
  readonly category?: string;
  readonly exchange?: string;
  readonly "from-date"?: string;
  readonly "instrument-sub-type"?: string;
  readonly limit?: number;
  readonly query?: string;
  readonly type?: string;
};

export const GetInstrumentsSearchQuery = Schema.Struct({
  category: Schema.optionalKey(Schema.String),
  exchange: Schema.optionalKey(Schema.String),
  "from-date": Schema.optionalKey(Schema.String.annotate({ format: "date" })),
  "instrument-sub-type": Schema.optionalKey(Schema.String),
  limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 25, format: "int32" })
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
  query: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
});

export type GetInstrumentsSearch200 = {
  readonly data: {
    readonly items: globalThis.ReadonlyArray<SearchableInstrumentDeserializer>;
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

export const GetInstrumentsSearch200 = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(
      Schema.Struct({ items: Schema.Array(SearchableInstrumentDeserializer) }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
    context: Schema.String.annotate({ examples: ["/instruments/search"] }),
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

export type GetInstrumentsWarrantsQuery = {
  readonly symbol?: globalThis.ReadonlyArray<string>;
};

export const GetInstrumentsWarrantsQuery = Schema.Struct({
  symbol: Schema.optionalKey(Schema.Array(Schema.String)),
});

export type GetInstrumentsWarrants200 = {
  readonly data: { readonly items: globalThis.ReadonlyArray<Warrant> } & {
    readonly [x: string]: Schema.Json;
  };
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

export const GetInstrumentsWarrants200 = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(
      Schema.Struct({ items: Schema.Array(Warrant) }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
    context: Schema.String.annotate({ examples: ["/instruments/warrants"] }),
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

export type GetInstrumentsWarrants401 = {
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

export const GetInstrumentsWarrants401 = Schema.StructWithRest(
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

export type GetInstrumentsWarrants429 = {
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

export const GetInstrumentsWarrants429 = Schema.StructWithRest(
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

export type GetInstrumentsWarrantsSymbolPathParams = {
  readonly symbol: string;
};

export const GetInstrumentsWarrantsSymbolPathParams = Schema.Struct({
  symbol: Schema.String,
});

export type GetInstrumentsWarrantsSymbol200 = {
  readonly data: Warrant;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetInstrumentsWarrantsSymbol200 = Schema.StructWithRest(
  Schema.Struct({
    data: Warrant,
    context: Schema.String.annotate({
      examples: ["/instruments/warrants/{symbol}"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetInstrumentsWarrantsSymbol401 = {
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

export const GetInstrumentsWarrantsSymbol401 = Schema.StructWithRest(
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

export type GetInstrumentsWarrantsSymbol404 = {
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

export const GetInstrumentsWarrantsSymbol404 = Schema.StructWithRest(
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

export type GetInstrumentsWarrantsSymbol429 = {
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

export const GetInstrumentsWarrantsSymbol429 = Schema.StructWithRest(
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

export type GetOptionChainsSymbolPathParams = { readonly symbol: string };

export const GetOptionChainsSymbolPathParams = Schema.Struct({
  symbol: Schema.String,
});

export type GetOptionChainsSymbol200 = {
  readonly data: { readonly items: globalThis.ReadonlyArray<EquityOption> } & {
    readonly [x: string]: Schema.Json;
  };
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

export const GetOptionChainsSymbol200 = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(
      Schema.Struct({ items: Schema.Array(EquityOption) }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
    context: Schema.String.annotate({ examples: ["/option-chains/{symbol}"] }),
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

export type GetOptionChainsSymbol401 = {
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

export const GetOptionChainsSymbol401 = Schema.StructWithRest(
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

export type GetOptionChainsSymbol404 = {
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

export const GetOptionChainsSymbol404 = Schema.StructWithRest(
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

export type GetOptionChainsSymbol429 = {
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

export const GetOptionChainsSymbol429 = Schema.StructWithRest(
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

export type GetOptionChainsSymbolCompactPathParams = {
  readonly symbol: string;
};

export const GetOptionChainsSymbolCompactPathParams = Schema.Struct({
  symbol: Schema.String,
});

export type GetOptionChainsSymbolCompact200 = {
  readonly data: CompactOptionChainList;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetOptionChainsSymbolCompact200 = Schema.StructWithRest(
  Schema.Struct({
    data: CompactOptionChainList,
    context: Schema.String.annotate({
      examples: ["/option-chains/{symbol}/compact"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetOptionChainsSymbolCompact401 = {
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

export const GetOptionChainsSymbolCompact401 = Schema.StructWithRest(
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

export type GetOptionChainsSymbolCompact404 = {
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

export const GetOptionChainsSymbolCompact404 = Schema.StructWithRest(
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

export type GetOptionChainsSymbolCompact429 = {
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

export const GetOptionChainsSymbolCompact429 = Schema.StructWithRest(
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

export type GetOptionChainsSymbolNestedPathParams = { readonly symbol: string };

export const GetOptionChainsSymbolNestedPathParams = Schema.Struct({
  symbol: Schema.String,
});

export type GetOptionChainsSymbolNested200 = {
  readonly data: NestedOptionChainList;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetOptionChainsSymbolNested200 = Schema.StructWithRest(
  Schema.Struct({
    data: NestedOptionChainList,
    context: Schema.String.annotate({
      examples: ["/option-chains/{symbol}/nested"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetOptionChainsSymbolNested401 = {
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

export const GetOptionChainsSymbolNested401 = Schema.StructWithRest(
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

export type GetOptionChainsSymbolNested404 = {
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

export const GetOptionChainsSymbolNested404 = Schema.StructWithRest(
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

export type GetOptionChainsSymbolNested429 = {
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

export const GetOptionChainsSymbolNested429 = Schema.StructWithRest(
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

class FuturesOptionChainsGroup extends HttpApiGroup.make(
  "futures-option-chains",
).add(
  HttpApiEndpoint.get(
    "getFuturesOptionChainsSymbol",
    "/futures-option-chains/:symbol",
    {
      params: GetFuturesOptionChainsSymbolPathParams,
      success: GetFuturesOptionChainsSymbol200,
      error: [
        GetFuturesOptionChainsSymbol401.pipe(HttpApiSchema.status(401)),
        GetFuturesOptionChainsSymbol404.pipe(HttpApiSchema.status(404)),
        GetFuturesOptionChainsSymbol429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getFuturesOptionChainsSymbol")
    .annotate(OpenApi.Summary, "List Detailed Futures Option Chains")
    .annotate(
      OpenApi.Description,
      "Returns the full futures option chain for a given futures product code (e.g. `ES`) as a flat list of future option instruments. Each item is a complete future option representation.",
    ),
  HttpApiEndpoint.get(
    "getFuturesOptionChainsSymbolNested",
    "/futures-option-chains/:symbol/nested",
    {
      params: GetFuturesOptionChainsSymbolNestedPathParams,
      success: GetFuturesOptionChainsSymbolNested200,
      error: [
        GetFuturesOptionChainsSymbolNested401.pipe(HttpApiSchema.status(401)),
        GetFuturesOptionChainsSymbolNested404.pipe(HttpApiSchema.status(404)),
        GetFuturesOptionChainsSymbolNested429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getFuturesOptionChainsSymbolNested")
    .annotate(OpenApi.Summary, "List Nested Futures Option Chains")
    .annotate(
      OpenApi.Description,
      "Returns the futures option chain for a given futures product code (e.g. `ES`) in a nested form that groups data by expiration and strike to minimize redundant processing. Each strike provides its call and put symbols.",
    ),
) {}

class InstrumentsGroup extends HttpApiGroup.make("instruments").add(
  HttpApiEndpoint.get(
    "getInstrumentsCryptocurrencies",
    "/instruments/cryptocurrencies",
    {
      query: GetInstrumentsCryptocurrenciesQuery,
      success: GetInstrumentsCryptocurrencies200,
      error: [
        GetInstrumentsCryptocurrencies401.pipe(HttpApiSchema.status(401)),
        GetInstrumentsCryptocurrencies429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getInstrumentsCryptocurrencies")
    .annotate(OpenApi.Summary, "List Cryptocurrencies")
    .annotate(
      OpenApi.Description,
      "Returns active cryptocurrency instruments, optionally filtered by one or more symbols. Cryptocurrency symbols contain a forward slash (e.g. `BTC/USD`), so URL-encode them (e.g. `BTC%2FUSD`) before placing them in query parameters.",
    ),
  HttpApiEndpoint.get(
    "getInstrumentsCryptocurrenciesSymbol",
    "/instruments/cryptocurrencies/:symbol",
    {
      params: GetInstrumentsCryptocurrenciesSymbolPathParams,
      success: GetInstrumentsCryptocurrenciesSymbol200,
      error: [
        GetInstrumentsCryptocurrenciesSymbol401.pipe(HttpApiSchema.status(401)),
        GetInstrumentsCryptocurrenciesSymbol404.pipe(HttpApiSchema.status(404)),
        GetInstrumentsCryptocurrenciesSymbol429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getInstrumentsCryptocurrenciesSymbol")
    .annotate(OpenApi.Summary, "Get Cryptocurrency")
    .annotate(
      OpenApi.Description,
      "Returns a single cryptocurrency instrument for the given symbol. The symbol contains a forward slash (e.g. `BTC/USD`) and must be URL-encoded (e.g. `BTC%2FUSD`) in the path.",
    ),
  HttpApiEndpoint.get("getInstrumentsEquities", "/instruments/equities", {
    query: GetInstrumentsEquitiesQuery,
    success: GetInstrumentsEquities200,
    error: [
      GetInstrumentsEquities401.pipe(HttpApiSchema.status(401)),
      GetInstrumentsEquities429.pipe(HttpApiSchema.status(429)),
    ],
  })
    .annotate(OpenApi.Identifier, "getInstrumentsEquities")
    .annotate(OpenApi.Summary, "List Equities")
    .annotate(
      OpenApi.Description,
      "Returns equity definitions for one or more symbols. Optionally filter by lendability, or restrict results to index (`is-index`) or ETF (`is-etf`) instruments.",
    ),
  HttpApiEndpoint.get(
    "getInstrumentsEquitiesActive",
    "/instruments/equities/active",
    {
      query: GetInstrumentsEquitiesActiveQuery,
      success: GetInstrumentsEquitiesActive200,
      error: [
        GetInstrumentsEquitiesActive401.pipe(HttpApiSchema.status(401)),
        GetInstrumentsEquitiesActive429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getInstrumentsEquitiesActive")
    .annotate(OpenApi.Summary, "List Active Equities")
    .annotate(
      OpenApi.Description,
      "Returns all active equities in a paginated fashion. Use `per-page` and `page-offset` to page through results, and optionally filter by lendability.",
    ),
  HttpApiEndpoint.get(
    "getInstrumentsEquitiesSymbol",
    "/instruments/equities/:symbol",
    {
      params: GetInstrumentsEquitiesSymbolPathParams,
      success: GetInstrumentsEquitiesSymbol200,
      error: [
        GetInstrumentsEquitiesSymbol401.pipe(HttpApiSchema.status(401)),
        GetInstrumentsEquitiesSymbol404.pipe(HttpApiSchema.status(404)),
        GetInstrumentsEquitiesSymbol429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getInstrumentsEquitiesSymbol")
    .annotate(OpenApi.Summary, "Get Equity")
    .annotate(
      OpenApi.Description,
      "Returns a single equity definition for the provided symbol (e.g. `AAPL`).",
    ),
  HttpApiEndpoint.get(
    "getInstrumentsEquityOptionsSymbol",
    "/instruments/equity-options/:symbol",
    {
      params: GetInstrumentsEquityOptionsSymbolPathParams,
      query: GetInstrumentsEquityOptionsSymbolQuery,
      success: GetInstrumentsEquityOptionsSymbol200,
      error: [
        GetInstrumentsEquityOptionsSymbol401.pipe(HttpApiSchema.status(401)),
        GetInstrumentsEquityOptionsSymbol404.pipe(HttpApiSchema.status(404)),
        GetInstrumentsEquityOptionsSymbol429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getInstrumentsEquityOptionsSymbol")
    .annotate(OpenApi.Summary, "Get Equity Option")
    .annotate(
      OpenApi.Description,
      "Returns a single equity option instrument for the given symbol in OCC symbology (e.g. `SPY   230731C00393000`). Remember to URL-encode the embedded spaces.",
    ),
  HttpApiEndpoint.get(
    "getInstrumentsFutureOptionProducts",
    "/instruments/future-option-products",
    {
      query: GetInstrumentsFutureOptionProductsQuery,
      success: GetInstrumentsFutureOptionProducts200,
      error: [
        GetInstrumentsFutureOptionProducts401.pipe(HttpApiSchema.status(401)),
        GetInstrumentsFutureOptionProducts429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getInstrumentsFutureOptionProducts")
    .annotate(OpenApi.Summary, "List Future Option Products")
    .annotate(
      OpenApi.Description,
      "Returns metadata for all supported future option products. A future option product is not a tradeable instrument; it describes the option contract code (root symbol) and expiration type, and includes the parent `future-product` it belongs to.",
    ),
  HttpApiEndpoint.get(
    "getInstrumentsFutureOptionProductsExchangeRootSymbol",
    "/instruments/future-option-products/:exchange/:root_symbol",
    {
      params: GetInstrumentsFutureOptionProductsExchangeRootSymbolPathParams,
      success: GetInstrumentsFutureOptionProductsExchangeRootSymbol200,
      error: [
        GetInstrumentsFutureOptionProductsExchangeRootSymbol401.pipe(
          HttpApiSchema.status(401),
        ),
        GetInstrumentsFutureOptionProductsExchangeRootSymbol404.pipe(
          HttpApiSchema.status(404),
        ),
        GetInstrumentsFutureOptionProductsExchangeRootSymbol429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(
      OpenApi.Identifier,
      "getInstrumentsFutureOptionProductsExchangeRootSymbol",
    )
    .annotate(OpenApi.Summary, "Get Future Option Product")
    .annotate(
      OpenApi.Description,
      "Returns a single future option product identified by exchange and root symbol (e.g. exchange `CME`, root symbol `EW1`).",
    ),
  HttpApiEndpoint.get(
    "getInstrumentsFutureOptionProductsRootSymbol",
    "/instruments/future-option-products/:root_symbol",
    {
      params: GetInstrumentsFutureOptionProductsRootSymbolPathParams,
      success: GetInstrumentsFutureOptionProductsRootSymbol200,
      error: [
        GetInstrumentsFutureOptionProductsRootSymbol401.pipe(
          HttpApiSchema.status(401),
        ),
        GetInstrumentsFutureOptionProductsRootSymbol404.pipe(
          HttpApiSchema.status(404),
        ),
        GetInstrumentsFutureOptionProductsRootSymbol429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(
      OpenApi.Identifier,
      "getInstrumentsFutureOptionProductsRootSymbol",
    )
    .annotate(OpenApi.Summary, "Get Future Option Product By Root")
    .annotate(
      OpenApi.Description,
      "Returns a single future option product identified by root symbol alone. Deprecated: prefer `/instruments/future-option-products/{exchange}/{root_symbol}`.",
    )
    .annotate(OpenApi.Deprecated, true),
  HttpApiEndpoint.get(
    "getInstrumentsFutureOptionsSymbol",
    "/instruments/future-options/:symbol",
    {
      params: GetInstrumentsFutureOptionsSymbolPathParams,
      success: GetInstrumentsFutureOptionsSymbol200,
      error: [
        GetInstrumentsFutureOptionsSymbol401.pipe(HttpApiSchema.status(401)),
        GetInstrumentsFutureOptionsSymbol404.pipe(HttpApiSchema.status(404)),
        GetInstrumentsFutureOptionsSymbol429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getInstrumentsFutureOptionsSymbol")
    .annotate(OpenApi.Summary, "Get Future Option")
    .annotate(
      OpenApi.Description,
      "Returns a single future option for the given symbol using tastytrade symbology (e.g. `./ESZ9 EW4U9 190927P2975`). URL-encode the leading `./`, the forward slash, and the spaces before placing the symbol in the path.",
    ),
  HttpApiEndpoint.get(
    "getInstrumentsFutureProducts",
    "/instruments/future-products",
    {
      query: GetInstrumentsFutureProductsQuery,
      success: GetInstrumentsFutureProducts200,
      error: [
        GetInstrumentsFutureProducts401.pipe(HttpApiSchema.status(401)),
        GetInstrumentsFutureProducts429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getInstrumentsFutureProducts")
    .annotate(OpenApi.Summary, "List Future Products")
    .annotate(
      OpenApi.Description,
      "Returns metadata for all supported futures products. A future product is not a tradeable instrument; it describes attributes such as the contract code and the months of the year that contracts are listed. For example, the E-mini S&P 500 product code is `ES` and every contract begins with `/ES`.",
    ),
  HttpApiEndpoint.get(
    "getInstrumentsFutureProductsExchangeCode",
    "/instruments/future-products/:exchange/:code",
    {
      params: GetInstrumentsFutureProductsExchangeCodePathParams,
      success: GetInstrumentsFutureProductsExchangeCode200,
      error: [
        GetInstrumentsFutureProductsExchangeCode401.pipe(
          HttpApiSchema.status(401),
        ),
        GetInstrumentsFutureProductsExchangeCode404.pipe(
          HttpApiSchema.status(404),
        ),
        GetInstrumentsFutureProductsExchangeCode429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getInstrumentsFutureProductsExchangeCode")
    .annotate(OpenApi.Summary, "Get Future Product")
    .annotate(
      OpenApi.Description,
      "Returns a single future product identified by exchange and product code (e.g. exchange `CME`, code `CL`).",
    ),
  HttpApiEndpoint.get("getInstrumentsFutures", "/instruments/futures", {
    query: GetInstrumentsFuturesQuery,
    success: GetInstrumentsFutures200,
    error: [
      GetInstrumentsFutures401.pipe(HttpApiSchema.status(401)),
      GetInstrumentsFutures429.pipe(HttpApiSchema.status(429)),
    ],
  })
    .annotate(OpenApi.Identifier, "getInstrumentsFutures")
    .annotate(OpenApi.Summary, "List Futures")
    .annotate(
      OpenApi.Description,
      "Returns active outright futures contracts, optionally filtered by symbol or product code. Each future includes its associated product metadata nested under `future-product`. Futures symbols begin with a forward slash (e.g. `/ESU3`); URL-encode the slash (e.g. `%2FESU3`).",
    ),
  HttpApiEndpoint.get(
    "getInstrumentsFuturesSymbol",
    "/instruments/futures/:symbol",
    {
      params: GetInstrumentsFuturesSymbolPathParams,
      success: GetInstrumentsFuturesSymbol200,
      error: [
        GetInstrumentsFuturesSymbol401.pipe(HttpApiSchema.status(401)),
        GetInstrumentsFuturesSymbol404.pipe(HttpApiSchema.status(404)),
        GetInstrumentsFuturesSymbol429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getInstrumentsFuturesSymbol")
    .annotate(OpenApi.Summary, "Get Future")
    .annotate(
      OpenApi.Description,
      "Returns a single outright future for the given symbol (e.g. `/ESU3`). The leading forward slash is optional; URL-encode it (`%2F`) when present in the path.",
    ),
  HttpApiEndpoint.get(
    "getInstrumentsQuantityDecimalPrecisions",
    "/instruments/quantity-decimal-precisions",
    {
      success: GetInstrumentsQuantityDecimalPrecisions200,
      error: [
        GetInstrumentsQuantityDecimalPrecisions401.pipe(
          HttpApiSchema.status(401),
        ),
        GetInstrumentsQuantityDecimalPrecisions429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getInstrumentsQuantityDecimalPrecisions")
    .annotate(OpenApi.Summary, "List Quantity Decimal Precisions")
    .annotate(
      OpenApi.Description,
      "Returns the quantity decimal precision for each instrument type or symbol. The `value` defines how many decimal places a quantity may use; for example BTC/USD has a precision of 8, so `0.12345678` is valid but `0.123456789` is not. A value of 0 means the instrument must trade in whole numbers.",
    ),
  HttpApiEndpoint.get("getInstrumentsSearch", "/instruments/search", {
    query: GetInstrumentsSearchQuery,
    success: GetInstrumentsSearch200,
  })
    .annotate(OpenApi.Identifier, "getInstrumentsSearch")
    .annotate(
      OpenApi.Description,
      "Search instruments by symbol, description, or tags",
    ),
  HttpApiEndpoint.get("getInstrumentsWarrants", "/instruments/warrants", {
    query: GetInstrumentsWarrantsQuery,
    success: GetInstrumentsWarrants200,
    error: [
      GetInstrumentsWarrants401.pipe(HttpApiSchema.status(401)),
      GetInstrumentsWarrants429.pipe(HttpApiSchema.status(429)),
    ],
  })
    .annotate(OpenApi.Identifier, "getInstrumentsWarrants")
    .annotate(OpenApi.Summary, "List Warrants")
    .annotate(
      OpenApi.Description,
      "Returns warrant definitions, optionally filtered by one or more symbols (e.g. `NKLAW`). Without `symbol`, only active warrants are returned. With `symbol`, the warrants matching the given symbol(s) are returned whether or not they are active, so check the `active` field on each item. A symbol that matches no warrant is not an error: the response is 200 with an empty `items` array. Use `GET /instruments/warrants/{symbol}` if you need a 404 for an unknown symbol. The endpoint does not paginate.",
    ),
  HttpApiEndpoint.get(
    "getInstrumentsWarrantsSymbol",
    "/instruments/warrants/:symbol",
    {
      params: GetInstrumentsWarrantsSymbolPathParams,
      success: GetInstrumentsWarrantsSymbol200,
      error: [
        GetInstrumentsWarrantsSymbol401.pipe(HttpApiSchema.status(401)),
        GetInstrumentsWarrantsSymbol404.pipe(HttpApiSchema.status(404)),
        GetInstrumentsWarrantsSymbol429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getInstrumentsWarrantsSymbol")
    .annotate(OpenApi.Summary, "Get Warrant")
    .annotate(
      OpenApi.Description,
      "Returns a single warrant definition for the provided symbol (e.g. `SEPAW`).",
    ),
) {}

class OptionChainsGroup extends HttpApiGroup.make("option-chains").add(
  HttpApiEndpoint.get("getOptionChainsSymbol", "/option-chains/:symbol", {
    params: GetOptionChainsSymbolPathParams,
    success: GetOptionChainsSymbol200,
    error: [
      GetOptionChainsSymbol401.pipe(HttpApiSchema.status(401)),
      GetOptionChainsSymbol404.pipe(HttpApiSchema.status(404)),
      GetOptionChainsSymbol429.pipe(HttpApiSchema.status(429)),
    ],
  })
    .annotate(OpenApi.Identifier, "getOptionChainsSymbol")
    .annotate(OpenApi.Summary, "List Detailed Option Chains")
    .annotate(
      OpenApi.Description,
      "Returns the full equity option chain for an underlying symbol (e.g. `AAPL`) as a flat list of equity option instruments. Each item is a complete equity option representation.",
    ),
  HttpApiEndpoint.get(
    "getOptionChainsSymbolCompact",
    "/option-chains/:symbol/compact",
    {
      params: GetOptionChainsSymbolCompactPathParams,
      success: GetOptionChainsSymbolCompact200,
      error: [
        GetOptionChainsSymbolCompact401.pipe(HttpApiSchema.status(401)),
        GetOptionChainsSymbolCompact404.pipe(HttpApiSchema.status(404)),
        GetOptionChainsSymbolCompact429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getOptionChainsSymbolCompact")
    .annotate(OpenApi.Summary, "List Compact Option Chains")
    .annotate(
      OpenApi.Description,
      "Returns the equity option chain for an underlying symbol (e.g. `AAPL`) in a compact form that concatenates every strike symbol across all expirations into a single array, minimizing content size.",
    ),
  HttpApiEndpoint.get(
    "getOptionChainsSymbolNested",
    "/option-chains/:symbol/nested",
    {
      params: GetOptionChainsSymbolNestedPathParams,
      success: GetOptionChainsSymbolNested200,
      error: [
        GetOptionChainsSymbolNested401.pipe(HttpApiSchema.status(401)),
        GetOptionChainsSymbolNested404.pipe(HttpApiSchema.status(404)),
        GetOptionChainsSymbolNested429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getOptionChainsSymbolNested")
    .annotate(OpenApi.Summary, "List Nested Option Chains")
    .annotate(
      OpenApi.Description,
      "Returns the equity option chain for an underlying symbol (e.g. `AAPL`) in a nested form that groups expirations and strikes together to minimize redundant processing. Each strike provides its call and put symbols.",
    ),
) {}

export class TastytradeInstrumentsApi extends HttpApi.make(
  "TastytradeInstrumentsApi",
)
  .annotate(OpenApi.Title, "Instruments")
  .annotate(OpenApi.Version, "0.0.1")
  .annotate(OpenApi.Description, "tastytrade Instruments API.")
  .annotate(OpenApi.Servers, [
    { url: "https://api.cert.tastyworks.com", description: "Sandbox" },
    { url: "https://api.tastyworks.com", description: "Production" },
  ])
  .add(FuturesOptionChainsGroup, InstrumentsGroup, OptionChainsGroup) {}
