// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeclimate_order, Stripeerror } from "./models/common.js";
import { schemaPattern_10 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetClimateOrdersInput = /* @__PURE__ */ initializeSchema(() =>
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
  }),
);
export type GetClimateOrdersInput = typeof GetClimateOrdersInput.Type;
export const PostClimateOrdersInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    amount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Requested amount of carbon removal to purchase, in the order currency's smallest unit (for example, 1000 for 10.00 USD), including fees. Stripe orders the largest quantity that fits within this amount, so the order's total can differ from it slightly because of currency rounding. Either this or `metric_tons` must be specified.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    beneficiary: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          public_name: Schema.String.check(Schema.isMaxCodePoints(5000)),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "beneficiary_params",
        description:
          "Publicly sharable reference for the end beneficiary of carbon removal. Assumed to be the Stripe account if not set.",
      }),
    ),
    currency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Request currency for the order as a three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a supported [settlement currency for your account](https://stripe.com/docs/currencies). If omitted, the account's default currency will be used.",
      }).check(Schema.isMaxCodePoints(5000)),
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
    metric_tons: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Requested number of tons for the order. Either this or `amount` must be specified.",
        format: "decimal",
      }),
    ),
    product: Schema.String.annotate({
      description: "Unique identifier of the Climate product.",
    }).check(Schema.isMaxCodePoints(5000)),
  }),
);
export type PostClimateOrdersInput = typeof PostClimateOrdersInput.Type;
export const GetClimateOrdersOrderInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    order: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type GetClimateOrdersOrderInput = typeof GetClimateOrdersOrderInput.Type;
export const PostClimateOrdersOrderInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      beneficiary: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              public_name: Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.Literal(""),
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "beneficiary_params" }),
          Schema.Literal(""),
        ]).annotate({
          description:
            "Publicly sharable reference for the end beneficiary of carbon removal. Assumed to be the Stripe account if not set.",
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
        Schema.Record(
          Schema.String,
          Schema.String.check(Schema.isMaxCodePoints(500)),
        ).annotate({
          description:
            "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
        }),
      ),
      order: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type PostClimateOrdersOrderInput =
  typeof PostClimateOrdersOrderInput.Type;
export const PostClimateOrdersOrderCancelInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      order: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostClimateOrdersOrderCancelInput =
  typeof PostClimateOrdersOrderCancelInput.Type;
export const GetClimateOrdersOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripeclimate_order),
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
      }).check(Schema.isMaxCodePoints(5000), schemaPattern_10),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "ClimateRemovalsOrdersList", description: "" }),
);
export type GetClimateOrdersOutput = typeof GetClimateOrdersOutput.Type;
export const PostClimateOrdersOutput = /* @__PURE__ */ initializeSchema(
  () => Stripeclimate_order,
);
export type PostClimateOrdersOutput = typeof PostClimateOrdersOutput.Type;
export const GetClimateOrdersOrderOutput = PostClimateOrdersOutput;
export type GetClimateOrdersOrderOutput =
  typeof GetClimateOrdersOrderOutput.Type;
export const PostClimateOrdersOrderOutput = PostClimateOrdersOutput;
export type PostClimateOrdersOrderOutput =
  typeof PostClimateOrdersOrderOutput.Type;
export const PostClimateOrdersOrderCancelOutput = PostClimateOrdersOutput;
export type PostClimateOrdersOrderCancelOutput =
  typeof PostClimateOrdersOrderCancelOutput.Type;
export const GetClimateOrdersError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetClimateOrdersError = typeof GetClimateOrdersError.Type;
export const PostClimateOrdersError = GetClimateOrdersError;
export type PostClimateOrdersError = typeof PostClimateOrdersError.Type;
export const GetClimateOrdersOrderError = GetClimateOrdersError;
export type GetClimateOrdersOrderError = typeof GetClimateOrdersOrderError.Type;
export const PostClimateOrdersOrderError = GetClimateOrdersError;
export type PostClimateOrdersOrderError =
  typeof PostClimateOrdersOrderError.Type;
export const PostClimateOrdersOrderCancelError = GetClimateOrdersError;
export type PostClimateOrdersOrderCancelError =
  typeof PostClimateOrdersOrderCancelError.Type;

