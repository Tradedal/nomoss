// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core/resource/model";
import {
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_1,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_2,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_3,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_4,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_5,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_6,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_7,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_8,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_9,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_10,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_11,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_12,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_13,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_14,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_15,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_16,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_17,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_18,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_19,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_20,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_21,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_22,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_23,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_24,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_25,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_26,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_27,
  StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_28,
  StripeIssuingDisputePropsSchemaInputResourceInputItems,
  StripeIssuingDisputePropsSchemaInputResourceInputProperties,
  StripeIssuingDisputePropsSchemaInputResourceInputProperties_1,
} from "./StripeIssuingDisputePropsValidators.js";

export type StripeIssuingDisputeProps = {
  readonly amount?: number;
  readonly evidence?: {
    readonly canceled?:
      | ({
          readonly additional_documentation?: string | "";
          readonly canceled_at?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives;
          readonly cancellation_policy_provided?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_1;
          readonly cancellation_reason?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_2;
          readonly expected_at?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_3;
          readonly explanation?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_4;
          readonly product_description?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_5;
          readonly product_type?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_6;
          readonly return_status?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_7;
          readonly returned_at?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_8;
        } & { readonly [x: string]: Schema.Json })
      | "";
    readonly duplicate?:
      | ({
          readonly additional_documentation?: string | "";
          readonly card_statement?: string | "";
          readonly cash_receipt?: string | "";
          readonly check_image?: string | "";
          readonly explanation?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_9;
          readonly original_transaction?: string;
        } & { readonly [x: string]: Schema.Json })
      | "";
    readonly fraudulent?:
      | ({
          readonly additional_documentation?: string | "";
          readonly explanation?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_10;
        } & { readonly [x: string]: Schema.Json })
      | "";
    readonly merchandise_not_as_described?:
      | ({
          readonly additional_documentation?: string | "";
          readonly explanation?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_11;
          readonly received_at?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_12;
          readonly return_description?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_13;
          readonly return_status?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_14;
          readonly returned_at?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_15;
        } & { readonly [x: string]: Schema.Json })
      | "";
    readonly no_valid_authorization?:
      | ({
          readonly additional_documentation?: string | "";
          readonly explanation?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_16;
        } & { readonly [x: string]: Schema.Json })
      | "";
    readonly not_received?:
      | ({
          readonly additional_documentation?: string | "";
          readonly expected_at?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_17;
          readonly explanation?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_18;
          readonly product_description?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_19;
          readonly product_type?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_20;
        } & { readonly [x: string]: Schema.Json })
      | "";
    readonly other?:
      | ({
          readonly additional_documentation?: string | "";
          readonly explanation?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_21;
          readonly product_description?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_22;
          readonly product_type?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_23;
        } & { readonly [x: string]: Schema.Json })
      | "";
    readonly reason?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_24;
    readonly service_not_as_described?:
      | ({
          readonly additional_documentation?: string | "";
          readonly canceled_at?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_25;
          readonly cancellation_reason?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_26;
          readonly explanation?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_27;
          readonly received_at?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_28;
        } & { readonly [x: string]: Schema.Json })
      | "";
  } & { readonly [x: string]: Schema.Json };
  readonly expand?: StripeIssuingDisputePropsSchemaInputResourceInputItems;
  readonly metadata?: StripeIssuingDisputePropsSchemaInputResourceInputProperties;
  readonly transaction?: string;
  readonly treasury?: StripeIssuingDisputePropsSchemaInputResourceInputProperties_1;
};

export const StripeIssuingDisputeResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "issuing-dispute",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/IssuingDisputeId"],
  });
