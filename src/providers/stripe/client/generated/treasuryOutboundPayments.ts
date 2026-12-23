// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeerror } from "./models/common.js";
import { Stripetreasury_outbound_payment } from "./models/treasury.js";
import { schemaPattern_56 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetTreasuryOutboundPaymentsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
export type GetTreasuryOutboundPaymentsInput =
  typeof GetTreasuryOutboundPaymentsInput.Type;
export const PostTreasuryOutboundPaymentsInput =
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
      customer: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "ID of the customer to whom the OutboundPayment is sent. Must match the Customer attached to the `destination_payment_method` passed in.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "An arbitrary string attached to the object. Often useful for displaying to users.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      destination_payment_method: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The PaymentMethod to use as the payment instrument for the OutboundPayment. Exclusive with `destination_payment_method_data`.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      destination_payment_method_data: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            billing_details: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  address: Schema.optionalKey(
                    Schema.Union([
                      Schema.StructWithRest(
                        Schema.Struct({
                          city: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                          country: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                          line1: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                          line2: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                          postal_code: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                          state: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "billing_details_address" }),
                      Schema.Literal(""),
                    ]),
                  ),
                  email: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.isMinLength(1),
                        Schema.isMaxCodePoints(800),
                      ),
                      Schema.Literal(""),
                    ]),
                  ),
                  name: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                      Schema.Literal(""),
                    ]),
                  ),
                  phone: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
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
              ).annotate({ title: "billing_details_inner_params" }),
            ),
            financial_account: Schema.optionalKey(Schema.String),
            metadata: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.String.check(Schema.isMaxCodePoints(500)),
              ),
            ),
            type: Schema.Union([
              Schema.Literal("financial_account"),
              Schema.Literal("us_bank_account"),
            ]),
            us_bank_account: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  account_holder_type: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("company"),
                      Schema.Literal("individual"),
                    ]),
                  ),
                  account_number: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  account_type: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("checking"),
                      Schema.Literal("savings"),
                    ]),
                  ),
                  financial_connections_account: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  routing_number: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  token: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_param" }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "payment_method_data",
          description:
            "Hash used to generate the PaymentMethod to be used for this OutboundPayment. Exclusive with `destination_payment_method`.",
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
                ).annotate({ title: "payment_method_options_param" }),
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
          title: "payment_method_options",
          description:
            "Payment method-specific configuration for this OutboundPayment.",
        }),
      ),
      end_user_details: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            ip_address: Schema.optionalKey(
              Schema.String.check(Schema.isMinCodePoints(2)),
            ),
            present: Schema.Boolean,
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "end_user_details_params",
          description: "End user details.",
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
            'The description that appears on the receiving end for this OutboundPayment (for example, bank statement for external bank transfer). Maximum 10 characters for `ach` payments, 140 characters for `us_domestic_wire` payments, or 500 characters for `stripe` network transfers. Can only include -#.$&*, spaces, and alphanumeric characters. The default value is "payment".',
        }).check(Schema.isMaxCodePoints(5000)),
      ),
    }),
  );
export type PostTreasuryOutboundPaymentsInput =
  typeof PostTreasuryOutboundPaymentsInput.Type;
export const GetTreasuryOutboundPaymentsIdInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      id: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type GetTreasuryOutboundPaymentsIdInput =
  typeof GetTreasuryOutboundPaymentsIdInput.Type;
export const PostTreasuryOutboundPaymentsIdCancelInput =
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
      id: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostTreasuryOutboundPaymentsIdCancelInput =
  typeof PostTreasuryOutboundPaymentsIdCancelInput.Type;
export const GetTreasuryOutboundPaymentsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripetreasury_outbound_payment).annotate({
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
        }).check(Schema.isMaxCodePoints(5000), schemaPattern_56),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      title: "TreasuryOutboundPaymentsResourceOutboundPaymentList",
      description: "",
    }),
  );
export type GetTreasuryOutboundPaymentsOutput =
  typeof GetTreasuryOutboundPaymentsOutput.Type;
export const PostTreasuryOutboundPaymentsOutput =
  /* @__PURE__ */ initializeSchema(() => Stripetreasury_outbound_payment);
export type PostTreasuryOutboundPaymentsOutput =
  typeof PostTreasuryOutboundPaymentsOutput.Type;
export const GetTreasuryOutboundPaymentsIdOutput =
  PostTreasuryOutboundPaymentsOutput;
export type GetTreasuryOutboundPaymentsIdOutput =
  typeof GetTreasuryOutboundPaymentsIdOutput.Type;
export const PostTreasuryOutboundPaymentsIdCancelOutput =
  PostTreasuryOutboundPaymentsOutput;
export type PostTreasuryOutboundPaymentsIdCancelOutput =
  typeof PostTreasuryOutboundPaymentsIdCancelOutput.Type;
export const GetTreasuryOutboundPaymentsError =
  /* @__PURE__ */ initializeSchema(() => Stripeerror);
export type GetTreasuryOutboundPaymentsError =
  typeof GetTreasuryOutboundPaymentsError.Type;
export const PostTreasuryOutboundPaymentsError =
  GetTreasuryOutboundPaymentsError;
export type PostTreasuryOutboundPaymentsError =
  typeof PostTreasuryOutboundPaymentsError.Type;
export const GetTreasuryOutboundPaymentsIdError =
  GetTreasuryOutboundPaymentsError;
