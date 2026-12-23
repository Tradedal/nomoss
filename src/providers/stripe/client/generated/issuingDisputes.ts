// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeerror } from "./models/common.js";
import { Stripeissuing_dispute } from "./models/issuing.js";
import { schemaPattern_20 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetIssuingDisputesInput = /* @__PURE__ */ initializeSchema(() =>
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
    status: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("expired"),
        Schema.Literal("lost"),
        Schema.Literal("submitted"),
        Schema.Literal("unsubmitted"),
        Schema.Literal("won"),
      ]),
    ),
    transaction: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
  }),
);
export type GetIssuingDisputesInput = typeof GetIssuingDisputesInput.Type;
export const PostIssuingDisputesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    amount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The dispute amount in the card's currency and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). If not set, defaults to the full transaction amount.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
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
                    Schema.Union([
                      Schema.Number.annotate({ format: "unix-time" }).check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                      ),
                      Schema.Literal(""),
                    ]),
                  ),
                  cancellation_policy_provided: Schema.optionalKey(
                    Schema.Union([Schema.Boolean, Schema.Literal("")]),
                  ),
                  cancellation_reason: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(2500)),
                      Schema.Literal(""),
                    ]),
                  ),
                  expected_at: Schema.optionalKey(
                    Schema.Union([
                      Schema.Number.annotate({ format: "unix-time" }).check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                      ),
                      Schema.Literal(""),
                    ]),
                  ),
                  explanation: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(2500)),
                      Schema.Literal(""),
                    ]),
                  ),
                  product_description: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(2500)),
                      Schema.Literal(""),
                    ]),
                  ),
                  product_type: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("merchandise"),
                      Schema.Literal("service"),
                    ]),
                  ),
                  return_status: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("merchant_rejected"),
                      Schema.Literal("successful"),
                    ]),
                  ),
                  returned_at: Schema.optionalKey(
                    Schema.Union([
                      Schema.Number.annotate({ format: "unix-time" }).check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                      ),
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
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(2500)),
                      Schema.Literal(""),
                    ]),
                  ),
                  original_transaction: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(2500)),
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
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(2500)),
                      Schema.Literal(""),
                    ]),
                  ),
                  received_at: Schema.optionalKey(
                    Schema.Union([
                      Schema.Number.annotate({ format: "unix-time" }).check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                      ),
                      Schema.Literal(""),
                    ]),
                  ),
                  return_description: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(2500)),
                      Schema.Literal(""),
                    ]),
                  ),
                  return_status: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("merchant_rejected"),
                      Schema.Literal("successful"),
                    ]),
                  ),
                  returned_at: Schema.optionalKey(
                    Schema.Union([
                      Schema.Number.annotate({ format: "unix-time" }).check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                      ),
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
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(2500)),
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
                    Schema.Union([
                      Schema.Number.annotate({ format: "unix-time" }).check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                      ),
                      Schema.Literal(""),
                    ]),
                  ),
                  explanation: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(2500)),
                      Schema.Literal(""),
                    ]),
                  ),
                  product_description: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(2500)),
                      Schema.Literal(""),
                    ]),
                  ),
                  product_type: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("merchandise"),
                      Schema.Literal("service"),
                    ]),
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
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(2500)),
                      Schema.Literal(""),
                    ]),
                  ),
                  product_description: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(2500)),
                      Schema.Literal(""),
                    ]),
                  ),
                  product_type: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("merchandise"),
                      Schema.Literal("service"),
                    ]),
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
            Schema.Union([
              Schema.Literal("canceled"),
              Schema.Literal("duplicate"),
              Schema.Literal("fraudulent"),
              Schema.Literal("merchandise_not_as_described"),
              Schema.Literal("no_valid_authorization"),
              Schema.Literal("not_received"),
              Schema.Literal("other"),
              Schema.Literal("service_not_as_described"),
            ]),
          ),
          service_not_as_described: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  additional_documentation: Schema.optionalKey(
                    Schema.Union([Schema.String, Schema.Literal("")]),
                  ),
                  canceled_at: Schema.optionalKey(
                    Schema.Union([
                      Schema.Number.annotate({ format: "unix-time" }).check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                      ),
                      Schema.Literal(""),
                    ]),
                  ),
                  cancellation_reason: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(2500)),
                      Schema.Literal(""),
                    ]),
                  ),
                  explanation: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(2500)),
                      Schema.Literal(""),
                    ]),
                  ),
                  received_at: Schema.optionalKey(
                    Schema.Union([
                      Schema.Number.annotate({ format: "unix-time" }).check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                      ),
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
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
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
    transaction: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the issuing transaction to create a dispute for. For transaction on Treasury FinancialAccounts, use `treasury.received_debit`.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    treasury: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          received_debit: Schema.String.check(Schema.isMaxCodePoints(5000)),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "treasury_param",
        description:
          "Params for disputes related to Treasury FinancialAccounts",
      }),
    ),
  }),
);
export type PostIssuingDisputesInput = typeof PostIssuingDisputesInput.Type;
export const GetIssuingDisputesDisputeInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      dispute: Schema.String.check(Schema.isMaxCodePoints(5000)),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
    }),
);
export type GetIssuingDisputesDisputeInput =
  typeof GetIssuingDisputesDisputeInput.Type;
export const PostIssuingDisputesDisputeInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      amount: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "The dispute amount in the card's currency and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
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
                      Schema.Union([
                        Schema.Number.annotate({ format: "unix-time" }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                        Schema.Literal(""),
                      ]),
                    ),
                    cancellation_policy_provided: Schema.optionalKey(
                      Schema.Union([Schema.Boolean, Schema.Literal("")]),
                    ),
                    cancellation_reason: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(2500)),
                        Schema.Literal(""),
                      ]),
                    ),
                    expected_at: Schema.optionalKey(
                      Schema.Union([
                        Schema.Number.annotate({ format: "unix-time" }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                        Schema.Literal(""),
                      ]),
                    ),
                    explanation: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(2500)),
                        Schema.Literal(""),
                      ]),
                    ),
                    product_description: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(2500)),
                        Schema.Literal(""),
                      ]),
                    ),
                    product_type: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("merchandise"),
                        Schema.Literal("service"),
                      ]),
                    ),
                    return_status: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("merchant_rejected"),
                        Schema.Literal("successful"),
                      ]),
                    ),
                    returned_at: Schema.optionalKey(
                      Schema.Union([
                        Schema.Number.annotate({ format: "unix-time" }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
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
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(2500)),
                        Schema.Literal(""),
                      ]),
                    ),
                    original_transaction: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(2500)),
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
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(2500)),
                        Schema.Literal(""),
                      ]),
                    ),
                    received_at: Schema.optionalKey(
                      Schema.Union([
                        Schema.Number.annotate({ format: "unix-time" }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                        Schema.Literal(""),
                      ]),
                    ),
                    return_description: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(2500)),
                        Schema.Literal(""),
                      ]),
                    ),
                    return_status: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("merchant_rejected"),
                        Schema.Literal("successful"),
                      ]),
                    ),
                    returned_at: Schema.optionalKey(
                      Schema.Union([
                        Schema.Number.annotate({ format: "unix-time" }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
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
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(2500)),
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
                      Schema.Union([
                        Schema.Number.annotate({ format: "unix-time" }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                        Schema.Literal(""),
                      ]),
                    ),
                    explanation: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(2500)),
                        Schema.Literal(""),
                      ]),
                    ),
                    product_description: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(2500)),
                        Schema.Literal(""),
                      ]),
                    ),
                    product_type: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("merchandise"),
                        Schema.Literal("service"),
                      ]),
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
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(2500)),
                        Schema.Literal(""),
                      ]),
                    ),
                    product_description: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(2500)),
                        Schema.Literal(""),
                      ]),
                    ),
                    product_type: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("merchandise"),
                        Schema.Literal("service"),
                      ]),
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
              Schema.Union([
                Schema.Literal("canceled"),
                Schema.Literal("duplicate"),
                Schema.Literal("fraudulent"),
                Schema.Literal("merchandise_not_as_described"),
                Schema.Literal("no_valid_authorization"),
                Schema.Literal("not_received"),
                Schema.Literal("other"),
                Schema.Literal("service_not_as_described"),
              ]),
            ),
            service_not_as_described: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    additional_documentation: Schema.optionalKey(
                      Schema.Union([Schema.String, Schema.Literal("")]),
                    ),
                    canceled_at: Schema.optionalKey(
                      Schema.Union([
                        Schema.Number.annotate({ format: "unix-time" }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                        Schema.Literal(""),
                      ]),
                    ),
                    cancellation_reason: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(2500)),
                        Schema.Literal(""),
                      ]),
                    ),
                    explanation: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(2500)),
                        Schema.Literal(""),
                      ]),
                    ),
                    received_at: Schema.optionalKey(
                      Schema.Union([
                        Schema.Number.annotate({ format: "unix-time" }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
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
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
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
      dispute: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type PostIssuingDisputesDisputeInput =
  typeof PostIssuingDisputesDisputeInput.Type;
export const PostIssuingDisputesDisputeSubmitInput =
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
      dispute: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostIssuingDisputesDisputeSubmitInput =
  typeof PostIssuingDisputesDisputeSubmitInput.Type;
export const GetIssuingDisputesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripeissuing_dispute),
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
      }).check(Schema.isMaxCodePoints(5000), schemaPattern_20),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "IssuingDisputeList", description: "" }),
);
export type GetIssuingDisputesOutput = typeof GetIssuingDisputesOutput.Type;
export const PostIssuingDisputesOutput = /* @__PURE__ */ initializeSchema(
  () => Stripeissuing_dispute,
);
export type PostIssuingDisputesOutput = typeof PostIssuingDisputesOutput.Type;
export const GetIssuingDisputesDisputeOutput = PostIssuingDisputesOutput;
export type GetIssuingDisputesDisputeOutput =
  typeof GetIssuingDisputesDisputeOutput.Type;
