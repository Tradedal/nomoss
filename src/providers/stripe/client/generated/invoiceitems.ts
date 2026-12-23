// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripedeleted_invoiceitem, Stripeerror } from "./models/common.js";
import { Stripeinvoiceitem } from "./models/invoices.js";
import { schemaPattern_16 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetInvoiceitemsInput = /* @__PURE__ */ initializeSchema(() =>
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
    customer_account: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    ending_before: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    invoice: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    pending: Schema.optionalKey(Schema.Boolean),
    starting_after: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
  }),
);
export type GetInvoiceitemsInput = typeof GetInvoiceitemsInput.Type;
export const PostInvoiceitemsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    amount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The integer amount in cents (or local equivalent) of the charge to be applied to the upcoming invoice. Passing in a negative `amount` will reduce the `amount_due` on the invoice.",
      }).check(Schema.isInt()),
    ),
    currency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
        format: "currency",
      }),
    ),
    customer: Schema.optionalKey(
      Schema.String.annotate({
        description: "The ID of the customer to bill for this invoice item.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    customer_account: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the account representing the customer to bill for this invoice item.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An arbitrary string which you can attach to the invoice item. The description is displayed in the invoice for easy tracking.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    discountable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Controls whether discounts apply to this invoice item. Defaults to false for prorations or negative invoice items, and true for all other invoice items.",
      }),
    ),
    discounts: Schema.optionalKey(
      Schema.Union([
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              coupon: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              discount: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              promotion_code: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "discounts_data_param" }),
        ).check(Schema.isMaxLength(20)),
        Schema.Literal(""),
      ]).annotate({
        description:
          "The coupons and promotion codes to redeem into discounts for the invoice item or invoice line item.",
      }),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    invoice: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of an existing invoice to add this invoice item to. For subscription invoices, when left blank, the invoice item will be added to the next upcoming scheduled invoice. For standalone invoices, the invoice item won't be automatically added unless you pass `pending_invoice_item_behavior: 'include'` when creating the invoice. This is useful when adding invoice items in response to an invoice.created webhook. You can only add invoice items to draft invoices and there is a maximum of 250 items per invoice.",
      }).check(Schema.isMaxCodePoints(5000)),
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
    period: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          end: Schema.Number.annotate({ format: "unix-time" }).check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
          start: Schema.Number.annotate({ format: "unix-time" }).check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "period",
        description:
          "The period associated with this invoice item. When set to different values, the period will be rendered on the invoice. If you have [Stripe Revenue Recognition](https://docs.stripe.com/revenue-recognition) enabled, the period will be used to recognize and defer revenue. See the [Revenue Recognition documentation](https://docs.stripe.com/revenue-recognition/methodology/subscriptions-and-invoicing) for details.",
      }),
    ),
    price_data: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          currency: Schema.String.annotate({ format: "currency" }),
          product: Schema.String.check(Schema.isMaxCodePoints(5000)),
          tax_behavior: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("exclusive"),
              Schema.Literal("inclusive"),
              Schema.Literal("unspecified"),
            ]),
          ),
          unit_amount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              Schema.isLessThanOrEqualTo(99999999999999).annotate({
                expected: "a value less than or equal to 99999999999999",
              }),
            ),
          ),
          unit_amount_decimal: Schema.optionalKey(
            Schema.String.annotate({ format: "decimal" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "one_time_price_data",
        description:
          "Data used to generate a new [Price](https://docs.stripe.com/api/prices) object inline.",
      }),
    ),
    pricing: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          price: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "pricing_param",
        description: "The pricing information for the invoice item.",
      }),
    ),
    quantity: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Non-negative integer. The quantity of units for the invoice item. Use `quantity_decimal` instead to provide decimal precision. This field will be deprecated in favor of `quantity_decimal` in a future version.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    quantity_decimal: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Non-negative decimal with at most 12 decimal places. The quantity of units for the invoice item.",
        format: "decimal",
      }),
    ),
    subscription: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of a subscription to add this invoice item to. When left blank, the invoice item is added to the next upcoming scheduled invoice. When set, scheduled invoices for subscriptions other than the specified subscription will ignore the invoice item. Use this when you want to express that an invoice item has been accrued within the context of a particular subscription. You can use this parameter with either `customer` or `customer_account`. The subscription must belong to the customer you specify.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    tax_behavior: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("exclusive"),
        Schema.Literal("inclusive"),
        Schema.Literal("unspecified"),
      ]).annotate({
        description:
          "Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-codes-tax-behavior#set-default-tax-behavior) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.",
      }),
    ),
    tax_code: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Literal("")]).annotate({
        description:
          "A [tax code](https://docs.stripe.com/tax/tax-categories) ID.",
      }),
    ),
    tax_rates: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "The tax rates which apply to the invoice item. When set, the `default_tax_rates` on the invoice do not apply to this invoice item.",
      }),
    ),
    unit_amount_decimal: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The decimal unit amount in cents (or local equivalent) of the charge to be applied to the upcoming invoice. This `unit_amount_decimal` will be multiplied by the quantity to get the full amount. Passing in a negative `unit_amount_decimal` will reduce the `amount_due` on the invoice. Accepts at most 12 decimal places.",
        format: "decimal",
      }),
    ),
  }),
);
export type PostInvoiceitemsInput = typeof PostInvoiceitemsInput.Type;
export const GetInvoiceitemsInvoiceitemInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      invoiceitem: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type GetInvoiceitemsInvoiceitemInput =
  typeof GetInvoiceitemsInvoiceitemInput.Type;
export const PostInvoiceitemsInvoiceitemInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      amount: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "The integer amount in cents (or local equivalent) of the charge to be applied to the upcoming invoice. If you want to apply a credit to the customer's account, pass a negative amount.",
        }).check(Schema.isInt()),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "An arbitrary string which you can attach to the invoice item. The description is displayed in the invoice for easy tracking.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      discountable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Controls whether discounts apply to this invoice item. Defaults to false for prorations or negative invoice items, and true for all other invoice items. Cannot be set to true for prorations.",
        }),
      ),
      discounts: Schema.optionalKey(
        Schema.Union([
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                coupon: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                discount: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                promotion_code: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "discounts_data_param" }),
          ).check(Schema.isMaxLength(20)),
          Schema.Literal(""),
        ]).annotate({
          description:
            "The coupons, promotion codes & existing discounts which apply to the invoice item or invoice line item. Item discounts are applied before invoice discounts. Pass an empty string to remove previously-defined discounts.",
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
      invoicing_rules: Schema.optionalKey(
        Schema.Literal("").annotate({
          description:
            "Pass an empty string to remove previously-defined invoicing rules. Setting invoicing rules is not supported.",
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
      period: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            end: Schema.Number.annotate({ format: "unix-time" }).check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            ),
            start: Schema.Number.annotate({ format: "unix-time" }).check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "period",
          description:
            "The period associated with this invoice item. When set to different values, the period will be rendered on the invoice. If you have [Stripe Revenue Recognition](https://docs.stripe.com/revenue-recognition) enabled, the period will be used to recognize and defer revenue. See the [Revenue Recognition documentation](https://docs.stripe.com/revenue-recognition/methodology/subscriptions-and-invoicing) for details.",
        }),
      ),
      price_data: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            currency: Schema.String.annotate({ format: "currency" }),
            product: Schema.String.check(Schema.isMaxCodePoints(5000)),
            tax_behavior: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("exclusive"),
                Schema.Literal("inclusive"),
                Schema.Literal("unspecified"),
              ]),
            ),
            unit_amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0).annotate({
                  expected: "a value greater than or equal to 0",
                }),
                Schema.isLessThanOrEqualTo(99999999999999).annotate({
                  expected: "a value less than or equal to 99999999999999",
                }),
              ),
            ),
            unit_amount_decimal: Schema.optionalKey(
              Schema.String.annotate({ format: "decimal" }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "one_time_price_data",
          description:
            "Data used to generate a new [Price](https://docs.stripe.com/api/prices) object inline.",
        }),
      ),
      pricing: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            price: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "pricing_param",
          description: "The pricing information for the invoice item.",
        }),
      ),
      quantity: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "Non-negative integer. The quantity of units for the invoice item. Use `quantity_decimal` instead to provide decimal precision. This field will be deprecated in favor of `quantity_decimal` in a future version.",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      quantity_decimal: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Non-negative decimal with at most 12 decimal places. The quantity of units for the line item.",
          format: "decimal",
        }),
      ),
      tax_behavior: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("exclusive"),
          Schema.Literal("inclusive"),
          Schema.Literal("unspecified"),
        ]).annotate({
          description:
            "Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-codes-tax-behavior#set-default-tax-behavior) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.",
        }),
      ),
      tax_code: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Literal("")]).annotate({
          description:
            "A [tax code](https://docs.stripe.com/tax/tax-categories) ID.",
        }),
      ),
      tax_rates: Schema.optionalKey(
        Schema.Union([
          Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
          Schema.Literal(""),
        ]).annotate({
          description:
            "The tax rates which apply to the invoice item. When set, the `default_tax_rates` on the invoice do not apply to this invoice item. Pass an empty string to remove previously-defined tax rates.",
        }),
      ),
      unit_amount_decimal: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The decimal unit amount in cents (or local equivalent) of the charge to be applied to the upcoming invoice. This `unit_amount_decimal` will be multiplied by the quantity to get the full amount. Passing in a negative `unit_amount_decimal` will reduce the `amount_due` on the invoice. Accepts at most 12 decimal places.",
          format: "decimal",
        }),
      ),
      invoiceitem: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostInvoiceitemsInvoiceitemInput =
  typeof PostInvoiceitemsInvoiceitemInput.Type;
