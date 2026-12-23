// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeerror } from "./models/common.js";
import { Stripetreasury_credit_reversal } from "./models/treasury.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetTreasuryCreditReversalsInput = /* @__PURE__ */ initializeSchema(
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
      received_credit: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      starting_after: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      status: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("canceled"),
          Schema.Literal("posted"),
          Schema.Literal("processing"),
        ]),
      ),
    }),
);
export type GetTreasuryCreditReversalsInput =
  typeof GetTreasuryCreditReversalsInput.Type;
export const PostTreasuryCreditReversalsInput =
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
      metadata: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.check(Schema.isMaxCodePoints(500)),
        ).annotate({
          description:
            "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
        }),
      ),
      received_credit: Schema.String.annotate({
        description: "The ReceivedCredit to reverse.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostTreasuryCreditReversalsInput =
  typeof PostTreasuryCreditReversalsInput.Type;
export const GetTreasuryCreditReversalsCreditReversalInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      credit_reversal: Schema.String.check(Schema.isMaxCodePoints(5000)),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
    }),
  );
export type GetTreasuryCreditReversalsCreditReversalInput =
  typeof GetTreasuryCreditReversalsCreditReversalInput.Type;
export const GetTreasuryCreditReversalsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripetreasury_credit_reversal).annotate({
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
      title: "TreasuryReceivedCreditsResourceCreditReversalList",
      description: "",
    }),
  );
export type GetTreasuryCreditReversalsOutput =
  typeof GetTreasuryCreditReversalsOutput.Type;
export const PostTreasuryCreditReversalsOutput =
  /* @__PURE__ */ initializeSchema(() => Stripetreasury_credit_reversal);
export type PostTreasuryCreditReversalsOutput =
  typeof PostTreasuryCreditReversalsOutput.Type;
export const GetTreasuryCreditReversalsCreditReversalOutput =
  PostTreasuryCreditReversalsOutput;
export type GetTreasuryCreditReversalsCreditReversalOutput =
  typeof GetTreasuryCreditReversalsCreditReversalOutput.Type;
export const GetTreasuryCreditReversalsError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetTreasuryCreditReversalsError =
  typeof GetTreasuryCreditReversalsError.Type;
export const PostTreasuryCreditReversalsError = GetTreasuryCreditReversalsError;
export type PostTreasuryCreditReversalsError =
  typeof PostTreasuryCreditReversalsError.Type;
export const GetTreasuryCreditReversalsCreditReversalError =
  GetTreasuryCreditReversalsError;
export type GetTreasuryCreditReversalsCreditReversalError =
  typeof GetTreasuryCreditReversalsCreditReversalError.Type;

/**
 * The GetTreasuryCreditReversalsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTreasuryCreditReversalsOperation: StripeOperation & {
  readonly input: typeof GetTreasuryCreditReversalsInput;
  readonly output: typeof GetTreasuryCreditReversalsOutput;
  readonly error: typeof GetTreasuryCreditReversalsError;
} = {
  name: "GetTreasuryCreditReversals",
  method: "GET",
  path: "/v1/treasury/credit_reversals",
  pathParameters: [],
  queryParameters: [
    "ending_before",
    "expand",
    "financial_account",
    "limit",
    "received_credit",
    "starting_after",
    "status",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTreasuryCreditReversalsInput,
  output: GetTreasuryCreditReversalsOutput,
  error: GetTreasuryCreditReversalsError,
};
/**
 * The PostTreasuryCreditReversalsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTreasuryCreditReversalsOperation: StripeOperation & {
  readonly input: typeof PostTreasuryCreditReversalsInput;
  readonly output: typeof PostTreasuryCreditReversalsOutput;
  readonly error: typeof PostTreasuryCreditReversalsError;
} = {
  name: "PostTreasuryCreditReversals",
  method: "POST",
  path: "/v1/treasury/credit_reversals",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTreasuryCreditReversalsInput,
  output: PostTreasuryCreditReversalsOutput,
  error: PostTreasuryCreditReversalsError,
};
/**
 * The GetTreasuryCreditReversalsCreditReversalOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTreasuryCreditReversalsCreditReversalOperation: StripeOperation & {
  readonly input: typeof GetTreasuryCreditReversalsCreditReversalInput;
  readonly output: typeof GetTreasuryCreditReversalsCreditReversalOutput;
  readonly error: typeof GetTreasuryCreditReversalsCreditReversalError;
} = {
  name: "GetTreasuryCreditReversalsCreditReversal",
  method: "GET",
  path: "/v1/treasury/credit_reversals/{credit_reversal}",
  pathParameters: ["credit_reversal"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTreasuryCreditReversalsCreditReversalInput,
  output: GetTreasuryCreditReversalsCreditReversalOutput,
  error: GetTreasuryCreditReversalsCreditReversalError,
};
/**
 * The makeTreasuryCreditReversalsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeTreasuryCreditReversalsClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The GetTreasuryCreditReversals function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetTreasuryCreditReversals = Effect.fn(
      "treasuryCreditReversals.GetTreasuryCreditReversals",
    )(function* (input: GetTreasuryCreditReversalsInput) {
      const response: GetTreasuryCreditReversalsOutput = yield* client.invoke(
        GetTreasuryCreditReversalsOperation,
        input,
      );
      return response;
    });
    /**
     * The PostTreasuryCreditReversals function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTreasuryCreditReversals = Effect.fn(
      "treasuryCreditReversals.PostTreasuryCreditReversals",
    )(function* (input: PostTreasuryCreditReversalsInput) {
      const response: PostTreasuryCreditReversalsOutput = yield* client.invoke(
        PostTreasuryCreditReversalsOperation,
        input,
      );
      return response;
    });
    /**
     * The GetTreasuryCreditReversalsCreditReversal function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetTreasuryCreditReversalsCreditReversal = Effect.fn(
      "treasuryCreditReversals.GetTreasuryCreditReversalsCreditReversal",
    )(function* (input: GetTreasuryCreditReversalsCreditReversalInput) {
      const response: GetTreasuryCreditReversalsCreditReversalOutput =
        yield* client.invoke(
          GetTreasuryCreditReversalsCreditReversalOperation,
          input,
        );
      return response;
    });
    return {
      GetTreasuryCreditReversals,
      PostTreasuryCreditReversals,
      GetTreasuryCreditReversalsCreditReversal,
    };
  },
);
