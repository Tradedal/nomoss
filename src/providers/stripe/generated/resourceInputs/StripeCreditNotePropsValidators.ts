// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  type ResourceEntity,
  ResourceReferenceSchema,
} from "nomoss/core/resource/model";

export type StripeCreditNotePropsSchemaInputResourceInputAlternatives =
  | "credit_note"
  | "none";
export type StripeCreditNotePropsSchemaInputResourceInputItems =
  globalThis.ReadonlyArray<string>;
export type StripeCreditNotePropsSchemaInputResourceInputItems_1 =
  globalThis.ReadonlyArray<
    {
      readonly amount?: number;
      readonly description?: string;
      readonly invoice_line_item?: string;
      readonly metadata?: { readonly [x: string]: string };
      readonly quantity?: number;
      readonly tax_amounts?:
        | globalThis.ReadonlyArray<
            {
              readonly amount: number;
              readonly tax_rate: string;
              readonly taxable_amount: number;
            } & { readonly [x: string]: Schema.Json }
          >
        | "";
      readonly tax_rates?: globalThis.ReadonlyArray<string> | "";
      readonly type: "custom_line_item" | "invoice_line_item";
      readonly unit_amount?: number;
      readonly unit_amount_decimal?: string;
    } & { readonly [x: string]: Schema.Json }
  >;
export type StripeCreditNotePropsSchemaInputResourceInputProperties = {
  readonly [x: string]: string;
};
export type StripeCreditNotePropsSchemaInputResourceInputAlternatives_1 =
  | "duplicate"
  | "fraudulent"
  | "order_change"
  | "product_unsatisfactory";
export type StripeCreditNotePropsSchemaInputResourceInputProperties_1 = {
  readonly payment_record: string;
  readonly refund_group: string;
} & { readonly [x: string]: Schema.Json };
export type StripeCreditNotePropsSchemaInputResourceInputAlternatives_2 =
  | "payment_record_refund"
  | "refund";
export type StripeCreditNotePropsSchemaInputResourceInputAlternatives_3 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "refund";
  }>;
export type StripeCreditNotePropsSchemaInputResourceInputAlternatives_4 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "shipping-rate";
  }>;

export const StripeCreditNotePropsSchemaInputResourceInputAlternatives =
  Schema.Literals(["credit_note", "none"]).annotate({
    description:
      "Type of email to send to the customer, one of `credit_note` or `none` and the default is `credit_note`.",
  });
export const StripeCreditNotePropsSchemaInputResourceInputItems = Schema.Array(
  Schema.String.check(
    Schema.isMaxCodePoints(5000).annotate({
      expected: "a string with at most 5000 code points",
    }),
  ),
).annotate({
  description: "Specifies which fields in the response should be expanded.",
});
export const StripeCreditNotePropsSchemaInputResourceInputItems_1 =
  Schema.Array(
    Schema.StructWithRest(
      Schema.Struct({
        amount: Schema.optionalKey(Schema.Int),
        description: Schema.optionalKey(
          Schema.String.check(
            Schema.isMaxCodePoints(5000).annotate({
              expected: "a string with at most 5000 code points",
            }),
          ),
        ),
        invoice_line_item: Schema.optionalKey(
          Schema.String.check(
            Schema.isMaxCodePoints(5000).annotate({
              expected: "a string with at most 5000 code points",
            }),
          ),
        ),
        metadata: Schema.optionalKey(
          Schema.Record(
            Schema.String,
            Schema.String.check(
              Schema.isMaxCodePoints(500).annotate({
                expected: "a string with at most 500 code points",
              }),
            ),
          ),
        ),
        quantity: Schema.optionalKey(
          Schema.Int.check(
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
                  amount: Schema.Int,
                  tax_rate: Schema.String.check(
                    Schema.isMaxCodePoints(5000).annotate({
                      expected: "a string with at most 5000 code points",
                    }),
                  ),
                  taxable_amount: Schema.Int,
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "tax_amount_with_tax_rate_param" }),
            ).check(
              Schema.isMaxLength(20).annotate({
                expected: "a value with a length of at most 20",
              }),
            ),
            Schema.Literal(""),
          ]),
        ),
        tax_rates: Schema.optionalKey(
          Schema.Union([
            Schema.Array(
              Schema.String.check(
                Schema.isMaxCodePoints(5000).annotate({
                  expected: "a string with at most 5000 code points",
                }),
              ),
            ),
            Schema.Literal(""),
          ]),
        ),
        type: Schema.Literals(["custom_line_item", "invoice_line_item"]),
        unit_amount: Schema.optionalKey(Schema.Int),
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
  });
export const StripeCreditNotePropsSchemaInputResourceInputProperties =
  Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ).annotate({
    description:
      "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
  });
export const StripeCreditNotePropsSchemaInputResourceInputAlternatives_1 =
  Schema.Literals([
    "duplicate",
    "fraudulent",
    "order_change",
    "product_unsatisfactory",
  ]).annotate({
    description:
      "Reason for issuing this credit note, one of `duplicate`, `fraudulent`, `order_change`, or `product_unsatisfactory`",
  });
export const StripeCreditNotePropsSchemaInputResourceInputProperties_1 =
  Schema.StructWithRest(
    Schema.Struct({
      payment_record: Schema.String.check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
      refund_group: Schema.String.check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "payment_record_refund_params" });
export const StripeCreditNotePropsSchemaInputResourceInputAlternatives_2 =
  Schema.Literals(["payment_record_refund", "refund"]);
export const StripeCreditNotePropsSchemaInputResourceInputAlternatives_3 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("refund"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["RefundId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeCreditNotePropsSchemaInputResourceInputAlternatives_4 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("shipping-rate"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ShippingRateId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
