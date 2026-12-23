// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeerror, Stripetopup } from "./models/common.js";
import { schemaPattern_53 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetTopupsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    amount: Schema.optionalKey(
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
        Schema.Literal("canceled"),
        Schema.Literal("failed"),
        Schema.Literal("pending"),
        Schema.Literal("succeeded"),
      ]),
    ),
  }),
);
export type GetTopupsInput = typeof GetTopupsInput.Type;
export const PostTopupsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    amount: Schema.Number.annotate({
      description: "A positive integer representing how much to transfer.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    currency: Schema.String.annotate({
      description:
        "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
    }),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An arbitrary string attached to the object. Often useful for displaying to users.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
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
    payment_method: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of a PaymentMethod representing the payment method to be used for the top-up. A PaymentMethod of type `us_bank_account` can be used.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    payment_method_options: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          us_bank_account: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                network: Schema.Literal("ach"),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "us_bank_account_param" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "payment_method_options_param",
        description: "Payment method-specific configuration for this top-up.",
      }),
    ),
    source: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of a source to transfer funds from. For most users, this should be left unspecified which will use the bank account that was set up in the dashboard for the specified currency. While testing, this can be a test bank token (see [Testing Top-ups](https://docs.stripe.com/connect/testing#testing-top-ups)).",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    statement_descriptor: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Extra information about a top-up for the source's bank statement. Limited to 15 ASCII characters.",
      }).check(Schema.isMaxCodePoints(15)),
    ),
    transfer_group: Schema.optionalKey(
      Schema.String.annotate({
        description: "A string that identifies this top-up as part of a group.",
      }),
    ),
  }),
);
export type PostTopupsInput = typeof PostTopupsInput.Type;
export const GetTopupsTopupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    topup: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type GetTopupsTopupInput = typeof GetTopupsTopupInput.Type;
export const PostTopupsTopupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An arbitrary string attached to the object. Often useful for displaying to users.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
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
    topup: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type PostTopupsTopupInput = typeof PostTopupsTopupInput.Type;
export const PostTopupsTopupCancelInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    topup: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type PostTopupsTopupCancelInput = typeof PostTopupsTopupCancelInput.Type;
export const GetTopupsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripetopup),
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
      }).check(Schema.isMaxCodePoints(5000), schemaPattern_53),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "TopupList", description: "" }),
);
export type GetTopupsOutput = typeof GetTopupsOutput.Type;
export const PostTopupsOutput = /* @__PURE__ */ initializeSchema(
  () => Stripetopup,
);
export type PostTopupsOutput = typeof PostTopupsOutput.Type;
export const GetTopupsTopupOutput = PostTopupsOutput;
export type GetTopupsTopupOutput = typeof GetTopupsTopupOutput.Type;
export const PostTopupsTopupOutput = PostTopupsOutput;
export type PostTopupsTopupOutput = typeof PostTopupsTopupOutput.Type;
export const PostTopupsTopupCancelOutput = PostTopupsOutput;
export type PostTopupsTopupCancelOutput =
  typeof PostTopupsTopupCancelOutput.Type;
export const GetTopupsError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetTopupsError = typeof GetTopupsError.Type;
export const PostTopupsError = GetTopupsError;
export type PostTopupsError = typeof PostTopupsError.Type;
export const GetTopupsTopupError = GetTopupsError;
export type GetTopupsTopupError = typeof GetTopupsTopupError.Type;
export const PostTopupsTopupError = GetTopupsError;
export type PostTopupsTopupError = typeof PostTopupsTopupError.Type;
export const PostTopupsTopupCancelError = GetTopupsError;
export type PostTopupsTopupCancelError = typeof PostTopupsTopupCancelError.Type;

