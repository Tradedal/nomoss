// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeerror } from "./models/common.js";
import { Stripetreasury_outbound_transfer } from "./models/treasury.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetTreasuryOutboundTransfersInput =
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
          Schema.Literal("posted"),
          Schema.Literal("processing"),
          Schema.Literal("returned"),
        ]),
      ),
    }),
  );
export type GetTreasuryOutboundTransfersInput =
  typeof GetTreasuryOutboundTransfersInput.Type;
export const PostTreasuryOutboundTransfersInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      amount: Schema.Number.annotate({
        description: "Amount (in cents) to be transferred.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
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
      destination_payment_method: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The PaymentMethod to use as the payment instrument for the OutboundTransfer.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      destination_payment_method_data: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            financial_account: Schema.optionalKey(Schema.String),
            type: Schema.Literal("financial_account"),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "payment_method_data_api_params",
          description:
            "Hash used to generate the PaymentMethod to be used for this OutboundTransfer. Exclusive with `destination_payment_method`.",
        }),
      ),
      destination_payment_method_options: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            us_bank_account: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    network: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("ach"),
                        Schema.Literal("us_domestic_wire"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({
                  title: "payment_method_options_param_api_params",
                }),
                Schema.Literal(""),
              ]),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "payment_method_options_api_params",
          description: "Hash describing payment method configuration details.",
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
      financial_account: Schema.String.annotate({
        description: "The FinancialAccount to pull funds from.",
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
      statement_descriptor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Statement descriptor to be shown on the receiving end of an OutboundTransfer. Maximum 10 characters for `ach` transfers or 140 characters for `us_domestic_wire` transfers. The default value is "transfer". Can only include -#.$&*, spaces, and alphanumeric characters.',
        }).check(Schema.isMaxCodePoints(5000)),
      ),
    }),
  );
export type PostTreasuryOutboundTransfersInput =
  typeof PostTreasuryOutboundTransfersInput.Type;
export const GetTreasuryOutboundTransfersOutboundTransferInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      outbound_transfer: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type GetTreasuryOutboundTransfersOutboundTransferInput =
  typeof GetTreasuryOutboundTransfersOutboundTransferInput.Type;
export const PostTreasuryOutboundTransfersOutboundTransferCancelInput =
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
      outbound_transfer: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostTreasuryOutboundTransfersOutboundTransferCancelInput =
  typeof PostTreasuryOutboundTransfersOutboundTransferCancelInput.Type;
export const GetTreasuryOutboundTransfersOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripetreasury_outbound_transfer).annotate({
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
      title: "TreasuryOutboundTransfersResourceOutboundTransferList",
      description: "",
    }),
  );
export type GetTreasuryOutboundTransfersOutput =
  typeof GetTreasuryOutboundTransfersOutput.Type;
export const PostTreasuryOutboundTransfersOutput =
  /* @__PURE__ */ initializeSchema(() => Stripetreasury_outbound_transfer);
export type PostTreasuryOutboundTransfersOutput =
  typeof PostTreasuryOutboundTransfersOutput.Type;
export const GetTreasuryOutboundTransfersOutboundTransferOutput =
  PostTreasuryOutboundTransfersOutput;
export type GetTreasuryOutboundTransfersOutboundTransferOutput =
  typeof GetTreasuryOutboundTransfersOutboundTransferOutput.Type;
export const PostTreasuryOutboundTransfersOutboundTransferCancelOutput =
  PostTreasuryOutboundTransfersOutput;
export type PostTreasuryOutboundTransfersOutboundTransferCancelOutput =
  typeof PostTreasuryOutboundTransfersOutboundTransferCancelOutput.Type;
export const GetTreasuryOutboundTransfersError =
  /* @__PURE__ */ initializeSchema(() => Stripeerror);
export type GetTreasuryOutboundTransfersError =
  typeof GetTreasuryOutboundTransfersError.Type;
export const PostTreasuryOutboundTransfersError =
  GetTreasuryOutboundTransfersError;
export type PostTreasuryOutboundTransfersError =
  typeof PostTreasuryOutboundTransfersError.Type;
export const GetTreasuryOutboundTransfersOutboundTransferError =
  GetTreasuryOutboundTransfersError;
export type GetTreasuryOutboundTransfersOutboundTransferError =
  typeof GetTreasuryOutboundTransfersOutboundTransferError.Type;
export const PostTreasuryOutboundTransfersOutboundTransferCancelError =
  GetTreasuryOutboundTransfersError;
export type PostTreasuryOutboundTransfersOutboundTransferCancelError =
  typeof PostTreasuryOutboundTransfersOutboundTransferCancelError.Type;

