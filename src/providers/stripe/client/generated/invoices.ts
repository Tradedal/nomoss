// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import {
  Stripedeleted_invoice,
  Stripeerror,
  Stripeline_item,
} from "./models/common.js";
import { Stripeinvoice } from "./models/invoices.js";
import { schemaPattern_17 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetInvoicesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    collection_method: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("charge_automatically"),
        Schema.Literal("send_invoice"),
      ]),
    ),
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
    due_date: Schema.optionalKey(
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
        Schema.Literal("draft"),
        Schema.Literal("open"),
        Schema.Literal("paid"),
        Schema.Literal("uncollectible"),
        Schema.Literal("void"),
      ]),
    ),
    subscription: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
  }),
);
export type GetInvoicesInput = typeof GetInvoicesInput.Type;
export const PostInvoicesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    account_tax_ids: Schema.optionalKey(
      Schema.Union([
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).check(
          Schema.isMaxLength(100),
        ),
        Schema.Literal(""),
      ]).annotate({
        description:
          "The account tax IDs associated with the invoice. Only editable when the invoice is a draft.",
      }),
    ),
    application_fee_amount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "A fee in cents (or local equivalent) that will be applied to the invoice and transferred to the application owner's Stripe account. The request must be made with an OAuth key or the Stripe-Account header in order to take an application fee. For more information, see the application fees [documentation](https://docs.stripe.com/billing/invoices/connect#collecting-fees).",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(999999999999).annotate({
          expected: "a value less than or equal to 999999999999",
        }),
      ),
    ),
    auto_advance: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Controls whether Stripe performs [automatic collection](https://docs.stripe.com/invoicing/integration/automatic-advancement-collection) of the invoice. If `false`, the invoice's state doesn't automatically advance without an explicit action. Defaults to false.",
      }),
    ),
    automatic_tax: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          enabled: Schema.Boolean,
          liability: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                account: Schema.optionalKey(Schema.String),
                type: Schema.Union([
                  Schema.Literal("account"),
                  Schema.Literal("self"),
                ]),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "automatic_tax_param",
        description: "Settings for automatic tax lookup for this invoice.",
      }),
    ),
    automatically_finalizes_at: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The time when this invoice should be scheduled to finalize (up to 5 years in the future). The invoice is finalized at this time if it's still in draft state.",
        format: "unix-time",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    collection_method: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("charge_automatically"),
        Schema.Literal("send_invoice"),
      ]).annotate({
        description:
          "Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay this invoice using the default source attached to the customer. When sending an invoice, Stripe will email this invoice to the customer with payment instructions. Defaults to `charge_automatically`.",
      }),
    ),
    currency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The currency to create this invoice in. Defaults to that of `customer` if not specified.",
        format: "currency",
      }),
    ),
    custom_fields: Schema.optionalKey(
      Schema.Union([
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              name: Schema.String.check(Schema.isMaxCodePoints(40)),
              value: Schema.String.check(Schema.isMaxCodePoints(140)),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "custom_field_params" }),
        ).check(Schema.isMaxLength(4)),
        Schema.Literal(""),
      ]).annotate({
        description:
          "A list of up to 4 custom fields to be displayed on the invoice.",
      }),
    ),
    customer: Schema.optionalKey(
      Schema.String.annotate({
        description: "The ID of the customer to bill.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    customer_account: Schema.optionalKey(
      Schema.String.annotate({
        description: "The ID of the account to bill.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    days_until_due: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The number of days from when the invoice is created until it is due. Valid only for invoices where `collection_method=send_invoice`.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(1826).annotate({
          expected: "a value less than or equal to 1826",
        }),
      ),
    ),
    default_payment_method: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of the default payment method for the invoice. It must belong to the customer associated with the invoice. If not set, defaults to the subscription's default payment method, if any, or to the default payment method in the customer's invoice settings.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    default_source: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of the default payment source for the invoice. It must belong to the customer associated with the invoice and be in a chargeable state. If not set, defaults to the subscription's default source, if any, or to the customer's default source.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    default_tax_rates: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "The tax rates that will apply to any line item that does not have `tax_rates` set.",
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An arbitrary string attached to the object. Often useful for displaying to users. Referenced as 'memo' in the Dashboard.",
      }).check(Schema.isMaxCodePoints(1500)),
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
          "The coupons and promotion codes to redeem into discounts for the invoice. If not specified, inherits the discount from the invoice's customer. Pass an empty string to avoid inheriting any discounts.",
      }),
    ),
    due_date: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The date on which payment for this invoice is due. Valid only for invoices where `collection_method=send_invoice`.",
        format: "unix-time",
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
          "The date when this invoice is in effect. Same as `finalized_at` unless overwritten. When defined, this value replaces the system-generated 'Date of issue' printed on the invoice PDF and receipt.",
        format: "unix-time",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    footer: Schema.optionalKey(
      Schema.String.annotate({
        description: "Footer to be displayed on the invoice.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    from_invoice: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          action: Schema.Literal("revision"),
          invoice: Schema.String.check(Schema.isMaxCodePoints(5000)),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "from_invoice",
        description:
          "Revise an existing invoice. The new invoice will be created in `status=draft`. See the [revision documentation](https://docs.stripe.com/invoicing/invoice-revisions) for more details.",
      }),
    ),
    issuer: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          account: Schema.optionalKey(Schema.String),
          type: Schema.Union([
            Schema.Literal("account"),
            Schema.Literal("self"),
          ]),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "param",
        description:
          "The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.",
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
    number: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Set the number for this invoice. If no number is present then a number will be assigned automatically when the invoice is finalized. In many markets, regulations require invoices to be unique, sequential and / or gapless. You are responsible for ensuring this is true across all your different invoicing systems in the event that you edit the invoice number using our API. If you use only Stripe for your invoices and do not change invoice numbers, Stripe handles this aspect of compliance for you automatically.",
      }).check(Schema.isMaxCodePoints(26)),
    ),
    on_behalf_of: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The account (if any) for which the funds of the invoice payment are intended. If set, the invoice will be presented with the branding and support information of the specified account. See the [Invoices with Connect](https://docs.stripe.com/billing/invoices/connect) documentation for details.",
      }),
    ),
    payment_settings: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          default_mandate: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(5000)),
              Schema.Literal(""),
            ]),
          ),
          payment_method_options: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                acss_debit: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        mandate_options: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              transaction_type: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("business"),
                                  Schema.Literal("personal"),
                                ]),
                              ),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({ title: "mandate_options_param" }),
                        ),
                        verification_method: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("automatic"),
                            Schema.Literal("instant"),
                            Schema.Literal("microdeposits"),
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
                      title: "invoice_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                bancontact: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        preferred_language: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("de"),
                            Schema.Literal("en"),
                            Schema.Literal("fr"),
                            Schema.Literal("nl"),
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
                      title: "invoice_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                billie: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        company_details: Schema.optionalKey(
                          Schema.Union([
                            Schema.StructWithRest(
                              Schema.Struct({
                                registered_address: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        city: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isMaxCodePoints(5000),
                                          ),
                                        ),
                                        country: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isMaxCodePoints(5000),
                                          ),
                                        ),
                                        line1: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isMaxCodePoints(5000),
                                          ),
                                        ),
                                        line2: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isMaxCodePoints(5000),
                                          ),
                                        ),
                                        postal_code: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isMaxCodePoints(5000),
                                          ),
                                        ),
                                        state: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isMaxCodePoints(5000),
                                          ),
                                        ),
                                      }),
                                      [
                                        Schema.Record(
                                          Schema.String,
                                          Schema.Json.annotate({
                                            expected: "JSON value",
                                          }),
                                        ),
                                      ],
                                    ).annotate({
                                      title: "registered_address_param",
                                    }),
                                    Schema.Literal(""),
                                  ]),
                                ),
                                registered_name: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(5000),
                                  ),
                                ),
                                registration_number: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(5000),
                                  ),
                                ),
                                registration_type: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal(""),
                                    Schema.Literal("ch_ein"),
                                    Schema.Literal("de_hrb"),
                                    Schema.Literal("dk_cvr"),
                                    Schema.Literal("es_cif"),
                                    Schema.Literal("fi_tunnus"),
                                    Schema.Literal("fr_siren"),
                                    Schema.Literal("fr_siret"),
                                    Schema.Literal("it_rea"),
                                    Schema.Literal("nl_kvk"),
                                    Schema.Literal("no_org_number"),
                                    Schema.Literal("no_pno"),
                                    Schema.Literal("se_org_number"),
                                    Schema.Literal("se_pno"),
                                    Schema.Literal("uk_crn"),
                                  ]),
                                ),
                                vat: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(5000),
                                  ),
                                ),
                              }),
                              [
                                Schema.Record(
                                  Schema.String,
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
                                ),
                              ],
                            ).annotate({ title: "company_details_param" }),
                            Schema.Literal(""),
                          ]),
                        ),
                        reference: Schema.optionalKey(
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
                      title: "invoice_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                blik: Schema.optionalKey(
                  Schema.Union([
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ).annotate({
                      title: "invoice_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                card: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        installments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              enabled: Schema.optionalKey(Schema.Boolean),
                              plan: Schema.optionalKey(
                                Schema.Union([
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      count: Schema.optionalKey(
                                        Schema.Number.check(
                                          Schema.isInt(),
                                          Schema.isGreaterThanOrEqualTo(
                                            1,
                                          ).annotate({
                                            expected:
                                              "a value greater than or equal to 1",
                                          }),
                                        ),
                                      ),
                                      interval: Schema.optionalKey(
                                        Schema.Literal("month"),
                                      ),
                                      type: Schema.Union([
                                        Schema.Literal("bonus"),
                                        Schema.Literal("fixed_count"),
                                        Schema.Literal("revolving"),
                                      ]),
                                    }),
                                    [
                                      Schema.Record(
                                        Schema.String,
                                        Schema.Json.annotate({
                                          expected: "JSON value",
                                        }),
                                      ),
                                    ],
                                  ).annotate({ title: "installment_plan" }),
                                  Schema.Literal(""),
                                ]),
                              ),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({ title: "installments_param" }),
                        ),
                        request_three_d_secure: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("any"),
                            Schema.Literal("automatic"),
                            Schema.Literal("challenge"),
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
                      title: "invoice_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                customer_balance: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        bank_transfer: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              eu_bank_transfer: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    country: Schema.String.check(
                                      Schema.isMaxCodePoints(5000),
                                    ),
                                  }),
                                  [
                                    Schema.Record(
                                      Schema.String,
                                      Schema.Json.annotate({
                                        expected: "JSON value",
                                      }),
                                    ),
                                  ],
                                ).annotate({ title: "eu_bank_transfer_param" }),
                              ),
                              type: Schema.optionalKey(Schema.String),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({ title: "bank_transfer_param" }),
                        ),
                        funding_type: Schema.optionalKey(Schema.String),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({
                      title: "invoice_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                konbini: Schema.optionalKey(
                  Schema.Union([
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ).annotate({
                      title: "invoice_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                payto: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        mandate_options: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              amount: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(1).annotate({
                                    expected:
                                      "a value greater than or equal to 1",
                                  }),
                                ),
                              ),
                              purpose: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("dependant_support"),
                                  Schema.Literal("government"),
                                  Schema.Literal("loan"),
                                  Schema.Literal("mortgage"),
                                  Schema.Literal("other"),
                                  Schema.Literal("pension"),
                                  Schema.Literal("personal"),
                                  Schema.Literal("retail"),
                                  Schema.Literal("salary"),
                                  Schema.Literal("tax"),
                                  Schema.Literal("utility"),
                                ]),
                              ),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({ title: "mandate_options_param" }),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({
                      title: "invoice_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                pix: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        amount_includes_iof: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("always"),
                            Schema.Literal("never"),
                          ]),
                        ),
                        expires_after_seconds: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(60).annotate({
                              expected: "a value greater than or equal to 60",
                            }),
                            Schema.isLessThanOrEqualTo(1209600).annotate({
                              expected: "a value less than or equal to 1209600",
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
                    ).annotate({
                      title: "invoice_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                sepa_debit: Schema.optionalKey(
                  Schema.Union([
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ).annotate({
                      title: "invoice_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                upi: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        mandate_options: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              amount: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(1).annotate({
                                    expected:
                                      "a value greater than or equal to 1",
                                  }),
                                ),
                              ),
                              amount_type: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("fixed"),
                                  Schema.Literal("maximum"),
                                ]),
                              ),
                              description: Schema.optionalKey(
                                Schema.String.check(Schema.isMaxCodePoints(20)),
                              ),
                              end_date: Schema.optionalKey(
                                Schema.Number.annotate({
                                  format: "unix-time",
                                }).check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(1).annotate({
                                    expected:
                                      "a value greater than or equal to 1",
                                  }),
                                ),
                              ),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({
                            title:
                              "invoice_payment_method_options_mandate_options_param",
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
                      title: "invoice_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                us_bank_account: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        financial_connections: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              filters: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    account_subcategories: Schema.optionalKey(
                                      Schema.Array(
                                        Schema.Union([
                                          Schema.Literal("checking"),
                                          Schema.Literal("savings"),
                                        ]),
                                      ),
                                    ),
                                  }),
                                  [
                                    Schema.Record(
                                      Schema.String,
                                      Schema.Json.annotate({
                                        expected: "JSON value",
                                      }),
                                    ),
                                  ],
                                ).annotate({
                                  title:
                                    "invoice_linked_account_options_filters_param",
                                }),
                              ),
                              permissions: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Union([
                                    Schema.Literal("balances"),
                                    Schema.Literal("ownership"),
                                    Schema.Literal("payment_method"),
                                    Schema.Literal("transactions"),
                                  ]),
                                ),
                              ),
                              prefetch: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Union([
                                    Schema.Literal("balances"),
                                    Schema.Literal("ownership"),
                                    Schema.Literal("transactions"),
                                  ]),
                                ),
                              ),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({
                            title: "invoice_linked_account_options_param",
                          }),
                        ),
                        verification_method: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("automatic"),
                            Schema.Literal("instant"),
                            Schema.Literal("microdeposits"),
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
                      title: "invoice_payment_method_options_param",
                    }),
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
            ).annotate({ title: "payment_method_options" }),
          ),
          payment_method_types: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Union([
                  Schema.Literal("ach_credit_transfer"),
                  Schema.Literal("ach_debit"),
                  Schema.Literal("acss_debit"),
                  Schema.Literal("affirm"),
                  Schema.Literal("alipay"),
                  Schema.Literal("amazon_pay"),
                  Schema.Literal("au_becs_debit"),
                  Schema.Literal("bacs_debit"),
                  Schema.Literal("bancontact"),
                  Schema.Literal("billie"),
                  Schema.Literal("blik"),
                  Schema.Literal("boleto"),
                  Schema.Literal("card"),
                  Schema.Literal("cashapp"),
                  Schema.Literal("crypto"),
                  Schema.Literal("custom"),
                  Schema.Literal("customer_balance"),
                  Schema.Literal("eps"),
                  Schema.Literal("fpx"),
                  Schema.Literal("giropay"),
                  Schema.Literal("grabpay"),
                  Schema.Literal("ideal"),
                  Schema.Literal("jp_credit_transfer"),
                  Schema.Literal("kakao_pay"),
                  Schema.Literal("klarna"),
                  Schema.Literal("konbini"),
                  Schema.Literal("kr_card"),
                  Schema.Literal("link"),
                  Schema.Literal("mb_way"),
                  Schema.Literal("multibanco"),
                  Schema.Literal("naver_pay"),
                  Schema.Literal("nz_bank_account"),
                  Schema.Literal("p24"),
                  Schema.Literal("pay_by_bank"),
                  Schema.Literal("payco"),
                  Schema.Literal("paynow"),
                  Schema.Literal("paypal"),
                  Schema.Literal("payto"),
                  Schema.Literal("pix"),
                  Schema.Literal("promptpay"),
                  Schema.Literal("revolut_pay"),
                  Schema.Literal("satispay"),
                  Schema.Literal("sepa_credit_transfer"),
                  Schema.Literal("sepa_debit"),
                  Schema.Literal("sequra"),
                  Schema.Literal("sofort"),
                  Schema.Literal("swish"),
                  Schema.Literal("twint"),
                  Schema.Literal("upi"),
                  Schema.Literal("us_bank_account"),
                  Schema.Literal("wechat_pay"),
                ]),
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
      ).annotate({
        title: "payment_settings",
        description:
          "Configuration settings for the PaymentIntent that is generated when the invoice is finalized.",
      }),
    ),
    pending_invoice_items_behavior: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("exclude"),
        Schema.Literal("include"),
      ]).annotate({
        description:
          "How to handle pending invoice items on invoice creation. Defaults to `exclude` if the parameter is omitted.",
      }),
    ),
    rendering: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          amount_tax_display: Schema.optionalKey(
            Schema.Union([
              Schema.Literal(""),
              Schema.Literal("exclude_tax"),
              Schema.Literal("include_inclusive_tax"),
            ]),
          ),
          pdf: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                page_size: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("a4"),
                    Schema.Literal("auto"),
                    Schema.Literal("letter"),
                  ]),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "rendering_pdf_param" }),
          ),
          template: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          template_version: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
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
      ).annotate({
        title: "rendering_param",
        description:
          "The rendering-related settings that control how invoices render in customer-facing interfaces such as the PDF or hosted invoice page.",
      }),
    ),
    shipping_cost: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          shipping_rate: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          shipping_rate_data: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                delivery_estimate: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      maximum: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            unit: Schema.Union([
                              Schema.Literal("business_day"),
                              Schema.Literal("day"),
                              Schema.Literal("hour"),
                              Schema.Literal("month"),
                              Schema.Literal("week"),
                            ]),
                            value: Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(1).annotate({
                                expected: "a value greater than or equal to 1",
                              }),
                              Schema.isLessThanOrEqualTo(2400).annotate({
                                expected: "a value less than or equal to 2400",
                              }),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({ title: "delivery_estimate_bound" }),
                      ),
                      minimum: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            unit: Schema.Union([
                              Schema.Literal("business_day"),
                              Schema.Literal("day"),
                              Schema.Literal("hour"),
                              Schema.Literal("month"),
                              Schema.Literal("week"),
                            ]),
                            value: Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(1).annotate({
                                expected: "a value greater than or equal to 1",
                              }),
                              Schema.isLessThanOrEqualTo(2400).annotate({
                                expected: "a value less than or equal to 2400",
                              }),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({ title: "delivery_estimate_bound" }),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "delivery_estimate" }),
                ),
                display_name: Schema.String.check(Schema.isMaxCodePoints(100)),
                fixed_amount: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      amount: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0).annotate({
                          expected: "a value greater than or equal to 0",
                        }),
                      ),
                      currency: Schema.String.annotate({ format: "currency" }),
                      currency_options: Schema.optionalKey(
                        Schema.Record(
                          Schema.String,
                          Schema.StructWithRest(
                            Schema.Struct({
                              amount: Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0).annotate({
                                  expected:
                                    "a value greater than or equal to 0",
                                }),
                              ),
                              tax_behavior: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("exclusive"),
                                  Schema.Literal("inclusive"),
                                  Schema.Literal("unspecified"),
                                ]),
                              ),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({ title: "currency_option" }),
                        ).check(
                          Schema.isMinProperties(1).annotate({
                            expected: "a value with at least 1 entry",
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
                  ).annotate({ title: "fixed_amount" }),
                ),
                metadata: Schema.optionalKey(
                  Schema.Record(
                    Schema.String,
                    Schema.String.check(Schema.isMaxCodePoints(500)),
                  ),
                ),
                tax_behavior: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("exclusive"),
                    Schema.Literal("inclusive"),
                    Schema.Literal("unspecified"),
                  ]),
                ),
                tax_code: Schema.optionalKey(Schema.String),
                type: Schema.optionalKey(Schema.Literal("fixed_amount")),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "create_params" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "shipping_cost",
        description: "Settings for the cost of shipping for this invoice.",
      }),
    ),
    shipping_details: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          address: Schema.StructWithRest(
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
          ).annotate({ title: "optional_fields_address" }),
          name: Schema.String.check(Schema.isMaxCodePoints(5000)),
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
      ).annotate({
        title: "recipient_shipping_with_optional_fields_address",
        description:
          "Shipping details for the invoice. The Invoice PDF will use the `shipping_details` value if it is set, otherwise the PDF will render the shipping address from the customer.",
      }),
    ),
    statement_descriptor: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Extra information about a charge for the customer's credit card statement. It must contain at least one letter. If not specified and this invoice is part of a subscription, the default `statement_descriptor` will be set to the first subscription item's product's `statement_descriptor`.",
      }).check(Schema.isMaxCodePoints(22)),
    ),
    subscription: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the subscription to invoice, if any. If set, the created invoice will only include pending invoice items for that subscription. The subscription's billing cycle and regular subscription events won't be affected.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    transfer_data: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              Schema.isLessThanOrEqualTo(999999999999).annotate({
                expected: "a value less than or equal to 999999999999",
              }),
            ),
          ),
          destination: Schema.String,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "transfer_data_specs",
        description:
          "If specified, the funds from the invoice will be transferred to the destination and the ID of the resulting transfer will be found on the invoice's charge.",
      }),
    ),
  }),
);
export type PostInvoicesInput = typeof PostInvoicesInput.Type;
export const PostInvoicesCreatePreviewInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      automatic_tax: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            enabled: Schema.Boolean,
            liability: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  account: Schema.optionalKey(Schema.String),
                  type: Schema.Union([
                    Schema.Literal("account"),
                    Schema.Literal("self"),
                  ]),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "automatic_tax_param",
          description:
            "Settings for automatic tax lookup for this invoice preview.",
        }),
      ),
      currency: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The currency to preview this invoice in. Defaults to that of `customer` if not specified.",
          format: "currency",
        }),
      ),
      customer: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The identifier of the customer whose upcoming invoice you're retrieving. If `automatic_tax` is enabled then one of `customer`, `customer_details`, `subscription`, or `schedule` must be set.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      customer_account: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The identifier of the account representing the customer whose upcoming invoice you're retrieving. If `automatic_tax` is enabled then one of `customer`, `customer_account`, `customer_details`, `subscription`, or `schedule` must be set.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      customer_details: Schema.optionalKey(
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
                ).annotate({ title: "optional_fields_address" }),
                Schema.Literal(""),
              ]),
            ),
            shipping: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    address: Schema.StructWithRest(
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
                    ).annotate({ title: "optional_fields_customer_address" }),
                    name: Schema.String.check(Schema.isMaxCodePoints(5000)),
                    phone: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "customer_shipping" }),
                Schema.Literal(""),
              ]),
            ),
            tax: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  ip_address: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(Schema.isMinCodePoints(2)),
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
              ).annotate({ title: "tax_param" }),
            ),
            tax_exempt: Schema.optionalKey(
              Schema.Union([
                Schema.Literal(""),
                Schema.Literal("exempt"),
                Schema.Literal("none"),
                Schema.Literal("reverse"),
              ]),
            ),
            tax_ids: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    type: Schema.Union([
                      Schema.Literal("ad_nrt"),
                      Schema.Literal("ae_trn"),
                      Schema.Literal("al_tin"),
                      Schema.Literal("am_tin"),
                      Schema.Literal("ao_tin"),
                      Schema.Literal("ar_cuit"),
                      Schema.Literal("au_abn"),
                      Schema.Literal("au_acn"),
                      Schema.Literal("au_arn"),
                      Schema.Literal("au_wpn"),
                      Schema.Literal("aw_tin"),
                      Schema.Literal("az_tin"),
                      Schema.Literal("ba_tin"),
                      Schema.Literal("bb_tin"),
                      Schema.Literal("bd_bin"),
                      Schema.Literal("bf_ifu"),
                      Schema.Literal("bg_uic"),
                      Schema.Literal("bh_vat"),
                      Schema.Literal("bj_ifu"),
                      Schema.Literal("bo_tin"),
                      Schema.Literal("br_cnpj"),
                      Schema.Literal("br_cpf"),
                      Schema.Literal("bs_tin"),
                      Schema.Literal("bw_vat"),
                      Schema.Literal("by_tin"),
                      Schema.Literal("ca_bn"),
                      Schema.Literal("ca_gst_hst"),
                      Schema.Literal("ca_pst_bc"),
                      Schema.Literal("ca_pst_mb"),
                      Schema.Literal("ca_pst_sk"),
                      Schema.Literal("ca_qst"),
                      Schema.Literal("cd_nif"),
                      Schema.Literal("ch_uid"),
                      Schema.Literal("ch_vat"),
                      Schema.Literal("ci_vat"),
                      Schema.Literal("cl_tin"),
                      Schema.Literal("cm_niu"),
                      Schema.Literal("cn_tin"),
                      Schema.Literal("co_nit"),
                      Schema.Literal("cr_tin"),
                      Schema.Literal("cv_nif"),
                      Schema.Literal("cz_dic"),
                      Schema.Literal("de_stn"),
                      Schema.Literal("do_rcn"),
                      Schema.Literal("ec_ruc"),
                      Schema.Literal("eg_tin"),
                      Schema.Literal("es_cif"),
                      Schema.Literal("et_tin"),
                      Schema.Literal("eu_oss_vat"),
                      Schema.Literal("eu_vat"),
                      Schema.Literal("fo_vat"),
                      Schema.Literal("fr_siren"),
                      Schema.Literal("fr_siret"),
                      Schema.Literal("fr_spi"),
                      Schema.Literal("gb_vat"),
                      Schema.Literal("ge_vat"),
                      Schema.Literal("gh_tin"),
                      Schema.Literal("gi_tin"),
                      Schema.Literal("gn_nif"),
                      Schema.Literal("hk_br"),
                      Schema.Literal("hr_oib"),
                      Schema.Literal("hu_tin"),
                      Schema.Literal("ic_nif"),
                      Schema.Literal("id_npwp"),
                      Schema.Literal("il_vat"),
                      Schema.Literal("in_gst"),
                      Schema.Literal("is_kt"),
                      Schema.Literal("is_vat"),
                      Schema.Literal("it_cf"),
                      Schema.Literal("jp_cn"),
                      Schema.Literal("jp_rn"),
                      Schema.Literal("jp_trn"),
                      Schema.Literal("ke_pin"),
                      Schema.Literal("kg_tin"),
                      Schema.Literal("kh_tin"),
                      Schema.Literal("kr_brn"),
                      Schema.Literal("kz_bin"),
                      Schema.Literal("la_tin"),
                      Schema.Literal("li_uid"),
                      Schema.Literal("li_vat"),
                      Schema.Literal("lk_vat"),
                      Schema.Literal("ma_vat"),
                      Schema.Literal("md_cf"),
                      Schema.Literal("md_vat"),
                      Schema.Literal("me_pib"),
                      Schema.Literal("mk_vat"),
                      Schema.Literal("mr_nif"),
                      Schema.Literal("mu_vat"),
                      Schema.Literal("mx_rfc"),
                      Schema.Literal("my_frp"),
                      Schema.Literal("my_itn"),
                      Schema.Literal("my_sst"),
                      Schema.Literal("mz_nuit"),
                      Schema.Literal("ng_tin"),
                      Schema.Literal("no_vat"),
                      Schema.Literal("no_voec"),
                      Schema.Literal("np_pan"),
                      Schema.Literal("nz_bn"),
                      Schema.Literal("nz_gst"),
                      Schema.Literal("om_vat"),
                      Schema.Literal("pe_ruc"),
                      Schema.Literal("ph_tin"),
                      Schema.Literal("pl_nip"),
                      Schema.Literal("pt_nif"),
                      Schema.Literal("py_ruc"),
                      Schema.Literal("ro_tin"),
                      Schema.Literal("rs_pib"),
                      Schema.Literal("ru_inn"),
                      Schema.Literal("ru_kpp"),
                      Schema.Literal("sa_vat"),
                      Schema.Literal("sg_gst"),
                      Schema.Literal("sg_uen"),
                      Schema.Literal("si_tin"),
                      Schema.Literal("sm_coe"),
                      Schema.Literal("sn_ninea"),
                      Schema.Literal("sr_fin"),
                      Schema.Literal("sv_nit"),
                      Schema.Literal("th_vat"),
                      Schema.Literal("tj_tin"),
                      Schema.Literal("tr_tin"),
                      Schema.Literal("tt_bir"),
                      Schema.Literal("tt_vat"),
                      Schema.Literal("tw_vat"),
                      Schema.Literal("tz_vat"),
                      Schema.Literal("ua_vat"),
                      Schema.Literal("ug_tin"),
                      Schema.Literal("us_ein"),
                      Schema.Literal("uy_ruc"),
                      Schema.Literal("uz_tin"),
                      Schema.Literal("uz_vat"),
                      Schema.Literal("ve_rif"),
                      Schema.Literal("vn_tin"),
                      Schema.Literal("za_vat"),
                      Schema.Literal("zm_tin"),
                      Schema.Literal("zw_tin"),
                    ]),
                    value: Schema.String,
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "data_params" }),
              ).check(Schema.isMaxLength(5)),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "customer_details_param",
          description:
            "Details about the customer you want to invoice or overrides for an existing customer. If `automatic_tax` is enabled then one of `customer`, `customer_details`, `subscription`, or `schedule` must be set.",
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
            "The coupons to redeem into discounts for the invoice preview. If not specified, inherits the discount from the subscription or customer. This works for both coupons directly applied to an invoice and coupons applied to a subscription. Pass an empty string to avoid inheriting any discounts.",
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
      invoice_items: Schema.optionalKey(
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              currency: Schema.optionalKey(
                Schema.String.annotate({ format: "currency" }),
              ),
              description: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              discountable: Schema.optionalKey(Schema.Boolean),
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
                ]),
              ),
              invoiceitem: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              metadata: Schema.optionalKey(
                Schema.Union([
                  Schema.Record(
                    Schema.String,
                    Schema.String.check(Schema.isMaxCodePoints(500)),
                  ),
                  Schema.Literal(""),
                ]),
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
                    start: Schema.Number.annotate({
                      format: "unix-time",
                    }).check(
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
                ).annotate({ title: "period" }),
              ),
              price: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                          expected:
                            "a value less than or equal to 99999999999999",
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
                ).annotate({ title: "one_time_price_data" }),
              ),
              quantity: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0).annotate({
                    expected: "a value greater than or equal to 0",
                  }),
                ),
              ),
              quantity_decimal: Schema.optionalKey(
                Schema.String.annotate({ format: "decimal" }),
              ),
              tax_behavior: Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("exclusive"),
                  Schema.Literal("inclusive"),
                  Schema.Literal("unspecified"),
                ]),
              ),
              tax_code: Schema.optionalKey(
                Schema.Union([Schema.String, Schema.Literal("")]),
              ),
              tax_rates: Schema.optionalKey(
                Schema.Union([
                  Schema.Array(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  Schema.Literal(""),
                ]),
              ),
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
          ).annotate({ title: "invoice_item_preview_params" }),
        ).annotate({
          description:
            "List of invoice items to add or update in the upcoming invoice preview (up to 250).",
        }),
      ),
      issuer: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            account: Schema.optionalKey(Schema.String),
            type: Schema.Union([
              Schema.Literal("account"),
              Schema.Literal("self"),
            ]),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "param",
          description:
            "The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.",
        }),
      ),
      on_behalf_of: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Literal("")]).annotate({
          description:
            "The account (if any) for which the funds of the invoice payment are intended. If set, the invoice will be presented with the branding and support information of the specified account. See the [Invoices with Connect](https://docs.stripe.com/billing/invoices/connect) documentation for details.",
        }),
      ),
      preview_mode: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("next"),
          Schema.Literal("recurring"),
        ]).annotate({
          description:
            "Customizes the types of values to include when calculating the invoice. Defaults to `next` if unspecified.",
        }),
      ),
      schedule: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The identifier of the schedule whose upcoming invoice you'd like to retrieve. Cannot be used with subscription or subscription fields.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      schedule_details: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            billing_mode: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  flexible: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        proration_discounts: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("included"),
                            Schema.Literal("itemized"),
                          ]),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "flexible_params" }),
                  ),
                  type: Schema.Union([
                    Schema.Literal("classic"),
                    Schema.Literal("flexible"),
                  ]),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "billing_mode" }),
            ),
            end_behavior: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("cancel"),
                Schema.Literal("release"),
              ]),
            ),
            pause_schedules: Schema.optionalKey(
              Schema.Union([
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      key: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(40)),
                      ),
                      pause: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            pause_at: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  timestamp: Schema.optionalKey(
                                    Schema.Number.annotate({
                                      format: "unix-time",
                                    }).check(
                                      Schema.isInt(),
                                      Schema.isGreaterThanOrEqualTo(1).annotate(
                                        {
                                          expected:
                                            "a value greater than or equal to 1",
                                        },
                                      ),
                                    ),
                                  ),
                                  type: Schema.Union([
                                    Schema.Literal("now"),
                                    Schema.Literal("timestamp"),
                                  ]),
                                }),
                                [
                                  Schema.Record(
                                    Schema.String,
                                    Schema.Json.annotate({
                                      expected: "JSON value",
                                    }),
                                  ),
                                ],
                              ).annotate({ title: "pause_at_params" }),
                            ),
                            settings: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  bill_for: Schema.optionalKey(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        outstanding_usage_through:
                                          Schema.optionalKey(
                                            Schema.StructWithRest(
                                              Schema.Struct({
                                                type: Schema.optionalKey(
                                                  Schema.Union([
                                                    Schema.Literal("none"),
                                                    Schema.Literal("pause_at"),
                                                  ]),
                                                ),
                                              }),
                                              [
                                                Schema.Record(
                                                  Schema.String,
                                                  Schema.Json.annotate({
                                                    expected: "JSON value",
                                                  }),
                                                ),
                                              ],
                                            ).annotate({
                                              title:
                                                "pause_settings_bill_for_outstanding_usage_through_params",
                                            }),
                                          ),
                                        unused_time_from: Schema.optionalKey(
                                          Schema.StructWithRest(
                                            Schema.Struct({
                                              type: Schema.optionalKey(
                                                Schema.Union([
                                                  Schema.Literal(
                                                    "item_current_period_start",
                                                  ),
                                                  Schema.Literal("none"),
                                                  Schema.Literal("pause_at"),
                                                ]),
                                              ),
                                            }),
                                            [
                                              Schema.Record(
                                                Schema.String,
                                                Schema.Json.annotate({
                                                  expected: "JSON value",
                                                }),
                                              ),
                                            ],
                                          ).annotate({
                                            title:
                                              "pause_settings_bill_for_unused_time_from_params",
                                          }),
                                        ),
                                      }),
                                      [
                                        Schema.Record(
                                          Schema.String,
                                          Schema.Json.annotate({
                                            expected: "JSON value",
                                          }),
                                        ),
                                      ],
                                    ).annotate({
                                      title: "pause_settings_bill_for_params",
                                    }),
                                  ),
                                  invoicing_behavior: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("invoice"),
                                      Schema.Literal("pending_invoice_item"),
                                    ]),
                                  ),
                                  type: Schema.optionalKey(
                                    Schema.Literal("subscription"),
                                  ),
                                }),
                                [
                                  Schema.Record(
                                    Schema.String,
                                    Schema.Json.annotate({
                                      expected: "JSON value",
                                    }),
                                  ),
                                ],
                              ).annotate({ title: "pause_settings_params" }),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({
                          title: "pause_schedule_update_pause_params",
                        }),
                      ),
                      resume: Schema.optionalKey(
                        Schema.Union([
                          Schema.StructWithRest(
                            Schema.Struct({
                              resume_at: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    duration: Schema.optionalKey(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          interval: Schema.Union([
                                            Schema.Literal("day"),
                                            Schema.Literal("month"),
                                            Schema.Literal("week"),
                                            Schema.Literal("year"),
                                          ]),
                                          interval_count: Schema.optionalKey(
                                            Schema.Number.check(
                                              Schema.isInt(),
                                              Schema.isGreaterThanOrEqualTo(
                                                1,
                                              ).annotate({
                                                expected:
                                                  "a value greater than or equal to 1",
                                              }),
                                            ),
                                          ),
                                        }),
                                        [
                                          Schema.Record(
                                            Schema.String,
                                            Schema.Json.annotate({
                                              expected: "JSON value",
                                            }),
                                          ),
                                        ],
                                      ).annotate({
                                        title: "resume_at_duration_params",
                                      }),
                                    ),
                                    timestamp: Schema.optionalKey(
                                      Schema.Number.annotate({
                                        format: "unix-time",
                                      }).check(
                                        Schema.isInt(),
                                        Schema.isGreaterThanOrEqualTo(
                                          1,
                                        ).annotate({
                                          expected:
                                            "a value greater than or equal to 1",
                                        }),
                                      ),
                                    ),
                                    type: Schema.Union([
                                      Schema.Literal("duration"),
                                      Schema.Literal("now"),
                                      Schema.Literal("timestamp"),
                                    ]),
                                  }),
                                  [
                                    Schema.Record(
                                      Schema.String,
                                      Schema.Json.annotate({
                                        expected: "JSON value",
                                      }),
                                    ),
                                  ],
                                ).annotate({ title: "resume_at_params" }),
                              ),
                              settings: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    billing_cycle_anchor: Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal("resume_at"),
                                        Schema.Literal("unchanged"),
                                      ]),
                                    ),
                                    payment_behavior: Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal(
                                          "resume_on_payment_attempt",
                                        ),
                                        Schema.Literal(
                                          "resume_on_payment_success",
                                        ),
                                      ]),
                                    ),
                                    proration_behavior: Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal("always_invoice"),
                                        Schema.Literal("create_prorations"),
                                        Schema.Literal("none"),
                                      ]),
                                    ),
                                  }),
                                  [
                                    Schema.Record(
                                      Schema.String,
                                      Schema.Json.annotate({
                                        expected: "JSON value",
                                      }),
                                    ),
                                  ],
                                ).annotate({ title: "resume_settings_params" }),
                              ),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({
                            title: "pause_schedule_update_resume_params",
                          }),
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
                  ).annotate({ title: "pause_schedules_update_params" }),
                ).check(Schema.isMaxLength(1)),
                Schema.Literal(""),
              ]),
            ),
            phases: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    add_invoice_items: Schema.optionalKey(
                      Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            discountable: Schema.optionalKey(Schema.Boolean),
                            discounts: Schema.optionalKey(
                              Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    coupon: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(5000),
                                      ),
                                    ),
                                    discount: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(5000),
                                      ),
                                    ),
                                    promotion_code: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(5000),
                                      ),
                                    ),
                                  }),
                                  [
                                    Schema.Record(
                                      Schema.String,
                                      Schema.Json.annotate({
                                        expected: "JSON value",
                                      }),
                                    ),
                                  ],
                                ).annotate({ title: "discounts_data_param" }),
                              ).check(Schema.isMaxLength(20)),
                            ),
                            metadata: Schema.optionalKey(
                              Schema.Record(
                                Schema.String,
                                Schema.String.check(
                                  Schema.isMaxCodePoints(500),
                                ),
                              ),
                            ),
                            period: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  end: Schema.StructWithRest(
                                    Schema.Struct({
                                      timestamp: Schema.optionalKey(
                                        Schema.Number.annotate({
                                          format: "unix-time",
                                        }).check(
                                          Schema.isInt(),
                                          Schema.isGreaterThanOrEqualTo(
                                            1,
                                          ).annotate({
                                            expected:
                                              "a value greater than or equal to 1",
                                          }),
                                        ),
                                      ),
                                      type: Schema.Union([
                                        Schema.Literal("min_item_period_end"),
                                        Schema.Literal("phase_end"),
                                        Schema.Literal("timestamp"),
                                      ]),
                                    }),
                                    [
                                      Schema.Record(
                                        Schema.String,
                                        Schema.Json.annotate({
                                          expected: "JSON value",
                                        }),
                                      ),
                                    ],
                                  ).annotate({
                                    title: "invoice_item_period_end",
                                  }),
                                  start: Schema.StructWithRest(
                                    Schema.Struct({
                                      timestamp: Schema.optionalKey(
                                        Schema.Number.annotate({
                                          format: "unix-time",
                                        }).check(
                                          Schema.isInt(),
                                          Schema.isGreaterThanOrEqualTo(
                                            1,
                                          ).annotate({
                                            expected:
                                              "a value greater than or equal to 1",
                                          }),
                                        ),
                                      ),
                                      type: Schema.Union([
                                        Schema.Literal("max_item_period_start"),
                                        Schema.Literal("phase_start"),
                                        Schema.Literal("timestamp"),
                                      ]),
                                    }),
                                    [
                                      Schema.Record(
                                        Schema.String,
                                        Schema.Json.annotate({
                                          expected: "JSON value",
                                        }),
                                      ),
                                    ],
                                  ).annotate({
                                    title: "invoice_item_period_start",
                                  }),
                                }),
                                [
                                  Schema.Record(
                                    Schema.String,
                                    Schema.Json.annotate({
                                      expected: "JSON value",
                                    }),
                                  ),
                                ],
                              ).annotate({ title: "invoice_item_period" }),
                            ),
                            price: Schema.optionalKey(
                              Schema.String.check(Schema.isMaxCodePoints(5000)),
                            ),
                            price_data: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  currency: Schema.String.annotate({
                                    format: "currency",
                                  }),
                                  product: Schema.String.check(
                                    Schema.isMaxCodePoints(5000),
                                  ),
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
                                      Schema.isLessThanOrEqualTo(
                                        99999999999999,
                                      ).annotate({
                                        expected:
                                          "a value less than or equal to 99999999999999",
                                      }),
                                    ),
                                  ),
                                  unit_amount_decimal: Schema.optionalKey(
                                    Schema.String.annotate({
                                      format: "decimal",
                                    }),
                                  ),
                                }),
                                [
                                  Schema.Record(
                                    Schema.String,
                                    Schema.Json.annotate({
                                      expected: "JSON value",
                                    }),
                                  ),
                                ],
                              ).annotate({
                                title:
                                  "one_time_price_data_with_negative_amounts",
                              }),
                            ),
                            quantity: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0).annotate({
                                  expected:
                                    "a value greater than or equal to 0",
                                }),
                              ),
                            ),
                            tax_rates: Schema.optionalKey(
                              Schema.Union([
                                Schema.Array(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(5000),
                                  ),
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
                        ).annotate({ title: "add_invoice_item_entry" }),
                      ).check(Schema.isMaxLength(20)),
                    ),
                    application_fee_percent: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isFinite(),
                        Schema.isGreaterThanOrEqualTo(0).annotate({
                          expected: "a value greater than or equal to 0",
                        }),
                        Schema.isLessThanOrEqualTo(100).annotate({
                          expected: "a value less than or equal to 100",
                        }),
                      ),
                    ),
                    automatic_tax: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          enabled: Schema.Boolean,
                          liability: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                account: Schema.optionalKey(Schema.String),
                                type: Schema.Union([
                                  Schema.Literal("account"),
                                  Schema.Literal("self"),
                                ]),
                              }),
                              [
                                Schema.Record(
                                  Schema.String,
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
                                ),
                              ],
                            ).annotate({ title: "param" }),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "automatic_tax_config" }),
                    ),
                    billing_cycle_anchor: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("automatic"),
                        Schema.Literal("phase_start"),
                      ]),
                    ),
                    billing_thresholds: Schema.optionalKey(
                      Schema.Union([
                        Schema.StructWithRest(
                          Schema.Struct({
                            amount_gte: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(50).annotate({
                                  expected:
                                    "a value greater than or equal to 50",
                                }),
                                Schema.isLessThanOrEqualTo(
                                  99999999999999,
                                ).annotate({
                                  expected:
                                    "a value less than or equal to 99999999999999",
                                }),
                              ),
                            ),
                            reset_billing_cycle_anchor: Schema.optionalKey(
                              Schema.Boolean,
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({ title: "billing_thresholds_param" }),
                        Schema.Literal(""),
                      ]),
                    ),
                    collection_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("charge_automatically"),
                        Schema.Literal("send_invoice"),
                      ]),
                    ),
                    default_payment_method: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                    ),
                    default_tax_rates: Schema.optionalKey(
                      Schema.Union([
                        Schema.Array(
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
                        ),
                        Schema.Literal(""),
                      ]),
                    ),
                    description: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(500)),
                        Schema.Literal(""),
                      ]),
                    ),
                    discounts: Schema.optionalKey(
                      Schema.Union([
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              coupon: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                              ),
                              discount: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                              ),
                              promotion_code: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                              ),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({
                            title: "schedule_discounts_data_param",
                          }),
                        ).check(Schema.isMaxLength(20)),
                        Schema.Literal(""),
                      ]),
                    ),
                    duration: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          interval: Schema.Union([
                            Schema.Literal("day"),
                            Schema.Literal("month"),
                            Schema.Literal("week"),
                            Schema.Literal("year"),
                          ]),
                          interval_count: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(1).annotate({
                                expected: "a value greater than or equal to 1",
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
                      ).annotate({ title: "duration_params" }),
                    ),
                    end_date: Schema.optionalKey(
                      Schema.Union([
                        Schema.Number.annotate({ format: "unix-time" }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                        Schema.Literal("now"),
                      ]),
                    ),
                    invoice_settings: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          account_tax_ids: Schema.optionalKey(
                            Schema.Union([
                              Schema.Array(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                              ).check(Schema.isMaxLength(100)),
                              Schema.Literal(""),
                            ]),
                          ),
                          days_until_due: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0).annotate({
                                expected: "a value greater than or equal to 0",
                              }),
                              Schema.isLessThanOrEqualTo(1826).annotate({
                                expected: "a value less than or equal to 1826",
                              }),
                            ),
                          ),
                          issuer: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                account: Schema.optionalKey(Schema.String),
                                type: Schema.Union([
                                  Schema.Literal("account"),
                                  Schema.Literal("self"),
                                ]),
                              }),
                              [
                                Schema.Record(
                                  Schema.String,
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
                                ),
                              ],
                            ).annotate({ title: "param" }),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "invoice_settings" }),
                    ),
                    items: Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          billing_thresholds: Schema.optionalKey(
                            Schema.Union([
                              Schema.StructWithRest(
                                Schema.Struct({
                                  usage_gte: Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(1).annotate({
                                      expected:
                                        "a value greater than or equal to 1",
                                    }),
                                  ),
                                }),
                                [
                                  Schema.Record(
                                    Schema.String,
                                    Schema.Json.annotate({
                                      expected: "JSON value",
                                    }),
                                  ),
                                ],
                              ).annotate({
                                title: "item_billing_thresholds_param",
                              }),
                              Schema.Literal(""),
                            ]),
                          ),
                          discounts: Schema.optionalKey(
                            Schema.Union([
                              Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    coupon: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(5000),
                                      ),
                                    ),
                                    discount: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(5000),
                                      ),
                                    ),
                                    promotion_code: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(5000),
                                      ),
                                    ),
                                  }),
                                  [
                                    Schema.Record(
                                      Schema.String,
                                      Schema.Json.annotate({
                                        expected: "JSON value",
                                      }),
                                    ),
                                  ],
                                ).annotate({
                                  title: "schedule_discounts_data_param",
                                }),
                              ).check(Schema.isMaxLength(20)),
                              Schema.Literal(""),
                            ]),
                          ),
                          metadata: Schema.optionalKey(
                            Schema.Record(
                              Schema.String,
                              Schema.String.check(Schema.isMaxCodePoints(500)),
                            ),
                          ),
                          price: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                          price_data: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                currency: Schema.String.annotate({
                                  format: "currency",
                                }),
                                product: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                                recurring: Schema.StructWithRest(
                                  Schema.Struct({
                                    interval: Schema.Union([
                                      Schema.Literal("day"),
                                      Schema.Literal("month"),
                                      Schema.Literal("week"),
                                      Schema.Literal("year"),
                                    ]),
                                    interval_count: Schema.optionalKey(
                                      Schema.Number.check(
                                        Schema.isInt(),
                                        Schema.isGreaterThanOrEqualTo(
                                          1,
                                        ).annotate({
                                          expected:
                                            "a value greater than or equal to 1",
                                        }),
                                      ),
                                    ),
                                  }),
                                  [
                                    Schema.Record(
                                      Schema.String,
                                      Schema.Json.annotate({
                                        expected: "JSON value",
                                      }),
                                    ),
                                  ],
                                ).annotate({ title: "recurring_adhoc" }),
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
                                      expected:
                                        "a value greater than or equal to 0",
                                    }),
                                    Schema.isLessThanOrEqualTo(
                                      99999999999999,
                                    ).annotate({
                                      expected:
                                        "a value less than or equal to 99999999999999",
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
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
                                ),
                              ],
                            ).annotate({ title: "recurring_price_data" }),
                          ),
                          quantity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0).annotate({
                                expected: "a value greater than or equal to 0",
                              }),
                            ),
                          ),
                          tax_rates: Schema.optionalKey(
                            Schema.Union([
                              Schema.Array(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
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
                      ).annotate({ title: "configuration_item_params" }),
                    ),
                    metadata: Schema.optionalKey(
                      Schema.Record(
                        Schema.String,
                        Schema.String.check(Schema.isMaxCodePoints(500)),
                      ),
                    ),
                    on_behalf_of: Schema.optionalKey(Schema.String),
                    proration_behavior: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("always_invoice"),
                        Schema.Literal("create_prorations"),
                        Schema.Literal("none"),
                      ]),
                    ),
                    start_date: Schema.optionalKey(
                      Schema.Union([
                        Schema.Number.annotate({ format: "unix-time" }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                        Schema.Literal("now"),
                      ]),
                    ),
                    transfer_data: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          amount_percent: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isFinite(),
                              Schema.isGreaterThanOrEqualTo(0).annotate({
                                expected: "a value greater than or equal to 0",
                              }),
                              Schema.isLessThanOrEqualTo(100).annotate({
                                expected: "a value less than or equal to 100",
                              }),
                            ),
                          ),
                          destination: Schema.String,
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "transfer_data_specs" }),
                    ),
                    trial: Schema.optionalKey(Schema.Boolean),
                    trial_end: Schema.optionalKey(
                      Schema.Union([
                        Schema.Number.annotate({ format: "unix-time" }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                        Schema.Literal("now"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "phase_configuration_params" }),
              ),
            ),
            proration_behavior: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("always_invoice"),
                Schema.Literal("create_prorations"),
                Schema.Literal("none"),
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
          title: "schedule_details_params",
          description:
            "The schedule creation or modification params to apply as a preview. Cannot be used with `subscription` or `subscription_` prefixed fields.",
        }),
      ),
      subscription: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The identifier of the subscription for which you'd like to retrieve the upcoming invoice. If not provided, but a `subscription_details.items` is provided, you will preview creating a subscription with those items. If neither `subscription` nor `subscription_details.items` is provided, you will retrieve the next upcoming invoice from among the customer's subscriptions.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      subscription_details: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            billing_cycle_anchor: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  timestamp: Schema.optionalKey(
                    Schema.Number.annotate({ format: "unix-time" }).check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    ),
                  ),
                  type: Schema.Union([
                    Schema.Literal("now"),
                    Schema.Literal("timestamp"),
                    Schema.Literal("unchanged"),
                  ]),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "billing_cycle_anchor_param" }),
            ),
            billing_mode: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  flexible: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        proration_discounts: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("included"),
                            Schema.Literal("itemized"),
                          ]),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "flexible_params" }),
                  ),
                  type: Schema.Union([
                    Schema.Literal("classic"),
                    Schema.Literal("flexible"),
                  ]),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "billing_mode" }),
            ),
            billing_schedules: Schema.optionalKey(
              Schema.Union([
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      applies_to: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              price: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                              ),
                              type: Schema.Literal("price"),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({ title: "billing_schedules_applies_to" }),
                        ).check(Schema.isMaxLength(20)),
                      ),
                      bill_until: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            duration: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  interval: Schema.Union([
                                    Schema.Literal("day"),
                                    Schema.Literal("month"),
                                    Schema.Literal("week"),
                                    Schema.Literal("year"),
                                  ]),
                                  interval_count: Schema.optionalKey(
                                    Schema.Number.check(
                                      Schema.isInt(),
                                      Schema.isGreaterThanOrEqualTo(1).annotate(
                                        {
                                          expected:
                                            "a value greater than or equal to 1",
                                        },
                                      ),
                                    ),
                                  ),
                                }),
                                [
                                  Schema.Record(
                                    Schema.String,
                                    Schema.Json.annotate({
                                      expected: "JSON value",
                                    }),
                                  ),
                                ],
                              ).annotate({
                                title: "billing_schedules_bill_until_duration",
                              }),
                            ),
                            timestamp: Schema.optionalKey(
                              Schema.Number.annotate({
                                format: "unix-time",
                              }).check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(1).annotate({
                                  expected:
                                    "a value greater than or equal to 1",
                                }),
                              ),
                            ),
                            type: Schema.Union([
                              Schema.Literal("duration"),
                              Schema.Literal("timestamp"),
                            ]),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({ title: "billing_schedules_bill_until" }),
                      ),
                      key: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(200)),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "billing_schedules_update_params" }),
                ).check(Schema.isMaxLength(20)),
                Schema.Literal(""),
              ]),
            ),
            cancel_at: Schema.optionalKey(
              Schema.Union([
                Schema.Number.annotate({ format: "unix-time" }).check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ),
                Schema.Literal(""),
                Schema.Union([
                  Schema.Literal("max_billed_until"),
                  Schema.Literal("max_period_end"),
                  Schema.Literal("min_period_end"),
                ]),
              ]),
            ),
            cancel_at_period_end: Schema.optionalKey(Schema.Boolean),
            cancel_now: Schema.optionalKey(Schema.Boolean),
            default_tax_rates: Schema.optionalKey(
              Schema.Union([
                Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
                Schema.Literal(""),
              ]),
            ),
            items: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    billing_thresholds: Schema.optionalKey(
                      Schema.Union([
                        Schema.StructWithRest(
                          Schema.Struct({
                            usage_gte: Schema.Number.check(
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
                        ).annotate({ title: "item_billing_thresholds_param" }),
                        Schema.Literal(""),
                      ]),
                    ),
                    clear_usage: Schema.optionalKey(Schema.Boolean),
                    current_trial: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          trial_offer: Schema.String.check(
                            Schema.isMaxCodePoints(5000),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "current_trial_param" }),
                    ),
                    deleted: Schema.optionalKey(Schema.Boolean),
                    discounts: Schema.optionalKey(
                      Schema.Union([
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              coupon: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                              ),
                              discount: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                              ),
                              promotion_code: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                              ),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({ title: "discounts_data_param" }),
                        ).check(Schema.isMaxLength(20)),
                        Schema.Literal(""),
                      ]),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                    ),
                    metadata: Schema.optionalKey(
                      Schema.Union([
                        Schema.Record(
                          Schema.String,
                          Schema.String.check(Schema.isMaxCodePoints(500)),
                        ),
                        Schema.Literal(""),
                      ]),
                    ),
                    price: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                    ),
                    price_data: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          currency: Schema.String.annotate({
                            format: "currency",
                          }),
                          product: Schema.String.check(
                            Schema.isMaxCodePoints(5000),
                          ),
                          recurring: Schema.StructWithRest(
                            Schema.Struct({
                              interval: Schema.Union([
                                Schema.Literal("day"),
                                Schema.Literal("month"),
                                Schema.Literal("week"),
                                Schema.Literal("year"),
                              ]),
                              interval_count: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(1).annotate({
                                    expected:
                                      "a value greater than or equal to 1",
                                  }),
                                ),
                              ),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({ title: "recurring_adhoc" }),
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
                              Schema.isLessThanOrEqualTo(
                                99999999999999,
                              ).annotate({
                                expected:
                                  "a value less than or equal to 99999999999999",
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
                      ).annotate({ title: "recurring_price_data" }),
                    ),
                    quantity: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0).annotate({
                          expected: "a value greater than or equal to 0",
                        }),
                      ),
                    ),
                    tax_rates: Schema.optionalKey(
                      Schema.Union([
                        Schema.Array(
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                ).annotate({ title: "subscription_item_update_params" }),
              ).check(Schema.isMaxLength(100)),
            ),
            metadata: Schema.optionalKey(
              Schema.Union([
                Schema.Record(
                  Schema.String,
                  Schema.String.check(Schema.isMaxCodePoints(500)),
                ),
                Schema.Literal(""),
              ]),
            ),
            pause: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  bill_for: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        outstanding_usage_through: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              type: Schema.Union([
                                Schema.Literal("none"),
                                Schema.Literal("now"),
                              ]),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({
                            title: "outstanding_usage_through_param",
                          }),
                        ),
                        unused_time_from: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              type: Schema.Union([
                                Schema.Literal("item_current_period_start"),
                                Schema.Literal("none"),
                                Schema.Literal("now"),
                              ]),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({ title: "unused_time_from_param" }),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "bill_for_param" }),
                  ),
                  invoicing_behavior: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("invoice"),
                      Schema.Literal("pending_invoice_item"),
                    ]),
                  ),
                  type: Schema.optionalKey(Schema.Literal("subscription")),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "subscription_details_pause_params" }),
            ),
            proration_behavior: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("always_invoice"),
                Schema.Literal("create_prorations"),
                Schema.Literal("none"),
              ]),
            ),
            proration_date: Schema.optionalKey(
              Schema.Number.annotate({ format: "unix-time" }).check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              ),
            ),
            resume_at: Schema.optionalKey(Schema.Literal("now")),
            start_date: Schema.optionalKey(
              Schema.Number.annotate({ format: "unix-time" }).check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              ),
            ),
            trial_end: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("now"),
                Schema.Number.annotate({ format: "unix-time" }).check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ),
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
          title: "subscription_details_params",
          description:
            "The subscription creation or modification params to apply as a preview. Cannot be used with `schedule` or `schedule_details` fields.",
        }),
      ),
    }),
);
export type PostInvoicesCreatePreviewInput =
  typeof PostInvoicesCreatePreviewInput.Type;
