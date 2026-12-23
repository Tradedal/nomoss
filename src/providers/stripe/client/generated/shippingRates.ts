// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeerror, Stripeshipping_rate } from "./models/common.js";
import { schemaPattern_38 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetShippingRatesInput = /* @__PURE__ */ initializeSchema(() =>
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
    currency: Schema.optionalKey(
      Schema.String.annotate({ format: "currency" }),
    ),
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
  }),
);
export type GetShippingRatesInput = typeof GetShippingRatesInput.Type;
export const PostShippingRatesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    delivery_estimate: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          maximum: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                unit: Schema.Union([
                  Schema.Literal("business_day"),
                  Schema.Literal("day"),
                  Schema.Literal("hour"),
                  Schema.Literal("month"),
                  Schema.Literal("week"),
                ]),
                value: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                  Schema.isLessThanOrEqualTo(2400).annotate({
                    expected: "a value less than or equal to 2400",
                  }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "delivery_estimate_bound" }),
          ),
          minimum: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                unit: Schema.Union([
                  Schema.Literal("business_day"),
                  Schema.Literal("day"),
                  Schema.Literal("hour"),
                  Schema.Literal("month"),
                  Schema.Literal("week"),
                ]),
                value: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                  Schema.isLessThanOrEqualTo(2400).annotate({
                    expected: "a value less than or equal to 2400",
                  }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "delivery_estimate_bound" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "delivery_estimate",
        description:
          "The estimated range for how long shipping will take, meant to be displayable to the customer. This will appear on CheckoutSessions.",
      }),
    ),
    display_name: Schema.String.annotate({
      description:
        "The name of the shipping rate, meant to be displayable to the customer. This will appear on CheckoutSessions.",
    }).check(Schema.isMaxCodePoints(100)),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    fixed_amount: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
          currency: Schema.String.annotate({ format: "currency" }),
          currency_options: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.StructWithRest(
                Schema.Struct({
                  amount: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0).annotate({
                      expected: "a value greater than or equal to 0",
                    }),
                  ),
                  tax_behavior: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("exclusive"),
                      Schema.Literal("inclusive"),
                      Schema.Literal("unspecified"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "currency_option" }),
            ).check(
              Schema.isMinProperties(1).annotate({
                expected: "a value with at least 1 entry",
              }),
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
        title: "fixed_amount",
        description:
          "Describes a fixed amount to charge for shipping. Must be present if type is `fixed_amount`.",
      }),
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
    tax_behavior: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("exclusive"),
        Schema.Literal("inclusive"),
        Schema.Literal("unspecified"),
      ]).annotate({
        description:
          "Specifies whether the rate is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`.",
      }),
    ),
    tax_code: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A [tax code](https://docs.stripe.com/tax/tax-categories) ID. The Shipping tax code is `txcd_92010001`.",
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literal("fixed_amount").annotate({
        description: "The type of calculation to use on the shipping rate.",
      }),
    ),
  }),
);
export type PostShippingRatesInput = typeof PostShippingRatesInput.Type;
export const GetShippingRatesShippingRateTokenInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      shipping_rate_token: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type GetShippingRatesShippingRateTokenInput =
  typeof GetShippingRatesShippingRateTokenInput.Type;
export const PostShippingRatesShippingRateTokenInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Whether the shipping rate can be used for new purchases. Defaults to `true`.",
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
      fixed_amount: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            currency_options: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.StructWithRest(
                  Schema.Struct({
                    amount: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0).annotate({
                          expected: "a value greater than or equal to 0",
                        }),
                      ),
                    ),
                    tax_behavior: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("exclusive"),
                        Schema.Literal("inclusive"),
                        Schema.Literal("unspecified"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "currency_option_update" }),
              ).check(
                Schema.isMinProperties(1).annotate({
                  expected: "a value with at least 1 entry",
                }),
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
          title: "fixed_amount_update",
          description:
            "Describes a fixed amount to charge for shipping. Must be present if type is `fixed_amount`.",
        }),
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
      tax_behavior: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("exclusive"),
          Schema.Literal("inclusive"),
          Schema.Literal("unspecified"),
        ]).annotate({
          description:
            "Specifies whether the rate is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`.",
        }),
      ),
      shipping_rate_token: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostShippingRatesShippingRateTokenInput =
  typeof PostShippingRatesShippingRateTokenInput.Type;
export const GetShippingRatesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripeshipping_rate),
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
      }).check(Schema.isMaxCodePoints(5000), schemaPattern_38),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "ShippingResourcesShippingRateList", description: "" }),
);
export type GetShippingRatesOutput = typeof GetShippingRatesOutput.Type;
export const PostShippingRatesOutput = /* @__PURE__ */ initializeSchema(
  () => Stripeshipping_rate,
);
export type PostShippingRatesOutput = typeof PostShippingRatesOutput.Type;
export const GetShippingRatesShippingRateTokenOutput = PostShippingRatesOutput;
export type GetShippingRatesShippingRateTokenOutput =
  typeof GetShippingRatesShippingRateTokenOutput.Type;