export const StripeIssuingDisputePropsSchema = annotateResourceSchema(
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
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  additional_documentation: Schema.optionalKey(
                    Schema.Union([Schema.String, Schema.Literal("")]),
                  ),
                  canceled_at: Schema.optionalKey(
                    StripeIssuingDisputePropsSchemaInputResourceInputAlternatives,
                  ),
                  cancellation_policy_provided: Schema.optionalKey(
                    StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_1,
                  ),
                  cancellation_reason: Schema.optionalKey(
                    StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_2,
                  ),
                  expected_at: Schema.optionalKey(
                    StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_3,
                  ),
                  explanation: Schema.optionalKey(
                    StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_4,
                  ),
                  product_description: Schema.optionalKey(
                    StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_5,
                  ),
                  product_type: Schema.optionalKey(
                    StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_6,
                  ),
                  return_status: Schema.optionalKey(
                    StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_7,
                  ),
                  returned_at: Schema.optionalKey(
                    StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_8,
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "canceled" }),
              Schema.Literal(""),
            ]),
          ),
          duplicate: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  additional_documentation: Schema.optionalKey(
                    Schema.Union([Schema.String, Schema.Literal("")]),
                  ),
                  card_statement: Schema.optionalKey(
                    Schema.Union([Schema.String, Schema.Literal("")]),
                  ),
                  cash_receipt: Schema.optionalKey(
                    Schema.Union([Schema.String, Schema.Literal("")]),
                  ),
                  check_image: Schema.optionalKey(
                    Schema.Union([Schema.String, Schema.Literal("")]),
                  ),
                  explanation: Schema.optionalKey(
                    StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_9,
                  ),
                  original_transaction: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isMaxCodePoints(5000).annotate({
                        expected: "a string with at most 5000 code points",
                      }),
                    ),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "duplicate" }),
              Schema.Literal(""),
            ]),
          ),
          fraudulent: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  additional_documentation: Schema.optionalKey(
                    Schema.Union([Schema.String, Schema.Literal("")]),
                  ),
                  explanation: Schema.optionalKey(
                    StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_10,
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "fraudulent" }),
              Schema.Literal(""),
            ]),
          ),
          merchandise_not_as_described: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  additional_documentation: Schema.optionalKey(
                    Schema.Union([Schema.String, Schema.Literal("")]),
                  ),
                  explanation: Schema.optionalKey(
                    StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_11,
                  ),
                  received_at: Schema.optionalKey(
                    StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_12,
                  ),
                  return_description: Schema.optionalKey(
                    StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_13,
                  ),
                  return_status: Schema.optionalKey(
                    StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_14,
                  ),
                  returned_at: Schema.optionalKey(
                    StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_15,
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "merchandise_not_as_described" }),
              Schema.Literal(""),
            ]),
          ),
          no_valid_authorization: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  additional_documentation: Schema.optionalKey(
                    Schema.Union([Schema.String, Schema.Literal("")]),
                  ),
                  explanation: Schema.optionalKey(
                    StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_16,
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "no_valid_authorization" }),
              Schema.Literal(""),
            ]),
          ),
          not_received: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  additional_documentation: Schema.optionalKey(
                    Schema.Union([Schema.String, Schema.Literal("")]),
                  ),
                  expected_at: Schema.optionalKey(
                    StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_17,
                  ),
                  explanation: Schema.optionalKey(
                    StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_18,
                  ),
                  product_description: Schema.optionalKey(
                    StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_19,
                  ),
                  product_type: Schema.optionalKey(
                    StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_20,
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "not_received" }),
              Schema.Literal(""),
            ]),
          ),
          other: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  additional_documentation: Schema.optionalKey(
                    Schema.Union([Schema.String, Schema.Literal("")]),
                  ),
                  explanation: Schema.optionalKey(
                    StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_21,
                  ),
                  product_description: Schema.optionalKey(
                    StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_22,
                  ),
                  product_type: Schema.optionalKey(
                    StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_23,
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "other" }),
              Schema.Literal(""),
            ]),
          ),
          reason: Schema.optionalKey(
            StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_24,
          ),
          service_not_as_described: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  additional_documentation: Schema.optionalKey(
                    Schema.Union([Schema.String, Schema.Literal("")]),
                  ),
                  canceled_at: Schema.optionalKey(
                    StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_25,
                  ),
                  cancellation_reason: Schema.optionalKey(
                    StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_26,
                  ),
                  explanation: Schema.optionalKey(
                    StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_27,
                  ),
                  received_at: Schema.optionalKey(
                    StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_28,
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "service_not_as_described" }),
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