export const GetInvoicesSearchInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    limit: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    page: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(5000))),
    query: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type GetInvoicesSearchInput = typeof GetInvoicesSearchInput.Type;
export const GetInvoicesInvoiceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    invoice: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type GetInvoicesInvoiceInput = typeof GetInvoicesInvoiceInput.Type;
export const PostInvoicesInvoiceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    account_tax_ids: Schema.optionalKey(
      Schema.Union([
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).check(
          Schema.isMaxLength(100),
        ),
        Schema.Literal(""),
      ]).annotate({
        description:
          "The account tax IDs associated with the invoice. Only editable when the invoice is a draft.",
      }),
    ),
    application_fee_amount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "A fee in cents (or local equivalent) that will be applied to the invoice and transferred to the application owner's Stripe account. The request must be made with an OAuth key or the Stripe-Account header in order to take an application fee. For more information, see the application fees [documentation](https://docs.stripe.com/billing/invoices/connect#collecting-fees).",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    auto_advance: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Controls whether Stripe performs [automatic collection](https://docs.stripe.com/invoicing/integration/automatic-advancement-collection) of the invoice.",
      }),
    ),
    automatic_tax: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          enabled: Schema.Boolean,
          liability: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                account: Schema.optionalKey(Schema.String),
                type: Schema.Union([
                  Schema.Literal("account"),
                  Schema.Literal("self"),
                ]),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "automatic_tax_param",
        description: "Settings for automatic tax lookup for this invoice.",
      }),
    ),
    automatically_finalizes_at: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The time when this invoice should be scheduled to finalize (up to 5 years in the future). The invoice is finalized at this time if it's still in draft state. To turn off automatic finalization, set `auto_advance` to false.",
        format: "unix-time",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    collection_method: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("charge_automatically"),
        Schema.Literal("send_invoice"),
      ]).annotate({
        description:
          "Either `charge_automatically` or `send_invoice`. This field can be updated only on `draft` invoices.",
      }),
    ),
    custom_fields: Schema.optionalKey(
      Schema.Union([
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              name: Schema.String.check(Schema.isMaxCodePoints(40)),
              value: Schema.String.check(Schema.isMaxCodePoints(140)),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "custom_field_params" }),
        ).check(Schema.isMaxLength(4)),
        Schema.Literal(""),
      ]).annotate({
        description:
          "A list of up to 4 custom fields to be displayed on the invoice. If a value for `custom_fields` is specified, the list specified will replace the existing custom field list on this invoice. Pass an empty string to remove previously-defined fields.",
      }),
    ),
    days_until_due: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The number of days from which the invoice is created until it is due. Only valid for invoices where `collection_method=send_invoice`. This field can only be updated on `draft` invoices.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(1826).annotate({
          expected: "a value less than or equal to 1826",
        }),
      ),
    ),
    default_payment_method: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of the default payment method for the invoice. It must belong to the customer associated with the invoice. If not set, defaults to the subscription's default payment method, if any, or to the default payment method in the customer's invoice settings.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    default_source: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(Schema.isMaxCodePoints(5000)),
        Schema.Literal(""),
      ]).annotate({
        description:
          "ID of the default payment source for the invoice. It must belong to the customer associated with the invoice and be in a chargeable state. If not set, defaults to the subscription's default source, if any, or to the customer's default source.",
      }),
    ),
    default_tax_rates: Schema.optionalKey(
      Schema.Union([
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
        Schema.Literal(""),
      ]).annotate({
        description:
          "The tax rates that will apply to any line item that does not have `tax_rates` set. Pass an empty string to remove previously-defined tax rates.",
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An arbitrary string attached to the object. Often useful for displaying to users. Referenced as 'memo' in the Dashboard.",
      }).check(Schema.isMaxCodePoints(1500)),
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
          "The discounts that will apply to the invoice. Pass an empty string to remove previously-defined discounts.",
      }),
    ),
    due_date: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The date on which payment for this invoice is due. Only valid for invoices where `collection_method=send_invoice`. This field can only be updated on `draft` invoices.",
        format: "unix-time",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    effective_at: Schema.optionalKey(
      Schema.Union([
        Schema.Number.annotate({ format: "unix-time" }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
        Schema.Literal(""),
      ]).annotate({
        description:
          "The date when this invoice is in effect. Same as `finalized_at` unless overwritten. When defined, this value replaces the system-generated 'Date of issue' printed on the invoice PDF and receipt.",
      }),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    footer: Schema.optionalKey(
      Schema.String.annotate({
        description: "Footer to be displayed on the invoice.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    issuer: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          account: Schema.optionalKey(Schema.String),
          type: Schema.Union([
            Schema.Literal("account"),
            Schema.Literal("self"),
          ]),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "param",
        description:
          "The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.",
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
    number: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(Schema.isMaxCodePoints(26)),
        Schema.Literal(""),
      ]).annotate({
        description:
          "Set the number for this invoice. If no number is present then a number will be assigned automatically when the invoice is finalized. In many markets, regulations require invoices to be unique, sequential and / or gapless. You are responsible for ensuring this is true across all your different invoicing systems in the event that you edit the invoice number using our API. If you use only Stripe for your invoices and do not change invoice numbers, Stripe handles this aspect of compliance for you automatically.",
      }),
    ),
    on_behalf_of: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Literal("")]).annotate({
        description:
          "The account (if any) for which the funds of the invoice payment are intended. If set, the invoice will be presented with the branding and support information of the specified account. See the [Invoices with Connect](https://docs.stripe.com/billing/invoices/connect) documentation for details.",
      }),
    ),
    payment_settings: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          default_mandate: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(5000)),
              Schema.Literal(""),
            ]),
          ),
          payment_method_options: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                acss_debit: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        mandate_options: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              transaction_type: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("business"),
                                  Schema.Literal("personal"),
                                ]),
                              ),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({ title: "mandate_options_param" }),
                        ),
                        verification_method: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("automatic"),
                            Schema.Literal("instant"),
                            Schema.Literal("microdeposits"),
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
                      title: "invoice_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                bancontact: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        preferred_language: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("de"),
                            Schema.Literal("en"),
                            Schema.Literal("fr"),
                            Schema.Literal("nl"),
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
                      title: "invoice_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                billie: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        company_details: Schema.optionalKey(
                          Schema.Union([
                            Schema.StructWithRest(
                              Schema.Struct({
                                registered_address: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        city: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isMaxCodePoints(5000),
                                          ),
                                        ),
                                        country: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isMaxCodePoints(5000),
                                          ),
                                        ),
                                        line1: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isMaxCodePoints(5000),
                                          ),
                                        ),
                                        line2: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isMaxCodePoints(5000),
                                          ),
                                        ),
                                        postal_code: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isMaxCodePoints(5000),
                                          ),
                                        ),
                                        state: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isMaxCodePoints(5000),
                                          ),
                                        ),
                                      }),
                                      [
                                        Schema.Record(
                                          Schema.String,
                                          Schema.Json.annotate({
                                            expected: "JSON value",
                                          }),
                                        ),
                                      ],
                                    ).annotate({
                                      title: "registered_address_param",
                                    }),
                                    Schema.Literal(""),
                                  ]),
                                ),
                                registered_name: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(5000),
                                  ),
                                ),
                                registration_number: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(5000),
                                  ),
                                ),
                                registration_type: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal(""),
                                    Schema.Literal("ch_ein"),
                                    Schema.Literal("de_hrb"),
                                    Schema.Literal("dk_cvr"),
                                    Schema.Literal("es_cif"),
                                    Schema.Literal("fi_tunnus"),
                                    Schema.Literal("fr_siren"),
                                    Schema.Literal("fr_siret"),
                                    Schema.Literal("it_rea"),
                                    Schema.Literal("nl_kvk"),
                                    Schema.Literal("no_org_number"),
                                    Schema.Literal("no_pno"),
                                    Schema.Literal("se_org_number"),
                                    Schema.Literal("se_pno"),
                                    Schema.Literal("uk_crn"),
                                  ]),
                                ),
                                vat: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(5000),
                                  ),
                                ),
                              }),
                              [
                                Schema.Record(
                                  Schema.String,
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
                                ),
                              ],
                            ).annotate({ title: "company_details_param" }),
                            Schema.Literal(""),
                          ]),
                        ),
                        reference: Schema.optionalKey(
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
                      title: "invoice_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                blik: Schema.optionalKey(
                  Schema.Union([
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ).annotate({
                      title: "invoice_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                card: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        installments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              enabled: Schema.optionalKey(Schema.Boolean),
                              plan: Schema.optionalKey(
                                Schema.Union([
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      count: Schema.optionalKey(
                                        Schema.Number.check(
                                          Schema.isInt(),
                                          Schema.isGreaterThanOrEqualTo(
                                            1,
                                          ).annotate({
                                            expected:
                                              "a value greater than or equal to 1",
                                          }),
                                        ),
                                      ),
                                      interval: Schema.optionalKey(
                                        Schema.Literal("month"),
                                      ),
                                      type: Schema.Union([
                                        Schema.Literal("bonus"),
                                        Schema.Literal("fixed_count"),
                                        Schema.Literal("revolving"),
                                      ]),
                                    }),
                                    [
                                      Schema.Record(
                                        Schema.String,
                                        Schema.Json.annotate({
                                          expected: "JSON value",
                                        }),
                                      ),
                                    ],
                                  ).annotate({ title: "installment_plan" }),
                                  Schema.Literal(""),
                                ]),
                              ),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({ title: "installments_param" }),
                        ),
                        request_three_d_secure: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("any"),
                            Schema.Literal("automatic"),
                            Schema.Literal("challenge"),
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
                      title: "invoice_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                customer_balance: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        bank_transfer: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              eu_bank_transfer: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    country: Schema.String.check(
                                      Schema.isMaxCodePoints(5000),
                                    ),
                                  }),
                                  [
                                    Schema.Record(
                                      Schema.String,
                                      Schema.Json.annotate({
                                        expected: "JSON value",
                                      }),
                                    ),
                                  ],
                                ).annotate({ title: "eu_bank_transfer_param" }),
                              ),
                              type: Schema.optionalKey(Schema.String),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({ title: "bank_transfer_param" }),
                        ),
                        funding_type: Schema.optionalKey(Schema.String),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({
                      title: "invoice_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                konbini: Schema.optionalKey(
                  Schema.Union([
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ).annotate({
                      title: "invoice_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                payto: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        mandate_options: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              amount: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(1).annotate({
                                    expected:
                                      "a value greater than or equal to 1",
                                  }),
                                ),
                              ),
                              purpose: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("dependant_support"),
                                  Schema.Literal("government"),
                                  Schema.Literal("loan"),
                                  Schema.Literal("mortgage"),
                                  Schema.Literal("other"),
                                  Schema.Literal("pension"),
                                  Schema.Literal("personal"),
                                  Schema.Literal("retail"),
                                  Schema.Literal("salary"),
                                  Schema.Literal("tax"),
                                  Schema.Literal("utility"),
                                ]),
                              ),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({ title: "mandate_options_param" }),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({
                      title: "invoice_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                pix: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        amount_includes_iof: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("always"),
                            Schema.Literal("never"),
                          ]),
                        ),
                        expires_after_seconds: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(60).annotate({
                              expected: "a value greater than or equal to 60",
                            }),
                            Schema.isLessThanOrEqualTo(1209600).annotate({
                              expected: "a value less than or equal to 1209600",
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
                    ).annotate({
                      title: "invoice_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                sepa_debit: Schema.optionalKey(
                  Schema.Union([
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ).annotate({
                      title: "invoice_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                upi: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        mandate_options: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              amount: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(1).annotate({
                                    expected:
                                      "a value greater than or equal to 1",
                                  }),
                                ),
                              ),
                              amount_type: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("fixed"),
                                  Schema.Literal("maximum"),
                                ]),
                              ),
                              description: Schema.optionalKey(
                                Schema.String.check(Schema.isMaxCodePoints(20)),
                              ),
                              end_date: Schema.optionalKey(
                                Schema.Number.annotate({
                                  format: "unix-time",
                                }).check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(1).annotate({
                                    expected:
                                      "a value greater than or equal to 1",
                                  }),
                                ),
                              ),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({
                            title:
                              "invoice_payment_method_options_mandate_options_param",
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
                      title: "invoice_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                us_bank_account: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        financial_connections: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              filters: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    account_subcategories: Schema.optionalKey(
                                      Schema.Array(
                                        Schema.Union([
                                          Schema.Literal("checking"),
                                          Schema.Literal("savings"),
                                        ]),
                                      ),
                                    ),
                                  }),
                                  [
                                    Schema.Record(
                                      Schema.String,
                                      Schema.Json.annotate({
                                        expected: "JSON value",
                                      }),
                                    ),
                                  ],
                                ).annotate({
                                  title:
                                    "invoice_linked_account_options_filters_param",
                                }),
                              ),
                              permissions: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Union([
                                    Schema.Literal("balances"),
                                    Schema.Literal("ownership"),
                                    Schema.Literal("payment_method"),
                                    Schema.Literal("transactions"),
                                  ]),
                                ),
                              ),
                              prefetch: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Union([
                                    Schema.Literal("balances"),
                                    Schema.Literal("ownership"),
                                    Schema.Literal("transactions"),
                                  ]),
                                ),
                              ),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({
                            title: "invoice_linked_account_options_param",
                          }),
                        ),
                        verification_method: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("automatic"),
                            Schema.Literal("instant"),
                            Schema.Literal("microdeposits"),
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
                      title: "invoice_payment_method_options_param",
                    }),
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
            ).annotate({ title: "payment_method_options" }),
          ),
          payment_method_types: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Union([
                  Schema.Literal("ach_credit_transfer"),
                  Schema.Literal("ach_debit"),
                  Schema.Literal("acss_debit"),
                  Schema.Literal("affirm"),
                  Schema.Literal("alipay"),
                  Schema.Literal("amazon_pay"),
                  Schema.Literal("au_becs_debit"),
                  Schema.Literal("bacs_debit"),
                  Schema.Literal("bancontact"),
                  Schema.Literal("billie"),
                  Schema.Literal("blik"),
                  Schema.Literal("boleto"),
                  Schema.Literal("card"),
                  Schema.Literal("cashapp"),
                  Schema.Literal("crypto"),
                  Schema.Literal("custom"),
                  Schema.Literal("customer_balance"),
                  Schema.Literal("eps"),
                  Schema.Literal("fpx"),
                  Schema.Literal("giropay"),
                  Schema.Literal("grabpay"),
                  Schema.Literal("ideal"),
                  Schema.Literal("jp_credit_transfer"),
                  Schema.Literal("kakao_pay"),
                  Schema.Literal("klarna"),
                  Schema.Literal("konbini"),
                  Schema.Literal("kr_card"),
                  Schema.Literal("link"),
                  Schema.Literal("mb_way"),
                  Schema.Literal("multibanco"),
                  Schema.Literal("naver_pay"),
                  Schema.Literal("nz_bank_account"),
                  Schema.Literal("p24"),
                  Schema.Literal("pay_by_bank"),
                  Schema.Literal("payco"),
                  Schema.Literal("paynow"),
                  Schema.Literal("paypal"),
                  Schema.Literal("payto"),
                  Schema.Literal("pix"),
                  Schema.Literal("promptpay"),
                  Schema.Literal("revolut_pay"),
                  Schema.Literal("satispay"),
                  Schema.Literal("sepa_credit_transfer"),
                  Schema.Literal("sepa_debit"),
                  Schema.Literal("sequra"),
                  Schema.Literal("sofort"),
                  Schema.Literal("swish"),
                  Schema.Literal("twint"),
                  Schema.Literal("upi"),
                  Schema.Literal("us_bank_account"),
                  Schema.Literal("wechat_pay"),
                ]),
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
      ).annotate({
        title: "payment_settings",
        description:
          "Configuration settings for the PaymentIntent that is generated when the invoice is finalized.",
      }),
    ),
    rendering: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          amount_tax_display: Schema.optionalKey(
            Schema.Union([
              Schema.Literal(""),
              Schema.Literal("exclude_tax"),
              Schema.Literal("include_inclusive_tax"),
            ]),
          ),
          pdf: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                page_size: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("a4"),
                    Schema.Literal("auto"),
                    Schema.Literal("letter"),
                  ]),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "rendering_pdf_param" }),
          ),
          template: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          template_version: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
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
      ).annotate({
        title: "rendering_param",
        description:
          "The rendering-related settings that control how invoices render in customer-facing interfaces such as the PDF or hosted invoice page.",
      }),
    ),
    shipping_cost: Schema.optionalKey(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            shipping_rate: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            shipping_rate_data: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  delivery_estimate: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        maximum: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              unit: Schema.Union([
                                Schema.Literal("business_day"),
                                Schema.Literal("day"),
                                Schema.Literal("hour"),
                                Schema.Literal("month"),
                                Schema.Literal("week"),
                              ]),
                              value: Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(1).annotate({
                                  expected:
                                    "a value greater than or equal to 1",
                                }),
                                Schema.isLessThanOrEqualTo(2400).annotate({
                                  expected:
                                    "a value less than or equal to 2400",
                                }),
                              ),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({ title: "delivery_estimate_bound" }),
                        ),
                        minimum: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              unit: Schema.Union([
                                Schema.Literal("business_day"),
                                Schema.Literal("day"),
                                Schema.Literal("hour"),
                                Schema.Literal("month"),
                                Schema.Literal("week"),
                              ]),
                              value: Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(1).annotate({
                                  expected:
                                    "a value greater than or equal to 1",
                                }),
                                Schema.isLessThanOrEqualTo(2400).annotate({
                                  expected:
                                    "a value less than or equal to 2400",
                                }),
                              ),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({ title: "delivery_estimate_bound" }),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "delivery_estimate" }),
                  ),
                  display_name: Schema.String.check(
                    Schema.isMaxCodePoints(100),
                  ),
                  fixed_amount: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        amount: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0).annotate({
                            expected: "a value greater than or equal to 0",
                          }),
                        ),
                        currency: Schema.String.annotate({
                          format: "currency",
                        }),
                        currency_options: Schema.optionalKey(
                          Schema.Record(
                            Schema.String,
                            Schema.StructWithRest(
                              Schema.Struct({
                                amount: Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0).annotate({
                                    expected:
                                      "a value greater than or equal to 0",
                                  }),
                                ),
                                tax_behavior: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal("exclusive"),
                                    Schema.Literal("inclusive"),
                                    Schema.Literal("unspecified"),
                                  ]),
                                ),
                              }),
                              [
                                Schema.Record(
                                  Schema.String,
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
                                ),
                              ],
                            ).annotate({ title: "currency_option" }),
                          ).check(
                            Schema.isMinProperties(1).annotate({
                              expected: "a value with at least 1 entry",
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
                    ).annotate({ title: "fixed_amount" }),
                  ),
                  metadata: Schema.optionalKey(
                    Schema.Record(
                      Schema.String,
                      Schema.String.check(Schema.isMaxCodePoints(500)),
                    ),
                  ),
                  tax_behavior: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("exclusive"),
                      Schema.Literal("inclusive"),
                      Schema.Literal("unspecified"),
                    ]),
                  ),
                  tax_code: Schema.optionalKey(Schema.String),
                  type: Schema.optionalKey(Schema.Literal("fixed_amount")),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "create_params" }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "shipping_cost" }),
        Schema.Literal(""),
      ]).annotate({
        description: "Settings for the cost of shipping for this invoice.",
      }),
    ),
    shipping_details: Schema.optionalKey(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            address: Schema.StructWithRest(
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
            ).annotate({ title: "optional_fields_address" }),
            name: Schema.String.check(Schema.isMaxCodePoints(5000)),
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
        ).annotate({
          title: "recipient_shipping_with_optional_fields_address",
        }),
        Schema.Literal(""),
      ]).annotate({
        description:
          "Shipping details for the invoice. The Invoice PDF will use the `shipping_details` value if it is set, otherwise the PDF will render the shipping address from the customer.",
      }),
    ),
    statement_descriptor: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Extra information about a charge for the customer's credit card statement. It must contain at least one letter. If not specified and this invoice is part of a subscription, the default `statement_descriptor` will be set to the first subscription item's product's `statement_descriptor`.",
      }).check(Schema.isMaxCodePoints(22)),
    ),
    transfer_data: Schema.optionalKey(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
                Schema.isLessThanOrEqualTo(999999999999).annotate({
                  expected: "a value less than or equal to 999999999999",
                }),
              ),
            ),
            destination: Schema.String,
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "transfer_data_specs" }),
        Schema.Literal(""),
      ]).annotate({
        description:
          "If specified, the funds from the invoice will be transferred to the destination and the ID of the resulting transfer will be found on the invoice's charge. This will be unset if you POST an empty value.",
      }),
    ),
    invoice: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type PostInvoicesInvoiceInput = typeof PostInvoicesInvoiceInput.Type;
export const DeleteInvoicesInvoiceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    invoice: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type DeleteInvoicesInvoiceInput = typeof DeleteInvoicesInvoiceInput.Type;
export const PostInvoicesInvoiceAddLinesInput =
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
      invoice_metadata: Schema.optionalKey(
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
      lines: Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            description: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            discountable: Schema.optionalKey(Schema.Boolean),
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
              ]),
            ),
            invoice_item: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            metadata: Schema.optionalKey(
              Schema.Union([
                Schema.Record(
                  Schema.String,
                  Schema.String.check(Schema.isMaxCodePoints(500)),
                ),
                Schema.Literal(""),
              ]),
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
              ).annotate({ title: "period" }),
            ),
            price_data: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  currency: Schema.String.annotate({ format: "currency" }),
                  product: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  product_data: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        description: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(40000)),
                        ),
                        images: Schema.optionalKey(
                          Schema.Array(
                            Schema.String.check(
                              Schema.isMinLength(1),
                              Schema.isMaxCodePoints(2048),
                            ),
                          ),
                        ),
                        metadata: Schema.optionalKey(
                          Schema.Record(
                            Schema.String,
                            Schema.String.check(Schema.isMaxCodePoints(500)),
                          ),
                        ),
                        name: Schema.String.check(Schema.isMaxCodePoints(5000)),
                        tax_code: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
                        ),
                        tax_details: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              performance_location: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                              ),
                              tax_code: Schema.optionalKey(
                                Schema.Union([
                                  Schema.String,
                                  Schema.Literal(""),
                                ]),
                              ),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({ title: "tax_details" }),
                        ),
                        unit_label: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(12)),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "product_data" }),
                  ),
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
                        expected:
                          "a value less than or equal to 99999999999999",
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
              ).annotate({ title: "one_time_price_data_with_product_data" }),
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
              ).annotate({ title: "pricing_param" }),
            ),
            quantity: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0).annotate({
                  expected: "a value greater than or equal to 0",
                }),
              ),
            ),
            quantity_decimal: Schema.optionalKey(
              Schema.String.annotate({ format: "decimal" }),
            ),
            tax_amounts: Schema.optionalKey(
              Schema.Union([
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      amount: Schema.Number.check(Schema.isInt()),
                      tax_rate_data: Schema.StructWithRest(
                        Schema.Struct({
                          country: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                          description: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                          display_name: Schema.String.check(
                            Schema.isMaxCodePoints(200),
                          ),
                          inclusive: Schema.Boolean,
                          jurisdiction: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(200)),
                          ),
                          jurisdiction_level: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("city"),
                              Schema.Literal("country"),
                              Schema.Literal("county"),
                              Schema.Literal("district"),
                              Schema.Literal("multiple"),
                              Schema.Literal("state"),
                            ]),
                          ),
                          percentage: Schema.Number.check(
                            Schema.isFinite(),
                            Schema.isGreaterThanOrEqualTo(0).annotate({
                              expected: "a value greater than or equal to 0",
                            }),
                            Schema.isLessThanOrEqualTo(100).annotate({
                              expected: "a value less than or equal to 100",
                            }),
                          ),
                          state: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                          tax_type: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("admissions_tax"),
                              Schema.Literal("amusement_tax"),
                              Schema.Literal("attendance_tax"),
                              Schema.Literal("communications_tax"),
                              Schema.Literal("digital_excise_tax"),
                              Schema.Literal("entertainment_tax"),
                              Schema.Literal("get_fund"),
                              Schema.Literal("gross_receipts_tax"),
                              Schema.Literal("gst"),
                              Schema.Literal("hospitality_tax"),
                              Schema.Literal("hst"),
                              Schema.Literal("igst"),
                              Schema.Literal("jct"),
                              Schema.Literal("lease_tax"),
                              Schema.Literal("luxury_tax"),
                              Schema.Literal("mass_transit_parking_tax"),
                              Schema.Literal("nhil"),
                              Schema.Literal("parking_tax"),
                              Schema.Literal("pst"),
                              Schema.Literal("qst"),
                              Schema.Literal("resort_tax"),
                              Schema.Literal("retail_delivery_fee"),
                              Schema.Literal("rst"),
                              Schema.Literal("sales_tax"),
                              Schema.Literal("service_tax"),
                              Schema.Literal("tourism_tax"),
                              Schema.Literal("utility_users_tax"),
                              Schema.Literal("vat"),
                            ]),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "tax_rate_data_param" }),
                      taxability_reason: Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("customer_exempt"),
                          Schema.Literal("not_collecting"),
                          Schema.Literal("not_subject_to_tax"),
                          Schema.Literal("not_supported"),
                          Schema.Literal("portion_product_exempt"),
                          Schema.Literal("portion_reduced_rated"),
                          Schema.Literal("portion_standard_rated"),
                          Schema.Literal("product_exempt"),
                          Schema.Literal("product_exempt_holiday"),
                          Schema.Literal("proportionally_rated"),
                          Schema.Literal("reduced_rated"),
                          Schema.Literal("reverse_charge"),
                          Schema.Literal("standard_rated"),
                          Schema.Literal("taxable_basis_reduced"),
                          Schema.Literal("zero_rated"),
                        ]),
                      ),
                      taxable_amount: Schema.Number.check(Schema.isInt()),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "tax_amount_param" }),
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
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "lines_data_param" }),
      )
        .annotate({ description: "The line items to add." })
        .check(Schema.isMaxLength(50)),
      invoice: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostInvoicesInvoiceAddLinesInput =
  typeof PostInvoicesInvoiceAddLinesInput.Type;