export const DeleteInvoiceitemsInvoiceitemInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      invoiceitem: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type DeleteInvoiceitemsInvoiceitemInput =
  typeof DeleteInvoiceitemsInvoiceitemInput.Type;
export const DeleteInvoiceitemsInvoiceitemOutput =
  /* @__PURE__ */ initializeSchema(() => Stripedeleted_invoiceitem);
export type DeleteInvoiceitemsInvoiceitemOutput =
  typeof DeleteInvoiceitemsInvoiceitemOutput.Type;
export const GetInvoiceitemsError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetInvoiceitemsError = typeof GetInvoiceitemsError.Type;
export const PostInvoiceitemsError = GetInvoiceitemsError;
export type PostInvoiceitemsError = typeof PostInvoiceitemsError.Type;
export const GetInvoiceitemsInvoiceitemError = GetInvoiceitemsError;
export type GetInvoiceitemsInvoiceitemError =
  typeof GetInvoiceitemsInvoiceitemError.Type;
export const PostInvoiceitemsInvoiceitemError = GetInvoiceitemsError;
export type PostInvoiceitemsInvoiceitemError =
  typeof PostInvoiceitemsInvoiceitemError.Type;
export const DeleteInvoiceitemsInvoiceitemError = GetInvoiceitemsError;
export type DeleteInvoiceitemsInvoiceitemError =
  typeof DeleteInvoiceitemsInvoiceitemError.Type;
export const GetInvoiceitemsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripeinvoiceitem),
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
      }).check(Schema.isMaxCodePoints(5000), schemaPattern_16),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "InvoicesItemsList", description: "" }),
);
export type GetInvoiceitemsOutput = typeof GetInvoiceitemsOutput.Type;
export const PostInvoiceitemsOutput = /* @__PURE__ */ initializeSchema(
  () => Stripeinvoiceitem,
);
export type PostInvoiceitemsOutput = typeof PostInvoiceitemsOutput.Type;
export const GetInvoiceitemsInvoiceitemOutput = PostInvoiceitemsOutput;
export type GetInvoiceitemsInvoiceitemOutput =
  typeof GetInvoiceitemsInvoiceitemOutput.Type;
export const PostInvoiceitemsInvoiceitemOutput = PostInvoiceitemsOutput;
export type PostInvoiceitemsInvoiceitemOutput =
  typeof PostInvoiceitemsInvoiceitemOutput.Type;

