// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripetax_registration } from "./models/catalog.js";
import { Stripeerror } from "./models/common.js";
import { schemaPattern_43 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetTaxRegistrationsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ending_before: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    starting_after: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    status: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("active"),
        Schema.Literal("all"),
        Schema.Literal("expired"),
        Schema.Literal("scheduled"),
      ]),
    ),
  }),
);
export type GetTaxRegistrationsInput = typeof GetTaxRegistrationsInput.Type;
export const PostTaxRegistrationsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    active_from: Schema.Union([
      Schema.Literal("now"),
      Schema.Number.annotate({ format: "unix-time" }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ]).annotate({
      description:
        "Time at which the Tax Registration becomes active. It can be either `now` to indicate the current time, or a future timestamp measured in seconds since the Unix epoch.",
    }),
    country: Schema.String.annotate({
      description:
        "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
    }).check(Schema.isMaxCodePoints(5000)),
    country_options: Schema.StructWithRest(
      Schema.Struct({
        ae: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        al: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        am: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        ao: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        at: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.Union([
                      Schema.Literal("inbound_goods"),
                      Schema.Literal("small_seller"),
                      Schema.Literal("standard"),
                    ]),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Union([
                Schema.Literal("ioss"),
                Schema.Literal("oss_non_union"),
                Schema.Literal("oss_union"),
                Schema.Literal("standard"),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "europe" }),
        ),
        au: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        aw: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        az: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        ba: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        bb: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        bd: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        be: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.Union([
                      Schema.Literal("inbound_goods"),
                      Schema.Literal("small_seller"),
                      Schema.Literal("standard"),
                    ]),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Union([
                Schema.Literal("ioss"),
                Schema.Literal("oss_non_union"),
                Schema.Literal("oss_union"),
                Schema.Literal("standard"),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "europe" }),
        ),
        bf: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        bg: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.Union([
                      Schema.Literal("inbound_goods"),
                      Schema.Literal("small_seller"),
                      Schema.Literal("standard"),
                    ]),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Union([
                Schema.Literal("ioss"),
                Schema.Literal("oss_non_union"),
                Schema.Literal("oss_union"),
                Schema.Literal("standard"),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "europe" }),
        ),
        bh: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        bj: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        bs: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        bw: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        by: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        ca: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              province_standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    province: Schema.String.check(Schema.isMaxCodePoints(5000)),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "province_standard" }),
              ),
              type: Schema.Union([
                Schema.Literal("province_standard"),
                Schema.Literal("simplified"),
                Schema.Literal("standard"),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "canada" }),
        ),
        cd: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        ch: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        ci: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        cl: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        cm: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        co: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        cr: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        cv: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        cy: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.Union([
                      Schema.Literal("inbound_goods"),
                      Schema.Literal("small_seller"),
                      Schema.Literal("standard"),
                    ]),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Union([
                Schema.Literal("ioss"),
                Schema.Literal("oss_non_union"),
                Schema.Literal("oss_union"),
                Schema.Literal("standard"),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "europe" }),
        ),
        cz: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.Union([
                      Schema.Literal("inbound_goods"),
                      Schema.Literal("small_seller"),
                      Schema.Literal("standard"),
                    ]),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Union([
                Schema.Literal("ioss"),
                Schema.Literal("oss_non_union"),
                Schema.Literal("oss_union"),
                Schema.Literal("standard"),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "europe" }),
        ),
        de: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.Union([
                      Schema.Literal("inbound_goods"),
                      Schema.Literal("small_seller"),
                      Schema.Literal("standard"),
                    ]),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Union([
                Schema.Literal("ioss"),
                Schema.Literal("oss_non_union"),
                Schema.Literal("oss_union"),
                Schema.Literal("standard"),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "europe" }),
        ),
        dk: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.Union([
                      Schema.Literal("inbound_goods"),
                      Schema.Literal("small_seller"),
                      Schema.Literal("standard"),
                    ]),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Union([
                Schema.Literal("ioss"),
                Schema.Literal("oss_non_union"),
                Schema.Literal("oss_union"),
                Schema.Literal("standard"),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "europe" }),
        ),
        ec: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        ee: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.Union([
                      Schema.Literal("inbound_goods"),
                      Schema.Literal("small_seller"),
                      Schema.Literal("standard"),
                    ]),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Union([
                Schema.Literal("ioss"),
                Schema.Literal("oss_non_union"),
                Schema.Literal("oss_union"),
                Schema.Literal("standard"),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "europe" }),
        ),
        eg: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        es: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              igic: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.Union([
                      Schema.Literal("inbound_goods"),
                      Schema.Literal("standard"),
                    ]),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "igic" }),
              ),
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.Union([
                      Schema.Literal("inbound_goods"),
                      Schema.Literal("small_seller"),
                      Schema.Literal("standard"),
                    ]),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Union([
                Schema.Literal("igic"),
                Schema.Literal("ioss"),
                Schema.Literal("oss_non_union"),
                Schema.Literal("oss_union"),
                Schema.Literal("standard"),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "spain" }),
        ),
        et: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        fi: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.Union([
                      Schema.Literal("inbound_goods"),
                      Schema.Literal("small_seller"),
                      Schema.Literal("standard"),
                    ]),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Union([
                Schema.Literal("ioss"),
                Schema.Literal("oss_non_union"),
                Schema.Literal("oss_union"),
                Schema.Literal("standard"),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "europe" }),
        ),
        fr: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.Union([
                      Schema.Literal("inbound_goods"),
                      Schema.Literal("small_seller"),
                      Schema.Literal("standard"),
                    ]),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Union([
                Schema.Literal("ioss"),
                Schema.Literal("oss_non_union"),
                Schema.Literal("oss_union"),
                Schema.Literal("standard"),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "europe" }),
        ),
        gb: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        ge: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        gh: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        gn: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        gr: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.Union([
                      Schema.Literal("inbound_goods"),
                      Schema.Literal("small_seller"),
                      Schema.Literal("standard"),
                    ]),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Union([
                Schema.Literal("ioss"),
                Schema.Literal("oss_non_union"),
                Schema.Literal("oss_union"),
                Schema.Literal("standard"),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "europe" }),
        ),
        hr: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.Union([
                      Schema.Literal("inbound_goods"),
                      Schema.Literal("small_seller"),
                      Schema.Literal("standard"),
                    ]),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Union([
                Schema.Literal("ioss"),
                Schema.Literal("oss_non_union"),
                Schema.Literal("oss_union"),
                Schema.Literal("standard"),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "europe" }),
        ),
        hu: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.Union([
                      Schema.Literal("inbound_goods"),
                      Schema.Literal("small_seller"),
                      Schema.Literal("standard"),
                    ]),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Union([
                Schema.Literal("ioss"),
                Schema.Literal("oss_non_union"),
                Schema.Literal("oss_union"),
                Schema.Literal("standard"),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "europe" }),
        ),
        id: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        ie: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.Union([
                      Schema.Literal("inbound_goods"),
                      Schema.Literal("small_seller"),
                      Schema.Literal("standard"),
                    ]),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Union([
                Schema.Literal("ioss"),
                Schema.Literal("oss_non_union"),
                Schema.Literal("oss_union"),
                Schema.Literal("standard"),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "europe" }),
        ),
        in: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        is: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        it: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.Union([
                      Schema.Literal("inbound_goods"),
                      Schema.Literal("small_seller"),
                      Schema.Literal("standard"),
                    ]),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Union([
                Schema.Literal("ioss"),
                Schema.Literal("oss_non_union"),
                Schema.Literal("oss_union"),
                Schema.Literal("standard"),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "europe" }),
        ),
        jp: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        ke: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        kg: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        kh: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        kr: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        kz: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        la: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        lk: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        lt: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.Union([
                      Schema.Literal("inbound_goods"),
                      Schema.Literal("small_seller"),
                      Schema.Literal("standard"),
                    ]),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Union([
                Schema.Literal("ioss"),
                Schema.Literal("oss_non_union"),
                Schema.Literal("oss_union"),
                Schema.Literal("standard"),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "europe" }),
        ),
        lu: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.Union([
                      Schema.Literal("inbound_goods"),
                      Schema.Literal("small_seller"),
                      Schema.Literal("standard"),
                    ]),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Union([
                Schema.Literal("ioss"),
                Schema.Literal("oss_non_union"),
                Schema.Literal("oss_union"),
                Schema.Literal("standard"),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "europe" }),
        ),
        lv: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.Union([
                      Schema.Literal("inbound_goods"),
                      Schema.Literal("small_seller"),
                      Schema.Literal("standard"),
                    ]),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Union([
                Schema.Literal("ioss"),
                Schema.Literal("oss_non_union"),
                Schema.Literal("oss_union"),
                Schema.Literal("standard"),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "europe" }),
        ),
        ma: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        md: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        me: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        mk: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        mr: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        mt: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.Union([
                      Schema.Literal("inbound_goods"),
                      Schema.Literal("small_seller"),
                      Schema.Literal("standard"),
                    ]),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Union([
                Schema.Literal("ioss"),
                Schema.Literal("oss_non_union"),
                Schema.Literal("oss_union"),
                Schema.Literal("standard"),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "europe" }),
        ),
        mu: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        mx: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        my: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        ng: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        nl: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.Union([
                      Schema.Literal("inbound_goods"),
                      Schema.Literal("small_seller"),
                      Schema.Literal("standard"),
                    ]),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Union([
                Schema.Literal("ioss"),
                Schema.Literal("oss_non_union"),
                Schema.Literal("oss_union"),
                Schema.Literal("standard"),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "europe" }),
        ),
        no: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        np: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        nz: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        om: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        pe: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        ph: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        pl: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.Union([
                      Schema.Literal("inbound_goods"),
                      Schema.Literal("small_seller"),
                      Schema.Literal("standard"),
                    ]),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Union([
                Schema.Literal("ioss"),
                Schema.Literal("oss_non_union"),
                Schema.Literal("oss_union"),
                Schema.Literal("standard"),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "europe" }),
        ),
        pt: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.Union([
                      Schema.Literal("inbound_goods"),
                      Schema.Literal("small_seller"),
                      Schema.Literal("standard"),
                    ]),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Union([
                Schema.Literal("ioss"),
                Schema.Literal("oss_non_union"),
                Schema.Literal("oss_union"),
                Schema.Literal("standard"),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "europe" }),
        ),
        ro: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.Union([
                      Schema.Literal("inbound_goods"),
                      Schema.Literal("small_seller"),
                      Schema.Literal("standard"),
                    ]),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Union([
                Schema.Literal("ioss"),
                Schema.Literal("oss_non_union"),
                Schema.Literal("oss_union"),
                Schema.Literal("standard"),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "europe" }),
        ),
        rs: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        ru: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        sa: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        se: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.Union([
                      Schema.Literal("inbound_goods"),
                      Schema.Literal("small_seller"),
                      Schema.Literal("standard"),
                    ]),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Union([
                Schema.Literal("ioss"),
                Schema.Literal("oss_non_union"),
                Schema.Literal("oss_union"),
                Schema.Literal("standard"),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "europe" }),
        ),
        sg: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        si: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.Union([
                      Schema.Literal("inbound_goods"),
                      Schema.Literal("small_seller"),
                      Schema.Literal("standard"),
                    ]),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Union([
                Schema.Literal("ioss"),
                Schema.Literal("oss_non_union"),
                Schema.Literal("oss_union"),
                Schema.Literal("standard"),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "europe" }),
        ),
        sk: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.Union([
                      Schema.Literal("inbound_goods"),
                      Schema.Literal("small_seller"),
                      Schema.Literal("standard"),
                    ]),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Union([
                Schema.Literal("ioss"),
                Schema.Literal("oss_non_union"),
                Schema.Literal("oss_union"),
                Schema.Literal("standard"),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "europe" }),
        ),
        sn: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        sr: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        th: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "thailand" }),
        ),
        tj: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        tr: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        tw: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        tz: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        ua: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        ug: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        us: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              admissions_tax: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    jurisdiction: Schema.String.check(
                      Schema.isMaxCodePoints(5000),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "admissions_tax" }),
              ),
              attendance_tax: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    jurisdiction: Schema.String.check(
                      Schema.isMaxCodePoints(5000),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "attendance_tax" }),
              ),
              entertainment_tax: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    jurisdiction: Schema.String.check(
                      Schema.isMaxCodePoints(5000),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "entertainment_tax" }),
              ),
              gross_receipts_tax: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    jurisdiction: Schema.String.check(
                      Schema.isMaxCodePoints(5000),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "gross_receipts_tax" }),
              ),
              hospitality_tax: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    jurisdiction: Schema.String.check(
                      Schema.isMaxCodePoints(5000),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "hospitality_tax" }),
              ),
              local_amusement_tax: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    jurisdiction: Schema.String.check(
                      Schema.isMaxCodePoints(5000),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "local_amusement_tax" }),
              ),
              local_lease_tax: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    jurisdiction: Schema.String.check(
                      Schema.isMaxCodePoints(5000),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "local_lease_tax" }),
              ),
              luxury_tax: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    jurisdiction: Schema.String.check(
                      Schema.isMaxCodePoints(5000),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "luxury_tax" }),
              ),
              mass_transit_parking_tax: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    jurisdiction: Schema.String.check(
                      Schema.isMaxCodePoints(5000),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "mass_transit_parking_tax" }),
              ),
              parking_tax: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    jurisdiction: Schema.String.check(
                      Schema.isMaxCodePoints(5000),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "parking_tax" }),
              ),
              resort_tax: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    jurisdiction: Schema.String.check(
                      Schema.isMaxCodePoints(5000),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "resort_tax" }),
              ),
              state: Schema.String.check(Schema.isMaxCodePoints(5000)),
              state_sales_tax: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    elections: Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          jurisdiction: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                          type: Schema.Union([
                            Schema.Literal("local_use_tax"),
                            Schema.Literal("simplified_sellers_use_tax"),
                            Schema.Literal("single_local_use_tax"),
                          ]),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "state_sales_tax_election" }),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "state_sales_tax" }),
              ),
              tourism_tax: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    jurisdiction: Schema.String.check(
                      Schema.isMaxCodePoints(5000),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "tourism_tax" }),
              ),
              type: Schema.Union([
                Schema.Literal("admissions_tax"),
                Schema.Literal("attendance_tax"),
                Schema.Literal("digital_excise_tax"),
                Schema.Literal("entertainment_tax"),
                Schema.Literal("gross_receipts_tax"),
                Schema.Literal("hospitality_tax"),
                Schema.Literal("local_amusement_tax"),
                Schema.Literal("local_lease_tax"),
                Schema.Literal("luxury_tax"),
                Schema.Literal("mass_transit_parking_tax"),
                Schema.Literal("parking_tax"),
                Schema.Literal("resort_tax"),
                Schema.Literal("state_communications_tax"),
                Schema.Literal("state_retail_delivery_fee"),
                Schema.Literal("state_sales_tax"),
                Schema.Literal("tourism_tax"),
                Schema.Literal("utility_users_tax"),
              ]),
              utility_users_tax: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    jurisdiction: Schema.String.check(
                      Schema.isMaxCodePoints(5000),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "utility_users_tax_api_params" }),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "united_states" }),
        ),
        uy: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        uz: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        vn: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        za: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
        zm: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal("simplified"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "simplified" }),
        ),
        zw: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              standard: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    place_of_supply_scheme: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("inbound_goods"),
                        Schema.Literal("standard"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "standard" }),
              ),
              type: Schema.Literal("standard"),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "default" }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      title: "country_options",
      description:
        "Specific options for a registration in the specified `country`.",
    }),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    expires_at: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "If set, the Tax Registration stops being active at this time. If not set, the Tax Registration will be active indefinitely. Timestamp measured in seconds since the Unix epoch.",
        format: "unix-time",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);