export const PostInvoicesInvoiceAttachPaymentInput =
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
      payment_intent: Schema.optionalKey(
        Schema.String.annotate({
          description: "The ID of the PaymentIntent to attach to the invoice.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      payment_record: Schema.optionalKey(
        Schema.String.annotate({
          description: "The ID of the PaymentRecord to attach to the invoice.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      invoice: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostInvoicesInvoiceAttachPaymentInput =
  typeof PostInvoicesInvoiceAttachPaymentInput.Type;
export const PostInvoicesInvoiceFinalizeInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      auto_advance: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Controls whether Stripe performs [automatic collection](https://docs.stripe.com/invoicing/integration/automatic-advancement-collection) of the invoice. If `false`, the invoice's state doesn't automatically advance without an explicit action.",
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
      invoice: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostInvoicesInvoiceFinalizeInput =
  typeof PostInvoicesInvoiceFinalizeInput.Type;
export const GetInvoicesInvoiceLinesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ending_before: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      invoice: Schema.String.check(Schema.isMaxCodePoints(5000)),
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      starting_after: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
    }),
);
export type GetInvoicesInvoiceLinesInput =
  typeof GetInvoicesInvoiceLinesInput.Type;
export const PostInvoicesInvoiceLinesLineItemIdInput =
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
            "Controls whether discounts apply to this line item. Defaults to false for prorations or negative line items, and true for all other line items. Cannot be set to true for prorations.",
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
            "The coupons, promotion codes & existing discounts which apply to the line item. Item discounts are applied before invoice discounts. Pass an empty string to remove previously-defined discounts.",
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
            "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`. For line items whose [parent.type](/api/invoice-line-item/object#invoice_line_item_object-parent-type) is `subscription_item_details` and that weren't generated from an invoice item, the incoming metadata specified on the request is directly used to set this value, in contrast to line items generated from an invoice item (`parent.type` is `invoice_item_details`, or `parent.subscription_item_details.invoice_item` is set, as for prorations), where any existing metadata on the invoice line is merged with the incoming data.",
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
            product: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            product_data: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  description: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(40000)),
                  ),
                  images: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.check(
                        Schema.isMinLength(1),
                        Schema.isMaxCodePoints(2048),
                      ),
                    ),
                  ),
                  metadata: Schema.optionalKey(
                    Schema.Record(
                      Schema.String,
                      Schema.String.check(Schema.isMaxCodePoints(500)),
                    ),
                  ),
                  name: Schema.String.check(Schema.isMaxCodePoints(5000)),
                  tax_code: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  tax_details: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        performance_location: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
                        ),
                        tax_code: Schema.optionalKey(
                          Schema.Union([Schema.String, Schema.Literal("")]),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "tax_details" }),
                  ),
                  unit_label: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(12)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "product_data" }),
            ),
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
          title: "one_time_price_data_with_product_data",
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
            "Non-negative integer. The quantity of units for the line item. Use `quantity_decimal` instead to provide decimal precision. This field will be deprecated in favor of `quantity_decimal` in a future version.",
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
      tax_amounts: Schema.optionalKey(
        Schema.Union([
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                amount: Schema.Number.check(Schema.isInt()),
                tax_rate_data: Schema.StructWithRest(
                  Schema.Struct({
                    country: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                    ),
                    description: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                    ),
                    display_name: Schema.String.check(
                      Schema.isMaxCodePoints(200),
                    ),
                    inclusive: Schema.Boolean,
                    jurisdiction: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(200)),
                    ),
                    jurisdiction_level: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("city"),
                        Schema.Literal("country"),
                        Schema.Literal("county"),
                        Schema.Literal("district"),
                        Schema.Literal("multiple"),
                        Schema.Literal("state"),
                      ]),
                    ),
                    percentage: Schema.Number.check(
                      Schema.isFinite(),
                      Schema.isGreaterThanOrEqualTo(0).annotate({
                        expected: "a value greater than or equal to 0",
                      }),
                      Schema.isLessThanOrEqualTo(100).annotate({
                        expected: "a value less than or equal to 100",
                      }),
                    ),
                    state: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                    ),
                    tax_type: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("admissions_tax"),
                        Schema.Literal("amusement_tax"),
                        Schema.Literal("attendance_tax"),
                        Schema.Literal("communications_tax"),
                        Schema.Literal("digital_excise_tax"),
                        Schema.Literal("entertainment_tax"),
                        Schema.Literal("get_fund"),
                        Schema.Literal("gross_receipts_tax"),
                        Schema.Literal("gst"),
                        Schema.Literal("hospitality_tax"),
                        Schema.Literal("hst"),
                        Schema.Literal("igst"),
                        Schema.Literal("jct"),
                        Schema.Literal("lease_tax"),
                        Schema.Literal("luxury_tax"),
                        Schema.Literal("mass_transit_parking_tax"),
                        Schema.Literal("nhil"),
                        Schema.Literal("parking_tax"),
                        Schema.Literal("pst"),
                        Schema.Literal("qst"),
                        Schema.Literal("resort_tax"),
                        Schema.Literal("retail_delivery_fee"),
                        Schema.Literal("rst"),
                        Schema.Literal("sales_tax"),
                        Schema.Literal("service_tax"),
                        Schema.Literal("tourism_tax"),
                        Schema.Literal("utility_users_tax"),
                        Schema.Literal("vat"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "tax_rate_data_param" }),
                taxability_reason: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("customer_exempt"),
                    Schema.Literal("not_collecting"),
                    Schema.Literal("not_subject_to_tax"),
                    Schema.Literal("not_supported"),
                    Schema.Literal("portion_product_exempt"),
                    Schema.Literal("portion_reduced_rated"),
                    Schema.Literal("portion_standard_rated"),
                    Schema.Literal("product_exempt"),
                    Schema.Literal("product_exempt_holiday"),
                    Schema.Literal("proportionally_rated"),
                    Schema.Literal("reduced_rated"),
                    Schema.Literal("reverse_charge"),
                    Schema.Literal("standard_rated"),
                    Schema.Literal("taxable_basis_reduced"),
                    Schema.Literal("zero_rated"),
                  ]),
                ),
                taxable_amount: Schema.Number.check(Schema.isInt()),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "tax_amount_param" }),
          ).check(Schema.isMaxLength(20)),
          Schema.Literal(""),
        ]).annotate({
          description:
            "A list of up to 20 tax amounts for this line item. This can be useful if you calculate taxes on your own or use a third-party to calculate them. You cannot set tax amounts if any line item has [tax_rates](/api/invoice-line-item/bulk#bulk_add_lines-lines-tax_rates) or if the invoice has [default_tax_rates](https://docs.stripe.com/api/invoices/object#invoice_object-default_tax_rates) or uses [automatic tax](https://docs.stripe.com/tax/invoicing). Pass an empty string to remove previously defined tax amounts.",
        }),
      ),
      tax_rates: Schema.optionalKey(
        Schema.Union([
          Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
          Schema.Literal(""),
        ]).annotate({
          description:
            "The tax rates which apply to the line item. When set, the `default_tax_rates` on the invoice do not apply to this line item. Pass an empty string to remove previously-defined tax rates.",
        }),
      ),
      invoice: Schema.String.check(Schema.isMaxCodePoints(5000)),
      line_item_id: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostInvoicesInvoiceLinesLineItemIdInput =
  typeof PostInvoicesInvoiceLinesLineItemIdInput.Type;
