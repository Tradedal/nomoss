// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import {
  Stripecredit_note,
  Stripecredit_note_line_item,
  Stripeerror,
} from "./models/common.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetCreditNotesInput = /* @__PURE__ */ initializeSchema(() =>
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
    starting_after: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
  }),
);
export type GetCreditNotesInput = typeof GetCreditNotesInput.Type;
export const PostCreditNotesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    amount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The integer amount in cents (or local equivalent) representing the total amount of the credit note. One of `amount`, `lines`, or `shipping_cost` must be provided.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    credit_amount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The integer amount in cents (or local equivalent) representing the amount to credit the customer's balance, which will be automatically applied to their next invoice.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    effective_at: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The date when this credit note is in effect. Same as `created` unless overwritten. When defined, this value replaces the system-generated 'Date of issue' printed on the credit note PDF.",
        format: "unix-time",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    email_type: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("credit_note"),
        Schema.Literal("none"),
      ]).annotate({
        description:
          "Type of email to send to the customer, one of `credit_note` or `none` and the default is `credit_note`.",
      }),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    invoice: Schema.String.annotate({
      description: "ID of the invoice.",
    }).check(Schema.isMaxCodePoints(5000)),
    lines: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            description: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            invoice_line_item: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            metadata: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.String.check(Schema.isMaxCodePoints(500)),
              ),
            ),
            quantity: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              ),
            ),
            tax_amounts: Schema.optionalKey(
              Schema.Union([
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      amount: Schema.Number.check(Schema.isInt()),
                      tax_rate: Schema.String.check(
                        Schema.isMaxCodePoints(5000),
                      ),
                      taxable_amount: Schema.Number.check(Schema.isInt()),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "tax_amount_with_tax_rate_param" }),
                ).check(Schema.isMaxLength(20)),
                Schema.Literal(""),
              ]),
            ),
            tax_rates: Schema.optionalKey(
              Schema.Union([
                Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
                Schema.Literal(""),
              ]),
            ),
            type: Schema.Union([
              Schema.Literal("custom_line_item"),
              Schema.Literal("invoice_line_item"),
            ]),
            unit_amount: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()),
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
        ).annotate({ title: "credit_note_line_item_params" }),
      ).annotate({
        description:
          "Line items that make up the credit note. One of `amount`, `lines`, or `shipping_cost` must be provided.",
      }),
    ),
    memo: Schema.optionalKey(
      Schema.String.annotate({
        description: "The credit note's memo appears on the credit note PDF.",
      }).check(Schema.isMaxCodePoints(5000)),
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
    out_of_band_amount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The integer amount in cents (or local equivalent) representing the amount that is credited outside of Stripe.",
      }).check(Schema.isInt()),
    ),
    reason: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("duplicate"),
        Schema.Literal("fraudulent"),
        Schema.Literal("order_change"),
        Schema.Literal("product_unsatisfactory"),
      ]).annotate({
        description:
          "Reason for issuing this credit note, one of `duplicate`, `fraudulent`, `order_change`, or `product_unsatisfactory`",
      }),
    ),
    refund_amount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The integer amount in cents (or local equivalent) representing the amount to refund. If set, a refund will be created for the charge associated with the invoice.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    refunds: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            amount_refunded: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              ),
            ),
            payment_record_refund: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  payment_record: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                  refund_group: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_record_refund_params" }),
            ),
            refund: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("payment_record_refund"),
                Schema.Literal("refund"),
              ]),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "credit_note_refund_params" }),
      ).annotate({ description: "Refunds to link to this credit note." }),
    ),
    shipping_cost: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          shipping_rate: Schema.optionalKey(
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
        title: "credit_note_shipping_cost",
        description:
          "When shipping_cost contains the shipping_rate from the invoice, the shipping_cost is included in the credit note. One of `amount`, `lines`, or `shipping_cost` must be provided.",
      }),
    ),
  }),
);
export type PostCreditNotesInput = typeof PostCreditNotesInput.Type;
export const GetCreditNotesPreviewInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    amount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    credit_amount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    effective_at: Schema.optionalKey(
      Schema.Number.annotate({ format: "unix-time" }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    email_type: Schema.optionalKey(
      Schema.Union([Schema.Literal("credit_note"), Schema.Literal("none")]),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    invoice: Schema.String.check(Schema.isMaxCodePoints(5000)),
    lines: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            description: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            invoice_line_item: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            metadata: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.String.check(Schema.isMaxCodePoints(500)),
              ),
            ),
            quantity: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              ),
            ),
            tax_amounts: Schema.optionalKey(
              Schema.Union([
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      amount: Schema.Number.check(Schema.isInt()),
                      tax_rate: Schema.String.check(
                        Schema.isMaxCodePoints(5000),
                      ),
                      taxable_amount: Schema.Number.check(Schema.isInt()),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "tax_amount_with_tax_rate_param" }),
                ).check(Schema.isMaxLength(20)),
                Schema.Literal(""),
              ]),
            ),
            tax_rates: Schema.optionalKey(
              Schema.Union([
                Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
                Schema.Literal(""),
              ]),
            ),
            type: Schema.Union([
              Schema.Literal("custom_line_item"),
              Schema.Literal("invoice_line_item"),
            ]),
            unit_amount: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()),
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
        ).annotate({ title: "credit_note_line_item_params" }),
      ),
    ),
    memo: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(5000))),
    metadata: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.check(Schema.isMaxCodePoints(500)),
      ),
    ),
    out_of_band_amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    reason: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("duplicate"),
        Schema.Literal("fraudulent"),
        Schema.Literal("order_change"),
        Schema.Literal("product_unsatisfactory"),
      ]),
    ),
    refund_amount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    refunds: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            amount_refunded: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              ),
            ),
            payment_record_refund: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  payment_record: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                  refund_group: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_record_refund_params" }),
            ),
            refund: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("payment_record_refund"),
                Schema.Literal("refund"),
              ]),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "credit_note_refund_params" }),
      ),
    ),
    shipping_cost: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          shipping_rate: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ title: "credit_note_shipping_cost" }),
    ),
  }),
);
export type GetCreditNotesPreviewInput = typeof GetCreditNotesPreviewInput.Type;
export const GetCreditNotesPreviewLinesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      amount: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      credit_amount: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      effective_at: Schema.optionalKey(
        Schema.Number.annotate({ format: "unix-time" }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      email_type: Schema.optionalKey(
        Schema.Union([Schema.Literal("credit_note"), Schema.Literal("none")]),
      ),
      ending_before: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      invoice: Schema.String.check(Schema.isMaxCodePoints(5000)),
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      lines: Schema.optionalKey(
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              description: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              invoice_line_item: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              metadata: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.String.check(Schema.isMaxCodePoints(500)),
                ),
              ),
              quantity: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ),
              ),
              tax_amounts: Schema.optionalKey(
                Schema.Union([
                  Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        amount: Schema.Number.check(Schema.isInt()),
                        tax_rate: Schema.String.check(
                          Schema.isMaxCodePoints(5000),
                        ),
                        taxable_amount: Schema.Number.check(Schema.isInt()),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "tax_amount_with_tax_rate_param" }),
                  ).check(Schema.isMaxLength(20)),
                  Schema.Literal(""),
                ]),
              ),
              tax_rates: Schema.optionalKey(
                Schema.Union([
                  Schema.Array(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  Schema.Literal(""),
                ]),
              ),
              type: Schema.Union([
                Schema.Literal("custom_line_item"),
                Schema.Literal("invoice_line_item"),
              ]),
              unit_amount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()),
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
          ).annotate({ title: "credit_note_line_item_params" }),
        ),
      ),
      memo: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      metadata: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.check(Schema.isMaxCodePoints(500)),
        ),
      ),
      out_of_band_amount: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()),
      ),
      reason: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("duplicate"),
          Schema.Literal("fraudulent"),
          Schema.Literal("order_change"),
          Schema.Literal("product_unsatisfactory"),
        ]),
      ),
      refund_amount: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      refunds: Schema.optionalKey(
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              amount_refunded: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ),
              ),
              payment_record_refund: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    payment_record: Schema.String.check(
                      Schema.isMaxCodePoints(5000),
                    ),
                    refund_group: Schema.String.check(
                      Schema.isMaxCodePoints(5000),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_record_refund_params" }),
              ),
              refund: Schema.optionalKey(Schema.String),
              type: Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("payment_record_refund"),
                  Schema.Literal("refund"),
                ]),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "credit_note_refund_params" }),
        ),
      ),
      shipping_cost: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            shipping_rate: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "credit_note_shipping_cost" }),
      ),
      starting_after: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
    }),
);
export type GetCreditNotesPreviewLinesInput =
  typeof GetCreditNotesPreviewLinesInput.Type;
export const GetCreditNotesCreditNoteLinesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      credit_note: Schema.String.check(Schema.isMaxCodePoints(5000)),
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
export type GetCreditNotesCreditNoteLinesInput =
  typeof GetCreditNotesCreditNoteLinesInput.Type;
export const GetCreditNotesIdInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    id: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type GetCreditNotesIdInput = typeof GetCreditNotesIdInput.Type;
export const PostCreditNotesIdInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    memo: Schema.optionalKey(
      Schema.String.annotate({ description: "Credit note memo." }).check(
        Schema.isMaxCodePoints(5000),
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
    id: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type PostCreditNotesIdInput = typeof PostCreditNotesIdInput.Type;
export const PostCreditNotesIdVoidInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    id: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type PostCreditNotesIdVoidInput = typeof PostCreditNotesIdVoidInput.Type;
export const GetCreditNotesPreviewLinesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripecredit_note_line_item).annotate({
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
    ).annotate({ title: "CreditNoteLinesList", description: "" }),
  );
export type GetCreditNotesPreviewLinesOutput =
  typeof GetCreditNotesPreviewLinesOutput.Type;
export const GetCreditNotesCreditNoteLinesOutput =
  GetCreditNotesPreviewLinesOutput;
export type GetCreditNotesCreditNoteLinesOutput =
  typeof GetCreditNotesCreditNoteLinesOutput.Type;
export const GetCreditNotesError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetCreditNotesError = typeof GetCreditNotesError.Type;
export const PostCreditNotesError = GetCreditNotesError;
export type PostCreditNotesError = typeof PostCreditNotesError.Type;
export const GetCreditNotesPreviewError = GetCreditNotesError;
export type GetCreditNotesPreviewError = typeof GetCreditNotesPreviewError.Type;
export const GetCreditNotesPreviewLinesError = GetCreditNotesError;
export type GetCreditNotesPreviewLinesError =
  typeof GetCreditNotesPreviewLinesError.Type;
export const GetCreditNotesCreditNoteLinesError = GetCreditNotesError;
export type GetCreditNotesCreditNoteLinesError =
  typeof GetCreditNotesCreditNoteLinesError.Type;
export const GetCreditNotesIdError = GetCreditNotesError;
export type GetCreditNotesIdError = typeof GetCreditNotesIdError.Type;
export const PostCreditNotesIdError = GetCreditNotesError;
export type PostCreditNotesIdError = typeof PostCreditNotesIdError.Type;
export const PostCreditNotesIdVoidError = GetCreditNotesError;
export type PostCreditNotesIdVoidError = typeof PostCreditNotesIdVoidError.Type;
export const GetCreditNotesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripecredit_note),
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
  ).annotate({ title: "CreditNotesList", description: "" }),
);
export type GetCreditNotesOutput = typeof GetCreditNotesOutput.Type;
export const PostCreditNotesOutput = /* @__PURE__ */ initializeSchema(
  () => Stripecredit_note,
);
export type PostCreditNotesOutput = typeof PostCreditNotesOutput.Type;
export const GetCreditNotesPreviewOutput = PostCreditNotesOutput;
export type GetCreditNotesPreviewOutput =
  typeof GetCreditNotesPreviewOutput.Type;
