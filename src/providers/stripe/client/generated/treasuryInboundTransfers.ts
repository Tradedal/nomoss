// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeerror } from "./models/common.js";
import { Stripetreasury_inbound_transfer } from "./models/treasury.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetTreasuryInboundTransfersInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ending_before: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      financial_account: Schema.String,
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      starting_after: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      status: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("canceled"),
          Schema.Literal("failed"),
          Schema.Literal("processing"),
          Schema.Literal("succeeded"),
        ]),
      ),
    }),
  );
export type GetTreasuryInboundTransfersInput =
  typeof GetTreasuryInboundTransfersInput.Type;
export const PostTreasuryInboundTransfersInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      amount: Schema.Number.annotate({
        description: "Amount (in cents) to be transferred.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(9999999999).annotate({
          expected: "a value less than or equal to 9999999999",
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
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      financial_account: Schema.String.annotate({
        description: "The FinancialAccount to send funds to.",
      }),
      metadata: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.check(Schema.isMaxCodePoints(500)),
        ).annotate({
          description:
            "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
        }),
      ),
      origin_payment_method: Schema.String.annotate({
        description:
          "The origin payment method to be debited for the InboundTransfer.",
      }).check(Schema.isMaxCodePoints(5000)),
      statement_descriptor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The complete description that appears on your customers' statements. Maximum 10 characters. Can only include -#.$&*, spaces, and alphanumeric characters.",
        }).check(Schema.isMaxCodePoints(10)),
      ),
    }),
  );
export type PostTreasuryInboundTransfersInput =
  typeof PostTreasuryInboundTransfersInput.Type;
export const GetTreasuryInboundTransfersIdInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      id: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type GetTreasuryInboundTransfersIdInput =
  typeof GetTreasuryInboundTransfersIdInput.Type;
export const PostTreasuryInboundTransfersInboundTransferCancelInput =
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
      inbound_transfer: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostTreasuryInboundTransfersInboundTransferCancelInput =
  typeof PostTreasuryInboundTransfersInboundTransferCancelInput.Type;
export const GetTreasuryInboundTransfersOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripetreasury_inbound_transfer).annotate({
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
      title: "TreasuryInboundTransfersResourceInboundTransferList",
      description: "",
    }),
  );
export type GetTreasuryInboundTransfersOutput =
  typeof GetTreasuryInboundTransfersOutput.Type;
export const PostTreasuryInboundTransfersOutput =
  /* @__PURE__ */ initializeSchema(() => Stripetreasury_inbound_transfer);
export type PostTreasuryInboundTransfersOutput =
  typeof PostTreasuryInboundTransfersOutput.Type;
export const GetTreasuryInboundTransfersIdOutput =
  PostTreasuryInboundTransfersOutput;
export type GetTreasuryInboundTransfersIdOutput =
  typeof GetTreasuryInboundTransfersIdOutput.Type;
export const PostTreasuryInboundTransfersInboundTransferCancelOutput =
  PostTreasuryInboundTransfersOutput;
export type PostTreasuryInboundTransfersInboundTransferCancelOutput =
  typeof PostTreasuryInboundTransfersInboundTransferCancelOutput.Type;
export const GetTreasuryInboundTransfersError =
  /* @__PURE__ */ initializeSchema(() => Stripeerror);
export type GetTreasuryInboundTransfersError =
  typeof GetTreasuryInboundTransfersError.Type;
export const PostTreasuryInboundTransfersError =
  GetTreasuryInboundTransfersError;
export type PostTreasuryInboundTransfersError =
  typeof PostTreasuryInboundTransfersError.Type;
export const GetTreasuryInboundTransfersIdError =
  GetTreasuryInboundTransfersError;
export type GetTreasuryInboundTransfersIdError =
  typeof GetTreasuryInboundTransfersIdError.Type;
export const PostTreasuryInboundTransfersInboundTransferCancelError =
  GetTreasuryInboundTransfersError;
export type PostTreasuryInboundTransfersInboundTransferCancelError =
  typeof PostTreasuryInboundTransfersInboundTransferCancelError.Type;

