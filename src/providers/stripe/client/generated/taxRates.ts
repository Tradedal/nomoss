// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripetax_rate } from "./models/catalog.js";
import { Stripeerror } from "./models/common.js";
import { schemaPattern_44 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetTaxRatesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    active: Schema.optionalKey(Schema.Boolean),
    created: Schema.optionalKey(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            gt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gte: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            lt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            lte: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "range_query_specs" }),
        Schema.Number.check(Schema.isInt()),
      ]),
    ),
    ending_before: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    inclusive: Schema.optionalKey(Schema.Boolean),
    limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    starting_after: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
  }),
);
export type GetTaxRatesInput = typeof GetTaxRatesInput.Type;
export const PostTaxRatesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Flag determining whether the tax rate is active or inactive (archived). Inactive tax rates cannot be used with new applications or Checkout Sessions, but will still work for subscriptions and invoices that already have it set.",
      }),
    ),
    country: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An arbitrary string attached to the tax rate for your internal use only. It will not be visible to your customers.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    display_name: Schema.String.annotate({
      description:
        "The display name of the tax rate, which will be shown to users.",
    }).check(Schema.isMaxCodePoints(50)),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    inclusive: Schema.Boolean.annotate({
      description: "This specifies if the tax rate is inclusive or exclusive.",
    }),
    jurisdiction: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The jurisdiction for the tax rate. You can use this label field for tax reporting purposes. It also appears on your customer\u2019s invoice.",
      }).check(Schema.isMaxCodePoints(50)),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.check(Schema.isMaxCodePoints(500)),
      ).annotate({
        description:
          "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
      }),
    ),
    percentage: Schema.Number.annotate({
      description: "This represents the tax rate percent out of 100.",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    state: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '[ISO 3166-2 subdivision code](https://en.wikipedia.org/wiki/ISO_3166-2), without country prefix. For example, "NY" for New York, United States.',
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    tax_type: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("admissions_tax"),
        Schema.Literal("amusement_tax"),
        Schema.Literal("attendance_tax"),
        Schema.Literal("communications_tax"),
        Schema.Literal("digital_excise_tax"),
        Schema.Literal("entertainment_tax"),
        Schema.Literal("get_fund"),
        Schema.Literal("gross_receipts_tax"),
        Schema.Literal("gst"),
        Schema.Literal("hospitality_tax"),
        Schema.Literal("hst"),
        Schema.Literal("igst"),
        Schema.Literal("jct"),
        Schema.Literal("lease_tax"),
        Schema.Literal("luxury_tax"),
        Schema.Literal("mass_transit_parking_tax"),
        Schema.Literal("nhil"),
        Schema.Literal("parking_tax"),
        Schema.Literal("pst"),
        Schema.Literal("qst"),
        Schema.Literal("resort_tax"),
        Schema.Literal("retail_delivery_fee"),
        Schema.Literal("rst"),
        Schema.Literal("sales_tax"),
        Schema.Literal("service_tax"),
        Schema.Literal("tourism_tax"),
        Schema.Literal("utility_users_tax"),
        Schema.Literal("vat"),
      ]).annotate({
        description: "The high-level tax type, such as `vat` or `sales_tax`.",
      }),
    ),
  }),
);
export type PostTaxRatesInput = typeof PostTaxRatesInput.Type;
export const GetTaxRatesTaxRateInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    tax_rate: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type GetTaxRatesTaxRateInput = typeof GetTaxRatesTaxRateInput.Type;
export const PostTaxRatesTaxRateInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Flag determining whether the tax rate is active or inactive (archived). Inactive tax rates cannot be used with new applications or Checkout Sessions, but will still work for subscriptions and invoices that already have it set.",
      }),
    ),
    country: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An arbitrary string attached to the tax rate for your internal use only. It will not be visible to your customers.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    display_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The display name of the tax rate, which will be shown to users.",
      }).check(Schema.isMaxCodePoints(50)),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    jurisdiction: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The jurisdiction for the tax rate. You can use this label field for tax reporting purposes. It also appears on your customer\u2019s invoice.",
      }).check(Schema.isMaxCodePoints(50)),
    ),
    metadata: Schema.optionalKey(
      Schema.Union([
        Schema.Record(
          Schema.String,
          Schema.String.check(Schema.isMaxCodePoints(500)),
        ),
        Schema.Literal(""),
      ]).annotate({
        description:
          "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
      }),
    ),
    state: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '[ISO 3166-2 subdivision code](https://en.wikipedia.org/wiki/ISO_3166-2), without country prefix. For example, "NY" for New York, United States.',
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    tax_type: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("admissions_tax"),
        Schema.Literal("amusement_tax"),
        Schema.Literal("attendance_tax"),
        Schema.Literal("communications_tax"),
        Schema.Literal("digital_excise_tax"),
        Schema.Literal("entertainment_tax"),
        Schema.Literal("get_fund"),
        Schema.Literal("gross_receipts_tax"),
        Schema.Literal("gst"),
        Schema.Literal("hospitality_tax"),
        Schema.Literal("hst"),
        Schema.Literal("igst"),
        Schema.Literal("jct"),
        Schema.Literal("lease_tax"),
        Schema.Literal("luxury_tax"),
        Schema.Literal("mass_transit_parking_tax"),
        Schema.Literal("nhil"),
        Schema.Literal("parking_tax"),
        Schema.Literal("pst"),
        Schema.Literal("qst"),
        Schema.Literal("resort_tax"),
        Schema.Literal("retail_delivery_fee"),
        Schema.Literal("rst"),
        Schema.Literal("sales_tax"),
        Schema.Literal("service_tax"),
        Schema.Literal("tourism_tax"),
        Schema.Literal("utility_users_tax"),
        Schema.Literal("vat"),
      ]).annotate({
        description: "The high-level tax type, such as `vat` or `sales_tax`.",
      }),
    ),
    tax_rate: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type PostTaxRatesTaxRateInput = typeof PostTaxRatesTaxRateInput.Type;