export const PostIssuingDisputesDisputeOutput = PostIssuingDisputesOutput;
export type PostIssuingDisputesDisputeOutput =
  typeof PostIssuingDisputesDisputeOutput.Type;
export const PostIssuingDisputesDisputeSubmitOutput = PostIssuingDisputesOutput;
export type PostIssuingDisputesDisputeSubmitOutput =
  typeof PostIssuingDisputesDisputeSubmitOutput.Type;
export const GetIssuingDisputesError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetIssuingDisputesError = typeof GetIssuingDisputesError.Type;
export const PostIssuingDisputesError = GetIssuingDisputesError;
export type PostIssuingDisputesError = typeof PostIssuingDisputesError.Type;
export const GetIssuingDisputesDisputeError = GetIssuingDisputesError;
export type GetIssuingDisputesDisputeError =
  typeof GetIssuingDisputesDisputeError.Type;
export const PostIssuingDisputesDisputeError = GetIssuingDisputesError;
export type PostIssuingDisputesDisputeError =
  typeof PostIssuingDisputesDisputeError.Type;
export const PostIssuingDisputesDisputeSubmitError = GetIssuingDisputesError;
export type PostIssuingDisputesDisputeSubmitError =
  typeof PostIssuingDisputesDisputeSubmitError.Type;

