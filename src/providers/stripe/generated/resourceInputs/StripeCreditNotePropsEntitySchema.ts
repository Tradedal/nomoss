// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  type ResourceEntity,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  ResourceReferenceSchema,
} from "nomoss/core/resource/model";
import { StripeCreditNoteResourceSchema } from "./StripeCreditNotePropsSchema.js";
import {
  StripeCreditNotePropsSchemaInputResourceInputAlternatives,
  StripeCreditNotePropsSchemaInputResourceInputAlternatives_1,
  StripeCreditNotePropsSchemaInputResourceInputAlternatives_2,
  StripeCreditNotePropsSchemaInputResourceInputAlternatives_3,
  StripeCreditNotePropsSchemaInputResourceInputAlternatives_4,
  StripeCreditNotePropsSchemaInputResourceInputItems,
  StripeCreditNotePropsSchemaInputResourceInputItems_1,
  StripeCreditNotePropsSchemaInputResourceInputProperties,
  StripeCreditNotePropsSchemaInputResourceInputProperties_1,
} from "./StripeCreditNotePropsValidators.js";

export type StripeCreditNotePropsEntity = {
  readonly amount?: number;
  readonly credit_amount?: number;
  readonly effective_at?: number;
  readonly email_type?: StripeCreditNotePropsSchemaInputResourceInputAlternatives;
  readonly expand?: StripeCreditNotePropsSchemaInputResourceInputItems;
  readonly invoice: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "invoice";
  }>;
  readonly lines?: StripeCreditNotePropsSchemaInputResourceInputItems_1;
  readonly memo?: string;
  readonly metadata?: StripeCreditNotePropsSchemaInputResourceInputProperties;
  readonly out_of_band_amount?: number;
  readonly reason?: StripeCreditNotePropsSchemaInputResourceInputAlternatives_1;
  readonly refund_amount?: number;
  readonly refunds?: globalThis.ReadonlyArray<
    {
      readonly amount_refunded?: number;
      readonly payment_record_refund?: StripeCreditNotePropsSchemaInputResourceInputProperties_1;
      readonly refund?: StripeCreditNotePropsSchemaInputResourceInputAlternatives_3;
      readonly type?: StripeCreditNotePropsSchemaInputResourceInputAlternatives_2;
    } & {
      readonly [x: string]:
        | ResourceInputJson
        | StripeCreditNotePropsSchemaInputResourceInputAlternatives_3;
    }
  >;
  readonly shipping_cost?: {
    readonly shipping_rate?: StripeCreditNotePropsSchemaInputResourceInputAlternatives_4;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeCreditNotePropsSchemaInputResourceInputAlternatives_4;
  };
};

export const StripeCreditNotePropsEntitySchema = annotateResourceSchema(
  Schema.Struct({
    amount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The integer amount in cents (or local equivalent) representing the total amount of the credit note. One of `amount`, `lines`, or `shipping_cost` must be provided.",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
    ),
    credit_amount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The integer amount in cents (or local equivalent) representing the amount to credit the customer's balance, which will be automatically applied to their next invoice.",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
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
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
    ),
    email_type: Schema.optionalKey(
      StripeCreditNotePropsSchemaInputResourceInputAlternatives,
    ),
    expand: Schema.optionalKey(
      StripeCreditNotePropsSchemaInputResourceInputItems,
    ),
    invoice: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("stripe"),
            service: Schema.Literal("billing"),
            resource: Schema.Literal("invoice"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["InvoiceId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
    ]),
    lines: Schema.optionalKey(
      StripeCreditNotePropsSchemaInputResourceInputItems_1,
    ),
    memo: Schema.optionalKey(
      Schema.String.annotate({
        description: "The credit note's memo appears on the credit note PDF.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    metadata: Schema.optionalKey(
      StripeCreditNotePropsSchemaInputResourceInputProperties,
    ),
    out_of_band_amount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The integer amount in cents (or local equivalent) representing the amount that is credited outside of Stripe.",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    reason: Schema.optionalKey(
      StripeCreditNotePropsSchemaInputResourceInputAlternatives_1,
    ),
    refund_amount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The integer amount in cents (or local equivalent) representing the amount to refund. If set, a refund will be created for the charge associated with the invoice.",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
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
              Schema.Int.check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              ),
            ),
            payment_record_refund: Schema.optionalKey(
              StripeCreditNotePropsSchemaInputResourceInputProperties_1,
            ),
            refund: Schema.optionalKey(
              StripeCreditNotePropsSchemaInputResourceInputAlternatives_3,
            ),
            type: Schema.optionalKey(
              StripeCreditNotePropsSchemaInputResourceInputAlternatives_2,
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Union([
                ResourceInputJsonSchema,
                StripeCreditNotePropsSchemaInputResourceInputAlternatives_3,
              ]),
            ),
          ],
        ).annotate({ title: "credit_note_refund_params" }),
      ).annotate({ description: "Refunds to link to this credit note." }),
    ),
    shipping_cost: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          shipping_rate: Schema.optionalKey(
            StripeCreditNotePropsSchemaInputResourceInputAlternatives_4,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Union([
              ResourceInputJsonSchema,
              StripeCreditNotePropsSchemaInputResourceInputAlternatives_4,
            ]),
          ),
        ],
      ).annotate({
        title: "credit_note_shipping_cost",
        description:
          "When shipping_cost contains the shipping_rate from the invoice, the shipping_cost is included in the credit note. One of `amount`, `lines`, or `shipping_cost` must be provided.",
      }),
    ),
  }),
  StripeCreditNoteResourceSchema,
);