export const PostInvoicesInvoiceMarkUncollectibleInput =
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
      invoice: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostInvoicesInvoiceMarkUncollectibleInput =
  typeof PostInvoicesInvoiceMarkUncollectibleInput.Type;
export const PostInvoicesInvoicePayInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      forgive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "In cases where the source used to pay the invoice has insufficient funds, passing `forgive=true` controls whether a charge should be attempted for the full amount available on the source, up to the amount to fully pay the invoice. This effectively forgives the difference between the amount available on the source and the amount due. \n\nPassing `forgive=false` will fail the charge if the source hasn't been pre-funded with the right amount. An example for this case is with ACH Credit Transfers and wires: if the amount wired is less than the amount due by a small amount, you might want to forgive the difference. Defaults to `false`.",
        }),
      ),
      mandate: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(5000)),
          Schema.Literal(""),
        ]).annotate({
          description:
            "ID of the mandate to be used for this invoice. It must correspond to the payment method used to pay the invoice, including the payment_method param or the invoice's default_payment_method or default_source, if set.",
        }),
      ),
      off_session: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Indicates if a customer is on or off-session while an invoice payment is attempted. Defaults to `true` (off-session).",
        }),
      ),
      paid_out_of_band: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Boolean representing whether an invoice is paid outside of Stripe. This will result in no charge being made. Defaults to `false`.",
        }),
      ),
      payment_method: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "A PaymentMethod to be charged. The PaymentMethod must be the ID of a PaymentMethod belonging to the customer associated with the invoice being paid.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      source: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "A payment source to be charged. The source must be the ID of a source belonging to the customer associated with the invoice being paid.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      invoice: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type PostInvoicesInvoicePayInput =
  typeof PostInvoicesInvoicePayInput.Type;
