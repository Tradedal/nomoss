// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeerror } from "./models/common.js";
import { Stripetreasury_debit_reversal } from "./models/treasury.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetTreasuryDebitReversalsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ending_before: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      financial_account: Schema.String,
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      received_debit: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      resolution: Schema.optionalKey(
        Schema.Union([Schema.Literal("lost"), Schema.Literal("won")]),
      ),
      starting_after: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      status: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("canceled"),
          Schema.Literal("completed"),
          Schema.Literal("processing"),
        ]),
      ),
    }),
);
export type GetTreasuryDebitReversalsInput =
  typeof GetTreasuryDebitReversalsInput.Type;
export const PostTreasuryDebitReversalsInput = /* @__PURE__ */ initializeSchema(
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
      received_debit: Schema.String.annotate({
        description: "The ReceivedDebit to reverse.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
);
export type PostTreasuryDebitReversalsInput =
  typeof PostTreasuryDebitReversalsInput.Type;
export const GetTreasuryDebitReversalsDebitReversalInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      debit_reversal: Schema.String.check(Schema.isMaxCodePoints(5000)),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
    }),
  );
export type GetTreasuryDebitReversalsDebitReversalInput =
  typeof GetTreasuryDebitReversalsDebitReversalInput.Type;
export const GetTreasuryDebitReversalsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripetreasury_debit_reversal).annotate({
          description: "Details about each object.",
        }),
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
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      title: "TreasuryReceivedDebitsResourceDebitReversalList",
      description: "",
    }),
);
export type GetTreasuryDebitReversalsOutput =
  typeof GetTreasuryDebitReversalsOutput.Type;
export const PostTreasuryDebitReversalsOutput =
  /* @__PURE__ */ initializeSchema(() => Stripetreasury_debit_reversal);
export type PostTreasuryDebitReversalsOutput =
  typeof PostTreasuryDebitReversalsOutput.Type;
export const GetTreasuryDebitReversalsDebitReversalOutput =
  PostTreasuryDebitReversalsOutput;
export type GetTreasuryDebitReversalsDebitReversalOutput =
  typeof GetTreasuryDebitReversalsDebitReversalOutput.Type;
export const GetTreasuryDebitReversalsError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetTreasuryDebitReversalsError =
  typeof GetTreasuryDebitReversalsError.Type;
export const PostTreasuryDebitReversalsError = GetTreasuryDebitReversalsError;
export type PostTreasuryDebitReversalsError =
  typeof PostTreasuryDebitReversalsError.Type;
export const GetTreasuryDebitReversalsDebitReversalError =
  GetTreasuryDebitReversalsError;
export type GetTreasuryDebitReversalsDebitReversalError =
  typeof GetTreasuryDebitReversalsDebitReversalError.Type;

/**
 * The GetTreasuryDebitReversalsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTreasuryDebitReversalsOperation: StripeOperation & {
  readonly input: typeof GetTreasuryDebitReversalsInput;
  readonly output: typeof GetTreasuryDebitReversalsOutput;
  readonly error: typeof GetTreasuryDebitReversalsError;
} = {
  name: "GetTreasuryDebitReversals",
  method: "GET",
  path: "/v1/treasury/debit_reversals",
  pathParameters: [],
  queryParameters: [
    "ending_before",
    "expand",
    "financial_account",
    "limit",
    "received_debit",
    "resolution",
    "starting_after",
    "status",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTreasuryDebitReversalsInput,
  output: GetTreasuryDebitReversalsOutput,
  error: GetTreasuryDebitReversalsError,
};
/**
 * The PostTreasuryDebitReversalsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTreasuryDebitReversalsOperation: StripeOperation & {
  readonly input: typeof PostTreasuryDebitReversalsInput;
  readonly output: typeof PostTreasuryDebitReversalsOutput;
  readonly error: typeof PostTreasuryDebitReversalsError;
} = {
  name: "PostTreasuryDebitReversals",
  method: "POST",
  path: "/v1/treasury/debit_reversals",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTreasuryDebitReversalsInput,
  output: PostTreasuryDebitReversalsOutput,
  error: PostTreasuryDebitReversalsError,
};
/**
 * The GetTreasuryDebitReversalsDebitReversalOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTreasuryDebitReversalsDebitReversalOperation: StripeOperation & {
  readonly input: typeof GetTreasuryDebitReversalsDebitReversalInput;
  readonly output: typeof GetTreasuryDebitReversalsDebitReversalOutput;
  readonly error: typeof GetTreasuryDebitReversalsDebitReversalError;
} = {
  name: "GetTreasuryDebitReversalsDebitReversal",
  method: "GET",
  path: "/v1/treasury/debit_reversals/{debit_reversal}",
  pathParameters: ["debit_reversal"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTreasuryDebitReversalsDebitReversalInput,
  output: GetTreasuryDebitReversalsDebitReversalOutput,
  error: GetTreasuryDebitReversalsDebitReversalError,
};
/**
 * The makeTreasuryDebitReversalsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeTreasuryDebitReversalsClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The GetTreasuryDebitReversals function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetTreasuryDebitReversals = Effect.fn(
      "treasuryDebitReversals.GetTreasuryDebitReversals",
    )(function* (input: GetTreasuryDebitReversalsInput) {
      const response: GetTreasuryDebitReversalsOutput = yield* client.invoke(
        GetTreasuryDebitReversalsOperation,
        input,
      );
      return response;
    });
    /**
     * The PostTreasuryDebitReversals function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTreasuryDebitReversals = Effect.fn(
      "treasuryDebitReversals.PostTreasuryDebitReversals",
    )(function* (input: PostTreasuryDebitReversalsInput) {
      const response: PostTreasuryDebitReversalsOutput = yield* client.invoke(
        PostTreasuryDebitReversalsOperation,
        input,
      );
      return response;
    });
    /**
     * The GetTreasuryDebitReversalsDebitReversal function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetTreasuryDebitReversalsDebitReversal = Effect.fn(
      "treasuryDebitReversals.GetTreasuryDebitReversalsDebitReversal",
    )(function* (input: GetTreasuryDebitReversalsDebitReversalInput) {
      const response: GetTreasuryDebitReversalsDebitReversalOutput =
        yield* client.invoke(
          GetTreasuryDebitReversalsDebitReversalOperation,
          input,
        );
      return response;
    });
    return {
      GetTreasuryDebitReversals,
      PostTreasuryDebitReversals,
      GetTreasuryDebitReversalsDebitReversal,
    };
  },
);
