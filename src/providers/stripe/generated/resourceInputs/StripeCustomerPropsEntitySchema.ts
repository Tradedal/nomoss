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
import { StripeCustomerResourceSchema } from "./StripeCustomerPropsSchema.js";
import {
  StripeCustomerPropsSchemaInputResourceInputAlternatives,
  StripeCustomerPropsSchemaInputResourceInputAlternatives_1,
  StripeCustomerPropsSchemaInputResourceInputAlternatives_2,
  StripeCustomerPropsSchemaInputResourceInputAlternatives_3,
  StripeCustomerPropsSchemaInputResourceInputAlternatives_4,
  StripeCustomerPropsSchemaInputResourceInputAlternatives_5,
  StripeCustomerPropsSchemaInputResourceInputAlternatives_6,
  StripeCustomerPropsSchemaInputResourceInputAlternatives_7,
  StripeCustomerPropsSchemaInputResourceInputAlternatives_8,
  StripeCustomerPropsSchemaInputResourceInputItems,
  StripeCustomerPropsSchemaInputResourceInputItems_1,
  StripeCustomerPropsSchemaInputResourceInputItems_2,
  StripeCustomerPropsSchemaInputResourceInputProperties,
  StripeCustomerPropsSchemaInputResourceInputProperties_1,
} from "./StripeCustomerPropsValidators.js";

export type StripeCustomerPropsEntity = {
  readonly address?: StripeCustomerPropsSchemaInputResourceInputAlternatives;
  readonly balance?: number;
  readonly business_name?: StripeCustomerPropsSchemaInputResourceInputAlternatives_1;
  readonly cash_balance?: StripeCustomerPropsSchemaInputResourceInputProperties;
  readonly description?: string;
  readonly email?: string;
  readonly expand?: StripeCustomerPropsSchemaInputResourceInputItems;
  readonly individual_name?: StripeCustomerPropsSchemaInputResourceInputAlternatives_2;
  readonly invoice_prefix?: string;
  readonly invoice_settings?: {
    readonly custom_fields?: StripeCustomerPropsSchemaInputResourceInputAlternatives_3;
    readonly default_payment_method?: StripeCustomerPropsSchemaInputResourceInputAlternatives_8;
    readonly footer?: string;
    readonly rendering_options?: StripeCustomerPropsSchemaInputResourceInputAlternatives_4;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeCustomerPropsSchemaInputResourceInputAlternatives_8;
  };
  readonly metadata?: StripeCustomerPropsSchemaInputResourceInputAlternatives_5;
  readonly name?: string;
  readonly next_invoice_sequence?: number;
  readonly payment_method?: string;
  readonly phone?: string;
  readonly preferred_locales?: StripeCustomerPropsSchemaInputResourceInputItems_1;
  readonly shipping?: StripeCustomerPropsSchemaInputResourceInputAlternatives_6;
  readonly source?: string;
  readonly tax?: StripeCustomerPropsSchemaInputResourceInputProperties_1;
  readonly tax_exempt?: StripeCustomerPropsSchemaInputResourceInputAlternatives_7;
  readonly tax_id_data?: StripeCustomerPropsSchemaInputResourceInputItems_2;
  readonly test_clock?: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "test-helpers-test-clock";
  }>;
};

export const StripeCustomerPropsEntitySchema = annotateResourceSchema(
  Schema.Struct({
    address: Schema.optionalKey(
      StripeCustomerPropsSchemaInputResourceInputAlternatives,
    ),
    balance: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "An integer amount in cents (or local equivalent) that represents the customer's current balance, which affect the customer's future invoices. A negative amount represents a credit that decreases the amount due on an invoice; a positive amount increases the amount due on an invoice.",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    business_name: Schema.optionalKey(
      StripeCustomerPropsSchemaInputResourceInputAlternatives_1,
    ),
    cash_balance: Schema.optionalKey(
      StripeCustomerPropsSchemaInputResourceInputProperties,
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An arbitrary string that you can attach to a customer object. It is displayed alongside the customer in the dashboard.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Customer's email address. It's displayed alongside the customer in your dashboard and can be useful for searching and tracking. This may be up to *512 characters*.",
      }).check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      ),
    ),
    expand: Schema.optionalKey(
      StripeCustomerPropsSchemaInputResourceInputItems,
    ),
    individual_name: Schema.optionalKey(
      StripeCustomerPropsSchemaInputResourceInputAlternatives_2,
    ),
    invoice_prefix: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The prefix for the customer used to generate unique invoice numbers. Must be 1–12 uppercase letters or numbers.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    invoice_settings: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          custom_fields: Schema.optionalKey(
            StripeCustomerPropsSchemaInputResourceInputAlternatives_3,
          ),
          default_payment_method: Schema.optionalKey(
            StripeCustomerPropsSchemaInputResourceInputAlternatives_8,
          ),
          footer: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
          ),
          rendering_options: Schema.optionalKey(
            StripeCustomerPropsSchemaInputResourceInputAlternatives_4,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Union([
              ResourceInputJsonSchema,
              StripeCustomerPropsSchemaInputResourceInputAlternatives_8,
            ]),
          ),
        ],
      ).annotate({
        title: "customer_param",
        description: "Default invoice settings for this customer.",
      }),
    ),
    metadata: Schema.optionalKey(
      StripeCustomerPropsSchemaInputResourceInputAlternatives_5,
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: "The customer's full name or business name.",
      }).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
    next_invoice_sequence: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The sequence to be used on the customer's next invoice. Defaults to 1.",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(1000000000).annotate({
            expected: "a value less than or equal to 1000000000",
          }),
        ),
    ),
    payment_method: Schema.optionalKey(
      Schema.String.check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    phone: Schema.optionalKey(
      Schema.String.annotate({
        description: "The customer's phone number.",
      }).check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      ),
    ),
    preferred_locales: Schema.optionalKey(
      StripeCustomerPropsSchemaInputResourceInputItems_1,
    ),
    shipping: Schema.optionalKey(
      StripeCustomerPropsSchemaInputResourceInputAlternatives_6,
    ),
    source: Schema.optionalKey(
      Schema.String.check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    tax: Schema.optionalKey(
      StripeCustomerPropsSchemaInputResourceInputProperties_1,
    ),
    tax_exempt: Schema.optionalKey(
      StripeCustomerPropsSchemaInputResourceInputAlternatives_7,
    ),
    tax_id_data: Schema.optionalKey(
      StripeCustomerPropsSchemaInputResourceInputItems_2,
    ),
    test_clock: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("stripe"),
              service: Schema.Literal("billing"),
              resource: Schema.Literal("test-helpers-test-clock"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["TestHelpersTestClockId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
      ]),
    ),
  }),
  StripeCustomerResourceSchema,
);
