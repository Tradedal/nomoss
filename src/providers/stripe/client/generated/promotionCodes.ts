// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeerror, Stripepromotion_code } from "./models/common.js";
import { schemaPattern_31 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetPromotionCodesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    active: Schema.optionalKey(Schema.Boolean),
    code: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(5000))),
    coupon: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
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
    customer: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    customer_account: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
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
export type GetPromotionCodesInput = typeof GetPromotionCodesInput.Type;
export const PostPromotionCodesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the promotion code is currently active.",
      }),
    ),
    code: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The customer-facing code. Regardless of case, this code must be unique across all active promotion codes for a specific customer. Valid characters are lower case letters (a-z), upper case letters (A-Z), digits (0-9), dashes (-), and underscores (_).\n\nIf left blank, we will generate one automatically.",
      }).check(Schema.isMaxCodePoints(500)),
    ),
    customer: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The customer who can use this promotion code. If not set, all customers can use the promotion code.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    customer_account: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The account representing the customer who can use this promotion code. If not set, all customers can use the promotion code.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    expires_at: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The timestamp at which this promotion code will expire. If the coupon has specified a `redeem_by`, then this value cannot be after the coupon's `redeem_by`.",
        format: "unix-time",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    max_redemptions: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "A positive integer specifying the number of times the promotion code can be redeemed. If the coupon has specified a `max_redemptions`, then this value cannot be greater than the coupon's `max_redemptions`.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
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
    promotion: Schema.StructWithRest(
      Schema.Struct({
        coupon: Schema.optionalKey(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ),
        type: Schema.Literal("coupon"),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      title: "promotion",
      description: "The promotion referenced by this promotion code.",
    }),
    restrictions: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          currency_options: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.StructWithRest(
                Schema.Struct({
                  minimum_amount: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                      Schema.isLessThanOrEqualTo(999999999999).annotate({
                        expected: "a value less than or equal to 999999999999",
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
              ).annotate({ title: "currency_option" }),
            ).check(
              Schema.isMinProperties(1).annotate({
                expected: "a value with at least 1 entry",
              }),
            ),
          ),
          first_time_transaction: Schema.optionalKey(Schema.Boolean),
          minimum_amount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              Schema.isLessThanOrEqualTo(999999999999).annotate({
                expected: "a value less than or equal to 999999999999",
              }),
            ),
          ),
          minimum_amount_currency: Schema.optionalKey(
            Schema.String.annotate({ format: "currency" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "restrictions_params",
        description:
          "Settings that restrict the redemption of the promotion code.",
      }),
    ),
  }),
);
export type PostPromotionCodesInput = typeof PostPromotionCodesInput.Type;
export const GetPromotionCodesPromotionCodeInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      promotion_code: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type GetPromotionCodesPromotionCodeInput =
  typeof GetPromotionCodesPromotionCodeInput.Type;
export const PostPromotionCodesPromotionCodeInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Whether the promotion code is currently active. A promotion code can only be reactivated when the coupon is still valid and the promotion code is otherwise redeemable.",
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
      restrictions: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            currency_options: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.StructWithRest(
                  Schema.Struct({
                    minimum_amount: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                        Schema.isLessThanOrEqualTo(999999999999).annotate({
                          expected:
                            "a value less than or equal to 999999999999",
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
          title: "restrictions_params",
          description:
            "Settings that restrict the redemption of the promotion code.",
        }),
      ),
      promotion_code: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostPromotionCodesPromotionCodeInput =
  typeof PostPromotionCodesPromotionCodeInput.Type;
export const GetPromotionCodesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripepromotion_code),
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
      }).check(Schema.isMaxCodePoints(5000), schemaPattern_31),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "PromotionCodesResourcePromotionCodeList",
    description: "",
  }),
);
export type GetPromotionCodesOutput = typeof GetPromotionCodesOutput.Type;
export const PostPromotionCodesOutput = /* @__PURE__ */ initializeSchema(
  () => Stripepromotion_code,
);
export type PostPromotionCodesOutput = typeof PostPromotionCodesOutput.Type;
export const GetPromotionCodesPromotionCodeOutput = PostPromotionCodesOutput;
export type GetPromotionCodesPromotionCodeOutput =
  typeof GetPromotionCodesPromotionCodeOutput.Type;
export const PostPromotionCodesPromotionCodeOutput = PostPromotionCodesOutput;
export type PostPromotionCodesPromotionCodeOutput =
  typeof PostPromotionCodesPromotionCodeOutput.Type;
export const GetPromotionCodesError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetPromotionCodesError = typeof GetPromotionCodesError.Type;
export const PostPromotionCodesError = GetPromotionCodesError;
export type PostPromotionCodesError = typeof PostPromotionCodesError.Type;
export const GetPromotionCodesPromotionCodeError = GetPromotionCodesError;
export type GetPromotionCodesPromotionCodeError =
  typeof GetPromotionCodesPromotionCodeError.Type;