export type PostTaxRegistrationsInput = typeof PostTaxRegistrationsInput.Type;
export const GetTaxRegistrationsIdInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    id: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type GetTaxRegistrationsIdInput = typeof GetTaxRegistrationsIdInput.Type;
export const PostTaxRegistrationsIdInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      active_from: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("now"),
          Schema.Number.annotate({ format: "unix-time" }).check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ]).annotate({
          description:
            "Time at which the registration becomes active. It can be either `now` to indicate the current time, or a timestamp measured in seconds since the Unix epoch.",
        }),
      ),
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      expires_at: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("now"),
          Schema.Number.annotate({ format: "unix-time" }).check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
          Schema.Literal(""),
        ]).annotate({
          description:
            "If set, the registration stops being active at this time. If not set, the registration will be active indefinitely. It can be either `now` to indicate the current time, or a timestamp measured in seconds since the Unix epoch.",
        }),
      ),
      id: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type PostTaxRegistrationsIdInput =
  typeof PostTaxRegistrationsIdInput.Type;
export const GetTaxRegistrationsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripetax_registration),
      has_more: Schema.Boolean.annotate({
        description:
          "True if this list has another page of items after this one that can be fetched.",
      }),
      object: Schema.Literal("list").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      }),
      url: Schema.String.annotate({
        description: "The URL where this list can be accessed.",
      }).check(Schema.isMaxCodePoints(5000), schemaPattern_43),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "TaxProductRegistrationsResourceTaxRegistrationList",
    description: "",
  }),
);
export type GetTaxRegistrationsOutput = typeof GetTaxRegistrationsOutput.Type;
export const PostTaxRegistrationsOutput = /* @__PURE__ */ initializeSchema(
  () => Stripetax_registration,
);
export type PostTaxRegistrationsOutput = typeof PostTaxRegistrationsOutput.Type;
export const GetTaxRegistrationsIdOutput = PostTaxRegistrationsOutput;
export type GetTaxRegistrationsIdOutput =
  typeof GetTaxRegistrationsIdOutput.Type;