export const PostShippingRatesShippingRateTokenOutput = PostShippingRatesOutput;
export type PostShippingRatesShippingRateTokenOutput =
  typeof PostShippingRatesShippingRateTokenOutput.Type;
export const GetShippingRatesError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetShippingRatesError = typeof GetShippingRatesError.Type;
export const PostShippingRatesError = GetShippingRatesError;
export type PostShippingRatesError = typeof PostShippingRatesError.Type;
export const GetShippingRatesShippingRateTokenError = GetShippingRatesError;
export type GetShippingRatesShippingRateTokenError =
  typeof GetShippingRatesShippingRateTokenError.Type;
export const PostShippingRatesShippingRateTokenError = GetShippingRatesError;
export type PostShippingRatesShippingRateTokenError =
  typeof PostShippingRatesShippingRateTokenError.Type;

/**
 * The GetShippingRatesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetShippingRatesOperation: StripeOperation & {
  readonly input: typeof GetShippingRatesInput;
  readonly output: typeof GetShippingRatesOutput;
  readonly error: typeof GetShippingRatesError;
} = {
  name: "GetShippingRates",
  method: "GET",
  path: "/v1/shipping_rates",
  pathParameters: [],
  queryParameters: [
    "active",
    "created",
    "currency",
    "ending_before",
    "expand",
    "limit",
    "starting_after",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetShippingRatesInput,
  output: GetShippingRatesOutput,
  error: GetShippingRatesError,
};
/**
 * The PostShippingRatesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostShippingRatesOperation: StripeOperation & {
  readonly input: typeof PostShippingRatesInput;
  readonly output: typeof PostShippingRatesOutput;
  readonly error: typeof PostShippingRatesError;
} = {
  name: "PostShippingRates",
  method: "POST",
  path: "/v1/shipping_rates",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostShippingRatesInput,
  output: PostShippingRatesOutput,
  error: PostShippingRatesError,
};
/**
 * The GetShippingRatesShippingRateTokenOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetShippingRatesShippingRateTokenOperation: StripeOperation & {
  readonly input: typeof GetShippingRatesShippingRateTokenInput;
  readonly output: typeof GetShippingRatesShippingRateTokenOutput;
  readonly error: typeof GetShippingRatesShippingRateTokenError;
} = {
  name: "GetShippingRatesShippingRateToken",
  method: "GET",
  path: "/v1/shipping_rates/{shipping_rate_token}",
  pathParameters: ["shipping_rate_token"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetShippingRatesShippingRateTokenInput,
  output: GetShippingRatesShippingRateTokenOutput,
  error: GetShippingRatesShippingRateTokenError,
};
/**
 * The PostShippingRatesShippingRateTokenOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostShippingRatesShippingRateTokenOperation: StripeOperation & {
  readonly input: typeof PostShippingRatesShippingRateTokenInput;
  readonly output: typeof PostShippingRatesShippingRateTokenOutput;
  readonly error: typeof PostShippingRatesShippingRateTokenError;
} = {
  name: "PostShippingRatesShippingRateToken",
  method: "POST",
  path: "/v1/shipping_rates/{shipping_rate_token}",
  pathParameters: ["shipping_rate_token"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostShippingRatesShippingRateTokenInput,
  output: PostShippingRatesShippingRateTokenOutput,
  error: PostShippingRatesShippingRateTokenError,
};
/**
 * The makeShippingRatesClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeShippingRatesClient = /* @__PURE__ */ Effect.gen(function* () {
  const client = yield* StripeClient;
  /**
   * The GetShippingRates function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetShippingRates = Effect.fn("shippingRates.GetShippingRates")(
    function* (input: GetShippingRatesInput) {
      const response: GetShippingRatesOutput = yield* client.invoke(
        GetShippingRatesOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The PostShippingRates function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostShippingRates = Effect.fn("shippingRates.PostShippingRates")(
    function* (input: PostShippingRatesInput) {
      const response: PostShippingRatesOutput = yield* client.invoke(
        PostShippingRatesOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The GetShippingRatesShippingRateToken function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetShippingRatesShippingRateToken = Effect.fn(
    "shippingRates.GetShippingRatesShippingRateToken",
  )(function* (input: GetShippingRatesShippingRateTokenInput) {
    const response: GetShippingRatesShippingRateTokenOutput =
      yield* client.invoke(GetShippingRatesShippingRateTokenOperation, input);
    return response;
  });
  /**
   * The PostShippingRatesShippingRateToken function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostShippingRatesShippingRateToken = Effect.fn(
    "shippingRates.PostShippingRatesShippingRateToken",
  )(function* (input: PostShippingRatesShippingRateTokenInput) {
    const response: PostShippingRatesShippingRateTokenOutput =
      yield* client.invoke(PostShippingRatesShippingRateTokenOperation, input);
    return response;
  });
  return {
    GetShippingRates,
    PostShippingRates,
    GetShippingRatesShippingRateToken,
    PostShippingRatesShippingRateToken,
  };
});