export const PostPromotionCodesPromotionCodeError = GetPromotionCodesError;
export type PostPromotionCodesPromotionCodeError =
  typeof PostPromotionCodesPromotionCodeError.Type;

/**
 * The GetPromotionCodesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetPromotionCodesOperation: StripeOperation & {
  readonly input: typeof GetPromotionCodesInput;
  readonly output: typeof GetPromotionCodesOutput;
  readonly error: typeof GetPromotionCodesError;
} = {
  name: "GetPromotionCodes",
  method: "GET",
  path: "/v1/promotion_codes",
  pathParameters: [],
  queryParameters: [
    "active",
    "code",
    "coupon",
    "created",
    "customer",
    "customer_account",
    "ending_before",
    "expand",
    "limit",
    "starting_after",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetPromotionCodesInput,
  output: GetPromotionCodesOutput,
  error: GetPromotionCodesError,
};
/**
 * The PostPromotionCodesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostPromotionCodesOperation: StripeOperation & {
  readonly input: typeof PostPromotionCodesInput;
  readonly output: typeof PostPromotionCodesOutput;
  readonly error: typeof PostPromotionCodesError;
} = {
  name: "PostPromotionCodes",
  method: "POST",
  path: "/v1/promotion_codes",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostPromotionCodesInput,
  output: PostPromotionCodesOutput,
  error: PostPromotionCodesError,
};
/**
 * The GetPromotionCodesPromotionCodeOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetPromotionCodesPromotionCodeOperation: StripeOperation & {
  readonly input: typeof GetPromotionCodesPromotionCodeInput;
  readonly output: typeof GetPromotionCodesPromotionCodeOutput;
  readonly error: typeof GetPromotionCodesPromotionCodeError;
} = {
  name: "GetPromotionCodesPromotionCode",
  method: "GET",
  path: "/v1/promotion_codes/{promotion_code}",
  pathParameters: ["promotion_code"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetPromotionCodesPromotionCodeInput,
  output: GetPromotionCodesPromotionCodeOutput,
  error: GetPromotionCodesPromotionCodeError,
};
/**
 * The PostPromotionCodesPromotionCodeOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostPromotionCodesPromotionCodeOperation: StripeOperation & {
  readonly input: typeof PostPromotionCodesPromotionCodeInput;
  readonly output: typeof PostPromotionCodesPromotionCodeOutput;
  readonly error: typeof PostPromotionCodesPromotionCodeError;
} = {
  name: "PostPromotionCodesPromotionCode",
  method: "POST",
  path: "/v1/promotion_codes/{promotion_code}",
  pathParameters: ["promotion_code"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostPromotionCodesPromotionCodeInput,
  output: PostPromotionCodesPromotionCodeOutput,
  error: PostPromotionCodesPromotionCodeError,
};
/**
 * The makePromotionCodesClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makePromotionCodesClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The GetPromotionCodes function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetPromotionCodes = Effect.fn("promotionCodes.GetPromotionCodes")(
      function* (input: GetPromotionCodesInput) {
        const response: GetPromotionCodesOutput = yield* client.invoke(
          GetPromotionCodesOperation,
          input,
        );
        return response;
      },
    );
    /**
     * The PostPromotionCodes function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostPromotionCodes = Effect.fn("promotionCodes.PostPromotionCodes")(
      function* (input: PostPromotionCodesInput) {
        const response: PostPromotionCodesOutput = yield* client.invoke(
          PostPromotionCodesOperation,
          input,
        );
        return response;
      },
    );
    /**
     * The GetPromotionCodesPromotionCode function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetPromotionCodesPromotionCode = Effect.fn(
      "promotionCodes.GetPromotionCodesPromotionCode",
    )(function* (input: GetPromotionCodesPromotionCodeInput) {
      const response: GetPromotionCodesPromotionCodeOutput =
        yield* client.invoke(GetPromotionCodesPromotionCodeOperation, input);
      return response;
    });
    /**
     * The PostPromotionCodesPromotionCode function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostPromotionCodesPromotionCode = Effect.fn(
      "promotionCodes.PostPromotionCodesPromotionCode",
    )(function* (input: PostPromotionCodesPromotionCodeInput) {
      const response: PostPromotionCodesPromotionCodeOutput =
        yield* client.invoke(PostPromotionCodesPromotionCodeOperation, input);
      return response;
    });
    return {
      GetPromotionCodes,
      PostPromotionCodes,
      GetPromotionCodesPromotionCode,
      PostPromotionCodesPromotionCode,
    };
  },
);
