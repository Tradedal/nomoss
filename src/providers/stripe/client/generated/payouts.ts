// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeerror } from "./models/common.js";
import { Stripepayout } from "./models/transfers.js";
import { schemaPattern_27 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetPayoutsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arrival_date: Schema.optionalKey(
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
    destination: Schema.optionalKey(Schema.String),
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
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
  }),
);
export type GetPayoutsInput = typeof GetPayoutsInput.Type;
export const PostPayoutsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    amount: Schema.Number.annotate({
      description:
        "A positive integer in cents representing how much to pay out.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema.isLessThanOrEqualTo(99999999999999).annotate({
        expected: "a value less than or equal to 99999999999999",
      }),
    ),
    currency: Schema.String.annotate({
      description:
        "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
      format: "currency",
    }),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An arbitrary string attached to the object. Often useful for displaying to users.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    destination: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of a bank account or a card to send the payout to. If you don't provide a destination, we use the default external account for the specified currency.",
      }),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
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
    method: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("instant"),
        Schema.Literal("standard"),
      ]).annotate({
        description:
          "The method used to send this payout, which is `standard` or `instant`. We support `instant` for payouts to debit cards and bank accounts in certain countries. Learn more about [bank support for Instant Payouts](https://stripe.com/docs/payouts/instant-payouts-banks).",
      }),
    ),
    payout_method: Schema.optionalKey(
      Schema.String.annotate({
        description: "The ID of a v2 FinancialAccount to send funds to.",
      }),
    ),
    source_type: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("bank_account"),
        Schema.Literal("card"),
        Schema.Literal("fpx"),
      ]).annotate({
        description:
          "The balance type of your Stripe balance to draw this payout from. Balances for different payment sources are kept separately. You can find the amounts with the Balances API. One of `bank_account`, `card`, or `fpx`.",
      }),
    ),
    statement_descriptor: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A string that displays on the recipient's bank or card statement (up to 22 characters). A `statement_descriptor` that's longer than 22 characters return an error. Most banks truncate this information and display it inconsistently. Some banks might not display it at all. For US ACH payouts, this maps to the ACH Company Entry Description field, which the NACHA standard limits to 10 characters. Stripe truncates descriptors longer than 10 characters for US ACH payouts.",
      }).check(Schema.isMaxCodePoints(22)),
    ),
  }),
);
export type PostPayoutsInput = typeof PostPayoutsInput.Type;
export const GetPayoutsPayoutInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    payout: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type GetPayoutsPayoutInput = typeof GetPayoutsPayoutInput.Type;
export const PostPayoutsPayoutInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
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
    payout: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type PostPayoutsPayoutInput = typeof PostPayoutsPayoutInput.Type;
export const PostPayoutsPayoutCancelInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      payout: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type PostPayoutsPayoutCancelInput =
  typeof PostPayoutsPayoutCancelInput.Type;
export const PostPayoutsPayoutReverseInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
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
      payout: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type PostPayoutsPayoutReverseInput =
  typeof PostPayoutsPayoutReverseInput.Type;
export const GetPayoutsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripepayout),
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
      }).check(Schema.isMaxCodePoints(5000), schemaPattern_27),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "PayoutList", description: "" }),
);
export type GetPayoutsOutput = typeof GetPayoutsOutput.Type;
export const PostPayoutsOutput = /* @__PURE__ */ initializeSchema(
  () => Stripepayout,
);
export type PostPayoutsOutput = typeof PostPayoutsOutput.Type;
export const GetPayoutsPayoutOutput = PostPayoutsOutput;
export type GetPayoutsPayoutOutput = typeof GetPayoutsPayoutOutput.Type;
export const PostPayoutsPayoutOutput = PostPayoutsOutput;
export type PostPayoutsPayoutOutput = typeof PostPayoutsPayoutOutput.Type;
export const PostPayoutsPayoutCancelOutput = PostPayoutsOutput;
export type PostPayoutsPayoutCancelOutput =
  typeof PostPayoutsPayoutCancelOutput.Type;
export const PostPayoutsPayoutReverseOutput = PostPayoutsOutput;
export type PostPayoutsPayoutReverseOutput =
  typeof PostPayoutsPayoutReverseOutput.Type;
export const GetPayoutsError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetPayoutsError = typeof GetPayoutsError.Type;
export const PostPayoutsError = GetPayoutsError;
export type PostPayoutsError = typeof PostPayoutsError.Type;
export const GetPayoutsPayoutError = GetPayoutsError;
export type GetPayoutsPayoutError = typeof GetPayoutsPayoutError.Type;
export const PostPayoutsPayoutError = GetPayoutsError;
export type PostPayoutsPayoutError = typeof PostPayoutsPayoutError.Type;
export const PostPayoutsPayoutCancelError = GetPayoutsError;
export type PostPayoutsPayoutCancelError =
  typeof PostPayoutsPayoutCancelError.Type;
export const PostPayoutsPayoutReverseError = GetPayoutsError;
export type PostPayoutsPayoutReverseError =
  typeof PostPayoutsPayoutReverseError.Type;