/**
 * The GetTopupsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTopupsOperation: StripeOperation & {
  readonly input: typeof GetTopupsInput;
  readonly output: typeof GetTopupsOutput;
  readonly error: typeof GetTopupsError;
} = {
  name: "GetTopups",
  method: "GET",
  path: "/v1/topups",
  pathParameters: [],
  queryParameters: [
    "amount",
    "created",
    "ending_before",
    "expand",
    "limit",
    "starting_after",
    "status",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTopupsInput,
  output: GetTopupsOutput,
  error: GetTopupsError,
};
/**
 * The PostTopupsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTopupsOperation: StripeOperation & {
  readonly input: typeof PostTopupsInput;
  readonly output: typeof PostTopupsOutput;
  readonly error: typeof PostTopupsError;
} = {
  name: "PostTopups",
  method: "POST",
  path: "/v1/topups",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTopupsInput,
  output: PostTopupsOutput,
  error: PostTopupsError,
};
/**
 * The GetTopupsTopupOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTopupsTopupOperation: StripeOperation & {
  readonly input: typeof GetTopupsTopupInput;
  readonly output: typeof GetTopupsTopupOutput;
  readonly error: typeof GetTopupsTopupError;
} = {
  name: "GetTopupsTopup",
  method: "GET",
  path: "/v1/topups/{topup}",
  pathParameters: ["topup"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTopupsTopupInput,
  output: GetTopupsTopupOutput,
  error: GetTopupsTopupError,
};
/**
 * The PostTopupsTopupOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTopupsTopupOperation: StripeOperation & {
  readonly input: typeof PostTopupsTopupInput;
  readonly output: typeof PostTopupsTopupOutput;
  readonly error: typeof PostTopupsTopupError;
} = {
  name: "PostTopupsTopup",
  method: "POST",
  path: "/v1/topups/{topup}",
  pathParameters: ["topup"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTopupsTopupInput,
  output: PostTopupsTopupOutput,
  error: PostTopupsTopupError,
};
/**
 * The PostTopupsTopupCancelOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTopupsTopupCancelOperation: StripeOperation & {
  readonly input: typeof PostTopupsTopupCancelInput;
  readonly output: typeof PostTopupsTopupCancelOutput;
  readonly error: typeof PostTopupsTopupCancelError;
} = {
  name: "PostTopupsTopupCancel",
  method: "POST",
  path: "/v1/topups/{topup}/cancel",
  pathParameters: ["topup"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTopupsTopupCancelInput,
  output: PostTopupsTopupCancelOutput,
  error: PostTopupsTopupCancelError,
};
/**
 * The makeTopupsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeTopupsClient = /* @__PURE__ */ Effect.gen(function* () {
  const client = yield* StripeClient;
  /**
   * The GetTopups function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetTopups = Effect.fn("topups.GetTopups")(function* (
    input: GetTopupsInput,
  ) {
    const response: GetTopupsOutput = yield* client.invoke(
      GetTopupsOperation,
      input,
    );
    return response;
  });
  /**
   * The PostTopups function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostTopups = Effect.fn("topups.PostTopups")(function* (
    input: PostTopupsInput,
  ) {
    const response: PostTopupsOutput = yield* client.invoke(
      PostTopupsOperation,
      input,
    );
    return response;
  });
  /**
   * The GetTopupsTopup function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetTopupsTopup = Effect.fn("topups.GetTopupsTopup")(function* (
    input: GetTopupsTopupInput,
  ) {
    const response: GetTopupsTopupOutput = yield* client.invoke(
      GetTopupsTopupOperation,
      input,
    );
    return response;
  });
  /**
   * The PostTopupsTopup function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostTopupsTopup = Effect.fn("topups.PostTopupsTopup")(function* (
    input: PostTopupsTopupInput,
  ) {
    const response: PostTopupsTopupOutput = yield* client.invoke(
      PostTopupsTopupOperation,
      input,
    );
    return response;
  });
  /**
   * The PostTopupsTopupCancel function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostTopupsTopupCancel = Effect.fn("topups.PostTopupsTopupCancel")(
    function* (input: PostTopupsTopupCancelInput) {
      const response: PostTopupsTopupCancelOutput = yield* client.invoke(
        PostTopupsTopupCancelOperation,
        input,
      );
      return response;
    },
  );
  return {
    GetTopups,
    PostTopups,
    GetTopupsTopup,
    PostTopupsTopup,
    PostTopupsTopupCancel,
  };
});