export const PostInvoicesInvoiceRemoveLinesInput =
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
      invoice_metadata: Schema.optionalKey(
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
      lines: Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            behavior: Schema.Union([
              Schema.Literal("delete"),
              Schema.Literal("unassign"),
            ]),
            id: Schema.String.check(Schema.isMaxCodePoints(5000)),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "lines_data_param" }),
      )
        .annotate({ description: "The line items to remove." })
        .check(Schema.isMaxLength(50)),
      invoice: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostInvoicesInvoiceRemoveLinesInput =
  typeof PostInvoicesInvoiceRemoveLinesInput.Type;
export const PostInvoicesInvoiceSendInput =
  PostInvoicesInvoiceMarkUncollectibleInput;
export type PostInvoicesInvoiceSendInput =
  typeof PostInvoicesInvoiceSendInput.Type;
export const PostInvoicesInvoiceUpdateLinesInput =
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
      invoice_metadata: Schema.optionalKey(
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
      lines: Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            description: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            discountable: Schema.optionalKey(Schema.Boolean),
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
              ]),
            ),
            id: Schema.String.check(Schema.isMaxCodePoints(5000)),
            metadata: Schema.optionalKey(
              Schema.Union([
                Schema.Record(
                  Schema.String,
                  Schema.String.check(Schema.isMaxCodePoints(500)),
                ),
                Schema.Literal(""),
              ]),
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
              ).annotate({ title: "period" }),
            ),
            price_data: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  currency: Schema.String.annotate({ format: "currency" }),
                  product: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  product_data: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        description: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(40000)),
                        ),
                        images: Schema.optionalKey(
                          Schema.Array(
                            Schema.String.check(
                              Schema.isMinLength(1),
                              Schema.isMaxCodePoints(2048),
                            ),
                          ),
                        ),
                        metadata: Schema.optionalKey(
                          Schema.Record(
                            Schema.String,
                            Schema.String.check(Schema.isMaxCodePoints(500)),
                          ),
                        ),
                        name: Schema.String.check(Schema.isMaxCodePoints(5000)),
                        tax_code: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
                        ),
                        tax_details: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              performance_location: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                              ),
                              tax_code: Schema.optionalKey(
                                Schema.Union([
                                  Schema.String,
                                  Schema.Literal(""),
                                ]),
                              ),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({ title: "tax_details" }),
                        ),
                        unit_label: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(12)),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "product_data" }),
                  ),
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
                        expected:
                          "a value less than or equal to 99999999999999",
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
              ).annotate({ title: "one_time_price_data_with_product_data" }),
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
              ).annotate({ title: "pricing_param" }),
            ),
            quantity: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0).annotate({
                  expected: "a value greater than or equal to 0",
                }),
              ),
            ),
            quantity_decimal: Schema.optionalKey(
              Schema.String.annotate({ format: "decimal" }),
            ),
            tax_amounts: Schema.optionalKey(
              Schema.Union([
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      amount: Schema.Number.check(Schema.isInt()),
                      tax_rate_data: Schema.StructWithRest(
                        Schema.Struct({
                          country: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                          description: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                          display_name: Schema.String.check(
                            Schema.isMaxCodePoints(200),
                          ),
                          inclusive: Schema.Boolean,
                          jurisdiction: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(200)),
                          ),
                          jurisdiction_level: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("city"),
                              Schema.Literal("country"),
                              Schema.Literal("county"),
                              Schema.Literal("district"),
                              Schema.Literal("multiple"),
                              Schema.Literal("state"),
                            ]),
                          ),
                          percentage: Schema.Number.check(
                            Schema.isFinite(),
                            Schema.isGreaterThanOrEqualTo(0).annotate({
                              expected: "a value greater than or equal to 0",
                            }),
                            Schema.isLessThanOrEqualTo(100).annotate({
                              expected: "a value less than or equal to 100",
                            }),
                          ),
                          state: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                          tax_type: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("admissions_tax"),
                              Schema.Literal("amusement_tax"),
                              Schema.Literal("attendance_tax"),
                              Schema.Literal("communications_tax"),
                              Schema.Literal("digital_excise_tax"),
                              Schema.Literal("entertainment_tax"),
                              Schema.Literal("get_fund"),
                              Schema.Literal("gross_receipts_tax"),
                              Schema.Literal("gst"),
                              Schema.Literal("hospitality_tax"),
                              Schema.Literal("hst"),
                              Schema.Literal("igst"),
                              Schema.Literal("jct"),
                              Schema.Literal("lease_tax"),
                              Schema.Literal("luxury_tax"),
                              Schema.Literal("mass_transit_parking_tax"),
                              Schema.Literal("nhil"),
                              Schema.Literal("parking_tax"),
                              Schema.Literal("pst"),
                              Schema.Literal("qst"),
                              Schema.Literal("resort_tax"),
                              Schema.Literal("retail_delivery_fee"),
                              Schema.Literal("rst"),
                              Schema.Literal("sales_tax"),
                              Schema.Literal("service_tax"),
                              Schema.Literal("tourism_tax"),
                              Schema.Literal("utility_users_tax"),
                              Schema.Literal("vat"),
                            ]),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "tax_rate_data_param" }),
                      taxability_reason: Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("customer_exempt"),
                          Schema.Literal("not_collecting"),
                          Schema.Literal("not_subject_to_tax"),
                          Schema.Literal("not_supported"),
                          Schema.Literal("portion_product_exempt"),
                          Schema.Literal("portion_reduced_rated"),
                          Schema.Literal("portion_standard_rated"),
                          Schema.Literal("product_exempt"),
                          Schema.Literal("product_exempt_holiday"),
                          Schema.Literal("proportionally_rated"),
                          Schema.Literal("reduced_rated"),
                          Schema.Literal("reverse_charge"),
                          Schema.Literal("standard_rated"),
                          Schema.Literal("taxable_basis_reduced"),
                          Schema.Literal("zero_rated"),
                        ]),
                      ),
                      taxable_amount: Schema.Number.check(Schema.isInt()),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "tax_amount_param" }),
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
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "lines_data_param" }),
      )
        .annotate({ description: "The line items to update." })
        .check(Schema.isMaxLength(50)),
      invoice: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostInvoicesInvoiceUpdateLinesInput =
  typeof PostInvoicesInvoiceUpdateLinesInput.Type;