export const GetCreditNotesIdOutput = PostCreditNotesOutput;
export type GetCreditNotesIdOutput = typeof GetCreditNotesIdOutput.Type;
export const PostCreditNotesIdOutput = PostCreditNotesOutput;
export type PostCreditNotesIdOutput = typeof PostCreditNotesIdOutput.Type;
export const PostCreditNotesIdVoidOutput = PostCreditNotesOutput;
export type PostCreditNotesIdVoidOutput =
  typeof PostCreditNotesIdVoidOutput.Type;

/**
 * The GetCreditNotesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCreditNotesOperation: StripeOperation & {
  readonly input: typeof GetCreditNotesInput;
  readonly output: typeof GetCreditNotesOutput;
  readonly error: typeof GetCreditNotesError;
} = {
  name: "GetCreditNotes",
  method: "GET",
  path: "/v1/credit_notes",
  pathParameters: [],
  queryParameters: [
    "created",
    "customer",
    "customer_account",
    "ending_before",
    "expand",
    "invoice",
    "limit",
    "starting_after",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCreditNotesInput,
  output: GetCreditNotesOutput,
  error: GetCreditNotesError,
};
/**
 * The PostCreditNotesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostCreditNotesOperation: StripeOperation & {
  readonly input: typeof PostCreditNotesInput;
  readonly output: typeof PostCreditNotesOutput;
  readonly error: typeof PostCreditNotesError;
} = {
  name: "PostCreditNotes",
  method: "POST",
  path: "/v1/credit_notes",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostCreditNotesInput,
  output: PostCreditNotesOutput,
  error: PostCreditNotesError,
};
/**
 * The GetCreditNotesPreviewOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCreditNotesPreviewOperation: StripeOperation & {
  readonly input: typeof GetCreditNotesPreviewInput;
  readonly output: typeof GetCreditNotesPreviewOutput;
  readonly error: typeof GetCreditNotesPreviewError;
} = {
  name: "GetCreditNotesPreview",
  method: "GET",
  path: "/v1/credit_notes/preview",
  pathParameters: [],
  queryParameters: [
    "amount",
    "credit_amount",
    "effective_at",
    "email_type",
    "expand",
    "invoice",
    "lines",
    "memo",
    "metadata",
    "out_of_band_amount",
    "reason",
    "refund_amount",
    "refunds",
    "shipping_cost",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCreditNotesPreviewInput,
  output: GetCreditNotesPreviewOutput,
  error: GetCreditNotesPreviewError,
};
/**
 * The GetCreditNotesPreviewLinesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCreditNotesPreviewLinesOperation: StripeOperation & {
  readonly input: typeof GetCreditNotesPreviewLinesInput;
  readonly output: typeof GetCreditNotesPreviewLinesOutput;
  readonly error: typeof GetCreditNotesPreviewLinesError;
} = {
  name: "GetCreditNotesPreviewLines",
  method: "GET",
  path: "/v1/credit_notes/preview/lines",
  pathParameters: [],
  queryParameters: [
    "amount",
    "credit_amount",
    "effective_at",
    "email_type",
    "ending_before",
    "expand",
    "invoice",
    "limit",
    "lines",
    "memo",
    "metadata",
    "out_of_band_amount",
    "reason",
    "refund_amount",
    "refunds",
    "shipping_cost",
    "starting_after",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCreditNotesPreviewLinesInput,
  output: GetCreditNotesPreviewLinesOutput,
  error: GetCreditNotesPreviewLinesError,
};
/**
 * The GetCreditNotesCreditNoteLinesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCreditNotesCreditNoteLinesOperation: StripeOperation & {
  readonly input: typeof GetCreditNotesCreditNoteLinesInput;
  readonly output: typeof GetCreditNotesCreditNoteLinesOutput;
  readonly error: typeof GetCreditNotesCreditNoteLinesError;
} = {
  name: "GetCreditNotesCreditNoteLines",
  method: "GET",
  path: "/v1/credit_notes/{credit_note}/lines",
  pathParameters: ["credit_note"],
  queryParameters: ["ending_before", "expand", "limit", "starting_after"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCreditNotesCreditNoteLinesInput,
  output: GetCreditNotesCreditNoteLinesOutput,
  error: GetCreditNotesCreditNoteLinesError,
};
/**
 * The GetCreditNotesIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCreditNotesIdOperation: StripeOperation & {
  readonly input: typeof GetCreditNotesIdInput;
  readonly output: typeof GetCreditNotesIdOutput;
  readonly error: typeof GetCreditNotesIdError;
} = {
  name: "GetCreditNotesId",
  method: "GET",
  path: "/v1/credit_notes/{id}",
  pathParameters: ["id"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCreditNotesIdInput,
  output: GetCreditNotesIdOutput,
  error: GetCreditNotesIdError,
};
/**
 * The PostCreditNotesIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostCreditNotesIdOperation: StripeOperation & {
  readonly input: typeof PostCreditNotesIdInput;
  readonly output: typeof PostCreditNotesIdOutput;
  readonly error: typeof PostCreditNotesIdError;
} = {
  name: "PostCreditNotesId",
  method: "POST",
  path: "/v1/credit_notes/{id}",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostCreditNotesIdInput,
  output: PostCreditNotesIdOutput,
  error: PostCreditNotesIdError,
};
/**
 * The PostCreditNotesIdVoidOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostCreditNotesIdVoidOperation: StripeOperation & {
  readonly input: typeof PostCreditNotesIdVoidInput;
  readonly output: typeof PostCreditNotesIdVoidOutput;
  readonly error: typeof PostCreditNotesIdVoidError;
} = {
  name: "PostCreditNotesIdVoid",
  method: "POST",
  path: "/v1/credit_notes/{id}/void",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostCreditNotesIdVoidInput,
  output: PostCreditNotesIdVoidOutput,
  error: PostCreditNotesIdVoidError,
};
/**
 * The makeCreditNotesClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeCreditNotesClient = /* @__PURE__ */ Effect.gen(function* () {
  const client = yield* StripeClient;
  /**
   * The GetCreditNotes function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetCreditNotes = Effect.fn("creditNotes.GetCreditNotes")(function* (
    input: GetCreditNotesInput,
  ) {
    const response: GetCreditNotesOutput = yield* client.invoke(
      GetCreditNotesOperation,
      input,
    );
    return response;
  });
  /**
   * The PostCreditNotes function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostCreditNotes = Effect.fn("creditNotes.PostCreditNotes")(function* (
    input: PostCreditNotesInput,
  ) {
    const response: PostCreditNotesOutput = yield* client.invoke(
      PostCreditNotesOperation,
      input,
    );
    return response;
  });
  /**
   * The GetCreditNotesPreview function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetCreditNotesPreview = Effect.fn("creditNotes.GetCreditNotesPreview")(
    function* (input: GetCreditNotesPreviewInput) {
      const response: GetCreditNotesPreviewOutput = yield* client.invoke(
        GetCreditNotesPreviewOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The GetCreditNotesPreviewLines function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetCreditNotesPreviewLines = Effect.fn(
    "creditNotes.GetCreditNotesPreviewLines",
  )(function* (input: GetCreditNotesPreviewLinesInput) {
    const response: GetCreditNotesPreviewLinesOutput = yield* client.invoke(
      GetCreditNotesPreviewLinesOperation,
      input,
    );
    return response;
  });
  /**
   * The GetCreditNotesCreditNoteLines function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetCreditNotesCreditNoteLines = Effect.fn(
    "creditNotes.GetCreditNotesCreditNoteLines",
  )(function* (input: GetCreditNotesCreditNoteLinesInput) {
    const response: GetCreditNotesCreditNoteLinesOutput = yield* client.invoke(
      GetCreditNotesCreditNoteLinesOperation,
      input,
    );
    return response;
  });
  /**
   * The GetCreditNotesId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetCreditNotesId = Effect.fn("creditNotes.GetCreditNotesId")(function* (
    input: GetCreditNotesIdInput,
  ) {
    const response: GetCreditNotesIdOutput = yield* client.invoke(
      GetCreditNotesIdOperation,
      input,
    );
    return response;
  });
  /**
   * The PostCreditNotesId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostCreditNotesId = Effect.fn("creditNotes.PostCreditNotesId")(
    function* (input: PostCreditNotesIdInput) {
      const response: PostCreditNotesIdOutput = yield* client.invoke(
        PostCreditNotesIdOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The PostCreditNotesIdVoid function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostCreditNotesIdVoid = Effect.fn("creditNotes.PostCreditNotesIdVoid")(
    function* (input: PostCreditNotesIdVoidInput) {
      const response: PostCreditNotesIdVoidOutput = yield* client.invoke(
        PostCreditNotesIdVoidOperation,
        input,
      );
      return response;
    },
  );
  return {
    GetCreditNotes,
    PostCreditNotes,
    GetCreditNotesPreview,
    GetCreditNotesPreviewLines,
    GetCreditNotesCreditNoteLines,
    GetCreditNotesId,
    PostCreditNotesId,
    PostCreditNotesIdVoid,
  };
});