/**
 * The GetIssuingDisputesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetIssuingDisputesOperation: StripeOperation & {
  readonly input: typeof GetIssuingDisputesInput;
  readonly output: typeof GetIssuingDisputesOutput;
  readonly error: typeof GetIssuingDisputesError;
} = {
  name: "GetIssuingDisputes",
  method: "GET",
  path: "/v1/issuing/disputes",
  pathParameters: [],
  queryParameters: [
    "created",
    "ending_before",
    "expand",
    "limit",
    "starting_after",
    "status",
    "transaction",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetIssuingDisputesInput,
  output: GetIssuingDisputesOutput,
  error: GetIssuingDisputesError,
};
/**
 * The PostIssuingDisputesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostIssuingDisputesOperation: StripeOperation & {
  readonly input: typeof PostIssuingDisputesInput;
  readonly output: typeof PostIssuingDisputesOutput;
  readonly error: typeof PostIssuingDisputesError;
} = {
  name: "PostIssuingDisputes",
  method: "POST",
  path: "/v1/issuing/disputes",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostIssuingDisputesInput,
  output: PostIssuingDisputesOutput,
  error: PostIssuingDisputesError,
};
/**
 * The GetIssuingDisputesDisputeOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetIssuingDisputesDisputeOperation: StripeOperation & {
  readonly input: typeof GetIssuingDisputesDisputeInput;
  readonly output: typeof GetIssuingDisputesDisputeOutput;
  readonly error: typeof GetIssuingDisputesDisputeError;
} = {
  name: "GetIssuingDisputesDispute",
  method: "GET",
  path: "/v1/issuing/disputes/{dispute}",
  pathParameters: ["dispute"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetIssuingDisputesDisputeInput,
  output: GetIssuingDisputesDisputeOutput,
  error: GetIssuingDisputesDisputeError,
};
/**
 * The PostIssuingDisputesDisputeOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostIssuingDisputesDisputeOperation: StripeOperation & {
  readonly input: typeof PostIssuingDisputesDisputeInput;
  readonly output: typeof PostIssuingDisputesDisputeOutput;
  readonly error: typeof PostIssuingDisputesDisputeError;
} = {
  name: "PostIssuingDisputesDispute",
  method: "POST",
  path: "/v1/issuing/disputes/{dispute}",
  pathParameters: ["dispute"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostIssuingDisputesDisputeInput,
  output: PostIssuingDisputesDisputeOutput,
  error: PostIssuingDisputesDisputeError,
};
/**
 * The PostIssuingDisputesDisputeSubmitOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostIssuingDisputesDisputeSubmitOperation: StripeOperation & {
  readonly input: typeof PostIssuingDisputesDisputeSubmitInput;
  readonly output: typeof PostIssuingDisputesDisputeSubmitOutput;
  readonly error: typeof PostIssuingDisputesDisputeSubmitError;
} = {
  name: "PostIssuingDisputesDisputeSubmit",
  method: "POST",
  path: "/v1/issuing/disputes/{dispute}/submit",
  pathParameters: ["dispute"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostIssuingDisputesDisputeSubmitInput,
  output: PostIssuingDisputesDisputeSubmitOutput,
  error: PostIssuingDisputesDisputeSubmitError,
};
/**
 * The makeIssuingDisputesClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeIssuingDisputesClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The GetIssuingDisputes function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetIssuingDisputes = Effect.fn("issuingDisputes.GetIssuingDisputes")(
      function* (input: GetIssuingDisputesInput) {
        const response: GetIssuingDisputesOutput = yield* client.invoke(
          GetIssuingDisputesOperation,
          input,
        );
        return response;
      },
    );
    /**
     * The PostIssuingDisputes function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostIssuingDisputes = Effect.fn(
      "issuingDisputes.PostIssuingDisputes",
    )(function* (input: PostIssuingDisputesInput) {
      const response: PostIssuingDisputesOutput = yield* client.invoke(
        PostIssuingDisputesOperation,
        input,
      );
      return response;
    });
    /**
     * The GetIssuingDisputesDispute function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetIssuingDisputesDispute = Effect.fn(
      "issuingDisputes.GetIssuingDisputesDispute",
    )(function* (input: GetIssuingDisputesDisputeInput) {
      const response: GetIssuingDisputesDisputeOutput = yield* client.invoke(
        GetIssuingDisputesDisputeOperation,
        input,
      );
      return response;
    });
    /**
     * The PostIssuingDisputesDispute function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostIssuingDisputesDispute = Effect.fn(
      "issuingDisputes.PostIssuingDisputesDispute",
    )(function* (input: PostIssuingDisputesDisputeInput) {
      const response: PostIssuingDisputesDisputeOutput = yield* client.invoke(
        PostIssuingDisputesDisputeOperation,
        input,
      );
      return response;
    });
    /**
     * The PostIssuingDisputesDisputeSubmit function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostIssuingDisputesDisputeSubmit = Effect.fn(
      "issuingDisputes.PostIssuingDisputesDisputeSubmit",
    )(function* (input: PostIssuingDisputesDisputeSubmitInput) {
      const response: PostIssuingDisputesDisputeSubmitOutput =
        yield* client.invoke(PostIssuingDisputesDisputeSubmitOperation, input);
      return response;
    });
    return {
      GetIssuingDisputes,
      PostIssuingDisputes,
      GetIssuingDisputesDispute,
      PostIssuingDisputesDispute,
      PostIssuingDisputesDisputeSubmit,
    };
  },
);