/**
 * The GetClimateOrdersOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetClimateOrdersOperation: StripeOperation & {
  readonly input: typeof GetClimateOrdersInput;
  readonly output: typeof GetClimateOrdersOutput;
  readonly error: typeof GetClimateOrdersError;
} = {
  name: "GetClimateOrders",
  method: "GET",
  path: "/v1/climate/orders",
  pathParameters: [],
  queryParameters: ["ending_before", "expand", "limit", "starting_after"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetClimateOrdersInput,
  output: GetClimateOrdersOutput,
  error: GetClimateOrdersError,
};
/**
 * The PostClimateOrdersOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostClimateOrdersOperation: StripeOperation & {
  readonly input: typeof PostClimateOrdersInput;
  readonly output: typeof PostClimateOrdersOutput;
  readonly error: typeof PostClimateOrdersError;
} = {
  name: "PostClimateOrders",
  method: "POST",
  path: "/v1/climate/orders",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostClimateOrdersInput,
  output: PostClimateOrdersOutput,
  error: PostClimateOrdersError,
};
/**
 * The GetClimateOrdersOrderOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetClimateOrdersOrderOperation: StripeOperation & {
  readonly input: typeof GetClimateOrdersOrderInput;
  readonly output: typeof GetClimateOrdersOrderOutput;
  readonly error: typeof GetClimateOrdersOrderError;
} = {
  name: "GetClimateOrdersOrder",
  method: "GET",
  path: "/v1/climate/orders/{order}",
  pathParameters: ["order"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetClimateOrdersOrderInput,
  output: GetClimateOrdersOrderOutput,
  error: GetClimateOrdersOrderError,
};
/**
 * The PostClimateOrdersOrderOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostClimateOrdersOrderOperation: StripeOperation & {
  readonly input: typeof PostClimateOrdersOrderInput;
  readonly output: typeof PostClimateOrdersOrderOutput;
  readonly error: typeof PostClimateOrdersOrderError;
} = {
  name: "PostClimateOrdersOrder",
  method: "POST",
  path: "/v1/climate/orders/{order}",
  pathParameters: ["order"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostClimateOrdersOrderInput,
  output: PostClimateOrdersOrderOutput,
  error: PostClimateOrdersOrderError,
};
/**
 * The PostClimateOrdersOrderCancelOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostClimateOrdersOrderCancelOperation: StripeOperation & {
  readonly input: typeof PostClimateOrdersOrderCancelInput;
  readonly output: typeof PostClimateOrdersOrderCancelOutput;
  readonly error: typeof PostClimateOrdersOrderCancelError;
} = {
  name: "PostClimateOrdersOrderCancel",
  method: "POST",
  path: "/v1/climate/orders/{order}/cancel",
  pathParameters: ["order"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostClimateOrdersOrderCancelInput,
  output: PostClimateOrdersOrderCancelOutput,
  error: PostClimateOrdersOrderCancelError,
};
/**
 * The makeClimateOrdersClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeClimateOrdersClient = /* @__PURE__ */ Effect.gen(function* () {
  const client = yield* StripeClient;
  /**
   * The GetClimateOrders function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetClimateOrders = Effect.fn("climateOrders.GetClimateOrders")(
    function* (input: GetClimateOrdersInput) {
      const response: GetClimateOrdersOutput = yield* client.invoke(
        GetClimateOrdersOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The PostClimateOrders function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostClimateOrders = Effect.fn("climateOrders.PostClimateOrders")(
    function* (input: PostClimateOrdersInput) {
      const response: PostClimateOrdersOutput = yield* client.invoke(
        PostClimateOrdersOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The GetClimateOrdersOrder function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetClimateOrdersOrder = Effect.fn(
    "climateOrders.GetClimateOrdersOrder",
  )(function* (input: GetClimateOrdersOrderInput) {
    const response: GetClimateOrdersOrderOutput = yield* client.invoke(
      GetClimateOrdersOrderOperation,
      input,
    );
    return response;
  });
  /**
   * The PostClimateOrdersOrder function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostClimateOrdersOrder = Effect.fn(
    "climateOrders.PostClimateOrdersOrder",
  )(function* (input: PostClimateOrdersOrderInput) {
    const response: PostClimateOrdersOrderOutput = yield* client.invoke(
      PostClimateOrdersOrderOperation,
      input,
    );
    return response;
  });
  /**
   * The PostClimateOrdersOrderCancel function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostClimateOrdersOrderCancel = Effect.fn(
    "climateOrders.PostClimateOrdersOrderCancel",
  )(function* (input: PostClimateOrdersOrderCancelInput) {
    const response: PostClimateOrdersOrderCancelOutput = yield* client.invoke(
      PostClimateOrdersOrderCancelOperation,
      input,
    );
    return response;
  });
  return {
    GetClimateOrders,
    PostClimateOrders,
    GetClimateOrdersOrder,
    PostClimateOrdersOrder,
    PostClimateOrdersOrderCancel,
  };
});