export const PostInvoicesInvoiceVoidInput =
  PostInvoicesInvoiceMarkUncollectibleInput;
export type PostInvoicesInvoiceVoidInput =
  typeof PostInvoicesInvoiceVoidInput.Type;
export const DeleteInvoicesInvoiceOutput = /* @__PURE__ */ initializeSchema(
  () => Stripedeleted_invoice,
);
export type DeleteInvoicesInvoiceOutput =
  typeof DeleteInvoicesInvoiceOutput.Type;
export const GetInvoicesInvoiceLinesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripeline_item).annotate({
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
    ).annotate({ title: "InvoiceLinesList", description: "" }),
);
export type GetInvoicesInvoiceLinesOutput =
  typeof GetInvoicesInvoiceLinesOutput.Type;
export const PostInvoicesInvoiceLinesLineItemIdOutput =
  /* @__PURE__ */ initializeSchema(() => Stripeline_item);
export type PostInvoicesInvoiceLinesLineItemIdOutput =
  typeof PostInvoicesInvoiceLinesLineItemIdOutput.Type;
export const GetInvoicesError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetInvoicesError = typeof GetInvoicesError.Type;
export const PostInvoicesError = GetInvoicesError;
export type PostInvoicesError = typeof PostInvoicesError.Type;
export const PostInvoicesCreatePreviewError = GetInvoicesError;
export type PostInvoicesCreatePreviewError =
  typeof PostInvoicesCreatePreviewError.Type;
export const GetInvoicesSearchError = GetInvoicesError;
export type GetInvoicesSearchError = typeof GetInvoicesSearchError.Type;
export const GetInvoicesInvoiceError = GetInvoicesError;
export type GetInvoicesInvoiceError = typeof GetInvoicesInvoiceError.Type;
export const PostInvoicesInvoiceError = GetInvoicesError;
export type PostInvoicesInvoiceError = typeof PostInvoicesInvoiceError.Type;
export const DeleteInvoicesInvoiceError = GetInvoicesError;
export type DeleteInvoicesInvoiceError = typeof DeleteInvoicesInvoiceError.Type;
export const PostInvoicesInvoiceAddLinesError = GetInvoicesError;
export type PostInvoicesInvoiceAddLinesError =
  typeof PostInvoicesInvoiceAddLinesError.Type;
export const PostInvoicesInvoiceAttachPaymentError = GetInvoicesError;
export type PostInvoicesInvoiceAttachPaymentError =
  typeof PostInvoicesInvoiceAttachPaymentError.Type;
export const PostInvoicesInvoiceFinalizeError = GetInvoicesError;
export type PostInvoicesInvoiceFinalizeError =
  typeof PostInvoicesInvoiceFinalizeError.Type;
export const GetInvoicesInvoiceLinesError = GetInvoicesError;
export type GetInvoicesInvoiceLinesError =
  typeof GetInvoicesInvoiceLinesError.Type;
export const PostInvoicesInvoiceLinesLineItemIdError = GetInvoicesError;
export type PostInvoicesInvoiceLinesLineItemIdError =
  typeof PostInvoicesInvoiceLinesLineItemIdError.Type;
export const PostInvoicesInvoiceMarkUncollectibleError = GetInvoicesError;
export type PostInvoicesInvoiceMarkUncollectibleError =
  typeof PostInvoicesInvoiceMarkUncollectibleError.Type;
export const PostInvoicesInvoicePayError = GetInvoicesError;
export type PostInvoicesInvoicePayError =
  typeof PostInvoicesInvoicePayError.Type;
export const PostInvoicesInvoiceRemoveLinesError = GetInvoicesError;
export type PostInvoicesInvoiceRemoveLinesError =
  typeof PostInvoicesInvoiceRemoveLinesError.Type;
export const PostInvoicesInvoiceSendError = GetInvoicesError;
export type PostInvoicesInvoiceSendError =
  typeof PostInvoicesInvoiceSendError.Type;
export const PostInvoicesInvoiceUpdateLinesError = GetInvoicesError;
export type PostInvoicesInvoiceUpdateLinesError =
  typeof PostInvoicesInvoiceUpdateLinesError.Type;
export const PostInvoicesInvoiceVoidError = GetInvoicesError;
export type PostInvoicesInvoiceVoidError =
  typeof PostInvoicesInvoiceVoidError.Type;
export const GetInvoicesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripeinvoice),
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
      }).check(Schema.isMaxCodePoints(5000), schemaPattern_17),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "InvoicesResourceList", description: "" }),
);
export type GetInvoicesOutput = typeof GetInvoicesOutput.Type;
export const PostInvoicesOutput = /* @__PURE__ */ initializeSchema(
  () => Stripeinvoice,
);
export type PostInvoicesOutput = typeof PostInvoicesOutput.Type;
export const PostInvoicesCreatePreviewOutput = PostInvoicesOutput;
export type PostInvoicesCreatePreviewOutput =
  typeof PostInvoicesCreatePreviewOutput.Type;
export const GetInvoicesSearchOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripeinvoice),
      has_more: Schema.Boolean,
      next_page: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      object: Schema.Literal("search_result").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      }),
      total_count: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "The total number of objects that match the query, only accurate up to 10,000.",
        }).check(Schema.isInt()),
      ),
      url: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "SearchResult", description: "" }),
);
export type GetInvoicesSearchOutput = typeof GetInvoicesSearchOutput.Type;
export const GetInvoicesInvoiceOutput = PostInvoicesOutput;
export type GetInvoicesInvoiceOutput = typeof GetInvoicesInvoiceOutput.Type;
export const PostInvoicesInvoiceOutput = PostInvoicesOutput;
export type PostInvoicesInvoiceOutput = typeof PostInvoicesInvoiceOutput.Type;
export const PostInvoicesInvoiceAddLinesOutput = PostInvoicesOutput;
export type PostInvoicesInvoiceAddLinesOutput =
  typeof PostInvoicesInvoiceAddLinesOutput.Type;
export const PostInvoicesInvoiceAttachPaymentOutput = PostInvoicesOutput;
export type PostInvoicesInvoiceAttachPaymentOutput =
  typeof PostInvoicesInvoiceAttachPaymentOutput.Type;
export const PostInvoicesInvoiceFinalizeOutput = PostInvoicesOutput;
export type PostInvoicesInvoiceFinalizeOutput =
  typeof PostInvoicesInvoiceFinalizeOutput.Type;
export const PostInvoicesInvoiceMarkUncollectibleOutput = PostInvoicesOutput;
export type PostInvoicesInvoiceMarkUncollectibleOutput =
  typeof PostInvoicesInvoiceMarkUncollectibleOutput.Type;
export const PostInvoicesInvoicePayOutput = PostInvoicesOutput;
export type PostInvoicesInvoicePayOutput =
  typeof PostInvoicesInvoicePayOutput.Type;
export const PostInvoicesInvoiceRemoveLinesOutput = PostInvoicesOutput;
export type PostInvoicesInvoiceRemoveLinesOutput =
  typeof PostInvoicesInvoiceRemoveLinesOutput.Type;
export const PostInvoicesInvoiceSendOutput = PostInvoicesOutput;
export type PostInvoicesInvoiceSendOutput =
  typeof PostInvoicesInvoiceSendOutput.Type;
export const PostInvoicesInvoiceUpdateLinesOutput = PostInvoicesOutput;
export type PostInvoicesInvoiceUpdateLinesOutput =
  typeof PostInvoicesInvoiceUpdateLinesOutput.Type;
export const PostInvoicesInvoiceVoidOutput = PostInvoicesOutput;
export type PostInvoicesInvoiceVoidOutput =
  typeof PostInvoicesInvoiceVoidOutput.Type;