/**
 * The GetTreasuryOutboundTransfersOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTreasuryOutboundTransfersOperation: StripeOperation & {
  readonly input: typeof GetTreasuryOutboundTransfersInput;
  readonly output: typeof GetTreasuryOutboundTransfersOutput;
  readonly error: typeof GetTreasuryOutboundTransfersError;
} = {
  name: "GetTreasuryOutboundTransfers",
  method: "GET",
  path: "/v1/treasury/outbound_transfers",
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
  input: GetTreasuryOutboundTransfersInput,
  output: GetTreasuryOutboundTransfersOutput,
  error: GetTreasuryOutboundTransfersError,
};
/**
 * The PostTreasuryOutboundTransfersOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTreasuryOutboundTransfersOperation: StripeOperation & {
  readonly input: typeof PostTreasuryOutboundTransfersInput;
  readonly output: typeof PostTreasuryOutboundTransfersOutput;
  readonly error: typeof PostTreasuryOutboundTransfersError;
} = {
  name: "PostTreasuryOutboundTransfers",
  method: "POST",
  path: "/v1/treasury/outbound_transfers",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTreasuryOutboundTransfersInput,
  output: PostTreasuryOutboundTransfersOutput,
  error: PostTreasuryOutboundTransfersError,
};
/**
 * The GetTreasuryOutboundTransfersOutboundTransferOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTreasuryOutboundTransfersOutboundTransferOperation: StripeOperation & {
  readonly input: typeof GetTreasuryOutboundTransfersOutboundTransferInput;
  readonly output: typeof GetTreasuryOutboundTransfersOutboundTransferOutput;
  readonly error: typeof GetTreasuryOutboundTransfersOutboundTransferError;
} = {
  name: "GetTreasuryOutboundTransfersOutboundTransfer",
  method: "GET",
  path: "/v1/treasury/outbound_transfers/{outbound_transfer}",
  pathParameters: ["outbound_transfer"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTreasuryOutboundTransfersOutboundTransferInput,
  output: GetTreasuryOutboundTransfersOutboundTransferOutput,
  error: GetTreasuryOutboundTransfersOutboundTransferError,
};
/**
 * The PostTreasuryOutboundTransfersOutboundTransferCancelOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTreasuryOutboundTransfersOutboundTransferCancelOperation: StripeOperation & {
  readonly input: typeof PostTreasuryOutboundTransfersOutboundTransferCancelInput;
  readonly output: typeof PostTreasuryOutboundTransfersOutboundTransferCancelOutput;
  readonly error: typeof PostTreasuryOutboundTransfersOutboundTransferCancelError;
} = {
  name: "PostTreasuryOutboundTransfersOutboundTransferCancel",
  method: "POST",
  path: "/v1/treasury/outbound_transfers/{outbound_transfer}/cancel",
  pathParameters: ["outbound_transfer"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTreasuryOutboundTransfersOutboundTransferCancelInput,
  output: PostTreasuryOutboundTransfersOutboundTransferCancelOutput,
  error: PostTreasuryOutboundTransfersOutboundTransferCancelError,
};
/**
 * The makeTreasuryOutboundTransfersClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeTreasuryOutboundTransfersClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The GetTreasuryOutboundTransfers function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetTreasuryOutboundTransfers = Effect.fn(
      "treasuryOutboundTransfers.GetTreasuryOutboundTransfers",
    )(function* (input: GetTreasuryOutboundTransfersInput) {
      const response: GetTreasuryOutboundTransfersOutput = yield* client.invoke(
        GetTreasuryOutboundTransfersOperation,
        input,
      );
      return response;
    });
    /**
     * The PostTreasuryOutboundTransfers function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTreasuryOutboundTransfers = Effect.fn(
      "treasuryOutboundTransfers.PostTreasuryOutboundTransfers",
    )(function* (input: PostTreasuryOutboundTransfersInput) {
      const response: PostTreasuryOutboundTransfersOutput =
        yield* client.invoke(PostTreasuryOutboundTransfersOperation, input);
      return response;
    });
    /**
     * The GetTreasuryOutboundTransfersOutboundTransfer function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetTreasuryOutboundTransfersOutboundTransfer = Effect.fn(
      "treasuryOutboundTransfers.GetTreasuryOutboundTransfersOutboundTransfer",
    )(function* (input: GetTreasuryOutboundTransfersOutboundTransferInput) {
      const response: GetTreasuryOutboundTransfersOutboundTransferOutput =
        yield* client.invoke(
          GetTreasuryOutboundTransfersOutboundTransferOperation,
          input,
        );
      return response;
    });
    /**
     * The PostTreasuryOutboundTransfersOutboundTransferCancel function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTreasuryOutboundTransfersOutboundTransferCancel = Effect.fn(
      "treasuryOutboundTransfers.PostTreasuryOutboundTransfersOutboundTransferCancel",
    )(function* (
      input: PostTreasuryOutboundTransfersOutboundTransferCancelInput,
    ) {
      const response: PostTreasuryOutboundTransfersOutboundTransferCancelOutput =
        yield* client.invoke(
          PostTreasuryOutboundTransfersOutboundTransferCancelOperation,
          input,
        );
      return response;
    });
    return {
      GetTreasuryOutboundTransfers,
      PostTreasuryOutboundTransfers,
      GetTreasuryOutboundTransfersOutboundTransfer,
      PostTreasuryOutboundTransfersOutboundTransferCancel,
    };
  },
);