export const PostTaxRegistrationsIdOutput = PostTaxRegistrationsOutput;
export type PostTaxRegistrationsIdOutput =
  typeof PostTaxRegistrationsIdOutput.Type;
export const GetTaxRegistrationsError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetTaxRegistrationsError = typeof GetTaxRegistrationsError.Type;
export const PostTaxRegistrationsError = GetTaxRegistrationsError;
export type PostTaxRegistrationsError = typeof PostTaxRegistrationsError.Type;
export const GetTaxRegistrationsIdError = GetTaxRegistrationsError;
export type GetTaxRegistrationsIdError = typeof GetTaxRegistrationsIdError.Type;
export const PostTaxRegistrationsIdError = GetTaxRegistrationsError;
export type PostTaxRegistrationsIdError =
  typeof PostTaxRegistrationsIdError.Type;

/**
 * The GetTaxRegistrationsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTaxRegistrationsOperation: StripeOperation & {
  readonly input: typeof GetTaxRegistrationsInput;
  readonly output: typeof GetTaxRegistrationsOutput;
  readonly error: typeof GetTaxRegistrationsError;
} = {
  name: "GetTaxRegistrations",
  method: "GET",
  path: "/v1/tax/registrations",
  pathParameters: [],
  queryParameters: [
    "ending_before",
    "expand",
    "limit",
    "starting_after",
    "status",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTaxRegistrationsInput,
  output: GetTaxRegistrationsOutput,
  error: GetTaxRegistrationsError,
};
/**
 * The PostTaxRegistrationsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTaxRegistrationsOperation: StripeOperation & {
  readonly input: typeof PostTaxRegistrationsInput;
  readonly output: typeof PostTaxRegistrationsOutput;
  readonly error: typeof PostTaxRegistrationsError;
} = {
  name: "PostTaxRegistrations",
  method: "POST",
  path: "/v1/tax/registrations",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTaxRegistrationsInput,
  output: PostTaxRegistrationsOutput,
  error: PostTaxRegistrationsError,
};
/**
 * The GetTaxRegistrationsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTaxRegistrationsIdOperation: StripeOperation & {
  readonly input: typeof GetTaxRegistrationsIdInput;
  readonly output: typeof GetTaxRegistrationsIdOutput;
  readonly error: typeof GetTaxRegistrationsIdError;
} = {
  name: "GetTaxRegistrationsId",
  method: "GET",
  path: "/v1/tax/registrations/{id}",
  pathParameters: ["id"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTaxRegistrationsIdInput,
  output: GetTaxRegistrationsIdOutput,
  error: GetTaxRegistrationsIdError,
};
/**
 * The PostTaxRegistrationsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTaxRegistrationsIdOperation: StripeOperation & {
  readonly input: typeof PostTaxRegistrationsIdInput;
  readonly output: typeof PostTaxRegistrationsIdOutput;
  readonly error: typeof PostTaxRegistrationsIdError;
} = {
  name: "PostTaxRegistrationsId",
  method: "POST",
  path: "/v1/tax/registrations/{id}",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTaxRegistrationsIdInput,
  output: PostTaxRegistrationsIdOutput,
  error: PostTaxRegistrationsIdError,
};
/**
 * The makeTaxRegistrationsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeTaxRegistrationsClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The GetTaxRegistrations function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetTaxRegistrations = Effect.fn(
      "taxRegistrations.GetTaxRegistrations",
    )(function* (input: GetTaxRegistrationsInput) {
      const response: GetTaxRegistrationsOutput = yield* client.invoke(
        GetTaxRegistrationsOperation,
        input,
      );
      return response;
    });
    /**
     * The PostTaxRegistrations function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTaxRegistrations = Effect.fn(
      "taxRegistrations.PostTaxRegistrations",
    )(function* (input: PostTaxRegistrationsInput) {
      const response: PostTaxRegistrationsOutput = yield* client.invoke(
        PostTaxRegistrationsOperation,
        input,
      );
      return response;
    });
    /**
     * The GetTaxRegistrationsId function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetTaxRegistrationsId = Effect.fn(
      "taxRegistrations.GetTaxRegistrationsId",
    )(function* (input: GetTaxRegistrationsIdInput) {
      const response: GetTaxRegistrationsIdOutput = yield* client.invoke(
        GetTaxRegistrationsIdOperation,
        input,
      );
      return response;
    });
    /**
     * The PostTaxRegistrationsId function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTaxRegistrationsId = Effect.fn(
      "taxRegistrations.PostTaxRegistrationsId",
    )(function* (input: PostTaxRegistrationsIdInput) {
      const response: PostTaxRegistrationsIdOutput = yield* client.invoke(
        PostTaxRegistrationsIdOperation,
        input,
      );
      return response;
    });
    return {
      GetTaxRegistrations,
      PostTaxRegistrations,
      GetTaxRegistrationsId,
      PostTaxRegistrationsId,
    };
  },
);