/**
 * The GetInvoicesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetInvoicesOperation: StripeOperation & {
  readonly input: typeof GetInvoicesInput;
  readonly output: typeof GetInvoicesOutput;
  readonly error: typeof GetInvoicesError;
} = {
  name: "GetInvoices",
  method: "GET",
  path: "/v1/invoices",
  pathParameters: [],
  queryParameters: [
    "collection_method",
    "created",
    "customer",
    "customer_account",
    "due_date",
    "ending_before",
    "expand",
    "limit",
    "starting_after",
    "status",
    "subscription",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetInvoicesInput,
  output: GetInvoicesOutput,
  error: GetInvoicesError,
};
/**
 * The PostInvoicesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostInvoicesOperation: StripeOperation & {
  readonly input: typeof PostInvoicesInput;
  readonly output: typeof PostInvoicesOutput;
  readonly error: typeof PostInvoicesError;
} = {
  name: "PostInvoices",
  method: "POST",
  path: "/v1/invoices",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostInvoicesInput,
  output: PostInvoicesOutput,
  error: PostInvoicesError,
};
/**
 * The PostInvoicesCreatePreviewOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostInvoicesCreatePreviewOperation: StripeOperation & {
  readonly input: typeof PostInvoicesCreatePreviewInput;
  readonly output: typeof PostInvoicesCreatePreviewOutput;
  readonly error: typeof PostInvoicesCreatePreviewError;
} = {
  name: "PostInvoicesCreatePreview",
  method: "POST",
  path: "/v1/invoices/create_preview",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostInvoicesCreatePreviewInput,
  output: PostInvoicesCreatePreviewOutput,
  error: PostInvoicesCreatePreviewError,
};
/**
 * The GetInvoicesSearchOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetInvoicesSearchOperation: StripeOperation & {
  readonly input: typeof GetInvoicesSearchInput;
  readonly output: typeof GetInvoicesSearchOutput;
  readonly error: typeof GetInvoicesSearchError;
} = {
  name: "GetInvoicesSearch",
  method: "GET",
  path: "/v1/invoices/search",
  pathParameters: [],
  queryParameters: ["expand", "limit", "page", "query"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetInvoicesSearchInput,
  output: GetInvoicesSearchOutput,
  error: GetInvoicesSearchError,
};
/**
 * The GetInvoicesInvoiceOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetInvoicesInvoiceOperation: StripeOperation & {
  readonly input: typeof GetInvoicesInvoiceInput;
  readonly output: typeof GetInvoicesInvoiceOutput;
  readonly error: typeof GetInvoicesInvoiceError;
} = {
  name: "GetInvoicesInvoice",
  method: "GET",
  path: "/v1/invoices/{invoice}",
  pathParameters: ["invoice"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetInvoicesInvoiceInput,
  output: GetInvoicesInvoiceOutput,
  error: GetInvoicesInvoiceError,
};
/**
 * The PostInvoicesInvoiceOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostInvoicesInvoiceOperation: StripeOperation & {
  readonly input: typeof PostInvoicesInvoiceInput;
  readonly output: typeof PostInvoicesInvoiceOutput;
  readonly error: typeof PostInvoicesInvoiceError;
} = {
  name: "PostInvoicesInvoice",
  method: "POST",
  path: "/v1/invoices/{invoice}",
  pathParameters: ["invoice"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostInvoicesInvoiceInput,
  output: PostInvoicesInvoiceOutput,
  error: PostInvoicesInvoiceError,
};
/**
 * The DeleteInvoicesInvoiceOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const DeleteInvoicesInvoiceOperation: StripeOperation & {
  readonly input: typeof DeleteInvoicesInvoiceInput;
  readonly output: typeof DeleteInvoicesInvoiceOutput;
  readonly error: typeof DeleteInvoicesInvoiceError;
} = {
  name: "DeleteInvoicesInvoice",
  method: "DELETE",
  path: "/v1/invoices/{invoice}",
  pathParameters: ["invoice"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: DeleteInvoicesInvoiceInput,
  output: DeleteInvoicesInvoiceOutput,
  error: DeleteInvoicesInvoiceError,
};
/**
 * The PostInvoicesInvoiceAddLinesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostInvoicesInvoiceAddLinesOperation: StripeOperation & {
  readonly input: typeof PostInvoicesInvoiceAddLinesInput;
  readonly output: typeof PostInvoicesInvoiceAddLinesOutput;
  readonly error: typeof PostInvoicesInvoiceAddLinesError;
} = {
  name: "PostInvoicesInvoiceAddLines",
  method: "POST",
  path: "/v1/invoices/{invoice}/add_lines",
  pathParameters: ["invoice"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostInvoicesInvoiceAddLinesInput,
  output: PostInvoicesInvoiceAddLinesOutput,
  error: PostInvoicesInvoiceAddLinesError,
};
/**
 * The PostInvoicesInvoiceAttachPaymentOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostInvoicesInvoiceAttachPaymentOperation: StripeOperation & {
  readonly input: typeof PostInvoicesInvoiceAttachPaymentInput;
  readonly output: typeof PostInvoicesInvoiceAttachPaymentOutput;
  readonly error: typeof PostInvoicesInvoiceAttachPaymentError;
} = {
  name: "PostInvoicesInvoiceAttachPayment",
  method: "POST",
  path: "/v1/invoices/{invoice}/attach_payment",
  pathParameters: ["invoice"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostInvoicesInvoiceAttachPaymentInput,
  output: PostInvoicesInvoiceAttachPaymentOutput,
  error: PostInvoicesInvoiceAttachPaymentError,
};
/**
 * The PostInvoicesInvoiceFinalizeOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostInvoicesInvoiceFinalizeOperation: StripeOperation & {
  readonly input: typeof PostInvoicesInvoiceFinalizeInput;
  readonly output: typeof PostInvoicesInvoiceFinalizeOutput;
  readonly error: typeof PostInvoicesInvoiceFinalizeError;
} = {
  name: "PostInvoicesInvoiceFinalize",
  method: "POST",
  path: "/v1/invoices/{invoice}/finalize",
  pathParameters: ["invoice"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostInvoicesInvoiceFinalizeInput,
  output: PostInvoicesInvoiceFinalizeOutput,
  error: PostInvoicesInvoiceFinalizeError,
};
/**
 * The GetInvoicesInvoiceLinesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetInvoicesInvoiceLinesOperation: StripeOperation & {
  readonly input: typeof GetInvoicesInvoiceLinesInput;
  readonly output: typeof GetInvoicesInvoiceLinesOutput;
  readonly error: typeof GetInvoicesInvoiceLinesError;
} = {
  name: "GetInvoicesInvoiceLines",
  method: "GET",
  path: "/v1/invoices/{invoice}/lines",
  pathParameters: ["invoice"],
  queryParameters: ["ending_before", "expand", "limit", "starting_after"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetInvoicesInvoiceLinesInput,
  output: GetInvoicesInvoiceLinesOutput,
  error: GetInvoicesInvoiceLinesError,
};
/**
 * The PostInvoicesInvoiceLinesLineItemIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostInvoicesInvoiceLinesLineItemIdOperation: StripeOperation & {
  readonly input: typeof PostInvoicesInvoiceLinesLineItemIdInput;
  readonly output: typeof PostInvoicesInvoiceLinesLineItemIdOutput;
  readonly error: typeof PostInvoicesInvoiceLinesLineItemIdError;
} = {
  name: "PostInvoicesInvoiceLinesLineItemId",
  method: "POST",
  path: "/v1/invoices/{invoice}/lines/{line_item_id}",
  pathParameters: ["invoice", "line_item_id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostInvoicesInvoiceLinesLineItemIdInput,
  output: PostInvoicesInvoiceLinesLineItemIdOutput,
  error: PostInvoicesInvoiceLinesLineItemIdError,
};
/**
 * The PostInvoicesInvoiceMarkUncollectibleOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostInvoicesInvoiceMarkUncollectibleOperation: StripeOperation & {
  readonly input: typeof PostInvoicesInvoiceMarkUncollectibleInput;
  readonly output: typeof PostInvoicesInvoiceMarkUncollectibleOutput;
  readonly error: typeof PostInvoicesInvoiceMarkUncollectibleError;
} = {
  name: "PostInvoicesInvoiceMarkUncollectible",
  method: "POST",
  path: "/v1/invoices/{invoice}/mark_uncollectible",
  pathParameters: ["invoice"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostInvoicesInvoiceMarkUncollectibleInput,
  output: PostInvoicesInvoiceMarkUncollectibleOutput,
  error: PostInvoicesInvoiceMarkUncollectibleError,
};
/**
 * The PostInvoicesInvoicePayOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostInvoicesInvoicePayOperation: StripeOperation & {
  readonly input: typeof PostInvoicesInvoicePayInput;
  readonly output: typeof PostInvoicesInvoicePayOutput;
  readonly error: typeof PostInvoicesInvoicePayError;
} = {
  name: "PostInvoicesInvoicePay",
  method: "POST",
  path: "/v1/invoices/{invoice}/pay",
  pathParameters: ["invoice"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostInvoicesInvoicePayInput,
  output: PostInvoicesInvoicePayOutput,
  error: PostInvoicesInvoicePayError,
};
/**
 * The PostInvoicesInvoiceRemoveLinesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostInvoicesInvoiceRemoveLinesOperation: StripeOperation & {
  readonly input: typeof PostInvoicesInvoiceRemoveLinesInput;
  readonly output: typeof PostInvoicesInvoiceRemoveLinesOutput;
  readonly error: typeof PostInvoicesInvoiceRemoveLinesError;
} = {
  name: "PostInvoicesInvoiceRemoveLines",
  method: "POST",
  path: "/v1/invoices/{invoice}/remove_lines",
  pathParameters: ["invoice"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostInvoicesInvoiceRemoveLinesInput,
  output: PostInvoicesInvoiceRemoveLinesOutput,
  error: PostInvoicesInvoiceRemoveLinesError,
};
/**
 * The PostInvoicesInvoiceSendOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostInvoicesInvoiceSendOperation: StripeOperation & {
  readonly input: typeof PostInvoicesInvoiceSendInput;
  readonly output: typeof PostInvoicesInvoiceSendOutput;
  readonly error: typeof PostInvoicesInvoiceSendError;
} = {
  name: "PostInvoicesInvoiceSend",
  method: "POST",
  path: "/v1/invoices/{invoice}/send",
  pathParameters: ["invoice"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostInvoicesInvoiceSendInput,
  output: PostInvoicesInvoiceSendOutput,
  error: PostInvoicesInvoiceSendError,
};
/**
 * The PostInvoicesInvoiceUpdateLinesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostInvoicesInvoiceUpdateLinesOperation: StripeOperation & {
  readonly input: typeof PostInvoicesInvoiceUpdateLinesInput;
  readonly output: typeof PostInvoicesInvoiceUpdateLinesOutput;
  readonly error: typeof PostInvoicesInvoiceUpdateLinesError;
} = {
  name: "PostInvoicesInvoiceUpdateLines",
  method: "POST",
  path: "/v1/invoices/{invoice}/update_lines",
  pathParameters: ["invoice"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostInvoicesInvoiceUpdateLinesInput,
  output: PostInvoicesInvoiceUpdateLinesOutput,
  error: PostInvoicesInvoiceUpdateLinesError,
};
/**
 * The PostInvoicesInvoiceVoidOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostInvoicesInvoiceVoidOperation: StripeOperation & {
  readonly input: typeof PostInvoicesInvoiceVoidInput;
  readonly output: typeof PostInvoicesInvoiceVoidOutput;
  readonly error: typeof PostInvoicesInvoiceVoidError;
} = {
  name: "PostInvoicesInvoiceVoid",
  method: "POST",
  path: "/v1/invoices/{invoice}/void",
  pathParameters: ["invoice"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostInvoicesInvoiceVoidInput,
  output: PostInvoicesInvoiceVoidOutput,
  error: PostInvoicesInvoiceVoidError,
};
/**
 * The makeInvoicesClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeInvoicesClient = /* @__PURE__ */ Effect.gen(function* () {
  const client = yield* StripeClient;
  /**
   * The GetInvoices function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetInvoices = Effect.fn("invoices.GetInvoices")(function* (
    input: GetInvoicesInput,
  ) {
    const response: GetInvoicesOutput = yield* client.invoke(
      GetInvoicesOperation,
      input,
    );
    return response;
  });
  /**
   * The PostInvoices function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostInvoices = Effect.fn("invoices.PostInvoices")(function* (
    input: PostInvoicesInput,
  ) {
    const response: PostInvoicesOutput = yield* client.invoke(
      PostInvoicesOperation,
      input,
    );
    return response;
  });
  /**
   * The PostInvoicesCreatePreview function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostInvoicesCreatePreview = Effect.fn(
    "invoices.PostInvoicesCreatePreview",
  )(function* (input: PostInvoicesCreatePreviewInput) {
    const response: PostInvoicesCreatePreviewOutput = yield* client.invoke(
      PostInvoicesCreatePreviewOperation,
      input,
    );
    return response;
  });
  /**
   * The GetInvoicesSearch function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetInvoicesSearch = Effect.fn("invoices.GetInvoicesSearch")(function* (
    input: GetInvoicesSearchInput,
  ) {
    const response: GetInvoicesSearchOutput = yield* client.invoke(
      GetInvoicesSearchOperation,
      input,
    );
    return response;
  });
  /**
   * The GetInvoicesInvoice function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetInvoicesInvoice = Effect.fn("invoices.GetInvoicesInvoice")(
    function* (input: GetInvoicesInvoiceInput) {
      const response: GetInvoicesInvoiceOutput = yield* client.invoke(
        GetInvoicesInvoiceOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The PostInvoicesInvoice function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostInvoicesInvoice = Effect.fn("invoices.PostInvoicesInvoice")(
    function* (input: PostInvoicesInvoiceInput) {
      const response: PostInvoicesInvoiceOutput = yield* client.invoke(
        PostInvoicesInvoiceOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The DeleteInvoicesInvoice function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const DeleteInvoicesInvoice = Effect.fn("invoices.DeleteInvoicesInvoice")(
    function* (input: DeleteInvoicesInvoiceInput) {
      const response: DeleteInvoicesInvoiceOutput = yield* client.invoke(
        DeleteInvoicesInvoiceOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The PostInvoicesInvoiceAddLines function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostInvoicesInvoiceAddLines = Effect.fn(
    "invoices.PostInvoicesInvoiceAddLines",
  )(function* (input: PostInvoicesInvoiceAddLinesInput) {
    const response: PostInvoicesInvoiceAddLinesOutput = yield* client.invoke(
      PostInvoicesInvoiceAddLinesOperation,
      input,
    );
    return response;
  });
  /**
   * The PostInvoicesInvoiceAttachPayment function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostInvoicesInvoiceAttachPayment = Effect.fn(
    "invoices.PostInvoicesInvoiceAttachPayment",
  )(function* (input: PostInvoicesInvoiceAttachPaymentInput) {
    const response: PostInvoicesInvoiceAttachPaymentOutput =
      yield* client.invoke(PostInvoicesInvoiceAttachPaymentOperation, input);
    return response;
  });
  /**
   * The PostInvoicesInvoiceFinalize function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostInvoicesInvoiceFinalize = Effect.fn(
    "invoices.PostInvoicesInvoiceFinalize",
  )(function* (input: PostInvoicesInvoiceFinalizeInput) {
    const response: PostInvoicesInvoiceFinalizeOutput = yield* client.invoke(
      PostInvoicesInvoiceFinalizeOperation,
      input,
    );
    return response;
  });
  /**
   * The GetInvoicesInvoiceLines function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetInvoicesInvoiceLines = Effect.fn("invoices.GetInvoicesInvoiceLines")(
    function* (input: GetInvoicesInvoiceLinesInput) {
      const response: GetInvoicesInvoiceLinesOutput = yield* client.invoke(
        GetInvoicesInvoiceLinesOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The PostInvoicesInvoiceLinesLineItemId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostInvoicesInvoiceLinesLineItemId = Effect.fn(
    "invoices.PostInvoicesInvoiceLinesLineItemId",
  )(function* (input: PostInvoicesInvoiceLinesLineItemIdInput) {
    const response: PostInvoicesInvoiceLinesLineItemIdOutput =
      yield* client.invoke(PostInvoicesInvoiceLinesLineItemIdOperation, input);
    return response;
  });
  /**
   * The PostInvoicesInvoiceMarkUncollectible function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostInvoicesInvoiceMarkUncollectible = Effect.fn(
    "invoices.PostInvoicesInvoiceMarkUncollectible",
  )(function* (input: PostInvoicesInvoiceMarkUncollectibleInput) {
    const response: PostInvoicesInvoiceMarkUncollectibleOutput =
      yield* client.invoke(
        PostInvoicesInvoiceMarkUncollectibleOperation,
        input,
      );
    return response;
  });
  /**
   * The PostInvoicesInvoicePay function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostInvoicesInvoicePay = Effect.fn("invoices.PostInvoicesInvoicePay")(
    function* (input: PostInvoicesInvoicePayInput) {
      const response: PostInvoicesInvoicePayOutput = yield* client.invoke(
        PostInvoicesInvoicePayOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The PostInvoicesInvoiceRemoveLines function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostInvoicesInvoiceRemoveLines = Effect.fn(
    "invoices.PostInvoicesInvoiceRemoveLines",
  )(function* (input: PostInvoicesInvoiceRemoveLinesInput) {
    const response: PostInvoicesInvoiceRemoveLinesOutput = yield* client.invoke(
      PostInvoicesInvoiceRemoveLinesOperation,
      input,
    );
    return response;
  });
  /**
   * The PostInvoicesInvoiceSend function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostInvoicesInvoiceSend = Effect.fn("invoices.PostInvoicesInvoiceSend")(
    function* (input: PostInvoicesInvoiceSendInput) {
      const response: PostInvoicesInvoiceSendOutput = yield* client.invoke(
        PostInvoicesInvoiceSendOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The PostInvoicesInvoiceUpdateLines function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostInvoicesInvoiceUpdateLines = Effect.fn(
    "invoices.PostInvoicesInvoiceUpdateLines",
  )(function* (input: PostInvoicesInvoiceUpdateLinesInput) {
    const response: PostInvoicesInvoiceUpdateLinesOutput = yield* client.invoke(
      PostInvoicesInvoiceUpdateLinesOperation,
      input,
    );
    return response;
  });
  /**
   * The PostInvoicesInvoiceVoid function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostInvoicesInvoiceVoid = Effect.fn("invoices.PostInvoicesInvoiceVoid")(
    function* (input: PostInvoicesInvoiceVoidInput) {
      const response: PostInvoicesInvoiceVoidOutput = yield* client.invoke(
        PostInvoicesInvoiceVoidOperation,
        input,
      );
      return response;
    },
  );
  return {
    GetInvoices,
    PostInvoices,
    PostInvoicesCreatePreview,
    GetInvoicesSearch,
    GetInvoicesInvoice,
    PostInvoicesInvoice,
    DeleteInvoicesInvoice,
    PostInvoicesInvoiceAddLines,
    PostInvoicesInvoiceAttachPayment,
    PostInvoicesInvoiceFinalize,
    GetInvoicesInvoiceLines,
    PostInvoicesInvoiceLinesLineItemId,
    PostInvoicesInvoiceMarkUncollectible,
    PostInvoicesInvoicePay,
    PostInvoicesInvoiceRemoveLines,
    PostInvoicesInvoiceSend,
    PostInvoicesInvoiceUpdateLines,
    PostInvoicesInvoiceVoid,
  };
});