/**
 * The GetPayoutsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetPayoutsOperation: StripeOperation & {
  readonly input: typeof GetPayoutsInput;
  readonly output: typeof GetPayoutsOutput;
  readonly error: typeof GetPayoutsError;
} = {
  name: "GetPayouts",
  method: "GET",
  path: "/v1/payouts",
  pathParameters: [],
  queryParameters: [
    "arrival_date",
    "created",
    "destination",
    "ending_before",
    "expand",
    "limit",
    "starting_after",
    "status",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetPayoutsInput,
  output: GetPayoutsOutput,
  error: GetPayoutsError,
};
/**
 * The PostPayoutsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostPayoutsOperation: StripeOperation & {
  readonly input: typeof PostPayoutsInput;
  readonly output: typeof PostPayoutsOutput;
  readonly error: typeof PostPayoutsError;
} = {
  name: "PostPayouts",
  method: "POST",
  path: "/v1/payouts",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostPayoutsInput,
  output: PostPayoutsOutput,
  error: PostPayoutsError,
};
/**
 * The GetPayoutsPayoutOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetPayoutsPayoutOperation: StripeOperation & {
  readonly input: typeof GetPayoutsPayoutInput;
  readonly output: typeof GetPayoutsPayoutOutput;
  readonly error: typeof GetPayoutsPayoutError;
} = {
  name: "GetPayoutsPayout",
  method: "GET",
  path: "/v1/payouts/{payout}",
  pathParameters: ["payout"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetPayoutsPayoutInput,
  output: GetPayoutsPayoutOutput,
  error: GetPayoutsPayoutError,
};
/**
 * The PostPayoutsPayoutOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostPayoutsPayoutOperation: StripeOperation & {
  readonly input: typeof PostPayoutsPayoutInput;
  readonly output: typeof PostPayoutsPayoutOutput;
  readonly error: typeof PostPayoutsPayoutError;
} = {
  name: "PostPayoutsPayout",
  method: "POST",
  path: "/v1/payouts/{payout}",
  pathParameters: ["payout"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostPayoutsPayoutInput,
  output: PostPayoutsPayoutOutput,
  error: PostPayoutsPayoutError,
};
/**
 * The PostPayoutsPayoutCancelOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostPayoutsPayoutCancelOperation: StripeOperation & {
  readonly input: typeof PostPayoutsPayoutCancelInput;
  readonly output: typeof PostPayoutsPayoutCancelOutput;
  readonly error: typeof PostPayoutsPayoutCancelError;
} = {
  name: "PostPayoutsPayoutCancel",
  method: "POST",
  path: "/v1/payouts/{payout}/cancel",
  pathParameters: ["payout"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostPayoutsPayoutCancelInput,
  output: PostPayoutsPayoutCancelOutput,
  error: PostPayoutsPayoutCancelError,
};
/**
 * The PostPayoutsPayoutReverseOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostPayoutsPayoutReverseOperation: StripeOperation & {
  readonly input: typeof PostPayoutsPayoutReverseInput;
  readonly output: typeof PostPayoutsPayoutReverseOutput;
  readonly error: typeof PostPayoutsPayoutReverseError;
} = {
  name: "PostPayoutsPayoutReverse",
  method: "POST",
  path: "/v1/payouts/{payout}/reverse",
  pathParameters: ["payout"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostPayoutsPayoutReverseInput,
  output: PostPayoutsPayoutReverseOutput,
  error: PostPayoutsPayoutReverseError,
};
/**
 * The makePayoutsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makePayoutsClient = /* @__PURE__ */ Effect.gen(function* () {
  const client = yield* StripeClient;
  /**
   * The GetPayouts function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetPayouts = Effect.fn("payouts.GetPayouts")(function* (
    input: GetPayoutsInput,
  ) {
    const response: GetPayoutsOutput = yield* client.invoke(
      GetPayoutsOperation,
      input,
    );
    return response;
  });
  /**
   * The PostPayouts function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostPayouts = Effect.fn("payouts.PostPayouts")(function* (
    input: PostPayoutsInput,
  ) {
    const response: PostPayoutsOutput = yield* client.invoke(
      PostPayoutsOperation,
      input,
    );
    return response;
  });
  /**
   * The GetPayoutsPayout function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetPayoutsPayout = Effect.fn("payouts.GetPayoutsPayout")(function* (
    input: GetPayoutsPayoutInput,
  ) {
    const response: GetPayoutsPayoutOutput = yield* client.invoke(
      GetPayoutsPayoutOperation,
      input,
    );
    return response;
  });
  /**
   * The PostPayoutsPayout function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostPayoutsPayout = Effect.fn("payouts.PostPayoutsPayout")(function* (
    input: PostPayoutsPayoutInput,
  ) {
    const response: PostPayoutsPayoutOutput = yield* client.invoke(
      PostPayoutsPayoutOperation,
      input,
    );
    return response;
  });
  /**
   * The PostPayoutsPayoutCancel function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostPayoutsPayoutCancel = Effect.fn("payouts.PostPayoutsPayoutCancel")(
    function* (input: PostPayoutsPayoutCancelInput) {
      const response: PostPayoutsPayoutCancelOutput = yield* client.invoke(
        PostPayoutsPayoutCancelOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The PostPayoutsPayoutReverse function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostPayoutsPayoutReverse = Effect.fn(
    "payouts.PostPayoutsPayoutReverse",
  )(function* (input: PostPayoutsPayoutReverseInput) {
    const response: PostPayoutsPayoutReverseOutput = yield* client.invoke(
      PostPayoutsPayoutReverseOperation,
      input,
    );
    return response;
  });
  return {
    GetPayouts,
    PostPayouts,
    GetPayoutsPayout,
    PostPayoutsPayout,
    PostPayoutsPayoutCancel,
    PostPayoutsPayoutReverse,
  };
});