export type GetTreasuryOutboundPaymentsIdError =
  typeof GetTreasuryOutboundPaymentsIdError.Type;
export const PostTreasuryOutboundPaymentsIdCancelError =
  GetTreasuryOutboundPaymentsError;
export type PostTreasuryOutboundPaymentsIdCancelError =
  typeof PostTreasuryOutboundPaymentsIdCancelError.Type;

/**
 * The GetTreasuryOutboundPaymentsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTreasuryOutboundPaymentsOperation: StripeOperation & {
  readonly input: typeof GetTreasuryOutboundPaymentsInput;
  readonly output: typeof GetTreasuryOutboundPaymentsOutput;
  readonly error: typeof GetTreasuryOutboundPaymentsError;
} = {
  name: "GetTreasuryOutboundPayments",
  method: "GET",
  path: "/v1/treasury/outbound_payments",
  pathParameters: [],
  queryParameters: [
    "created",
    "customer",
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
  input: GetTreasuryOutboundPaymentsInput,
  output: GetTreasuryOutboundPaymentsOutput,
  error: GetTreasuryOutboundPaymentsError,
};
/**
 * The PostTreasuryOutboundPaymentsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTreasuryOutboundPaymentsOperation: StripeOperation & {
  readonly input: typeof PostTreasuryOutboundPaymentsInput;
  readonly output: typeof PostTreasuryOutboundPaymentsOutput;
  readonly error: typeof PostTreasuryOutboundPaymentsError;
} = {
  name: "PostTreasuryOutboundPayments",
  method: "POST",
  path: "/v1/treasury/outbound_payments",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTreasuryOutboundPaymentsInput,
  output: PostTreasuryOutboundPaymentsOutput,
  error: PostTreasuryOutboundPaymentsError,
};
/**
 * The GetTreasuryOutboundPaymentsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTreasuryOutboundPaymentsIdOperation: StripeOperation & {
  readonly input: typeof GetTreasuryOutboundPaymentsIdInput;
  readonly output: typeof GetTreasuryOutboundPaymentsIdOutput;
  readonly error: typeof GetTreasuryOutboundPaymentsIdError;
} = {
  name: "GetTreasuryOutboundPaymentsId",
  method: "GET",
  path: "/v1/treasury/outbound_payments/{id}",
  pathParameters: ["id"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTreasuryOutboundPaymentsIdInput,
  output: GetTreasuryOutboundPaymentsIdOutput,
  error: GetTreasuryOutboundPaymentsIdError,
};
/**
 * The PostTreasuryOutboundPaymentsIdCancelOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTreasuryOutboundPaymentsIdCancelOperation: StripeOperation & {
  readonly input: typeof PostTreasuryOutboundPaymentsIdCancelInput;
  readonly output: typeof PostTreasuryOutboundPaymentsIdCancelOutput;
  readonly error: typeof PostTreasuryOutboundPaymentsIdCancelError;
} = {
  name: "PostTreasuryOutboundPaymentsIdCancel",
  method: "POST",
  path: "/v1/treasury/outbound_payments/{id}/cancel",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTreasuryOutboundPaymentsIdCancelInput,
  output: PostTreasuryOutboundPaymentsIdCancelOutput,
  error: PostTreasuryOutboundPaymentsIdCancelError,
};
/**
 * The makeTreasuryOutboundPaymentsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeTreasuryOutboundPaymentsClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The GetTreasuryOutboundPayments function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetTreasuryOutboundPayments = Effect.fn(
      "treasuryOutboundPayments.GetTreasuryOutboundPayments",
    )(function* (input: GetTreasuryOutboundPaymentsInput) {
      const response: GetTreasuryOutboundPaymentsOutput = yield* client.invoke(
        GetTreasuryOutboundPaymentsOperation,
        input,
      );
      return response;
    });
    /**
     * The PostTreasuryOutboundPayments function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTreasuryOutboundPayments = Effect.fn(
      "treasuryOutboundPayments.PostTreasuryOutboundPayments",
    )(function* (input: PostTreasuryOutboundPaymentsInput) {
      const response: PostTreasuryOutboundPaymentsOutput = yield* client.invoke(
        PostTreasuryOutboundPaymentsOperation,
        input,
      );
      return response;
    });
    /**
     * The GetTreasuryOutboundPaymentsId function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetTreasuryOutboundPaymentsId = Effect.fn(
      "treasuryOutboundPayments.GetTreasuryOutboundPaymentsId",
    )(function* (input: GetTreasuryOutboundPaymentsIdInput) {
      const response: GetTreasuryOutboundPaymentsIdOutput =
        yield* client.invoke(GetTreasuryOutboundPaymentsIdOperation, input);
      return response;
    });
    /**
     * The PostTreasuryOutboundPaymentsIdCancel function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTreasuryOutboundPaymentsIdCancel = Effect.fn(
      "treasuryOutboundPayments.PostTreasuryOutboundPaymentsIdCancel",
    )(function* (input: PostTreasuryOutboundPaymentsIdCancelInput) {
      const response: PostTreasuryOutboundPaymentsIdCancelOutput =
        yield* client.invoke(
          PostTreasuryOutboundPaymentsIdCancelOperation,
          input,
        );
      return response;
    });
    return {
      GetTreasuryOutboundPayments,
      PostTreasuryOutboundPayments,
      GetTreasuryOutboundPaymentsId,
      PostTreasuryOutboundPaymentsIdCancel,
    };
  },
);
