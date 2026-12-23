// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  type ResourceInputJson,
  ResourceInputJsonSchema,
} from "nomoss/core/resource/model";
import { StripeIssuingDisputeResourceSchema } from "./StripeIssuingDisputePropsSchema.js";
import {
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_24,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_29,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_31,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_36,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_38,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_40,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_42,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_44,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_46,
  StripeIssuingDisputePropsSchemaInputResourceInputItems,
  StripeIssuingDisputePropsSchemaInputResourceInputProperties,
  StripeIssuingDisputePropsSchemaInputResourceInputProperties_1,
} from "./StripeIssuingDisputePropsValidators.js";

export type StripeIssuingDisputePropsEntity = {
  readonly amount?: number;
  readonly evidence?: {
    readonly canceled?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_29;
    readonly duplicate?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_31;
    readonly fraudulent?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_36;
    readonly merchandise_not_as_described?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_38;
    readonly no_valid_authorization?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_40;
    readonly not_received?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_42;
    readonly other?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_44;
    readonly reason?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_24;
    readonly service_not_as_described?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_46;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_29
      | StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_31
      | StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_36
      | StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_38
      | StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_40
      | StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_42
      | StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_44
      | StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_46;
  };
  readonly expand?: StripeIssuingDisputePropsSchemaInputResourceInputItems;
  readonly metadata?: StripeIssuingDisputePropsSchemaInputResourceInputProperties;
  readonly transaction?: string;
  readonly treasury?: StripeIssuingDisputePropsSchemaInputResourceInputProperties_1;
};

export const StripeIssuingDisputePropsEntitySchema = annotateResourceSchema(
  Schema.Struct({
    amount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The dispute amount in the card's currency and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). If not set, defaults to the full transaction amount.",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(99999999).annotate({
            expected: "a value less than or equal to 99999999",
          }),
        ),
    ),
    evidence: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          canceled: Schema.optionalKey(
            StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_29,
          ),
          duplicate: Schema.optionalKey(
            StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_31,
          ),
          fraudulent: Schema.optionalKey(
            StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_36,
          ),
          merchandise_not_as_described: Schema.optionalKey(
            StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_38,
          ),
          no_valid_authorization: Schema.optionalKey(
            StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_40,
          ),
          not_received: Schema.optionalKey(
            StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_42,
          ),
          other: Schema.optionalKey(
            StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_44,
          ),
          reason: Schema.optionalKey(
            StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_24,
          ),
          service_not_as_described: Schema.optionalKey(
            StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_46,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Union([
              ResourceInputJsonSchema,
              StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_29,
              StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_31,
              StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_36,
              StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_38,
              StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_40,
              StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_42,
              StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_44,
              StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_46,
            ]),
          ),
        ],
      ).annotate({
        title: "evidence_param",
        description: "Evidence provided for the dispute.",
      }),
    ),
    expand: Schema.optionalKey(
      StripeIssuingDisputePropsSchemaInputResourceInputItems,
    ),
    metadata: Schema.optionalKey(
      StripeIssuingDisputePropsSchemaInputResourceInputProperties,
    ),
    transaction: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the issuing transaction to create a dispute for. For transaction on Treasury FinancialAccounts, use `treasury.received_debit`.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    treasury: Schema.optionalKey(
      StripeIssuingDisputePropsSchemaInputResourceInputProperties_1,
    ),
  }),
  StripeIssuingDisputeResourceSchema,
);
