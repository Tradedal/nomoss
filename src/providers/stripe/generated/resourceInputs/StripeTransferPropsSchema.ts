// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core/resource/model";
import {
  StripeTransferPropsSchemaInputResourceInputAlternatives,
  StripeTransferPropsSchemaInputResourceInputItems,
  StripeTransferPropsSchemaInputResourceInputProperties,
} from "./StripeTransferPropsValidators.js";

export type StripeTransferProps = {
  readonly amount?: number;
  readonly currency: string;
  readonly description?: string;
  readonly destination: string;
  readonly expand?: StripeTransferPropsSchemaInputResourceInputItems;
  readonly metadata?: StripeTransferPropsSchemaInputResourceInputProperties;
  readonly source_transaction?: string;
  readonly source_type?: StripeTransferPropsSchemaInputResourceInputAlternatives;
  readonly transfer_group?: string;
};

export const StripeTransferResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "stripe",
    service: "billing",
    resource: "transfer",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/TransferId"],
  },
);
export const StripeTransferPropsSchema = annotateResourceSchema(
  Schema.Struct({
    amount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "A positive integer in cents (or local equivalent) representing how much to transfer.",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(99999999999999).annotate({
            expected: "a value less than or equal to 99999999999999",
          }),
        ),
    ),
    currency: Schema.String.annotate({
      description:
        "Three-letter [ISO code for currency](https://www.iso.org/iso-4217-currency-codes.html) in lowercase. Must be a [supported currency](https://docs.stripe.com/currencies).",
      format: "currency",
    }),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An arbitrary string attached to the object. Often useful for displaying to users.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    destination: Schema.String.annotate({
      description:
        'The ID of a connected Stripe account. <a href="/docs/connect/separate-charges-and-transfers">See the Connect documentation</a> for details.',
    }),
    expand: Schema.optionalKey(
      StripeTransferPropsSchemaInputResourceInputItems,
    ),
    metadata: Schema.optionalKey(
      StripeTransferPropsSchemaInputResourceInputProperties,
    ),
    source_transaction: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "You can use this parameter to transfer funds from a charge before they are added to your available balance. A pending balance will transfer immediately but the funds will not become available until the original charge becomes available. [See the Connect documentation](https://docs.stripe.com/connect/separate-charges-and-transfers#transfer-availability) for details.",
      }),
    ),
    source_type: Schema.optionalKey(
      StripeTransferPropsSchemaInputResourceInputAlternatives,
    ),
    transfer_group: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A string that identifies this transaction as part of a group. See the [Connect documentation](https://docs.stripe.com/connect/separate-charges-and-transfers#transfer-options) for details.",
      }),
    ),
  }),
  StripeTransferResourceSchema,
);