export const GetTaxRatesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripetax_rate),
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
      }).check(Schema.isMaxCodePoints(5000), schemaPattern_44),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "TaxRatesList", description: "" }),
);
export type GetTaxRatesOutput = typeof GetTaxRatesOutput.Type;
export const PostTaxRatesOutput = /* @__PURE__ */ initializeSchema(
  () => Stripetax_rate,
);
export type PostTaxRatesOutput = typeof PostTaxRatesOutput.Type;
export const GetTaxRatesTaxRateOutput = PostTaxRatesOutput;
export type GetTaxRatesTaxRateOutput = typeof GetTaxRatesTaxRateOutput.Type;
export const PostTaxRatesTaxRateOutput = PostTaxRatesOutput;
export type PostTaxRatesTaxRateOutput = typeof PostTaxRatesTaxRateOutput.Type;
export const GetTaxRatesError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetTaxRatesError = typeof GetTaxRatesError.Type;
export const PostTaxRatesError = GetTaxRatesError;
export type PostTaxRatesError = typeof PostTaxRatesError.Type;
export const GetTaxRatesTaxRateError = GetTaxRatesError;
export type GetTaxRatesTaxRateError = typeof GetTaxRatesTaxRateError.Type;
export const PostTaxRatesTaxRateError = GetTaxRatesError;
export type PostTaxRatesTaxRateError = typeof PostTaxRatesTaxRateError.Type;

/**
 * The GetTaxRatesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTaxRatesOperation: StripeOperation & {
  readonly input: typeof GetTaxRatesInput;
  readonly output: typeof GetTaxRatesOutput;
  readonly error: typeof GetTaxRatesError;
} = {
  name: "GetTaxRates",
  method: "GET",
  path: "/v1/tax_rates",
  pathParameters: [],
  queryParameters: [
    "active",
    "created",
    "ending_before",
    "expand",
    "inclusive",
    "limit",
    "starting_after",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTaxRatesInput,
  output: GetTaxRatesOutput,
  error: GetTaxRatesError,
};
/**
 * The PostTaxRatesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTaxRatesOperation: StripeOperation & {
  readonly input: typeof PostTaxRatesInput;
  readonly output: typeof PostTaxRatesOutput;
  readonly error: typeof PostTaxRatesError;
} = {
  name: "PostTaxRates",
  method: "POST",
  path: "/v1/tax_rates",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTaxRatesInput,
  output: PostTaxRatesOutput,
  error: PostTaxRatesError,
};
/**
 * The GetTaxRatesTaxRateOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTaxRatesTaxRateOperation: StripeOperation & {
  readonly input: typeof GetTaxRatesTaxRateInput;
  readonly output: typeof GetTaxRatesTaxRateOutput;
  readonly error: typeof GetTaxRatesTaxRateError;
} = {
  name: "GetTaxRatesTaxRate",
  method: "GET",
  path: "/v1/tax_rates/{tax_rate}",
  pathParameters: ["tax_rate"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTaxRatesTaxRateInput,
  output: GetTaxRatesTaxRateOutput,
  error: GetTaxRatesTaxRateError,
};
/**
 * The PostTaxRatesTaxRateOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTaxRatesTaxRateOperation: StripeOperation & {
  readonly input: typeof PostTaxRatesTaxRateInput;
  readonly output: typeof PostTaxRatesTaxRateOutput;
  readonly error: typeof PostTaxRatesTaxRateError;
} = {
  name: "PostTaxRatesTaxRate",
  method: "POST",
  path: "/v1/tax_rates/{tax_rate}",
  pathParameters: ["tax_rate"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTaxRatesTaxRateInput,
  output: PostTaxRatesTaxRateOutput,
  error: PostTaxRatesTaxRateError,
};
/**
 * The makeTaxRatesClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeTaxRatesClient = /* @__PURE__ */ Effect.gen(function* () {
  const client = yield* StripeClient;
  /**
   * The GetTaxRates function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetTaxRates = Effect.fn("taxRates.GetTaxRates")(function* (
    input: GetTaxRatesInput,
  ) {
    const response: GetTaxRatesOutput = yield* client.invoke(
      GetTaxRatesOperation,
      input,
    );
    return response;
  });
  /**
   * The PostTaxRates function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostTaxRates = Effect.fn("taxRates.PostTaxRates")(function* (
    input: PostTaxRatesInput,
  ) {
    const response: PostTaxRatesOutput = yield* client.invoke(
      PostTaxRatesOperation,
      input,
    );
    return response;
  });
  /**
   * The GetTaxRatesTaxRate function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetTaxRatesTaxRate = Effect.fn("taxRates.GetTaxRatesTaxRate")(
    function* (input: GetTaxRatesTaxRateInput) {
      const response: GetTaxRatesTaxRateOutput = yield* client.invoke(
        GetTaxRatesTaxRateOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The PostTaxRatesTaxRate function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostTaxRatesTaxRate = Effect.fn("taxRates.PostTaxRatesTaxRate")(
    function* (input: PostTaxRatesTaxRateInput) {
      const response: PostTaxRatesTaxRateOutput = yield* client.invoke(
        PostTaxRatesTaxRateOperation,
        input,
      );
      return response;
    },
  );
  return {
    GetTaxRates,
    PostTaxRates,
    GetTaxRatesTaxRate,
    PostTaxRatesTaxRate,
  };
});