/**
 * The GetTreasuryInboundTransfersOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTreasuryInboundTransfersOperation: StripeOperation & {
  readonly input: typeof GetTreasuryInboundTransfersInput;
  readonly output: typeof GetTreasuryInboundTransfersOutput;
  readonly error: typeof GetTreasuryInboundTransfersError;
} = {
  name: "GetTreasuryInboundTransfers",
  method: "GET",
  path: "/v1/treasury/inbound_transfers",
  pathParameters: [],
  queryParameters: [
    "ending_before",
    "expand",
    "financial_account",
    "limit",
    "starting_after",
    "status",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTreasuryInboundTransfersInput,
  output: GetTreasuryInboundTransfersOutput,
  error: GetTreasuryInboundTransfersError,
};
/**
 * The PostTreasuryInboundTransfersOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTreasuryInboundTransfersOperation: StripeOperation & {
  readonly input: typeof PostTreasuryInboundTransfersInput;
  readonly output: typeof PostTreasuryInboundTransfersOutput;
  readonly error: typeof PostTreasuryInboundTransfersError;
} = {
  name: "PostTreasuryInboundTransfers",
  method: "POST",
  path: "/v1/treasury/inbound_transfers",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTreasuryInboundTransfersInput,
  output: PostTreasuryInboundTransfersOutput,
  error: PostTreasuryInboundTransfersError,
};
/**
 * The GetTreasuryInboundTransfersIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTreasuryInboundTransfersIdOperation: StripeOperation & {
  readonly input: typeof GetTreasuryInboundTransfersIdInput;
  readonly output: typeof GetTreasuryInboundTransfersIdOutput;
  readonly error: typeof GetTreasuryInboundTransfersIdError;
} = {
  name: "GetTreasuryInboundTransfersId",
  method: "GET",
  path: "/v1/treasury/inbound_transfers/{id}",
  pathParameters: ["id"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTreasuryInboundTransfersIdInput,
  output: GetTreasuryInboundTransfersIdOutput,
  error: GetTreasuryInboundTransfersIdError,
};
/**
 * The PostTreasuryInboundTransfersInboundTransferCancelOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTreasuryInboundTransfersInboundTransferCancelOperation: StripeOperation & {
  readonly input: typeof PostTreasuryInboundTransfersInboundTransferCancelInput;
  readonly output: typeof PostTreasuryInboundTransfersInboundTransferCancelOutput;
  readonly error: typeof PostTreasuryInboundTransfersInboundTransferCancelError;
} = {
  name: "PostTreasuryInboundTransfersInboundTransferCancel",
  method: "POST",
  path: "/v1/treasury/inbound_transfers/{inbound_transfer}/cancel",
  pathParameters: ["inbound_transfer"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTreasuryInboundTransfersInboundTransferCancelInput,
  output: PostTreasuryInboundTransfersInboundTransferCancelOutput,
  error: PostTreasuryInboundTransfersInboundTransferCancelError,
};
/**
 * The makeTreasuryInboundTransfersClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeTreasuryInboundTransfersClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The GetTreasuryInboundTransfers function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetTreasuryInboundTransfers = Effect.fn(
      "treasuryInboundTransfers.GetTreasuryInboundTransfers",
    )(function* (input: GetTreasuryInboundTransfersInput) {
      const response: GetTreasuryInboundTransfersOutput = yield* client.invoke(
        GetTreasuryInboundTransfersOperation,
        input,
      );
      return response;
    });
    /**
     * The PostTreasuryInboundTransfers function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTreasuryInboundTransfers = Effect.fn(
      "treasuryInboundTransfers.PostTreasuryInboundTransfers",
    )(function* (input: PostTreasuryInboundTransfersInput) {
      const response: PostTreasuryInboundTransfersOutput = yield* client.invoke(
        PostTreasuryInboundTransfersOperation,
        input,
      );
      return response;
    });
    /**
     * The GetTreasuryInboundTransfersId function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetTreasuryInboundTransfersId = Effect.fn(
      "treasuryInboundTransfers.GetTreasuryInboundTransfersId",
    )(function* (input: GetTreasuryInboundTransfersIdInput) {
      const response: GetTreasuryInboundTransfersIdOutput =
        yield* client.invoke(GetTreasuryInboundTransfersIdOperation, input);
      return response;
    });
    /**
     * The PostTreasuryInboundTransfersInboundTransferCancel function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTreasuryInboundTransfersInboundTransferCancel = Effect.fn(
      "treasuryInboundTransfers.PostTreasuryInboundTransfersInboundTransferCancel",
    )(function* (
      input: PostTreasuryInboundTransfersInboundTransferCancelInput,
    ) {
      const response: PostTreasuryInboundTransfersInboundTransferCancelOutput =
        yield* client.invoke(
          PostTreasuryInboundTransfersInboundTransferCancelOperation,
          input,
        );
      return response;
    });
    return {
      GetTreasuryInboundTransfers,
      PostTreasuryInboundTransfers,
      GetTreasuryInboundTransfersId,
      PostTreasuryInboundTransfersInboundTransferCancel,
    };
  },
);