/**
 * The GetInvoiceitemsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetInvoiceitemsOperation: StripeOperation & {
  readonly input: typeof GetInvoiceitemsInput;
  readonly output: typeof GetInvoiceitemsOutput;
  readonly error: typeof GetInvoiceitemsError;
} = {
  name: "GetInvoiceitems",
  method: "GET",
  path: "/v1/invoiceitems",
  pathParameters: [],
  queryParameters: [
    "created",
    "customer",
    "customer_account",
    "ending_before",
    "expand",
    "invoice",
    "limit",
    "pending",
    "starting_after",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetInvoiceitemsInput,
  output: GetInvoiceitemsOutput,
  error: GetInvoiceitemsError,
};
/**
 * The PostInvoiceitemsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostInvoiceitemsOperation: StripeOperation & {
  readonly input: typeof PostInvoiceitemsInput;
  readonly output: typeof PostInvoiceitemsOutput;
  readonly error: typeof PostInvoiceitemsError;
} = {
  name: "PostInvoiceitems",
  method: "POST",
  path: "/v1/invoiceitems",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostInvoiceitemsInput,
  output: PostInvoiceitemsOutput,
  error: PostInvoiceitemsError,
};
/**
 * The GetInvoiceitemsInvoiceitemOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetInvoiceitemsInvoiceitemOperation: StripeOperation & {
  readonly input: typeof GetInvoiceitemsInvoiceitemInput;
  readonly output: typeof GetInvoiceitemsInvoiceitemOutput;
  readonly error: typeof GetInvoiceitemsInvoiceitemError;
} = {
  name: "GetInvoiceitemsInvoiceitem",
  method: "GET",
  path: "/v1/invoiceitems/{invoiceitem}",
  pathParameters: ["invoiceitem"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetInvoiceitemsInvoiceitemInput,
  output: GetInvoiceitemsInvoiceitemOutput,
  error: GetInvoiceitemsInvoiceitemError,
};
/**
 * The PostInvoiceitemsInvoiceitemOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostInvoiceitemsInvoiceitemOperation: StripeOperation & {
  readonly input: typeof PostInvoiceitemsInvoiceitemInput;
  readonly output: typeof PostInvoiceitemsInvoiceitemOutput;
  readonly error: typeof PostInvoiceitemsInvoiceitemError;
} = {
  name: "PostInvoiceitemsInvoiceitem",
  method: "POST",
  path: "/v1/invoiceitems/{invoiceitem}",
  pathParameters: ["invoiceitem"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostInvoiceitemsInvoiceitemInput,
  output: PostInvoiceitemsInvoiceitemOutput,
  error: PostInvoiceitemsInvoiceitemError,
};
/**
 * The DeleteInvoiceitemsInvoiceitemOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const DeleteInvoiceitemsInvoiceitemOperation: StripeOperation & {
  readonly input: typeof DeleteInvoiceitemsInvoiceitemInput;
  readonly output: typeof DeleteInvoiceitemsInvoiceitemOutput;
  readonly error: typeof DeleteInvoiceitemsInvoiceitemError;
} = {
  name: "DeleteInvoiceitemsInvoiceitem",
  method: "DELETE",
  path: "/v1/invoiceitems/{invoiceitem}",
  pathParameters: ["invoiceitem"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: DeleteInvoiceitemsInvoiceitemInput,
  output: DeleteInvoiceitemsInvoiceitemOutput,
  error: DeleteInvoiceitemsInvoiceitemError,
};
/**
 * The makeInvoiceitemsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeInvoiceitemsClient = /* @__PURE__ */ Effect.gen(function* () {
  const client = yield* StripeClient;
  /**
   * The GetInvoiceitems function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetInvoiceitems = Effect.fn("invoiceitems.GetInvoiceitems")(function* (
    input: GetInvoiceitemsInput,
  ) {
    const response: GetInvoiceitemsOutput = yield* client.invoke(
      GetInvoiceitemsOperation,
      input,
    );
    return response;
  });
  /**
   * The PostInvoiceitems function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostInvoiceitems = Effect.fn("invoiceitems.PostInvoiceitems")(
    function* (input: PostInvoiceitemsInput) {
      const response: PostInvoiceitemsOutput = yield* client.invoke(
        PostInvoiceitemsOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The GetInvoiceitemsInvoiceitem function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetInvoiceitemsInvoiceitem = Effect.fn(
    "invoiceitems.GetInvoiceitemsInvoiceitem",
  )(function* (input: GetInvoiceitemsInvoiceitemInput) {
    const response: GetInvoiceitemsInvoiceitemOutput = yield* client.invoke(
      GetInvoiceitemsInvoiceitemOperation,
      input,
    );
    return response;
  });
  /**
   * The PostInvoiceitemsInvoiceitem function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostInvoiceitemsInvoiceitem = Effect.fn(
    "invoiceitems.PostInvoiceitemsInvoiceitem",
  )(function* (input: PostInvoiceitemsInvoiceitemInput) {
    const response: PostInvoiceitemsInvoiceitemOutput = yield* client.invoke(
      PostInvoiceitemsInvoiceitemOperation,
      input,
    );
    return response;
  });
  /**
   * The DeleteInvoiceitemsInvoiceitem function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const DeleteInvoiceitemsInvoiceitem = Effect.fn(
    "invoiceitems.DeleteInvoiceitemsInvoiceitem",
  )(function* (input: DeleteInvoiceitemsInvoiceitemInput) {
    const response: DeleteInvoiceitemsInvoiceitemOutput = yield* client.invoke(
      DeleteInvoiceitemsInvoiceitemOperation,
      input,
    );
    return response;
  });
  return {
    GetInvoiceitems,
    PostInvoiceitems,
    GetInvoiceitemsInvoiceitem,
    PostInvoiceitemsInvoiceitem,
    DeleteInvoiceitemsInvoiceitem,
  };
});
