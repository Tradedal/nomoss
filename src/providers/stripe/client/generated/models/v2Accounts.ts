// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Function as Fn, Schema } from "effect";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const Stripev2_core_account_token = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        created: Schema.String.annotate({
          description:
            "Time at which the token was created. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
          format: "date-time",
        }),
        expires_at: Schema.String.annotate({
          description: "Time at which the token will expire.",
          format: "date-time",
        }),
        id: Schema.String.annotate({
          description: "Unique identifier for the token.",
        }),
        livemode: Schema.Boolean.annotate({
          description:
            "Has the value `true` if the token exists in live mode or the value `false` if the object exists in test mode.",
        }),
        object: Schema.Literal("v2.core.account_token").annotate({
          description:
            "String representing the object's type. Objects of the same type share the same value of the object field.",
        }),
        used: Schema.Boolean.annotate({
          description:
            "Determines if the token has already been used (tokens can only be used once).",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.core.account_token",
      title: "Account Token",
      description:
        "Account tokens are single-use tokens which tokenize an account's `contact_email`, `display_name`, `contact_phone`, and `identity`.\nIn live mode, you must create account tokens using a live publishable key.\nIn a sandbox, you can create account tokens with secret or publishable keys.",
    }),
);
export type Stripev2_core_account_token =
  typeof Stripev2_core_account_token.Type;
export const Stripev2_core_account = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      applied_configurations: Schema.Array(
        Schema.Union([
          Schema.Literal("customer"),
          Schema.Literal("merchant"),
          Schema.Literal("recipient"),
        ]),
      ).annotate({
        description:
          "The configurations that have been applied to this account.",
      }),
      closed: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "Indicates whether the account has been closed.",
        }),
      ),
      configuration: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            customer: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  applied: Schema.Boolean.annotate({
                    description:
                      "Indicates whether the customer configuration is active. You can deactivate or reactivate the customer configuration by updating this property. Deactivating the configuration by setting this value to false will unrequest all capabilities within the configuration. It will not delete any of the configuration's other properties.",
                  }),
                  automatic_indirect_tax: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        exempt: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("exempt"),
                            Schema.Literal("none"),
                            Schema.Literal("reverse"),
                          ]).annotate({
                            description:
                              'The customer account\'s tax exemption status: `none`, `exempt`, or `reverse`. When `reverse`, invoice and receipt PDFs include "Reverse charge".',
                          }),
                        ),
                        ip_address: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "A recent IP address of the customer used for tax reporting and tax location inference.",
                          }),
                        ),
                        location: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              country: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "The identified tax country of the customer.",
                                }),
                              ),
                              state: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "The identified tax state, county, province, or region of the customer.",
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
                            description:
                              "The customer account's identified tax location, derived from `location_source`. Only rendered if the `automatic_indirect_tax` feature is requested and `active`.",
                          }),
                        ),
                        location_source: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("identity_address"),
                            Schema.Literal("ip_address"),
                            Schema.Literal("payment_method"),
                            Schema.Literal("shipping_address"),
                          ]).annotate({
                            description:
                              "Data source used to identify the customer account's tax location. Defaults to `identity_address`. Used for automatic indirect tax calculation.",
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
                      description:
                        "Settings for automatic indirect tax calculation on the customer's invoices, subscriptions, Checkout Sessions, and Payment Links. Available when automatic tax calculation is available for the customer account's location.",
                    }),
                  ),
                  billing: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        default_payment_method: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The ID of a `PaymentMethod` attached to this Account's `customer` configuration, used as the default payment method for invoices and subscriptions.",
                          }),
                        ),
                        invoice: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              custom_fields: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    name: Schema.String.annotate({
                                      description:
                                        "The name of the custom field. This may be up to 40 characters.",
                                    }),
                                    value: Schema.String.annotate({
                                      description:
                                        "The value of the custom field. This may be up to 140 characters. When updating, pass an empty string to remove previously-defined values.",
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
                                ),
                              ).annotate({
                                description:
                                  "The list of up to 4 default custom fields to be displayed on invoices for this customer. When updating, pass an empty array to remove previously-defined fields.",
                              }),
                              footer: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "Default invoice footer.",
                                }),
                              ),
                              next_sequence: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description:
                                    "Sequence number to use on the customer account's next invoice. Defaults to 1.",
                                }).check(Schema.isInt()),
                              ),
                              prefix: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Prefix used to generate unique invoice numbers. Must be 3-12 uppercase letters or numbers.",
                                }),
                              ),
                              rendering: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    amount_tax_display: Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal("exclude_tax"),
                                        Schema.Literal("include_inclusive_tax"),
                                      ]).annotate({
                                        description:
                                          "Indicates whether displayed line item prices and amounts on invoice PDFs include inclusive tax amounts. Must be either `include_inclusive_tax` or `exclude_tax`.",
                                      }),
                                    ),
                                    template: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          "ID of the invoice rendering template to use for future invoices.",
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
                                  description:
                                    "Default invoice PDF rendering options.",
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
                            description:
                              "Default invoice settings for the customer account.",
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
                      description:
                        "Default Billing settings for the customer account, used in Invoices and Subscriptions.",
                    }),
                  ),
                  capabilities: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        automatic_indirect_tax: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Generates requirements for enabling automatic indirect tax calculation on this customer's invoices or subscriptions. Recommended to request this capability if planning to enable automatic tax calculation on this customer's invoices or subscriptions.",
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
                      description:
                        "Capabilities that have been requested on the Customer Configuration.",
                    }),
                  ),
                  shipping: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        address: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              city: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "City, district, suburb, town, or village.",
                                }),
                              ),
                              country: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
                                }),
                              ),
                              line1: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Address line 1 (e.g., street, PO Box, or company name).",
                                }),
                              ),
                              line2: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Address line 2 (e.g., apartment, suite, unit, or building).",
                                }),
                              ),
                              postal_code: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "ZIP or postal code.",
                                }),
                              ),
                              state: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "State, county, province, or region.",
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
                            description: "Customer shipping address.",
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({
                            description: "Customer name.",
                          }),
                        ),
                        phone: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Customer phone (including extension).",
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
                      description:
                        "The customer's shipping information. Appears on invoices emailed to this customer.",
                    }),
                  ),
                  test_clock: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "ID of the test clock to attach to the customer. Can only be set on testmode Accounts, and when the Customer Configuration is first set on an Account.",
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
                description:
                  "The Customer Configuration allows the Account to be used in inbound payment flows (i.e. customer-facing payment and billing flows).",
              }),
            ),
            merchant: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  applied: Schema.Boolean.annotate({
                    description:
                      "Indicates whether the merchant configuration is active. You can deactivate or reactivate the merchant configuration by updating this property. Deactivating the configuration by setting this value to false doesn't delete the configuration's properties.",
                  }),
                  bacs_debit_payments: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        display_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Display name for Bacs Direct Debit payments.",
                          }),
                        ),
                        service_user_number: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Service User Number (SUN) for Bacs Direct Debit payments.",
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
                      description: "Settings for Bacs Direct Debit payments.",
                    }),
                  ),
                  branding: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        icon: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "ID of a [file upload](https://docs.stripe.com/api/files/create): An icon for the merchant. Must be square and at least 128px x 128px.",
                          }),
                        ),
                        logo: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "ID of a [file upload](https://docs.stripe.com/api/files/create): A logo for the merchant that will be used in Checkout instead of the icon and without the merchant's name next to it if provided. Must be at least 128px x 128px.",
                          }),
                        ),
                        primary_color: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "A CSS hex color value representing the primary branding color for the merchant.",
                          }),
                        ),
                        secondary_color: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "A CSS hex color value representing the secondary branding color for the merchant.",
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
                      description:
                        "Settings used to apply the merchant's branding to email receipts, invoices, Checkout, and other products.",
                    }),
                  ),
                  capabilities: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        ach_debit_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process ACH debit payments.",
                          }),
                        ),
                        acss_debit_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process ACSS debit payments.",
                          }),
                        ),
                        affirm_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Affirm payments.",
                          }),
                        ),
                        afterpay_clearpay_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Afterpay/Clearpay payments.",
                          }),
                        ),
                        alma_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Alma payments.",
                          }),
                        ),
                        amazon_pay_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Amazon Pay payments.",
                          }),
                        ),
                        au_becs_debit_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Australian BECS Direct Debit payments.",
                          }),
                        ),
                        bacs_debit_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process BACS Direct Debit payments.",
                          }),
                        ),
                        bancontact_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Bancontact payments.",
                          }),
                        ),
                        billie_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Billie payments.",
                          }),
                        ),
                        blik_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process BLIK payments.",
                          }),
                        ),
                        blik_recurring_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process recurring BLIK payments.",
                          }),
                        ),
                        boleto_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Boleto payments.",
                          }),
                        ),
                        card_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to collect card payments.",
                          }),
                        ),
                        cartes_bancaires_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Cartes Bancaires payments.",
                          }),
                        ),
                        cashapp_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Cash App payments.",
                          }),
                        ),
                        eps_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process EPS payments.",
                          }),
                        ),
                        fpx_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process FPX payments.",
                          }),
                        ),
                        gb_bank_transfer_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process UK bank transfer payments.",
                          }),
                        ),
                        grabpay_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process GrabPay payments.",
                          }),
                        ),
                        ideal_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process iDEAL payments.",
                          }),
                        ),
                        jcb_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process JCB card payments.",
                          }),
                        ),
                        jp_bank_transfer_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Japanese bank transfer payments.",
                          }),
                        ),
                        kakao_pay_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Kakao Pay payments.",
                          }),
                        ),
                        klarna_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Klarna payments.",
                          }),
                        ),
                        konbini_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Konbini convenience store payments.",
                          }),
                        ),
                        kr_card_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Korean card payments.",
                          }),
                        ),
                        link_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Link payments.",
                          }),
                        ),
                        mb_way_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process MB WAY payments.",
                          }),
                        ),
                        mobilepay_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process MobilePay payments.",
                          }),
                        ),
                        multibanco_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Multibanco payments.",
                          }),
                        ),
                        mx_bank_transfer_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Mexican bank transfer payments.",
                          }),
                        ),
                        naver_pay_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Naver Pay payments.",
                          }),
                        ),
                        nz_bank_account_becs_debit_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process New Zealand BECS Direct Debit payments.",
                          }),
                        ),
                        oxxo_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process OXXO payments.",
                          }),
                        ),
                        p24_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Przelewy24 (P24) payments.",
                          }),
                        ),
                        pay_by_bank_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Pay by Bank payments.",
                          }),
                        ),
                        payco_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process PAYCO payments.",
                          }),
                        ),
                        paynow_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process PayNow payments.",
                          }),
                        ),
                        paypay_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process PayPay payments.",
                          }),
                        ),
                        pix_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Pix payments.",
                          }),
                        ),
                        promptpay_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process PromptPay payments.",
                          }),
                        ),
                        revolut_pay_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Revolut Pay payments.",
                          }),
                        ),
                        samsung_pay_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Samsung Pay payments.",
                          }),
                        ),
                        satispay_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Satispay payments.",
                          }),
                        ),
                        sepa_bank_transfer_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process SEPA bank transfer payments.",
                          }),
                        ),
                        sepa_debit_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process SEPA Direct Debit payments.",
                          }),
                        ),
                        sequra_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process SeQura payments.",
                          }),
                        ),
                        stripe_balance: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              payouts: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    status: Schema.Union([
                                      Schema.Literal("active"),
                                      Schema.Literal("pending"),
                                      Schema.Literal("rejected"),
                                      Schema.Literal("restricted"),
                                      Schema.Literal("unsupported"),
                                    ]).annotate({
                                      description:
                                        "The status of the Capability.",
                                    }),
                                    status_details: Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          code: Schema.Union([
                                            Schema.Literal(
                                              "determining_status",
                                            ),
                                            Schema.Literal("rejected_fraud"),
                                            Schema.Literal(
                                              "rejected_incomplete_verification",
                                            ),
                                            Schema.Literal("rejected_listed"),
                                            Schema.Literal("rejected_other"),
                                            Schema.Literal(
                                              "rejected_platform_fraud",
                                            ),
                                            Schema.Literal(
                                              "rejected_platform_other",
                                            ),
                                            Schema.Literal(
                                              "rejected_platform_terms_of_service",
                                            ),
                                            Schema.Literal(
                                              "rejected_terms_of_service",
                                            ),
                                            Schema.Literal(
                                              "requirements_past_due",
                                            ),
                                            Schema.Literal(
                                              "requirements_pending_verification",
                                            ),
                                            Schema.Literal("restricted_other"),
                                            Schema.Literal(
                                              "unsupported_business",
                                            ),
                                            Schema.Literal(
                                              "unsupported_country",
                                            ),
                                            Schema.Literal(
                                              "unsupported_entity_type",
                                            ),
                                          ]).annotate({
                                            description:
                                              "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                          }),
                                          resolution: Schema.Union([
                                            Schema.Literal("contact_stripe"),
                                            Schema.Literal("no_resolution"),
                                            Schema.Literal("provide_info"),
                                          ]).annotate({
                                            description:
                                              "Machine-readable code explaining how to make the Capability active.",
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
                                      ),
                                    ).annotate({
                                      description:
                                        "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                                ).annotate({
                                  description:
                                    "Enables this Account to complete payouts from their Stripe Balance (/v1/balance).",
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
                            description:
                              "Capabilities that enable the merchant to manage their Stripe Balance (/v1/balance).",
                          }),
                        ),
                        sunbit_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Sunbit payments.",
                          }),
                        ),
                        swish_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Swish payments.",
                          }),
                        ),
                        twint_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process TWINT payments.",
                          }),
                        ),
                        us_bank_transfer_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process US bank transfer payments.",
                          }),
                        ),
                        wero_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Wero payments.",
                          }),
                        ),
                        zip_payments: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Allow the merchant to process Zip payments.",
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
                      description:
                        "Capabilities that have been requested on the Merchant Configuration.",
                    }),
                  ),
                  card_payments: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        decline_on: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              avs_failure: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    "Whether Stripe automatically declines charges with an incorrect ZIP or postal code. This setting only applies when a ZIP or postal code is provided and they fail bank verification.",
                                }),
                              ),
                              cvc_failure: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    "Whether Stripe automatically declines charges with an incorrect CVC. This setting only applies when a CVC is provided and it fails bank verification.",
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
                            description:
                              "Automatically declines certain charge types regardless of whether the card issuer accepted or declined the charge.",
                          }),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ description: "Card payments settings." }),
                  ),
                  konbini_payments: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        additional_material: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Information provided to support the onboarding process for Konbini payments.",
                          }),
                        ),
                        support: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              email: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Support email address for Konbini payments.",
                                }),
                              ),
                              hours: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    end_time: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          "Support hours end time (JST time of day) for in `HH:MM` format.",
                                      }),
                                    ),
                                    start_time: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          "Support hours start time (JST time of day) for in `HH:MM` format.",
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
                                  description:
                                    "Support hours for Konbini payments.",
                                }),
                              ),
                              phone: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Support phone number for Konbini payments.",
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
                            description: "Support for Konbini payments.",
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
                      description:
                        "Settings specific to Konbini payments on the account.",
                    }),
                  ),
                  mcc: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The Merchant Category Code (MCC) for the merchant. MCCs classify businesses based on the goods or services they provide.",
                    }),
                  ),
                  paypay_payments: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        additional_files: Schema.Array(Schema.String).annotate({
                          description:
                            "Additional files supporting PayPay payments configuration.",
                        }),
                        goods_type: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("digital_content"),
                            Schema.Literal("other"),
                          ]).annotate({
                            description:
                              "The type of goods sold by the merchant for PayPay payments.",
                          }),
                        ),
                        site: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              accessible: Schema.optionalKey(
                                Schema.Record(
                                  Schema.String,
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
                                ).annotate({
                                  description:
                                    "Additional information about the business's website when it's accessible.",
                                }),
                              ),
                              in_development: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    password_provided: Schema.Boolean.annotate({
                                      description:
                                        "Whether a password needed to access the business's website has been provided.",
                                    }),
                                    username: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          "The username needed to access the business's website.",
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
                                  description:
                                    "Additional information about the business's website when it's in development.",
                                }),
                              ),
                              restricted: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    payment_flow_file: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          "The file explaining the payment flow for the business.",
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
                                  description:
                                    "Additional information about the business's website when it has restricted access.",
                                }),
                              ),
                              type: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("accessible"),
                                  Schema.Literal("in_development"),
                                  Schema.Literal("restricted"),
                                ]).annotate({
                                  description:
                                    "The status of the business's website.",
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
                            description:
                              "The business's website for PayPay payments.",
                          }),
                        ),
                        specified_commercial_transactions_act_url:
                          Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "URL to the Specified Commercial Transactions Act page for PayPay payments.",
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
                      description: "Settings for PayPay payments.",
                    }),
                  ),
                  script_statement_descriptor: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        kana: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              descriptor: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "The default text that appears on statements for non-card charges outside of Japan. For card charges, if you don\u2019t set a statement_descriptor_prefix, this text is also used as the statement descriptor prefix. In that case, if concatenating the statement descriptor suffix causes the combined statement descriptor to exceed 22 characters, we truncate the statement_descriptor text to limit the full descriptor to 22 characters. For more information about statement descriptors and their requirements, see the Merchant Configuration settings documentation.",
                                }),
                              ),
                              prefix: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Default text that appears on statements for card charges outside of Japan, prefixing any dynamic statement_descriptor_suffix specified on the charge. To maximize space for the dynamic part of the descriptor, keep this text short. If you don\u2019t specify this value, statement_descriptor is used as the prefix. For more information about statement descriptors and their requirements, see the Merchant Configuration settings documentation.",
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
                            description:
                              "The Kana variation of statement_descriptor used for charges in Japan. Japanese statement descriptors have [special requirements](https://docs.stripe.com/get-started/account/statement-descriptors#set-japanese-statement-descriptors).",
                          }),
                        ),
                        kanji: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              descriptor: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "The default text that appears on statements for non-card charges outside of Japan. For card charges, if you don\u2019t set a statement_descriptor_prefix, this text is also used as the statement descriptor prefix. In that case, if concatenating the statement descriptor suffix causes the combined statement descriptor to exceed 22 characters, we truncate the statement_descriptor text to limit the full descriptor to 22 characters. For more information about statement descriptors and their requirements, see the Merchant Configuration settings documentation.",
                                }),
                              ),
                              prefix: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Default text that appears on statements for card charges outside of Japan, prefixing any dynamic statement_descriptor_suffix specified on the charge. To maximize space for the dynamic part of the descriptor, keep this text short. If you don\u2019t specify this value, statement_descriptor is used as the prefix. For more information about statement descriptors and their requirements, see the Merchant Configuration settings documentation.",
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
                            description:
                              "The Kanji variation of statement_descriptor used for charges in Japan. Japanese statement descriptors have [special requirements](https://docs.stripe.com/get-started/account/statement-descriptors#set-japanese-statement-descriptors).",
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
                      description:
                        "Settings for the default text that appears on statements for language variations.",
                    }),
                  ),
                  sepa_debit_payments: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        creditor_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Creditor ID for SEPA Direct Debit payments.",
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
                      description: "Settings for SEPA Direct Debit payments.",
                    }),
                  ),
                  statement_descriptor: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        descriptor: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The default text that appears on statements for non-card charges outside of Japan. For card charges, if you don\u2019t set a statement_descriptor_prefix, this text is also used as the statement descriptor prefix. In that case, if concatenating the statement descriptor suffix causes the combined statement descriptor to exceed 22 characters, we truncate the statement_descriptor text to limit the full descriptor to 22 characters. For more information about statement descriptors and their requirements, see the Merchant Configuration settings documentation.",
                          }),
                        ),
                        prefix: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Default text that appears on statements for card charges outside of Japan, prefixing any dynamic statement_descriptor_suffix specified on the charge. To maximize space for the dynamic part of the descriptor, keep this text short. If you don\u2019t specify this value, statement_descriptor is used as the prefix. For more information about statement descriptors and their requirements, see the Merchant Configuration settings documentation.",
                          }),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ description: "Statement descriptor." }),
                  ),
                  support: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        address: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              city: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "City, district, suburb, town, or village.",
                                }),
                              ),
                              country: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
                                }),
                              ),
                              line1: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Address line 1 (e.g., street, PO Box, or company name).",
                                }),
                              ),
                              line2: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Address line 2 (e.g., apartment, suite, unit, or building).",
                                }),
                              ),
                              postal_code: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "ZIP or postal code.",
                                }),
                              ),
                              state: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "State, county, province, or region.",
                                }),
                              ),
                              town: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "Town or district.",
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
                            description:
                              "A publicly available mailing address for sending support issues to.",
                          }),
                        ),
                        email: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "A publicly available email address for sending support issues to.",
                          }),
                        ),
                        phone: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "A publicly available phone number to call with support issues.",
                          }),
                        ),
                        url: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "A publicly available website for handling support issues.",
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
                      description:
                        "Publicly available contact information for sending support issues to.",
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
                description:
                  "Enables the Account to act as a connected account and collect payments facilitated by a Connect platform. You must onboard your platform to Connect before you can add this configuration to your connected accounts. Utilize this configuration when the Account will be the Merchant of Record, like with Direct charges or Destination Charges with on_behalf_of set.",
              }),
            ),
            recipient: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  applied: Schema.Boolean.annotate({
                    description:
                      "Indicates whether the recipient configuration is active. You can deactivate or reactivate the recipient configuration by updating this property. Deactivating the configuration by setting this value to false  unrequest all capabilities within the configuration. It will not delete any of the configuration's other properties.",
                  }),
                  capabilities: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        bank_accounts: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              ach: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    status: Schema.Union([
                                      Schema.Literal("active"),
                                      Schema.Literal("pending"),
                                      Schema.Literal("rejected"),
                                      Schema.Literal("restricted"),
                                      Schema.Literal("unsupported"),
                                    ]).annotate({
                                      description:
                                        "The status of the Capability.",
                                    }),
                                    status_details: Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          code: Schema.Union([
                                            Schema.Literal(
                                              "determining_status",
                                            ),
                                            Schema.Literal("rejected_fraud"),
                                            Schema.Literal(
                                              "rejected_incomplete_verification",
                                            ),
                                            Schema.Literal("rejected_listed"),
                                            Schema.Literal("rejected_other"),
                                            Schema.Literal(
                                              "rejected_platform_fraud",
                                            ),
                                            Schema.Literal(
                                              "rejected_platform_other",
                                            ),
                                            Schema.Literal(
                                              "rejected_platform_terms_of_service",
                                            ),
                                            Schema.Literal(
                                              "rejected_terms_of_service",
                                            ),
                                            Schema.Literal(
                                              "requirements_past_due",
                                            ),
                                            Schema.Literal(
                                              "requirements_pending_verification",
                                            ),
                                            Schema.Literal("restricted_other"),
                                            Schema.Literal(
                                              "unsupported_business",
                                            ),
                                            Schema.Literal(
                                              "unsupported_country",
                                            ),
                                            Schema.Literal(
                                              "unsupported_entity_type",
                                            ),
                                          ]).annotate({
                                            description:
                                              "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                          }),
                                          resolution: Schema.Union([
                                            Schema.Literal("contact_stripe"),
                                            Schema.Literal("no_resolution"),
                                            Schema.Literal("provide_info"),
                                          ]).annotate({
                                            description:
                                              "Machine-readable code explaining how to make the Capability active.",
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
                                      ),
                                    ).annotate({
                                      description:
                                        "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                                ).annotate({
                                  description:
                                    "Enables this Account to receive OutboundPayments to linked bank accounts over ACH rails.",
                                }),
                              ),
                              fedwire: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    status: Schema.Union([
                                      Schema.Literal("active"),
                                      Schema.Literal("pending"),
                                      Schema.Literal("rejected"),
                                      Schema.Literal("restricted"),
                                      Schema.Literal("unsupported"),
                                    ]).annotate({
                                      description:
                                        "The status of the Capability.",
                                    }),
                                    status_details: Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          code: Schema.Union([
                                            Schema.Literal(
                                              "determining_status",
                                            ),
                                            Schema.Literal("rejected_fraud"),
                                            Schema.Literal(
                                              "rejected_incomplete_verification",
                                            ),
                                            Schema.Literal("rejected_listed"),
                                            Schema.Literal("rejected_other"),
                                            Schema.Literal(
                                              "rejected_platform_fraud",
                                            ),
                                            Schema.Literal(
                                              "rejected_platform_other",
                                            ),
                                            Schema.Literal(
                                              "rejected_platform_terms_of_service",
                                            ),
                                            Schema.Literal(
                                              "rejected_terms_of_service",
                                            ),
                                            Schema.Literal(
                                              "requirements_past_due",
                                            ),
                                            Schema.Literal(
                                              "requirements_pending_verification",
                                            ),
                                            Schema.Literal("restricted_other"),
                                            Schema.Literal(
                                              "unsupported_business",
                                            ),
                                            Schema.Literal(
                                              "unsupported_country",
                                            ),
                                            Schema.Literal(
                                              "unsupported_entity_type",
                                            ),
                                          ]).annotate({
                                            description:
                                              "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                          }),
                                          resolution: Schema.Union([
                                            Schema.Literal("contact_stripe"),
                                            Schema.Literal("no_resolution"),
                                            Schema.Literal("provide_info"),
                                          ]).annotate({
                                            description:
                                              "Machine-readable code explaining how to make the Capability active.",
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
                                      ),
                                    ).annotate({
                                      description:
                                        "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                                ).annotate({
                                  description:
                                    "Enables this Account to receive OutboundPayments to linked bank accounts over Fedwire or CHIPS.",
                                }),
                              ),
                              fps: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    status: Schema.Union([
                                      Schema.Literal("active"),
                                      Schema.Literal("pending"),
                                      Schema.Literal("rejected"),
                                      Schema.Literal("restricted"),
                                      Schema.Literal("unsupported"),
                                    ]).annotate({
                                      description:
                                        "The status of the Capability.",
                                    }),
                                    status_details: Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          code: Schema.Union([
                                            Schema.Literal(
                                              "determining_status",
                                            ),
                                            Schema.Literal("rejected_fraud"),
                                            Schema.Literal(
                                              "rejected_incomplete_verification",
                                            ),
                                            Schema.Literal("rejected_listed"),
                                            Schema.Literal("rejected_other"),
                                            Schema.Literal(
                                              "rejected_platform_fraud",
                                            ),
                                            Schema.Literal(
                                              "rejected_platform_other",
                                            ),
                                            Schema.Literal(
                                              "rejected_platform_terms_of_service",
                                            ),
                                            Schema.Literal(
                                              "rejected_terms_of_service",
                                            ),
                                            Schema.Literal(
                                              "requirements_past_due",
                                            ),
                                            Schema.Literal(
                                              "requirements_pending_verification",
                                            ),
                                            Schema.Literal("restricted_other"),
                                            Schema.Literal(
                                              "unsupported_business",
                                            ),
                                            Schema.Literal(
                                              "unsupported_country",
                                            ),
                                            Schema.Literal(
                                              "unsupported_entity_type",
                                            ),
                                          ]).annotate({
                                            description:
                                              "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                          }),
                                          resolution: Schema.Union([
                                            Schema.Literal("contact_stripe"),
                                            Schema.Literal("no_resolution"),
                                            Schema.Literal("provide_info"),
                                          ]).annotate({
                                            description:
                                              "Machine-readable code explaining how to make the Capability active.",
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
                                      ),
                                    ).annotate({
                                      description:
                                        "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                                ).annotate({
                                  description:
                                    "Enables this Account to receive OutboundPayments to linked bank accounts over FPS rails.",
                                }),
                              ),
                              local: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    status: Schema.Union([
                                      Schema.Literal("active"),
                                      Schema.Literal("pending"),
                                      Schema.Literal("rejected"),
                                      Schema.Literal("restricted"),
                                      Schema.Literal("unsupported"),
                                    ]).annotate({
                                      description:
                                        "The status of the Capability.",
                                    }),
                                    status_details: Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          code: Schema.Union([
                                            Schema.Literal(
                                              "determining_status",
                                            ),
                                            Schema.Literal("rejected_fraud"),
                                            Schema.Literal(
                                              "rejected_incomplete_verification",
                                            ),
                                            Schema.Literal("rejected_listed"),
                                            Schema.Literal("rejected_other"),
                                            Schema.Literal(
                                              "rejected_platform_fraud",
                                            ),
                                            Schema.Literal(
                                              "rejected_platform_other",
                                            ),
                                            Schema.Literal(
                                              "rejected_platform_terms_of_service",
                                            ),
                                            Schema.Literal(
                                              "rejected_terms_of_service",
                                            ),
                                            Schema.Literal(
                                              "requirements_past_due",
                                            ),
                                            Schema.Literal(
                                              "requirements_pending_verification",
                                            ),
                                            Schema.Literal("restricted_other"),
                                            Schema.Literal(
                                              "unsupported_business",
                                            ),
                                            Schema.Literal(
                                              "unsupported_country",
                                            ),
                                            Schema.Literal(
                                              "unsupported_entity_type",
                                            ),
                                          ]).annotate({
                                            description:
                                              "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                          }),
                                          resolution: Schema.Union([
                                            Schema.Literal("contact_stripe"),
                                            Schema.Literal("no_resolution"),
                                            Schema.Literal("provide_info"),
                                          ]).annotate({
                                            description:
                                              "Machine-readable code explaining how to make the Capability active.",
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
                                      ),
                                    ).annotate({
                                      description:
                                        "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                                ).annotate({
                                  description:
                                    "Enables this Account to receive OutboundPayments to linked bank accounts over local networks.",
                                }),
                              ),
                              rtp: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    status: Schema.Union([
                                      Schema.Literal("active"),
                                      Schema.Literal("pending"),
                                      Schema.Literal("rejected"),
                                      Schema.Literal("restricted"),
                                      Schema.Literal("unsupported"),
                                    ]).annotate({
                                      description:
                                        "The status of the Capability.",
                                    }),
                                    status_details: Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          code: Schema.Union([
                                            Schema.Literal(
                                              "determining_status",
                                            ),
                                            Schema.Literal("rejected_fraud"),
                                            Schema.Literal(
                                              "rejected_incomplete_verification",
                                            ),
                                            Schema.Literal("rejected_listed"),
                                            Schema.Literal("rejected_other"),
                                            Schema.Literal(
                                              "rejected_platform_fraud",
                                            ),
                                            Schema.Literal(
                                              "rejected_platform_other",
                                            ),
                                            Schema.Literal(
                                              "rejected_platform_terms_of_service",
                                            ),
                                            Schema.Literal(
                                              "rejected_terms_of_service",
                                            ),
                                            Schema.Literal(
                                              "requirements_past_due",
                                            ),
                                            Schema.Literal(
                                              "requirements_pending_verification",
                                            ),
                                            Schema.Literal("restricted_other"),
                                            Schema.Literal(
                                              "unsupported_business",
                                            ),
                                            Schema.Literal(
                                              "unsupported_country",
                                            ),
                                            Schema.Literal(
                                              "unsupported_entity_type",
                                            ),
                                          ]).annotate({
                                            description:
                                              "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                          }),
                                          resolution: Schema.Union([
                                            Schema.Literal("contact_stripe"),
                                            Schema.Literal("no_resolution"),
                                            Schema.Literal("provide_info"),
                                          ]).annotate({
                                            description:
                                              "Machine-readable code explaining how to make the Capability active.",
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
                                      ),
                                    ).annotate({
                                      description:
                                        "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                                ).annotate({
                                  description:
                                    "Enables this Account to receive OutboundPayments to linked bank accounts over RTP rails.",
                                }),
                              ),
                              sepa: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    status: Schema.Union([
                                      Schema.Literal("active"),
                                      Schema.Literal("pending"),
                                      Schema.Literal("rejected"),
                                      Schema.Literal("restricted"),
                                      Schema.Literal("unsupported"),
                                    ]).annotate({
                                      description:
                                        "The status of the Capability.",
                                    }),
                                    status_details: Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          code: Schema.Union([
                                            Schema.Literal(
                                              "determining_status",
                                            ),
                                            Schema.Literal("rejected_fraud"),
                                            Schema.Literal(
                                              "rejected_incomplete_verification",
                                            ),
                                            Schema.Literal("rejected_listed"),
                                            Schema.Literal("rejected_other"),
                                            Schema.Literal(
                                              "rejected_platform_fraud",
                                            ),
                                            Schema.Literal(
                                              "rejected_platform_other",
                                            ),
                                            Schema.Literal(
                                              "rejected_platform_terms_of_service",
                                            ),
                                            Schema.Literal(
                                              "rejected_terms_of_service",
                                            ),
                                            Schema.Literal(
                                              "requirements_past_due",
                                            ),
                                            Schema.Literal(
                                              "requirements_pending_verification",
                                            ),
                                            Schema.Literal("restricted_other"),
                                            Schema.Literal(
                                              "unsupported_business",
                                            ),
                                            Schema.Literal(
                                              "unsupported_country",
                                            ),
                                            Schema.Literal(
                                              "unsupported_entity_type",
                                            ),
                                          ]).annotate({
                                            description:
                                              "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                          }),
                                          resolution: Schema.Union([
                                            Schema.Literal("contact_stripe"),
                                            Schema.Literal("no_resolution"),
                                            Schema.Literal("provide_info"),
                                          ]).annotate({
                                            description:
                                              "Machine-readable code explaining how to make the Capability active.",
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
                                      ),
                                    ).annotate({
                                      description:
                                        "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                                ).annotate({
                                  description:
                                    "Enables this Account to receive OutboundPayments to linked bank accounts over SEPA rails.",
                                }),
                              ),
                              sepa_instant: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    status: Schema.Union([
                                      Schema.Literal("active"),
                                      Schema.Literal("pending"),
                                      Schema.Literal("rejected"),
                                      Schema.Literal("restricted"),
                                      Schema.Literal("unsupported"),
                                    ]).annotate({
                                      description:
                                        "The status of the Capability.",
                                    }),
                                    status_details: Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          code: Schema.Union([
                                            Schema.Literal(
                                              "determining_status",
                                            ),
                                            Schema.Literal("rejected_fraud"),
                                            Schema.Literal(
                                              "rejected_incomplete_verification",
                                            ),
                                            Schema.Literal("rejected_listed"),
                                            Schema.Literal("rejected_other"),
                                            Schema.Literal(
                                              "rejected_platform_fraud",
                                            ),
                                            Schema.Literal(
                                              "rejected_platform_other",
                                            ),
                                            Schema.Literal(
                                              "rejected_platform_terms_of_service",
                                            ),
                                            Schema.Literal(
                                              "rejected_terms_of_service",
                                            ),
                                            Schema.Literal(
                                              "requirements_past_due",
                                            ),
                                            Schema.Literal(
                                              "requirements_pending_verification",
                                            ),
                                            Schema.Literal("restricted_other"),
                                            Schema.Literal(
                                              "unsupported_business",
                                            ),
                                            Schema.Literal(
                                              "unsupported_country",
                                            ),
                                            Schema.Literal(
                                              "unsupported_entity_type",
                                            ),
                                          ]).annotate({
                                            description:
                                              "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                          }),
                                          resolution: Schema.Union([
                                            Schema.Literal("contact_stripe"),
                                            Schema.Literal("no_resolution"),
                                            Schema.Literal("provide_info"),
                                          ]).annotate({
                                            description:
                                              "Machine-readable code explaining how to make the Capability active.",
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
                                      ),
                                    ).annotate({
                                      description:
                                        "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                                ).annotate({
                                  description:
                                    "Enables this Account to receive OutboundPayments to linked bank accounts over SEPA instant (real time) rails.",
                                }),
                              ),
                              swift: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    status: Schema.Union([
                                      Schema.Literal("active"),
                                      Schema.Literal("pending"),
                                      Schema.Literal("rejected"),
                                      Schema.Literal("restricted"),
                                      Schema.Literal("unsupported"),
                                    ]).annotate({
                                      description:
                                        "The status of the Capability.",
                                    }),
                                    status_details: Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          code: Schema.Union([
                                            Schema.Literal(
                                              "determining_status",
                                            ),
                                            Schema.Literal("rejected_fraud"),
                                            Schema.Literal(
                                              "rejected_incomplete_verification",
                                            ),
                                            Schema.Literal("rejected_listed"),
                                            Schema.Literal("rejected_other"),
                                            Schema.Literal(
                                              "rejected_platform_fraud",
                                            ),
                                            Schema.Literal(
                                              "rejected_platform_other",
                                            ),
                                            Schema.Literal(
                                              "rejected_platform_terms_of_service",
                                            ),
                                            Schema.Literal(
                                              "rejected_terms_of_service",
                                            ),
                                            Schema.Literal(
                                              "requirements_past_due",
                                            ),
                                            Schema.Literal(
                                              "requirements_pending_verification",
                                            ),
                                            Schema.Literal("restricted_other"),
                                            Schema.Literal(
                                              "unsupported_business",
                                            ),
                                            Schema.Literal(
                                              "unsupported_country",
                                            ),
                                            Schema.Literal(
                                              "unsupported_entity_type",
                                            ),
                                          ]).annotate({
                                            description:
                                              "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                          }),
                                          resolution: Schema.Union([
                                            Schema.Literal("contact_stripe"),
                                            Schema.Literal("no_resolution"),
                                            Schema.Literal("provide_info"),
                                          ]).annotate({
                                            description:
                                              "Machine-readable code explaining how to make the Capability active.",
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
                                      ),
                                    ).annotate({
                                      description:
                                        "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                                ).annotate({
                                  description:
                                    "Enables this Account to receive OutboundPayments to linked bank accounts over SWIFT.",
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
                            description:
                              "Capabilities that enable OutboundPayments to a bank account linked to this Account.",
                          }),
                        ),
                        cards: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Union([
                                Schema.Literal("active"),
                                Schema.Literal("pending"),
                                Schema.Literal("rejected"),
                                Schema.Literal("restricted"),
                                Schema.Literal("unsupported"),
                              ]).annotate({
                                description: "The status of the Capability.",
                              }),
                              status_details: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    code: Schema.Union([
                                      Schema.Literal("determining_status"),
                                      Schema.Literal("rejected_fraud"),
                                      Schema.Literal(
                                        "rejected_incomplete_verification",
                                      ),
                                      Schema.Literal("rejected_listed"),
                                      Schema.Literal("rejected_other"),
                                      Schema.Literal("rejected_platform_fraud"),
                                      Schema.Literal("rejected_platform_other"),
                                      Schema.Literal(
                                        "rejected_platform_terms_of_service",
                                      ),
                                      Schema.Literal(
                                        "rejected_terms_of_service",
                                      ),
                                      Schema.Literal("requirements_past_due"),
                                      Schema.Literal(
                                        "requirements_pending_verification",
                                      ),
                                      Schema.Literal("restricted_other"),
                                      Schema.Literal("unsupported_business"),
                                      Schema.Literal("unsupported_country"),
                                      Schema.Literal("unsupported_entity_type"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                    }),
                                    resolution: Schema.Union([
                                      Schema.Literal("contact_stripe"),
                                      Schema.Literal("no_resolution"),
                                      Schema.Literal("provide_info"),
                                    ]).annotate({
                                      description:
                                        "Machine-readable code explaining how to make the Capability active.",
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
                                ),
                              ).annotate({
                                description:
                                  "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                          ).annotate({
                            description:
                              "Enables this Account to receive OutboundPayments to a linked debit card.",
                          }),
                        ),
                        stripe_balance: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              payouts: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    status: Schema.Union([
                                      Schema.Literal("active"),
                                      Schema.Literal("pending"),
                                      Schema.Literal("rejected"),
                                      Schema.Literal("restricted"),
                                      Schema.Literal("unsupported"),
                                    ]).annotate({
                                      description:
                                        "The status of the Capability.",
                                    }),
                                    status_details: Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          code: Schema.Union([
                                            Schema.Literal(
                                              "determining_status",
                                            ),
                                            Schema.Literal("rejected_fraud"),
                                            Schema.Literal(
                                              "rejected_incomplete_verification",
                                            ),
                                            Schema.Literal("rejected_listed"),
                                            Schema.Literal("rejected_other"),
                                            Schema.Literal(
                                              "rejected_platform_fraud",
                                            ),
                                            Schema.Literal(
                                              "rejected_platform_other",
                                            ),
                                            Schema.Literal(
                                              "rejected_platform_terms_of_service",
                                            ),
                                            Schema.Literal(
                                              "rejected_terms_of_service",
                                            ),
                                            Schema.Literal(
                                              "requirements_past_due",
                                            ),
                                            Schema.Literal(
                                              "requirements_pending_verification",
                                            ),
                                            Schema.Literal("restricted_other"),
                                            Schema.Literal(
                                              "unsupported_business",
                                            ),
                                            Schema.Literal(
                                              "unsupported_country",
                                            ),
                                            Schema.Literal(
                                              "unsupported_entity_type",
                                            ),
                                          ]).annotate({
                                            description:
                                              "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                          }),
                                          resolution: Schema.Union([
                                            Schema.Literal("contact_stripe"),
                                            Schema.Literal("no_resolution"),
                                            Schema.Literal("provide_info"),
                                          ]).annotate({
                                            description:
                                              "Machine-readable code explaining how to make the Capability active.",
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
                                      ),
                                    ).annotate({
                                      description:
                                        "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                                ).annotate({
                                  description:
                                    "Enables this Account to complete payouts from their Stripe Balance (/v1/balance).",
                                }),
                              ),
                              stripe_transfers: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    status: Schema.Union([
                                      Schema.Literal("active"),
                                      Schema.Literal("pending"),
                                      Schema.Literal("rejected"),
                                      Schema.Literal("restricted"),
                                      Schema.Literal("unsupported"),
                                    ]).annotate({
                                      description:
                                        "The status of the Capability.",
                                    }),
                                    status_details: Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          code: Schema.Union([
                                            Schema.Literal(
                                              "determining_status",
                                            ),
                                            Schema.Literal("rejected_fraud"),
                                            Schema.Literal(
                                              "rejected_incomplete_verification",
                                            ),
                                            Schema.Literal("rejected_listed"),
                                            Schema.Literal("rejected_other"),
                                            Schema.Literal(
                                              "rejected_platform_fraud",
                                            ),
                                            Schema.Literal(
                                              "rejected_platform_other",
                                            ),
                                            Schema.Literal(
                                              "rejected_platform_terms_of_service",
                                            ),
                                            Schema.Literal(
                                              "rejected_terms_of_service",
                                            ),
                                            Schema.Literal(
                                              "requirements_past_due",
                                            ),
                                            Schema.Literal(
                                              "requirements_pending_verification",
                                            ),
                                            Schema.Literal("restricted_other"),
                                            Schema.Literal(
                                              "unsupported_business",
                                            ),
                                            Schema.Literal(
                                              "unsupported_country",
                                            ),
                                            Schema.Literal(
                                              "unsupported_entity_type",
                                            ),
                                          ]).annotate({
                                            description:
                                              "Machine-readable code explaining the reason for the Capability to be in its current status.",
                                          }),
                                          resolution: Schema.Union([
                                            Schema.Literal("contact_stripe"),
                                            Schema.Literal("no_resolution"),
                                            Schema.Literal("provide_info"),
                                          ]).annotate({
                                            description:
                                              "Machine-readable code explaining how to make the Capability active.",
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
                                      ),
                                    ).annotate({
                                      description:
                                        "Additional details about the capability's status. This value is empty when `status` is `active`.",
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
                                ).annotate({
                                  description:
                                    "Enables this Account to receive /v1/transfers into their Stripe Balance (/v1/balance).",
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
                            description:
                              "Capabilities that enable the recipient to manage their Stripe Balance (/v1/balance).",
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
                      description:
                        "Capabilities that have been requested on the Recipient Configuration.",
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
                description:
                  "The Recipient Configuration allows the Account to receive funds. Utilize this configuration if the Account will not be the Merchant of Record, like with Separate Charges & Transfers, or Destination Charges without on_behalf_of set.",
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
          description:
            "An Account represents a company, individual, or other entity that a user interacts with. Accounts store identity information and one or more configurations that enable product-specific capabilities. You can assign configurations at creation or add them later.",
        }),
      ),
      contact_email: Schema.optionalKey(
        Schema.String.annotate({
          description: "The primary contact email address for the Account.",
        }),
      ),
      contact_phone: Schema.optionalKey(
        Schema.String.annotate({
          description: "The default contact phone for the Account.",
        }),
      ),
      created: Schema.String.annotate({
        description:
          "Time at which the object was created. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
        format: "date-time",
      }),
      dashboard: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("express"),
          Schema.Literal("full"),
          Schema.Literal("none"),
        ]).annotate({
          description:
            "Specifies the account's Stripe-hosted Dashboard access. Available values depend on the configurations enabled for the account. Learn more about [configuring Dashboard access](https://docs.stripe.com/connect/accounts-v2/connected-account-configuration#set-dashboard-access).",
        }),
      ),
      defaults: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            currency: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
              }),
            ),
            locales: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  Schema.Literal("ar-SA"),
                  Schema.Literal("bg"),
                  Schema.Literal("bg-BG"),
                  Schema.Literal("cs"),
                  Schema.Literal("cs-CZ"),
                  Schema.Literal("da"),
                  Schema.Literal("da-DK"),
                  Schema.Literal("de"),
                  Schema.Literal("de-DE"),
                  Schema.Literal("el"),
                  Schema.Literal("el-GR"),
                  Schema.Literal("en"),
                  Schema.Literal("en-AU"),
                  Schema.Literal("en-CA"),
                  Schema.Literal("en-GB"),
                  Schema.Literal("en-IE"),
                  Schema.Literal("en-IN"),
                  Schema.Literal("en-NZ"),
                  Schema.Literal("en-SG"),
                  Schema.Literal("en-US"),
                  Schema.Literal("es"),
                  Schema.Literal("es-419"),
                  Schema.Literal("es-ES"),
                  Schema.Literal("et"),
                  Schema.Literal("et-EE"),
                  Schema.Literal("fi"),
                  Schema.Literal("fil"),
                  Schema.Literal("fil-PH"),
                  Schema.Literal("fi-FI"),
                  Schema.Literal("fr"),
                  Schema.Literal("fr-CA"),
                  Schema.Literal("fr-FR"),
                  Schema.Literal("he-IL"),
                  Schema.Literal("hr"),
                  Schema.Literal("hr-HR"),
                  Schema.Literal("hu"),
                  Schema.Literal("hu-HU"),
                  Schema.Literal("id"),
                  Schema.Literal("id-ID"),
                  Schema.Literal("it"),
                  Schema.Literal("it-IT"),
                  Schema.Literal("ja"),
                  Schema.Literal("ja-JP"),
                  Schema.Literal("ko"),
                  Schema.Literal("ko-KR"),
                  Schema.Literal("lt"),
                  Schema.Literal("lt-LT"),
                  Schema.Literal("lv"),
                  Schema.Literal("lv-LV"),
                  Schema.Literal("ms"),
                  Schema.Literal("ms-MY"),
                  Schema.Literal("mt"),
                  Schema.Literal("mt-MT"),
                  Schema.Literal("nb"),
                  Schema.Literal("nb-NO"),
                  Schema.Literal("nl"),
                  Schema.Literal("nl-NL"),
                  Schema.Literal("pl"),
                  Schema.Literal("pl-PL"),
                  Schema.Literal("pt"),
                  Schema.Literal("pt-BR"),
                  Schema.Literal("pt-PT"),
                  Schema.Literal("ro"),
                  Schema.Literal("ro-RO"),
                  Schema.Literal("ru"),
                  Schema.Literal("ru-RU"),
                  Schema.Literal("sk"),
                  Schema.Literal("sk-SK"),
                  Schema.Literal("sl"),
                  Schema.Literal("sl-SI"),
                  Schema.Literal("sv"),
                  Schema.Literal("sv-SE"),
                  Schema.Literal("th"),
                  Schema.Literal("th-TH"),
                  Schema.Literal("tr"),
                  Schema.Literal("tr-TR"),
                  Schema.Literal("vi"),
                  Schema.Literal("vi-VN"),
                  Schema.Literal("zh"),
                  Schema.Literal("zh-Hans"),
                  Schema.Literal("zh-Hant-HK"),
                  Schema.Literal("zh-Hant-TW"),
                  Schema.Literal("zh-HK"),
                  Schema.Literal("zh-TW"),
                ]),
              ).annotate({
                description:
                  "The Account's preferred locales (languages), ordered by preference.",
              }),
            ),
            payout_methods: Schema.optionalKey(
              Schema.Record(Schema.String, Schema.String).annotate({
                description:
                  "Default payout methods per currency. Keys are three-letter [ISO currency codes](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Values are v2 Payout Method IDs.",
              }),
            ),
            profile: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  business_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The business's publicly-available website.",
                    }),
                  ),
                  doing_business_as: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The customer-facing business name.",
                    }),
                  ),
                  product_description: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "Internal-only description of the product sold or service provided by the business. It's used by Stripe for risk and underwriting purposes.",
                    }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ description: "Account profile information." }),
            ),
            responsibilities: Schema.StructWithRest(
              Schema.Struct({
                application_controller: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("other"),
                    Schema.Literal("self"),
                  ]).annotate({
                    description:
                      "The application that controls this account, relative to the caller. Null when no application controls the account.",
                  }),
                ),
                fees_collector: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("application"),
                    Schema.Literal("application_custom"),
                    Schema.Literal("application_express"),
                    Schema.Literal("stripe"),
                  ]).annotate({
                    description:
                      "Controls who pays Stripe fees for direct charges and other pricing-control-eligible Stripe products. For new integrations, setting `losses_collector=application` requires `fees_collector=application`; legacy Custom and Express accounts can also use `application_custom` or `application_express`. For destination charges and separate charges and transfers, Stripe bills the platform regardless of this setting. Learn more about [fee behavior on connected accounts](https://docs.stripe.com/connect/direct-charges-fee-payer-behavior), including application fees and pricing considerations.",
                  }),
                ),
                losses_collector: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("application"),
                    Schema.Literal("stripe"),
                  ]).annotate({
                    description:
                      "Controls who is responsible for payment-related negative balances on this account. The platform remains liable for negative balances on its own account. To use Stripe negative balance liability, your integration must meet [Managed Risk requirements](https://docs.stripe.com/connect/risk-management/managed-risk).",
                  }),
                ),
                requirements_collector: Schema.Union([
                  Schema.Literal("application"),
                  Schema.Literal("stripe"),
                ]).annotate({
                  description:
                    "A value indicating responsibility for collecting requirements on this account.",
                }),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({
              description:
                "Default responsibilities held by either Stripe or the platform.",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description:
            "Default values for settings shared across Account configurations.",
        }),
      ),
      display_name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "A descriptive name for the Account. This name will be surfaced in the Stripe Dashboard and on any invoices sent to the Account.",
        }),
      ),
      future_requirements: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            alternatives: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    options: Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          entries: Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                awaiting_action_from: Schema.Union([
                                  Schema.Literal("stripe"),
                                  Schema.Literal("user"),
                                ]).annotate({
                                  description:
                                    "Indicates whether the user or Stripe is currently responsible for taking action on the requirement. Value can be `user` or `stripe`.",
                                }),
                                description: Schema.String.annotate({
                                  description:
                                    "Machine-readable string describing the requirement.",
                                }),
                                errors: Schema.Array(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      code: Schema.Union([
                                        Schema.Literal(
                                          "invalid_address_city_state_postal_code",
                                        ),
                                        Schema.Literal(
                                          "invalid_address_cmra_address",
                                        ),
                                        Schema.Literal(
                                          "invalid_address_highway_contract_box",
                                        ),
                                        Schema.Literal(
                                          "invalid_address_private_mailbox",
                                        ),
                                        Schema.Literal(
                                          "invalid_address_registered_agent_address",
                                        ),
                                        Schema.Literal(
                                          "invalid_business_profile_name",
                                        ),
                                        Schema.Literal(
                                          "invalid_business_profile_name_denylisted",
                                        ),
                                        Schema.Literal(
                                          "invalid_company_name_denylisted",
                                        ),
                                        Schema.Literal(
                                          "invalid_dob_age_over_maximum",
                                        ),
                                        Schema.Literal(
                                          "invalid_dob_age_under_18",
                                        ),
                                        Schema.Literal(
                                          "invalid_dob_age_under_minimum",
                                        ),
                                        Schema.Literal(
                                          "invalid_product_description_length",
                                        ),
                                        Schema.Literal(
                                          "invalid_product_description_url_match",
                                        ),
                                        Schema.Literal(
                                          "invalid_representative_country",
                                        ),
                                        Schema.Literal(
                                          "invalid_statement_descriptor_business_mismatch",
                                        ),
                                        Schema.Literal(
                                          "invalid_statement_descriptor_denylisted",
                                        ),
                                        Schema.Literal(
                                          "invalid_statement_descriptor_length",
                                        ),
                                        Schema.Literal(
                                          "invalid_statement_descriptor_prefix_denylisted",
                                        ),
                                        Schema.Literal(
                                          "invalid_statement_descriptor_prefix_mismatch",
                                        ),
                                        Schema.Literal(
                                          "invalid_street_address",
                                        ),
                                        Schema.Literal("invalid_tax_id"),
                                        Schema.Literal("invalid_tax_id_format"),
                                        Schema.Literal(
                                          "invalid_tos_acceptance",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_denylisted",
                                        ),
                                        Schema.Literal("invalid_url_format"),
                                        Schema.Literal(
                                          "invalid_url_website_business_information_mismatch",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_website_empty",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_website_inaccessible",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_website_inaccessible_geoblocked",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_website_inaccessible_password_protected",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_website_incomplete",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_website_incomplete_cancellation_policy",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_website_incomplete_customer_service_details",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_website_incomplete_legal_restrictions",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_website_incomplete_refund_policy",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_website_incomplete_return_policy",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_website_incomplete_terms_and_conditions",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_website_incomplete_under_construction",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_website_other",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_web_presence_detected",
                                        ),
                                        Schema.Literal("invalid_value_other"),
                                        Schema.Literal(
                                          "unresolvable_ip_address",
                                        ),
                                        Schema.Literal(
                                          "unresolvable_postal_code",
                                        ),
                                        Schema.Literal(
                                          "verification_directors_mismatch",
                                        ),
                                        Schema.Literal(
                                          "verification_document_address_mismatch",
                                        ),
                                        Schema.Literal(
                                          "verification_document_address_missing",
                                        ),
                                        Schema.Literal(
                                          "verification_document_corrupt",
                                        ),
                                        Schema.Literal(
                                          "verification_document_country_not_supported",
                                        ),
                                        Schema.Literal(
                                          "verification_document_directors_mismatch",
                                        ),
                                        Schema.Literal(
                                          "verification_document_dob_mismatch",
                                        ),
                                        Schema.Literal(
                                          "verification_document_duplicate_type",
                                        ),
                                        Schema.Literal(
                                          "verification_document_expired",
                                        ),
                                        Schema.Literal(
                                          "verification_document_failed_copy",
                                        ),
                                        Schema.Literal(
                                          "verification_document_failed_greyscale",
                                        ),
                                        Schema.Literal(
                                          "verification_document_failed_other",
                                        ),
                                        Schema.Literal(
                                          "verification_document_failed_test_mode",
                                        ),
                                        Schema.Literal(
                                          "verification_document_fraudulent",
                                        ),
                                        Schema.Literal(
                                          "verification_document_id_number_mismatch",
                                        ),
                                        Schema.Literal(
                                          "verification_document_id_number_missing",
                                        ),
                                        Schema.Literal(
                                          "verification_document_incomplete",
                                        ),
                                        Schema.Literal(
                                          "verification_document_invalid",
                                        ),
                                        Schema.Literal(
                                          "verification_document_issue_or_expiry_date_missing",
                                        ),
                                        Schema.Literal(
                                          "verification_document_manipulated",
                                        ),
                                        Schema.Literal(
                                          "verification_document_missing_back",
                                        ),
                                        Schema.Literal(
                                          "verification_document_missing_front",
                                        ),
                                        Schema.Literal(
                                          "verification_document_name_mismatch",
                                        ),
                                        Schema.Literal(
                                          "verification_document_name_missing",
                                        ),
                                        Schema.Literal(
                                          "verification_document_nationality_mismatch",
                                        ),
                                        Schema.Literal(
                                          "verification_document_not_readable",
                                        ),
                                        Schema.Literal(
                                          "verification_document_not_signed",
                                        ),
                                        Schema.Literal(
                                          "verification_document_not_uploaded",
                                        ),
                                        Schema.Literal(
                                          "verification_document_photo_mismatch",
                                        ),
                                        Schema.Literal(
                                          "verification_document_too_large",
                                        ),
                                        Schema.Literal(
                                          "verification_document_type_not_supported",
                                        ),
                                        Schema.Literal(
                                          "verification_extraneous_directors",
                                        ),
                                        Schema.Literal(
                                          "verification_failed_address_match",
                                        ),
                                        Schema.Literal(
                                          "verification_failed_business_iec_number",
                                        ),
                                        Schema.Literal(
                                          "verification_failed_document_match",
                                        ),
                                        Schema.Literal(
                                          "verification_failed_id_number_match",
                                        ),
                                        Schema.Literal(
                                          "verification_failed_keyed_identity",
                                        ),
                                        Schema.Literal(
                                          "verification_failed_keyed_match",
                                        ),
                                        Schema.Literal(
                                          "verification_failed_name_match",
                                        ),
                                        Schema.Literal(
                                          "verification_failed_other",
                                        ),
                                        Schema.Literal(
                                          "verification_failed_representative_authority",
                                        ),
                                        Schema.Literal(
                                          "verification_failed_residential_address",
                                        ),
                                        Schema.Literal(
                                          "verification_failed_tax_id_match",
                                        ),
                                        Schema.Literal(
                                          "verification_failed_tax_id_not_issued",
                                        ),
                                        Schema.Literal(
                                          "verification_missing_directors",
                                        ),
                                        Schema.Literal(
                                          "verification_missing_executives",
                                        ),
                                        Schema.Literal(
                                          "verification_missing_owners",
                                        ),
                                        Schema.Literal(
                                          "verification_requires_additional_memorandum_of_associations",
                                        ),
                                        Schema.Literal(
                                          "verification_requires_additional_proof_of_registration",
                                        ),
                                        Schema.Literal(
                                          "verification_selfie_document_missing_photo",
                                        ),
                                        Schema.Literal(
                                          "verification_selfie_face_mismatch",
                                        ),
                                        Schema.Literal(
                                          "verification_selfie_manipulated",
                                        ),
                                        Schema.Literal(
                                          "verification_selfie_unverified_other",
                                        ),
                                        Schema.Literal(
                                          "verification_supportability",
                                        ),
                                        Schema.Literal(
                                          "verification_token_stale",
                                        ),
                                      ]).annotate({
                                        description:
                                          "Machine-readable code describing the error.",
                                      }),
                                      description: Schema.String.annotate({
                                        description:
                                          "Human-readable description of the error.",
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
                                  ),
                                ).annotate({
                                  description:
                                    "Descriptions of why the requirement must be collected, or why the collected information isn't satisfactory to Stripe.",
                                }),
                                reference: Schema.optionalKey(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      inquiry: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description:
                                            "If `inquiry` is the type, the inquiry token.",
                                        }),
                                      ),
                                      resource: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description:
                                            "If the type is an API resource, such as `person` or `payment_method`, the ID of that resource.",
                                        }),
                                      ),
                                      type: Schema.Union([
                                        Schema.Literal("inquiry"),
                                        Schema.Literal("payment_method"),
                                        Schema.Literal("person"),
                                      ]).annotate({
                                        description:
                                          'The type of the reference. If the type is "inquiry", the inquiry token can be found in the "inquiry" field.\nOtherwise the type is an API resource, the token for which can be found in the "resource" field.',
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
                                  ).annotate({
                                    description:
                                      "A reference to the location of the requirement.",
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
                            ),
                          ).annotate({
                            description:
                              "The requirements that must all be provided to satisfy this option.",
                          }),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ),
                    ).annotate({
                      description:
                        "The alternative sets of requirements that can be provided. Providing every entry in any one of these options resolves all of the requirements in `original_entries`.",
                    }),
                    original_entries: Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          description: Schema.String.annotate({
                            description:
                              "Machine-readable string describing the requirement.",
                          }),
                          reference: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                inquiry: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      "If `inquiry` is the type, the inquiry token.",
                                  }),
                                ),
                                resource: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      "If the type is an API resource, such as `person` or `payment_method`, the ID of that resource.",
                                  }),
                                ),
                                type: Schema.Union([
                                  Schema.Literal("inquiry"),
                                  Schema.Literal("payment_method"),
                                  Schema.Literal("person"),
                                ]).annotate({
                                  description:
                                    'The type of the reference. If the type is "inquiry", the inquiry token can be found in the "inquiry" field.\nOtherwise the type is an API resource, the token for which can be found in the "resource" field.',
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
                            ).annotate({
                              description:
                                "A reference to the location of the requirement.",
                            }),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ),
                    ).annotate({
                      description:
                        "The requirements that can be satisfied either directly, or by providing every entry in any one of `options`.",
                    }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ),
              ).annotate({
                description:
                  "A list of alternative sets of requirements that can be provided in lieu of requirements in `entries`.",
              }),
            ),
            entries: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    awaiting_action_from: Schema.Union([
                      Schema.Literal("stripe"),
                      Schema.Literal("user"),
                    ]).annotate({
                      description:
                        "Indicates whether the user or Stripe is currently responsible for taking action on the requirement. Value can be `user` or `stripe`.",
                    }),
                    description: Schema.String.annotate({
                      description:
                        "Machine-readable string describing the requirement.",
                    }),
                    errors: Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          code: Schema.Union([
                            Schema.Literal(
                              "invalid_address_city_state_postal_code",
                            ),
                            Schema.Literal("invalid_address_cmra_address"),
                            Schema.Literal(
                              "invalid_address_highway_contract_box",
                            ),
                            Schema.Literal("invalid_address_private_mailbox"),
                            Schema.Literal(
                              "invalid_address_registered_agent_address",
                            ),
                            Schema.Literal("invalid_business_profile_name"),
                            Schema.Literal(
                              "invalid_business_profile_name_denylisted",
                            ),
                            Schema.Literal("invalid_company_name_denylisted"),
                            Schema.Literal("invalid_dob_age_over_maximum"),
                            Schema.Literal("invalid_dob_age_under_18"),
                            Schema.Literal("invalid_dob_age_under_minimum"),
                            Schema.Literal(
                              "invalid_product_description_length",
                            ),
                            Schema.Literal(
                              "invalid_product_description_url_match",
                            ),
                            Schema.Literal("invalid_representative_country"),
                            Schema.Literal(
                              "invalid_statement_descriptor_business_mismatch",
                            ),
                            Schema.Literal(
                              "invalid_statement_descriptor_denylisted",
                            ),
                            Schema.Literal(
                              "invalid_statement_descriptor_length",
                            ),
                            Schema.Literal(
                              "invalid_statement_descriptor_prefix_denylisted",
                            ),
                            Schema.Literal(
                              "invalid_statement_descriptor_prefix_mismatch",
                            ),
                            Schema.Literal("invalid_street_address"),
                            Schema.Literal("invalid_tax_id"),
                            Schema.Literal("invalid_tax_id_format"),
                            Schema.Literal("invalid_tos_acceptance"),
                            Schema.Literal("invalid_url_denylisted"),
                            Schema.Literal("invalid_url_format"),
                            Schema.Literal(
                              "invalid_url_website_business_information_mismatch",
                            ),
                            Schema.Literal("invalid_url_website_empty"),
                            Schema.Literal("invalid_url_website_inaccessible"),
                            Schema.Literal(
                              "invalid_url_website_inaccessible_geoblocked",
                            ),
                            Schema.Literal(
                              "invalid_url_website_inaccessible_password_protected",
                            ),
                            Schema.Literal("invalid_url_website_incomplete"),
                            Schema.Literal(
                              "invalid_url_website_incomplete_cancellation_policy",
                            ),
                            Schema.Literal(
                              "invalid_url_website_incomplete_customer_service_details",
                            ),
                            Schema.Literal(
                              "invalid_url_website_incomplete_legal_restrictions",
                            ),
                            Schema.Literal(
                              "invalid_url_website_incomplete_refund_policy",
                            ),
                            Schema.Literal(
                              "invalid_url_website_incomplete_return_policy",
                            ),
                            Schema.Literal(
                              "invalid_url_website_incomplete_terms_and_conditions",
                            ),
                            Schema.Literal(
                              "invalid_url_website_incomplete_under_construction",
                            ),
                            Schema.Literal("invalid_url_website_other"),
                            Schema.Literal("invalid_url_web_presence_detected"),
                            Schema.Literal("invalid_value_other"),
                            Schema.Literal("unresolvable_ip_address"),
                            Schema.Literal("unresolvable_postal_code"),
                            Schema.Literal("verification_directors_mismatch"),
                            Schema.Literal(
                              "verification_document_address_mismatch",
                            ),
                            Schema.Literal(
                              "verification_document_address_missing",
                            ),
                            Schema.Literal("verification_document_corrupt"),
                            Schema.Literal(
                              "verification_document_country_not_supported",
                            ),
                            Schema.Literal(
                              "verification_document_directors_mismatch",
                            ),
                            Schema.Literal(
                              "verification_document_dob_mismatch",
                            ),
                            Schema.Literal(
                              "verification_document_duplicate_type",
                            ),
                            Schema.Literal("verification_document_expired"),
                            Schema.Literal("verification_document_failed_copy"),
                            Schema.Literal(
                              "verification_document_failed_greyscale",
                            ),
                            Schema.Literal(
                              "verification_document_failed_other",
                            ),
                            Schema.Literal(
                              "verification_document_failed_test_mode",
                            ),
                            Schema.Literal("verification_document_fraudulent"),
                            Schema.Literal(
                              "verification_document_id_number_mismatch",
                            ),
                            Schema.Literal(
                              "verification_document_id_number_missing",
                            ),
                            Schema.Literal("verification_document_incomplete"),
                            Schema.Literal("verification_document_invalid"),
                            Schema.Literal(
                              "verification_document_issue_or_expiry_date_missing",
                            ),
                            Schema.Literal("verification_document_manipulated"),
                            Schema.Literal(
                              "verification_document_missing_back",
                            ),
                            Schema.Literal(
                              "verification_document_missing_front",
                            ),
                            Schema.Literal(
                              "verification_document_name_mismatch",
                            ),
                            Schema.Literal(
                              "verification_document_name_missing",
                            ),
                            Schema.Literal(
                              "verification_document_nationality_mismatch",
                            ),
                            Schema.Literal(
                              "verification_document_not_readable",
                            ),
                            Schema.Literal("verification_document_not_signed"),
                            Schema.Literal(
                              "verification_document_not_uploaded",
                            ),
                            Schema.Literal(
                              "verification_document_photo_mismatch",
                            ),
                            Schema.Literal("verification_document_too_large"),
                            Schema.Literal(
                              "verification_document_type_not_supported",
                            ),
                            Schema.Literal("verification_extraneous_directors"),
                            Schema.Literal("verification_failed_address_match"),
                            Schema.Literal(
                              "verification_failed_business_iec_number",
                            ),
                            Schema.Literal(
                              "verification_failed_document_match",
                            ),
                            Schema.Literal(
                              "verification_failed_id_number_match",
                            ),
                            Schema.Literal(
                              "verification_failed_keyed_identity",
                            ),
                            Schema.Literal("verification_failed_keyed_match"),
                            Schema.Literal("verification_failed_name_match"),
                            Schema.Literal("verification_failed_other"),
                            Schema.Literal(
                              "verification_failed_representative_authority",
                            ),
                            Schema.Literal(
                              "verification_failed_residential_address",
                            ),
                            Schema.Literal("verification_failed_tax_id_match"),
                            Schema.Literal(
                              "verification_failed_tax_id_not_issued",
                            ),
                            Schema.Literal("verification_missing_directors"),
                            Schema.Literal("verification_missing_executives"),
                            Schema.Literal("verification_missing_owners"),
                            Schema.Literal(
                              "verification_requires_additional_memorandum_of_associations",
                            ),
                            Schema.Literal(
                              "verification_requires_additional_proof_of_registration",
                            ),
                            Schema.Literal(
                              "verification_selfie_document_missing_photo",
                            ),
                            Schema.Literal("verification_selfie_face_mismatch"),
                            Schema.Literal("verification_selfie_manipulated"),
                            Schema.Literal(
                              "verification_selfie_unverified_other",
                            ),
                            Schema.Literal("verification_supportability"),
                            Schema.Literal("verification_token_stale"),
                          ]).annotate({
                            description:
                              "Machine-readable code describing the error.",
                          }),
                          description: Schema.String.annotate({
                            description:
                              "Human-readable description of the error.",
                          }),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ),
                    ).annotate({
                      description:
                        "Descriptions of why the requirement must be collected, or why the collected information isn't satisfactory to Stripe.",
                    }),
                    impact: Schema.StructWithRest(
                      Schema.Struct({
                        restricts_capabilities: Schema.optionalKey(
                          Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                capability: Schema.Union([
                                  Schema.Literal("ach_debit_payments"),
                                  Schema.Literal("acss_debit_payments"),
                                  Schema.Literal("affirm_payments"),
                                  Schema.Literal("afterpay_clearpay_payments"),
                                  Schema.Literal("alma_payments"),
                                  Schema.Literal("amazon_pay_payments"),
                                  Schema.Literal("automatic_indirect_tax"),
                                  Schema.Literal("au_becs_debit_payments"),
                                  Schema.Literal("bacs_debit_payments"),
                                  Schema.Literal("bancontact_payments"),
                                  Schema.Literal("bank_accounts.ach"),
                                  Schema.Literal("bank_accounts.fedwire"),
                                  Schema.Literal("bank_accounts.fps"),
                                  Schema.Literal("bank_accounts.local"),
                                  Schema.Literal("bank_accounts.rtp"),
                                  Schema.Literal("bank_accounts.sepa"),
                                  Schema.Literal("bank_accounts.sepa_instant"),
                                  Schema.Literal("bank_accounts.swift"),
                                  Schema.Literal("bank_accounts.wire"),
                                  Schema.Literal("billie_payments"),
                                  Schema.Literal("blik_payments"),
                                  Schema.Literal("blik_recurring_payments"),
                                  Schema.Literal("boleto_payments"),
                                  Schema.Literal("cards"),
                                  Schema.Literal("card_payments"),
                                  Schema.Literal("cartes_bancaires_payments"),
                                  Schema.Literal("cashapp_payments"),
                                  Schema.Literal("eps_payments"),
                                  Schema.Literal("fpx_payments"),
                                  Schema.Literal("gb_bank_transfer_payments"),
                                  Schema.Literal("grabpay_payments"),
                                  Schema.Literal("ideal_payments"),
                                  Schema.Literal("jcb_payments"),
                                  Schema.Literal("jp_bank_transfer_payments"),
                                  Schema.Literal("kakao_pay_payments"),
                                  Schema.Literal("klarna_payments"),
                                  Schema.Literal("konbini_payments"),
                                  Schema.Literal("kr_card_payments"),
                                  Schema.Literal("link_payments"),
                                  Schema.Literal("mb_way_payments"),
                                  Schema.Literal("mobilepay_payments"),
                                  Schema.Literal("multibanco_payments"),
                                  Schema.Literal("mx_bank_transfer_payments"),
                                  Schema.Literal("naver_pay_payments"),
                                  Schema.Literal(
                                    "nz_bank_account_becs_debit_payments",
                                  ),
                                  Schema.Literal("oxxo_payments"),
                                  Schema.Literal("p24_payments"),
                                  Schema.Literal("payco_payments"),
                                  Schema.Literal("paynow_payments"),
                                  Schema.Literal("paypay_payments"),
                                  Schema.Literal("pay_by_bank_payments"),
                                  Schema.Literal("pix_payments"),
                                  Schema.Literal("promptpay_payments"),
                                  Schema.Literal("revolut_pay_payments"),
                                  Schema.Literal("samsung_pay_payments"),
                                  Schema.Literal("satispay_payments"),
                                  Schema.Literal("sepa_bank_transfer_payments"),
                                  Schema.Literal("sepa_debit_payments"),
                                  Schema.Literal("stripe_balance.payouts"),
                                  Schema.Literal(
                                    "stripe_balance.stripe_transfers",
                                  ),
                                  Schema.Literal("swish_payments"),
                                  Schema.Literal("twint_payments"),
                                  Schema.Literal("us_bank_transfer_payments"),
                                  Schema.Literal("wero_payments"),
                                  Schema.Literal("zip_payments"),
                                ]).annotate({
                                  description:
                                    "The name of the Capability which will be restricted.",
                                }),
                                configuration: Schema.Union([
                                  Schema.Literal("customer"),
                                  Schema.Literal("merchant"),
                                  Schema.Literal("recipient"),
                                ]).annotate({
                                  description:
                                    "The configuration which specifies the Capability which will be restricted.",
                                }),
                                deadline: Schema.StructWithRest(
                                  Schema.Struct({
                                    status: Schema.Union([
                                      Schema.Literal("currently_due"),
                                      Schema.Literal("eventually_due"),
                                      Schema.Literal("past_due"),
                                    ]).annotate({
                                      description:
                                        "The current status of the requirement's impact.",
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
                                ).annotate({
                                  description:
                                    "Details about when in the account lifecycle the requirement must be collected by the avoid the Capability restriction.",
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
                            ),
                          ).annotate({
                            description:
                              "The Capabilities that will be restricted if the requirement is not collected and satisfactory to Stripe.",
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
                      description:
                        "A hash describing the impact of not collecting the requirement, or Stripe not being able to verify the collected information.",
                    }),
                    minimum_deadline: Schema.StructWithRest(
                      Schema.Struct({
                        status: Schema.Union([
                          Schema.Literal("currently_due"),
                          Schema.Literal("eventually_due"),
                          Schema.Literal("past_due"),
                        ]).annotate({
                          description:
                            "The current status of the requirement's impact.",
                        }),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({
                      description:
                        "The soonest point when the account will be impacted by not providing the requirement.",
                    }),
                    reference: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          inquiry: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "If `inquiry` is the type, the inquiry token.",
                            }),
                          ),
                          resource: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "If the type is an API resource, such as `person` or `payment_method`, the ID of that resource.",
                            }),
                          ),
                          type: Schema.Union([
                            Schema.Literal("inquiry"),
                            Schema.Literal("payment_method"),
                            Schema.Literal("person"),
                          ]).annotate({
                            description:
                              'The type of the reference. If the type is "inquiry", the inquiry token can be found in the "inquiry" field.\nOtherwise the type is an API resource, the token for which can be found in the "resource" field.',
                          }),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({
                        description:
                          "A reference to the location of the requirement.",
                      }),
                    ),
                    requested_reasons: Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          code: Schema.Union([
                            Schema.Literal("routine_onboarding"),
                            Schema.Literal("routine_verification"),
                          ]).annotate({
                            description:
                              "Machine-readable description of Stripe's reason for collecting the requirement.",
                          }),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ),
                    ).annotate({
                      description:
                        "A list of reasons why Stripe is collecting the requirement.",
                    }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ),
              ).annotate({
                description: "A list of requirements for the Account.",
              }),
            ),
            minimum_transition_date: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The time at which the future requirements become effective.",
                format: "date-time",
              }),
            ),
            summary: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  minimum_deadline: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        status: Schema.Union([
                          Schema.Literal("currently_due"),
                          Schema.Literal("eventually_due"),
                          Schema.Literal("past_due"),
                        ]).annotate({
                          description:
                            "The current strictest status of all requirements on the Account.",
                        }),
                        time: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The soonest RFC3339 date & time UTC value a requirement can impact the Account.",
                            format: "date-time",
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
                      description:
                        "The soonest deadline across the Account's requirements: `status` is the strictest current status of all requirements, and `time` is the soonest time a requirement can impact the Account.",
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
                description:
                  "An object containing an overview of requirements for the Account.",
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
          description:
            "Information about the future requirements for the Account that will eventually come into effect, including what information needs to be collected, and by when.",
        }),
      ),
      id: Schema.String.annotate({
        description: "Unique identifier for the Account.",
      }),
      identity: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            attestations: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  directorship_declaration: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        date: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The time marking when the director attestation was made. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
                            format: "date-time",
                          }),
                        ),
                        ip: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The IP address from which the director attestation was made.",
                          }),
                        ),
                        user_agent: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The user agent of the browser from which the director attestation was made.",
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
                      description:
                        "This hash is used to attest that the directors information provided to Stripe is both current and correct.",
                    }),
                  ),
                  ownership_declaration: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        date: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The time marking when the beneficial owner attestation was made. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
                            format: "date-time",
                          }),
                        ),
                        ip: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The IP address from which the beneficial owner attestation was made.",
                          }),
                        ),
                        user_agent: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The user agent of the browser from which the beneficial owner attestation was made.",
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
                      description:
                        "This hash is used to attest that the beneficial owner information provided to Stripe is both current and correct.",
                    }),
                  ),
                  persons_provided: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        directors: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "Whether the company\u2019s directors have been provided. Set this Boolean to true after creating all the company\u2019s directors with the [Persons API](https://docs.stripe.com/api/v2/core/persons/create).",
                          }),
                        ),
                        executives: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "Whether the company\u2019s executives have been provided. Set this Boolean to true after creating all the company\u2019s executives with the [Persons API](https://docs.stripe.com/api/v2/core/persons/create).",
                          }),
                        ),
                        owners: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "Whether the company\u2019s owners have been provided. Set this Boolean to true after creating all the company\u2019s owners with the [Persons API](https://docs.stripe.com/api/v2/core/persons/create).",
                          }),
                        ),
                        ownership_exemption_reason: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal(
                              "qualified_entity_exceeds_ownership_threshold",
                            ),
                            Schema.Literal(
                              "qualifies_as_financial_institution",
                            ),
                          ]).annotate({
                            description:
                              "Reason for why the company is exempt from providing ownership information.",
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
                      description:
                        "Attestation that all Persons with a specific Relationship value have been provided.",
                    }),
                  ),
                  representative_declaration: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        date: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The time marking when the representative attestation was made. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
                            format: "date-time",
                          }),
                        ),
                        ip: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The IP address from which the representative attestation was made.",
                          }),
                        ),
                        user_agent: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The user agent of the browser from which the representative attestation was made.",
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
                      description:
                        "This hash is used to attest that the representative is authorized to act as the representative of their legal entity.",
                    }),
                  ),
                  terms_of_service: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        account: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              date: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "The time when the Account's representative accepted the terms of service. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
                                  format: "date-time",
                                }),
                              ),
                              ip: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "The IP address from which the Account's representative accepted the terms of service.",
                                }),
                              ),
                              user_agent: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "The user agent of the browser from which the Account's representative accepted the terms of service.",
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
                            description:
                              "Details on the Account's acceptance of the Stripe Services Agreement.",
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
                      description:
                        "Attestations of accepted terms of service agreements.",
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
                description:
                  "Attestations from the identity's key people, e.g. owners, executives, directors, representatives.",
              }),
            ),
            business_details: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  additional_addresses: Schema.optionalKey(
                    Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          city: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "City, district, suburb, town, or village.",
                            }),
                          ),
                          country: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
                            }),
                          ),
                          line1: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "Address line 1 (e.g., street, PO Box, or company name).",
                            }),
                          ),
                          line2: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "Address line 2 (e.g., apartment, suite, unit, or building).",
                            }),
                          ),
                          postal_code: Schema.optionalKey(
                            Schema.String.annotate({
                              description: "ZIP or postal code.",
                            }),
                          ),
                          purpose: Schema.Union([
                            Schema.Literal("administrative"),
                            Schema.Literal("principal_place_of_business"),
                          ]).annotate({
                            description: "Purpose of additional address.",
                          }),
                          state: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "State, county, province, or region.",
                            }),
                          ),
                          town: Schema.optionalKey(
                            Schema.String.annotate({
                              description: "Town or district.",
                            }),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ),
                    ).annotate({
                      description:
                        "Additional addresses associated with the business.",
                    }),
                  ),
                  address: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        city: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "City, district, suburb, town, or village.",
                          }),
                        ),
                        country: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
                          }),
                        ),
                        line1: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Address line 1 (e.g., street, PO Box, or company name).",
                          }),
                        ),
                        line2: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Address line 2 (e.g., apartment, suite, unit, or building).",
                          }),
                        ),
                        postal_code: Schema.optionalKey(
                          Schema.String.annotate({
                            description: "ZIP or postal code.",
                          }),
                        ),
                        state: Schema.optionalKey(
                          Schema.String.annotate({
                            description: "State, county, province, or region.",
                          }),
                        ),
                        town: Schema.optionalKey(
                          Schema.String.annotate({
                            description: "Town or district.",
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
                      description: "The company's primary address.",
                    }),
                  ),
                  annual_revenue: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        amount: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              currency: Schema.String.annotate({
                                description:
                                  "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
                              }),
                              value: Schema.Number.annotate({
                                description:
                                  "An integer amount in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units).",
                              }).check(Schema.isInt()),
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
                            description:
                              "Annual revenue amount in minor currency units (for example, '123' for 1.23 USD).",
                          }),
                        ),
                        fiscal_year_end: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The close-out date of the preceding fiscal year in ISO 8601 format. E.g. 2023-12-31 for the 31st of December, 2023.",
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
                      description:
                        "The business gross annual revenue for its preceding fiscal year.",
                    }),
                  ),
                  documents: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        bank_account_ownership_verification: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              files: Schema.Array(Schema.String).annotate({
                                description:
                                  "One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.",
                              }),
                              type: Schema.Literal("files").annotate({
                                description:
                                  "The format of the document. Currently supports `files` only.",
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
                          ).annotate({
                            description:
                              "One or more documents that support the Bank account ownership verification requirement. Must be a document associated with the account's primary active bank account that displays the last 4 digits of the account number, either a statement or a check.",
                          }),
                        ),
                        company_license: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              files: Schema.Array(Schema.String).annotate({
                                description:
                                  "One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.",
                              }),
                              type: Schema.Literal("files").annotate({
                                description:
                                  "The format of the document. Currently supports `files` only.",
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
                          ).annotate({
                            description:
                              "One or more documents that demonstrate proof of a company's license to operate.",
                          }),
                        ),
                        company_memorandum_of_association: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              files: Schema.Array(Schema.String).annotate({
                                description:
                                  "One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.",
                              }),
                              type: Schema.Literal("files").annotate({
                                description:
                                  "The format of the document. Currently supports `files` only.",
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
                          ).annotate({
                            description:
                              "One or more documents showing the company's Memorandum of Association.",
                          }),
                        ),
                        company_ministerial_decree: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              files: Schema.Array(Schema.String).annotate({
                                description:
                                  "One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.",
                              }),
                              type: Schema.Literal("files").annotate({
                                description:
                                  "The format of the document. Currently supports `files` only.",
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
                          ).annotate({
                            description:
                              "Certain countries only: One or more documents showing the ministerial decree legalizing the company's establishment.",
                          }),
                        ),
                        company_registration_verification: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              files: Schema.Array(Schema.String).annotate({
                                description:
                                  "One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.",
                              }),
                              type: Schema.Literal("files").annotate({
                                description:
                                  "The format of the document. Currently supports `files` only.",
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
                          ).annotate({
                            description:
                              "One or more documents that demonstrate proof of a company's registration with the appropriate local authorities.",
                          }),
                        ),
                        company_tax_id_verification: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              files: Schema.Array(Schema.String).annotate({
                                description:
                                  "One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.",
                              }),
                              type: Schema.Literal("files").annotate({
                                description:
                                  "The format of the document. Currently supports `files` only.",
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
                          ).annotate({
                            description:
                              "One or more documents that demonstrate proof of a company's tax ID.",
                          }),
                        ),
                        primary_verification: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              front_back: Schema.StructWithRest(
                                Schema.Struct({
                                  back: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        "A [file upload](https://docs.stripe.com/api/files/create) token representing the back of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.",
                                    }),
                                  ),
                                  front: Schema.String.annotate({
                                    description:
                                      "A [file upload](https://docs.stripe.com/api/files/create) token representing the front of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.",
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
                              ).annotate({
                                description:
                                  "The [file upload](https://docs.stripe.com/api/files/create) tokens for the front and back of the verification document.",
                              }),
                              type: Schema.Literal("front_back").annotate({
                                description:
                                  "The format of the verification document. Currently supports `front_back` only.",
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
                          ).annotate({
                            description: "A document verifying the business.",
                          }),
                        ),
                        proof_of_address: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              files: Schema.Array(Schema.String).annotate({
                                description:
                                  "One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.",
                              }),
                              type: Schema.Literal("files").annotate({
                                description:
                                  "The format of the document. Currently supports `files` only.",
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
                          ).annotate({
                            description:
                              "One or more documents that demonstrate proof of address.",
                          }),
                        ),
                        proof_of_registration: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              files: Schema.Array(Schema.String).annotate({
                                description:
                                  "One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.",
                              }),
                              signer: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    person: Schema.String.annotate({
                                      description:
                                        "Person signing the document.",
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
                                ).annotate({
                                  description:
                                    "Person that is signing the document.",
                                }),
                              ),
                              type: Schema.Literal("files").annotate({
                                description:
                                  "The format of the document. Currently supports `files` only.",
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
                          ).annotate({
                            description:
                              "One or more documents showing the company's proof of registration with the national business registry.",
                          }),
                        ),
                        proof_of_ultimate_beneficial_ownership:
                          Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                files: Schema.Array(Schema.String).annotate({
                                  description:
                                    "One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.",
                                }),
                                signer: Schema.optionalKey(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      person: Schema.String.annotate({
                                        description:
                                          "Person signing the document.",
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
                                  ).annotate({
                                    description:
                                      "Person that is signing the document.",
                                  }),
                                ),
                                type: Schema.Literal("files").annotate({
                                  description:
                                    "The format of the document. Currently supports `files` only.",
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
                            ).annotate({
                              description:
                                "One or more documents that demonstrate proof of ultimate beneficial ownership.",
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
                      description:
                        "Documents that may be submitted to satisfy various informational requests.",
                    }),
                  ),
                  estimated_worker_count: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        "Estimated maximum number of workers currently engaged by the business (including employees, contractors, and vendors).",
                    }).check(Schema.isInt()),
                  ),
                  id_numbers: Schema.optionalKey(
                    Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          registrar: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "The registrar of the ID number (Only valid for DE ID number types).",
                            }),
                          ),
                          type: Schema.Union([
                            Schema.Literal("ae_crn"),
                            Schema.Literal("ae_vat"),
                            Schema.Literal("ao_nif"),
                            Schema.Literal("ar_cuit"),
                            Schema.Literal("at_fn"),
                            Schema.Literal("at_stn"),
                            Schema.Literal("at_vat"),
                            Schema.Literal("au_abn"),
                            Schema.Literal("au_acn"),
                            Schema.Literal("au_in"),
                            Schema.Literal("az_tin"),
                            Schema.Literal("bd_etin"),
                            Schema.Literal("be_cbe"),
                            Schema.Literal("be_vat"),
                            Schema.Literal("bg_uic"),
                            Schema.Literal("bg_vat"),
                            Schema.Literal("br_cnpj"),
                            Schema.Literal("ca_cn"),
                            Schema.Literal("ca_crarr"),
                            Schema.Literal("ca_gst_hst"),
                            Schema.Literal("ca_neq"),
                            Schema.Literal("ca_rid"),
                            Schema.Literal("ch_chid"),
                            Schema.Literal("ch_uid"),
                            Schema.Literal("cr_cpj"),
                            Schema.Literal("cr_nite"),
                            Schema.Literal("cy_he"),
                            Schema.Literal("cy_tic"),
                            Schema.Literal("cy_vat"),
                            Schema.Literal("cz_ico"),
                            Schema.Literal("cz_vat"),
                            Schema.Literal("de_hrn"),
                            Schema.Literal("de_stn"),
                            Schema.Literal("de_vat"),
                            Schema.Literal("dk_cvr"),
                            Schema.Literal("dk_vat"),
                            Schema.Literal("do_rcn"),
                            Schema.Literal("ee_rk"),
                            Schema.Literal("ee_vat"),
                            Schema.Literal("es_cif"),
                            Schema.Literal("es_vat"),
                            Schema.Literal("fi_vat"),
                            Schema.Literal("fi_yt"),
                            Schema.Literal("fr_rna"),
                            Schema.Literal("fr_siren"),
                            Schema.Literal("fr_vat"),
                            Schema.Literal("gb_crn"),
                            Schema.Literal("gb_vat"),
                            Schema.Literal("gi_crn"),
                            Schema.Literal("gr_afm"),
                            Schema.Literal("gr_gemi"),
                            Schema.Literal("gr_vat"),
                            Schema.Literal("gt_nit"),
                            Schema.Literal("hk_br"),
                            Schema.Literal("hk_cr"),
                            Schema.Literal("hr_mbs"),
                            Schema.Literal("hr_oib"),
                            Schema.Literal("hr_vat"),
                            Schema.Literal("hu_cjs"),
                            Schema.Literal("hu_tin"),
                            Schema.Literal("hu_vat"),
                            Schema.Literal("ie_crn"),
                            Schema.Literal("ie_trn"),
                            Schema.Literal("ie_vat"),
                            Schema.Literal("it_rea"),
                            Schema.Literal("it_vat"),
                            Schema.Literal("jp_cn"),
                            Schema.Literal("kz_bin"),
                            Schema.Literal("li_uid"),
                            Schema.Literal("lt_ccrn"),
                            Schema.Literal("lt_vat"),
                            Schema.Literal("lu_nif"),
                            Schema.Literal("lu_rcs"),
                            Schema.Literal("lu_vat"),
                            Schema.Literal("lv_urn"),
                            Schema.Literal("lv_vat"),
                            Schema.Literal("mt_crn"),
                            Schema.Literal("mt_tin"),
                            Schema.Literal("mt_vat"),
                            Schema.Literal("mx_rfc"),
                            Schema.Literal("my_brn"),
                            Schema.Literal("my_coid"),
                            Schema.Literal("my_itn"),
                            Schema.Literal("my_sst"),
                            Schema.Literal("mz_nuit"),
                            Schema.Literal("nl_kvk"),
                            Schema.Literal("nl_rsin"),
                            Schema.Literal("nl_vat"),
                            Schema.Literal("no_orgnr"),
                            Schema.Literal("nz_bn"),
                            Schema.Literal("nz_ird"),
                            Schema.Literal("pe_ruc"),
                            Schema.Literal("pk_ntn"),
                            Schema.Literal("pl_nip"),
                            Schema.Literal("pl_regon"),
                            Schema.Literal("pl_vat"),
                            Schema.Literal("pt_vat"),
                            Schema.Literal("ro_cui"),
                            Schema.Literal("ro_orc"),
                            Schema.Literal("ro_vat"),
                            Schema.Literal("sa_crn"),
                            Schema.Literal("sa_tin"),
                            Schema.Literal("se_orgnr"),
                            Schema.Literal("se_vat"),
                            Schema.Literal("sg_uen"),
                            Schema.Literal("si_msp"),
                            Schema.Literal("si_tin"),
                            Schema.Literal("si_vat"),
                            Schema.Literal("sk_dic"),
                            Schema.Literal("sk_ico"),
                            Schema.Literal("sk_vat"),
                            Schema.Literal("th_crn"),
                            Schema.Literal("th_prn"),
                            Schema.Literal("th_tin"),
                            Schema.Literal("us_ein"),
                          ]).annotate({
                            description:
                              "Open Enum. The ID number type of a business entity.",
                          }),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ),
                    ).annotate({
                      description:
                        "The provided ID numbers of a business entity.",
                    }),
                  ),
                  monthly_estimated_revenue: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        amount: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              currency: Schema.String.annotate({
                                description:
                                  "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
                              }),
                              value: Schema.Number.annotate({
                                description:
                                  "An integer amount in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units).",
                              }).check(Schema.isInt()),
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
                            description:
                              "Estimated monthly revenue amount in minor currency units (for example, '123' for 1.23 USD).",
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
                      description:
                        "An estimate of the monthly revenue of the business. Only accepted for accounts in Brazil and India.",
                    }),
                  ),
                  phone: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The company's phone number (used for verification).",
                    }),
                  ),
                  registered_name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The business legal name.",
                    }),
                  ),
                  registration_date: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        day: Schema.Number.annotate({
                          description:
                            "The day of registration, between 1 and 31.",
                        }).check(Schema.isInt()),
                        month: Schema.Number.annotate({
                          description:
                            "The month of registration, between 1 and 12.",
                        }).check(Schema.isInt()),
                        year: Schema.Number.annotate({
                          description: "The four-digit year of registration.",
                        }).check(Schema.isInt()),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({
                      description:
                        "When the business was incorporated or registered.",
                    }),
                  ),
                  script_addresses: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        kana: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              city: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "City, district, suburb, town, or village.",
                                }),
                              ),
                              country: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
                                }),
                              ),
                              line1: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Address line 1 (e.g., street, PO Box, or company name).",
                                }),
                              ),
                              line2: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Address line 2 (e.g., apartment, suite, unit, or building).",
                                }),
                              ),
                              postal_code: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "ZIP or postal code.",
                                }),
                              ),
                              state: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "State, county, province, or region.",
                                }),
                              ),
                              town: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "Town or district.",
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
                          ).annotate({ description: "Kana Address." }),
                        ),
                        kanji: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              city: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "City, district, suburb, town, or village.",
                                }),
                              ),
                              country: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
                                }),
                              ),
                              line1: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Address line 1 (e.g., street, PO Box, or company name).",
                                }),
                              ),
                              line2: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Address line 2 (e.g., apartment, suite, unit, or building).",
                                }),
                              ),
                              postal_code: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "ZIP or postal code.",
                                }),
                              ),
                              state: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "State, county, province, or region.",
                                }),
                              ),
                              town: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "Town or district.",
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
                          ).annotate({ description: "Kanji Address." }),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({
                      description:
                        "The business registration address of the business entity in non latin script.",
                    }),
                  ),
                  script_names: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        kana: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              registered_name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Registered name of the business.",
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
                          ).annotate({ description: "Kana name." }),
                        ),
                        kanji: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              registered_name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Registered name of the business.",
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
                          ).annotate({ description: "Kanji name." }),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({
                      description:
                        "The business legal name in non latin script.",
                    }),
                  ),
                  structure: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("cooperative"),
                      Schema.Literal("free_zone_establishment"),
                      Schema.Literal("free_zone_llc"),
                      Schema.Literal("governmental_unit"),
                      Schema.Literal("government_instrumentality"),
                      Schema.Literal("incorporated_association"),
                      Schema.Literal("incorporated_non_profit"),
                      Schema.Literal("incorporated_partnership"),
                      Schema.Literal("limited_liability_partnership"),
                      Schema.Literal("llc"),
                      Schema.Literal("multi_member_llc"),
                      Schema.Literal("private_company"),
                      Schema.Literal("private_corporation"),
                      Schema.Literal("private_partnership"),
                      Schema.Literal("public_company"),
                      Schema.Literal("public_corporation"),
                      Schema.Literal("public_listed_corporation"),
                      Schema.Literal("public_partnership"),
                      Schema.Literal("registered_charity"),
                      Schema.Literal("single_member_llc"),
                      Schema.Literal("sole_establishment"),
                      Schema.Literal("sole_proprietorship"),
                      Schema.Literal("tax_exempt_government_instrumentality"),
                      Schema.Literal("trust"),
                      Schema.Literal("unincorporated_association"),
                      Schema.Literal("unincorporated_non_profit"),
                      Schema.Literal("unincorporated_partnership"),
                    ]).annotate({
                      description:
                        "The category identifying the legal structure of the business.",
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
                description: "Information about the company or business.",
              }),
            ),
            country: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The country in which the account holder resides, or in which the business is legally established. This should be an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code.",
              }),
            ),
            entity_type: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("company"),
                Schema.Literal("government_entity"),
                Schema.Literal("individual"),
                Schema.Literal("non_profit"),
              ]).annotate({
                description:
                  "The entity type represented by the Account. Ensure this field is accurate before adding configurations that rely on identity information, as it determines which identity fields apply and how the Account is validated.",
              }),
            ),
            individual: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  account: Schema.String.annotate({
                    description:
                      "The account ID which the individual belongs to.",
                  }),
                  additional_addresses: Schema.optionalKey(
                    Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          city: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "City, district, suburb, town, or village.",
                            }),
                          ),
                          country: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
                            }),
                          ),
                          line1: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "Address line 1 (e.g., street, PO Box, or company name).",
                            }),
                          ),
                          line2: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "Address line 2 (e.g., apartment, suite, unit, or building).",
                            }),
                          ),
                          postal_code: Schema.optionalKey(
                            Schema.String.annotate({
                              description: "ZIP or postal code.",
                            }),
                          ),
                          purpose: Schema.Literal("registered").annotate({
                            description: "Purpose of additional address.",
                          }),
                          state: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "State, county, province, or region.",
                            }),
                          ),
                          town: Schema.optionalKey(
                            Schema.String.annotate({
                              description: "Town or district.",
                            }),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ),
                    ).annotate({
                      description:
                        "Additional addresses associated with the individual.",
                    }),
                  ),
                  additional_names: Schema.optionalKey(
                    Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          full_name: Schema.optionalKey(
                            Schema.String.annotate({
                              description: "The individual's full name.",
                            }),
                          ),
                          given_name: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "The individual's first or given name.",
                            }),
                          ),
                          purpose: Schema.Union([
                            Schema.Literal("alias"),
                            Schema.Literal("maiden"),
                          ]).annotate({
                            description:
                              "The purpose or type of the additional name.",
                          }),
                          surname: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "The individual's last or family name.",
                            }),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ),
                    ).annotate({
                      description:
                        "Additional names (e.g. aliases) associated with the individual.",
                    }),
                  ),
                  additional_terms_of_service: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        account: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              date: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "The time when the Account's representative accepted the terms of service. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
                                  format: "date-time",
                                }),
                              ),
                              ip: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "The IP address from which the Account's representative accepted the terms of service.",
                                }),
                              ),
                              user_agent: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "The user agent of the browser from which the Account's representative accepted the terms of service.",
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
                            description: "Stripe terms of service agreement.",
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
                      description: "Terms of service acceptances.",
                    }),
                  ),
                  address: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        city: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "City, district, suburb, town, or village.",
                          }),
                        ),
                        country: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
                          }),
                        ),
                        line1: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Address line 1 (e.g., street, PO Box, or company name).",
                          }),
                        ),
                        line2: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Address line 2 (e.g., apartment, suite, unit, or building).",
                          }),
                        ),
                        postal_code: Schema.optionalKey(
                          Schema.String.annotate({
                            description: "ZIP or postal code.",
                          }),
                        ),
                        state: Schema.optionalKey(
                          Schema.String.annotate({
                            description: "State, county, province, or region.",
                          }),
                        ),
                        town: Schema.optionalKey(
                          Schema.String.annotate({
                            description: "Town or district.",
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
                      description: "The individual's residential address.",
                    }),
                  ),
                  created: Schema.String.annotate({
                    description:
                      "Time at which the object was created. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
                    format: "date-time",
                  }),
                  date_of_birth: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        day: Schema.Number.annotate({
                          description: "The day of birth, between 1 and 31.",
                        }).check(Schema.isInt()),
                        month: Schema.Number.annotate({
                          description: "The month of birth, between 1 and 12.",
                        }).check(Schema.isInt()),
                        year: Schema.Number.annotate({
                          description: "The four-digit year of birth.",
                        }).check(Schema.isInt()),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({
                      description: "The individual's date of birth.",
                    }),
                  ),
                  documents: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        company_authorization: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              files: Schema.Array(Schema.String).annotate({
                                description:
                                  "One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.",
                              }),
                              type: Schema.Literal("files").annotate({
                                description:
                                  "The format of the document. Currently supports `files` only.",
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
                          ).annotate({
                            description:
                              "One or more documents that demonstrate proof that this person is authorized to represent the company.",
                          }),
                        ),
                        passport: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              files: Schema.Array(Schema.String).annotate({
                                description:
                                  "One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.",
                              }),
                              type: Schema.Literal("files").annotate({
                                description:
                                  "The format of the document. Currently supports `files` only.",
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
                          ).annotate({
                            description:
                              "One or more documents showing the person's passport page with photo and personal data.",
                          }),
                        ),
                        primary_verification: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              front_back: Schema.StructWithRest(
                                Schema.Struct({
                                  back: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        "A [file upload](https://docs.stripe.com/api/files/create) token representing the back of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.",
                                    }),
                                  ),
                                  front: Schema.String.annotate({
                                    description:
                                      "A [file upload](https://docs.stripe.com/api/files/create) token representing the front of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.",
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
                              ).annotate({
                                description:
                                  "The [file upload](https://docs.stripe.com/api/files/create) tokens for the front and back of the verification document.",
                              }),
                              type: Schema.Literal("front_back").annotate({
                                description:
                                  "The format of the verification document. Currently supports `front_back` only.",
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
                          ).annotate({
                            description:
                              "An identifying document showing the person's name, either a passport or local ID card.",
                          }),
                        ),
                        secondary_verification: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              front_back: Schema.StructWithRest(
                                Schema.Struct({
                                  back: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        "A [file upload](https://docs.stripe.com/api/files/create) token representing the back of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.",
                                    }),
                                  ),
                                  front: Schema.String.annotate({
                                    description:
                                      "A [file upload](https://docs.stripe.com/api/files/create) token representing the front of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.",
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
                              ).annotate({
                                description:
                                  "The [file upload](https://docs.stripe.com/api/files/create) tokens for the front and back of the verification document.",
                              }),
                              type: Schema.Literal("front_back").annotate({
                                description:
                                  "The format of the verification document. Currently supports `front_back` only.",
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
                          ).annotate({
                            description:
                              "A document showing address, either a passport, local ID card, or utility bill from a well-known utility company.",
                          }),
                        ),
                        visa: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              files: Schema.Array(Schema.String).annotate({
                                description:
                                  "One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.",
                              }),
                              type: Schema.Literal("files").annotate({
                                description:
                                  "The format of the document. Currently supports `files` only.",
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
                          ).annotate({
                            description:
                              "One or more documents showing the person's visa required for living in the country where they are residing.",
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
                      description:
                        "Documents that may be submitted to satisfy various informational requests.",
                    }),
                  ),
                  email: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The individual's email address. You can only set this field when the Account is configured as a `merchant` or `recipient`. Use `contact_email` as the primary contact email for this Account.",
                    }),
                  ),
                  given_name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The individual's first name.",
                    }),
                  ),
                  id: Schema.String.annotate({
                    description: "Unique identifier for the object.",
                  }),
                  id_numbers: Schema.optionalKey(
                    Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          type: Schema.Union([
                            Schema.Literal("ae_eid"),
                            Schema.Literal("ao_nif"),
                            Schema.Literal("ar_cuil"),
                            Schema.Literal("ar_dni"),
                            Schema.Literal("at_stn"),
                            Schema.Literal("az_tin"),
                            Schema.Literal("bd_brc"),
                            Schema.Literal("bd_etin"),
                            Schema.Literal("bd_nid"),
                            Schema.Literal("be_nrn"),
                            Schema.Literal("bg_ucn"),
                            Schema.Literal("bn_nric"),
                            Schema.Literal("br_cpf"),
                            Schema.Literal("ca_sin"),
                            Schema.Literal("ch_oasi"),
                            Schema.Literal("cl_rut"),
                            Schema.Literal("cn_pp"),
                            Schema.Literal("co_nuip"),
                            Schema.Literal("cr_ci"),
                            Schema.Literal("cr_cpf"),
                            Schema.Literal("cr_dimex"),
                            Schema.Literal("cr_nite"),
                            Schema.Literal("cy_tic"),
                            Schema.Literal("cz_rc"),
                            Schema.Literal("de_stn"),
                            Schema.Literal("dk_cpr"),
                            Schema.Literal("do_cie"),
                            Schema.Literal("do_rcn"),
                            Schema.Literal("ec_ci"),
                            Schema.Literal("ee_ik"),
                            Schema.Literal("es_nif"),
                            Schema.Literal("fi_hetu"),
                            Schema.Literal("fr_nir"),
                            Schema.Literal("gb_nino"),
                            Schema.Literal("gr_afm"),
                            Schema.Literal("gt_nit"),
                            Schema.Literal("hk_id"),
                            Schema.Literal("hr_oib"),
                            Schema.Literal("hu_ad"),
                            Schema.Literal("id_nik"),
                            Schema.Literal("ie_ppsn"),
                            Schema.Literal("is_kt"),
                            Schema.Literal("it_cf"),
                            Schema.Literal("jp_inc"),
                            Schema.Literal("ke_pin"),
                            Schema.Literal("kz_iin"),
                            Schema.Literal("li_peid"),
                            Schema.Literal("lt_ak"),
                            Schema.Literal("lu_nif"),
                            Schema.Literal("lv_pk"),
                            Schema.Literal("mx_rfc"),
                            Schema.Literal("my_nric"),
                            Schema.Literal("mz_nuit"),
                            Schema.Literal("ng_nin"),
                            Schema.Literal("nl_bsn"),
                            Schema.Literal("no_nin"),
                            Schema.Literal("nz_ird"),
                            Schema.Literal("pe_dni"),
                            Schema.Literal("pk_cnic"),
                            Schema.Literal("pk_snic"),
                            Schema.Literal("pl_pesel"),
                            Schema.Literal("pt_nif"),
                            Schema.Literal("ro_cnp"),
                            Schema.Literal("rs_jmbg"),
                            Schema.Literal("sa_tin"),
                            Schema.Literal("se_pin"),
                            Schema.Literal("sg_fin"),
                            Schema.Literal("sg_nric"),
                            Schema.Literal("sk_dic"),
                            Schema.Literal("th_lc"),
                            Schema.Literal("th_pin"),
                            Schema.Literal("tr_tin"),
                            Schema.Literal("us_itin"),
                            Schema.Literal("us_itin_last_4"),
                            Schema.Literal("us_ssn"),
                            Schema.Literal("us_ssn_last_4"),
                            Schema.Literal("uy_dni"),
                            Schema.Literal("za_id"),
                          ]).annotate({
                            description: "The ID number type of an individual.",
                          }),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ),
                    ).annotate({
                      description:
                        "The identification numbers (e.g., SSN) associated with the individual.",
                    }),
                  ),
                  legal_gender: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("female"),
                      Schema.Literal("male"),
                    ]).annotate({
                      description:
                        'The individual\'s gender (International regulations require either "male" or "female").',
                    }),
                  ),
                  metadata: Schema.optionalKey(
                    Schema.Record(Schema.String, Schema.String).annotate({
                      description:
                        "Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
                    }),
                  ),
                  nationalities: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        "The countries where the individual is a national. Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
                    }),
                  ),
                  object: Schema.String.annotate({
                    description:
                      "String representing the object's type. Objects of the same type share the same value.",
                  }),
                  phone: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The individual's phone number.",
                    }),
                  ),
                  political_exposure: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("existing"),
                      Schema.Literal("none"),
                    ]).annotate({
                      description:
                        "Indicates if the individual or any of their representatives, family members, or other closely related persons, declares that they hold or have held an important public job or function, in any jurisdiction.",
                    }),
                  ),
                  relationship: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        authorizer: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "Whether the individual is an authorizer of the Account's identity.",
                          }),
                        ),
                        director: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "Whether the individual is a director of the Account's identity. Directors are typically members of the governing board of the company or are responsible for making sure that the company meets its regulatory obligations.",
                          }),
                        ),
                        executive: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "Whether the individual has significant responsibility to control, manage, or direct the organization.",
                          }),
                        ),
                        legal_guardian: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "Whether the individual is the legal guardian of the Account's representative.",
                          }),
                        ),
                        owner: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "Whether the individual is an owner of the Account's identity.",
                          }),
                        ),
                        percent_ownership: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The percentage of the Account's identity that the individual owns.",
                            format: "decimal",
                          }),
                        ),
                        representative: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "Whether the individual is authorized as the primary representative of the Account. This is the person nominated by the business to provide information about themselves, and general information about the account. There can only be one representative at any given time. At the time the account is created, this person should be set to the person responsible for opening the account.",
                          }),
                        ),
                        title: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The individual's title (e.g., CEO, Support Engineer).",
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
                      description:
                        "The relationship that this individual has with the Account's identity.",
                    }),
                  ),
                  script_addresses: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        kana: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              city: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "City, district, suburb, town, or village.",
                                }),
                              ),
                              country: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
                                }),
                              ),
                              line1: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Address line 1 (e.g., street, PO Box, or company name).",
                                }),
                              ),
                              line2: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Address line 2 (e.g., apartment, suite, unit, or building).",
                                }),
                              ),
                              postal_code: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "ZIP or postal code.",
                                }),
                              ),
                              state: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "State, county, province, or region.",
                                }),
                              ),
                              town: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "Town or district.",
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
                          ).annotate({ description: "Kana Address." }),
                        ),
                        kanji: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              city: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "City, district, suburb, town, or village.",
                                }),
                              ),
                              country: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
                                }),
                              ),
                              line1: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Address line 1 (e.g., street, PO Box, or company name).",
                                }),
                              ),
                              line2: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "Address line 2 (e.g., apartment, suite, unit, or building).",
                                }),
                              ),
                              postal_code: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "ZIP or postal code.",
                                }),
                              ),
                              state: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "State, county, province, or region.",
                                }),
                              ),
                              town: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "Town or district.",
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
                          ).annotate({ description: "Kanji Address." }),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({
                      description:
                        "The script addresses (e.g., non-Latin characters) associated with the individual.",
                    }),
                  ),
                  script_names: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        kana: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              given_name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "The person's first or given name.",
                                }),
                              ),
                              surname: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "The person's last or family name.",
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
                            description: "Persons name in kana script.",
                          }),
                        ),
                        kanji: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              given_name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "The person's first or given name.",
                                }),
                              ),
                              surname: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "The person's last or family name.",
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
                            description: "Persons name in kanji script.",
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
                      description:
                        "The script names (e.g. non-Latin characters) associated with the individual.",
                    }),
                  ),
                  surname: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The individual's last name.",
                    }),
                  ),
                  updated: Schema.String.annotate({
                    description: "Time at which the object was last updated.",
                    format: "date-time",
                  }),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({
                description:
                  "Information about the individual represented by the Account. This property is `null` unless `entity_type` is set to `individual`.",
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
          description:
            "Information about the company, individual, and business represented by the Account.",
        }),
      ),
      livemode: Schema.Boolean.annotate({
        description:
          "Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.",
      }),
      metadata: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description:
            "Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
        }),
      ),
      object: Schema.Literal("v2.core.account").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value of the object field.",
      }),
      rejection: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            platform_rejection: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  reason: Schema.Union([
                    Schema.Literal("credit"),
                    Schema.Literal("fraud"),
                    Schema.Literal("fraud_no_intent_to_fulfill"),
                    Schema.Literal("fraud_other"),
                    Schema.Literal("fraud_payment_method_casher"),
                    Schema.Literal("fraud_payment_method_tester"),
                    Schema.Literal("other"),
                    Schema.Literal("terms_of_service"),
                  ]).annotate({
                    description:
                      "The reason the platform rejected the Account.",
                  }),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({
                description:
                  "Details about the platform's rejection of the Account. Null if the platform hasn't rejected the Account.",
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
          description:
            "Information about the rejection of the Account. Null if the platform has not rejected the Account.",
        }),
      ),
      requirements: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            alternatives: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    options: Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          entries: Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                awaiting_action_from: Schema.Union([
                                  Schema.Literal("stripe"),
                                  Schema.Literal("user"),
                                ]).annotate({
                                  description:
                                    "Indicates whether the user or Stripe is currently responsible for taking action on the requirement. Value can be `user` or `stripe`.",
                                }),
                                description: Schema.String.annotate({
                                  description:
                                    "Machine-readable string describing the requirement.",
                                }),
                                errors: Schema.Array(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      code: Schema.Union([
                                        Schema.Literal(
                                          "invalid_address_city_state_postal_code",
                                        ),
                                        Schema.Literal(
                                          "invalid_address_cmra_address",
                                        ),
                                        Schema.Literal(
                                          "invalid_address_highway_contract_box",
                                        ),
                                        Schema.Literal(
                                          "invalid_address_private_mailbox",
                                        ),
                                        Schema.Literal(
                                          "invalid_address_registered_agent_address",
                                        ),
                                        Schema.Literal(
                                          "invalid_business_profile_name",
                                        ),
                                        Schema.Literal(
                                          "invalid_business_profile_name_denylisted",
                                        ),
                                        Schema.Literal(
                                          "invalid_company_name_denylisted",
                                        ),
                                        Schema.Literal(
                                          "invalid_dob_age_over_maximum",
                                        ),
                                        Schema.Literal(
                                          "invalid_dob_age_under_18",
                                        ),
                                        Schema.Literal(
                                          "invalid_dob_age_under_minimum",
                                        ),
                                        Schema.Literal(
                                          "invalid_product_description_length",
                                        ),
                                        Schema.Literal(
                                          "invalid_product_description_url_match",
                                        ),
                                        Schema.Literal(
                                          "invalid_representative_country",
                                        ),
                                        Schema.Literal(
                                          "invalid_statement_descriptor_business_mismatch",
                                        ),
                                        Schema.Literal(
                                          "invalid_statement_descriptor_denylisted",
                                        ),
                                        Schema.Literal(
                                          "invalid_statement_descriptor_length",
                                        ),
                                        Schema.Literal(
                                          "invalid_statement_descriptor_prefix_denylisted",
                                        ),
                                        Schema.Literal(
                                          "invalid_statement_descriptor_prefix_mismatch",
                                        ),
                                        Schema.Literal(
                                          "invalid_street_address",
                                        ),
                                        Schema.Literal("invalid_tax_id"),
                                        Schema.Literal("invalid_tax_id_format"),
                                        Schema.Literal(
                                          "invalid_tos_acceptance",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_denylisted",
                                        ),
                                        Schema.Literal("invalid_url_format"),
                                        Schema.Literal(
                                          "invalid_url_website_business_information_mismatch",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_website_empty",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_website_inaccessible",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_website_inaccessible_geoblocked",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_website_inaccessible_password_protected",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_website_incomplete",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_website_incomplete_cancellation_policy",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_website_incomplete_customer_service_details",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_website_incomplete_legal_restrictions",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_website_incomplete_refund_policy",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_website_incomplete_return_policy",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_website_incomplete_terms_and_conditions",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_website_incomplete_under_construction",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_website_other",
                                        ),
                                        Schema.Literal(
                                          "invalid_url_web_presence_detected",
                                        ),
                                        Schema.Literal("invalid_value_other"),
                                        Schema.Literal(
                                          "unresolvable_ip_address",
                                        ),
                                        Schema.Literal(
                                          "unresolvable_postal_code",
                                        ),
                                        Schema.Literal(
                                          "verification_directors_mismatch",
                                        ),
                                        Schema.Literal(
                                          "verification_document_address_mismatch",
                                        ),
                                        Schema.Literal(
                                          "verification_document_address_missing",
                                        ),
                                        Schema.Literal(
                                          "verification_document_corrupt",
                                        ),
                                        Schema.Literal(
                                          "verification_document_country_not_supported",
                                        ),
                                        Schema.Literal(
                                          "verification_document_directors_mismatch",
                                        ),
                                        Schema.Literal(
                                          "verification_document_dob_mismatch",
                                        ),
                                        Schema.Literal(
                                          "verification_document_duplicate_type",
                                        ),
                                        Schema.Literal(
                                          "verification_document_expired",
                                        ),
                                        Schema.Literal(
                                          "verification_document_failed_copy",
                                        ),
                                        Schema.Literal(
                                          "verification_document_failed_greyscale",
                                        ),
                                        Schema.Literal(
                                          "verification_document_failed_other",
                                        ),
                                        Schema.Literal(
                                          "verification_document_failed_test_mode",
                                        ),
                                        Schema.Literal(
                                          "verification_document_fraudulent",
                                        ),
                                        Schema.Literal(
                                          "verification_document_id_number_mismatch",
                                        ),
                                        Schema.Literal(
                                          "verification_document_id_number_missing",
                                        ),
                                        Schema.Literal(
                                          "verification_document_incomplete",
                                        ),
                                        Schema.Literal(
                                          "verification_document_invalid",
                                        ),
                                        Schema.Literal(
                                          "verification_document_issue_or_expiry_date_missing",
                                        ),
                                        Schema.Literal(
                                          "verification_document_manipulated",
                                        ),
                                        Schema.Literal(
                                          "verification_document_missing_back",
                                        ),
                                        Schema.Literal(
                                          "verification_document_missing_front",
                                        ),
                                        Schema.Literal(
                                          "verification_document_name_mismatch",
                                        ),
                                        Schema.Literal(
                                          "verification_document_name_missing",
                                        ),
                                        Schema.Literal(
                                          "verification_document_nationality_mismatch",
                                        ),
                                        Schema.Literal(
                                          "verification_document_not_readable",
                                        ),
                                        Schema.Literal(
                                          "verification_document_not_signed",
                                        ),
                                        Schema.Literal(
                                          "verification_document_not_uploaded",
                                        ),
                                        Schema.Literal(
                                          "verification_document_photo_mismatch",
                                        ),
                                        Schema.Literal(
                                          "verification_document_too_large",
                                        ),
                                        Schema.Literal(
                                          "verification_document_type_not_supported",
                                        ),
                                        Schema.Literal(
                                          "verification_extraneous_directors",
                                        ),
                                        Schema.Literal(
                                          "verification_failed_address_match",
                                        ),
                                        Schema.Literal(
                                          "verification_failed_business_iec_number",
                                        ),
                                        Schema.Literal(
                                          "verification_failed_document_match",
                                        ),
                                        Schema.Literal(
                                          "verification_failed_id_number_match",
                                        ),
                                        Schema.Literal(
                                          "verification_failed_keyed_identity",
                                        ),
                                        Schema.Literal(
                                          "verification_failed_keyed_match",
                                        ),
                                        Schema.Literal(
                                          "verification_failed_name_match",
                                        ),
                                        Schema.Literal(
                                          "verification_failed_other",
                                        ),
                                        Schema.Literal(
                                          "verification_failed_representative_authority",
                                        ),
                                        Schema.Literal(
                                          "verification_failed_residential_address",
                                        ),
                                        Schema.Literal(
                                          "verification_failed_tax_id_match",
                                        ),
                                        Schema.Literal(
                                          "verification_failed_tax_id_not_issued",
                                        ),
                                        Schema.Literal(
                                          "verification_missing_directors",
                                        ),
                                        Schema.Literal(
                                          "verification_missing_executives",
                                        ),
                                        Schema.Literal(
                                          "verification_missing_owners",
                                        ),
                                        Schema.Literal(
                                          "verification_requires_additional_memorandum_of_associations",
                                        ),
                                        Schema.Literal(
                                          "verification_requires_additional_proof_of_registration",
                                        ),
                                        Schema.Literal(
                                          "verification_selfie_document_missing_photo",
                                        ),
                                        Schema.Literal(
                                          "verification_selfie_face_mismatch",
                                        ),
                                        Schema.Literal(
                                          "verification_selfie_manipulated",
                                        ),
                                        Schema.Literal(
                                          "verification_selfie_unverified_other",
                                        ),
                                        Schema.Literal(
                                          "verification_supportability",
                                        ),
                                        Schema.Literal(
                                          "verification_token_stale",
                                        ),
                                      ]).annotate({
                                        description:
                                          "Machine-readable code describing the error.",
                                      }),
                                      description: Schema.String.annotate({
                                        description:
                                          "Human-readable description of the error.",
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
                                  ),
                                ).annotate({
                                  description:
                                    "Descriptions of why the requirement must be collected, or why the collected information isn't satisfactory to Stripe.",
                                }),
                                reference: Schema.optionalKey(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      inquiry: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description:
                                            "If `inquiry` is the type, the inquiry token.",
                                        }),
                                      ),
                                      resource: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description:
                                            "If the type is an API resource, such as `person` or `payment_method`, the ID of that resource.",
                                        }),
                                      ),
                                      type: Schema.Union([
                                        Schema.Literal("inquiry"),
                                        Schema.Literal("payment_method"),
                                        Schema.Literal("person"),
                                      ]).annotate({
                                        description:
                                          'The type of the reference. If the type is "inquiry", the inquiry token can be found in the "inquiry" field.\nOtherwise the type is an API resource, the token for which can be found in the "resource" field.',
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
                                  ).annotate({
                                    description:
                                      "A reference to the location of the requirement.",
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
                            ),
                          ).annotate({
                            description:
                              "The requirements that must all be provided to satisfy this option.",
                          }),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ),
                    ).annotate({
                      description:
                        "The alternative sets of requirements that can be provided. Providing every entry in any one of these options resolves all of the requirements in `original_entries`.",
                    }),
                    original_entries: Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          description: Schema.String.annotate({
                            description:
                              "Machine-readable string describing the requirement.",
                          }),
                          reference: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                inquiry: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      "If `inquiry` is the type, the inquiry token.",
                                  }),
                                ),
                                resource: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      "If the type is an API resource, such as `person` or `payment_method`, the ID of that resource.",
                                  }),
                                ),
                                type: Schema.Union([
                                  Schema.Literal("inquiry"),
                                  Schema.Literal("payment_method"),
                                  Schema.Literal("person"),
                                ]).annotate({
                                  description:
                                    'The type of the reference. If the type is "inquiry", the inquiry token can be found in the "inquiry" field.\nOtherwise the type is an API resource, the token for which can be found in the "resource" field.',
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
                            ).annotate({
                              description:
                                "A reference to the location of the requirement.",
                            }),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ),
                    ).annotate({
                      description:
                        "The requirements that can be satisfied either directly, or by providing every entry in any one of `options`.",
                    }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ),
              ).annotate({
                description:
                  "A list of alternative sets of requirements that can be provided in lieu of requirements in `entries`.",
              }),
            ),
            entries: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    awaiting_action_from: Schema.Union([
                      Schema.Literal("stripe"),
                      Schema.Literal("user"),
                    ]).annotate({
                      description:
                        "Indicates whether the user or Stripe is currently responsible for taking action on the requirement. Value can be `user` or `stripe`.",
                    }),
                    description: Schema.String.annotate({
                      description:
                        "Machine-readable string describing the requirement.",
                    }),
                    errors: Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          code: Schema.Union([
                            Schema.Literal(
                              "invalid_address_city_state_postal_code",
                            ),
                            Schema.Literal("invalid_address_cmra_address"),
                            Schema.Literal(
                              "invalid_address_highway_contract_box",
                            ),
                            Schema.Literal("invalid_address_private_mailbox"),
                            Schema.Literal(
                              "invalid_address_registered_agent_address",
                            ),
                            Schema.Literal("invalid_business_profile_name"),
                            Schema.Literal(
                              "invalid_business_profile_name_denylisted",
                            ),
                            Schema.Literal("invalid_company_name_denylisted"),
                            Schema.Literal("invalid_dob_age_over_maximum"),
                            Schema.Literal("invalid_dob_age_under_18"),
                            Schema.Literal("invalid_dob_age_under_minimum"),
                            Schema.Literal(
                              "invalid_product_description_length",
                            ),
                            Schema.Literal(
                              "invalid_product_description_url_match",
                            ),
                            Schema.Literal("invalid_representative_country"),
                            Schema.Literal(
                              "invalid_statement_descriptor_business_mismatch",
                            ),
                            Schema.Literal(
                              "invalid_statement_descriptor_denylisted",
                            ),
                            Schema.Literal(
                              "invalid_statement_descriptor_length",
                            ),
                            Schema.Literal(
                              "invalid_statement_descriptor_prefix_denylisted",
                            ),
                            Schema.Literal(
                              "invalid_statement_descriptor_prefix_mismatch",
                            ),
                            Schema.Literal("invalid_street_address"),
                            Schema.Literal("invalid_tax_id"),
                            Schema.Literal("invalid_tax_id_format"),
                            Schema.Literal("invalid_tos_acceptance"),
                            Schema.Literal("invalid_url_denylisted"),
                            Schema.Literal("invalid_url_format"),
                            Schema.Literal(
                              "invalid_url_website_business_information_mismatch",
                            ),
                            Schema.Literal("invalid_url_website_empty"),
                            Schema.Literal("invalid_url_website_inaccessible"),
                            Schema.Literal(
                              "invalid_url_website_inaccessible_geoblocked",
                            ),
                            Schema.Literal(
                              "invalid_url_website_inaccessible_password_protected",
                            ),
                            Schema.Literal("invalid_url_website_incomplete"),
                            Schema.Literal(
                              "invalid_url_website_incomplete_cancellation_policy",
                            ),
                            Schema.Literal(
                              "invalid_url_website_incomplete_customer_service_details",
                            ),
                            Schema.Literal(
                              "invalid_url_website_incomplete_legal_restrictions",
                            ),
                            Schema.Literal(
                              "invalid_url_website_incomplete_refund_policy",
                            ),
                            Schema.Literal(
                              "invalid_url_website_incomplete_return_policy",
                            ),
                            Schema.Literal(
                              "invalid_url_website_incomplete_terms_and_conditions",
                            ),
                            Schema.Literal(
                              "invalid_url_website_incomplete_under_construction",
                            ),
                            Schema.Literal("invalid_url_website_other"),
                            Schema.Literal("invalid_url_web_presence_detected"),
                            Schema.Literal("invalid_value_other"),
                            Schema.Literal("unresolvable_ip_address"),
                            Schema.Literal("unresolvable_postal_code"),
                            Schema.Literal("verification_directors_mismatch"),
                            Schema.Literal(
                              "verification_document_address_mismatch",
                            ),
                            Schema.Literal(
                              "verification_document_address_missing",
                            ),
                            Schema.Literal("verification_document_corrupt"),
                            Schema.Literal(
                              "verification_document_country_not_supported",
                            ),
                            Schema.Literal(
                              "verification_document_directors_mismatch",
                            ),
                            Schema.Literal(
                              "verification_document_dob_mismatch",
                            ),
                            Schema.Literal(
                              "verification_document_duplicate_type",
                            ),
                            Schema.Literal("verification_document_expired"),
                            Schema.Literal("verification_document_failed_copy"),
                            Schema.Literal(
                              "verification_document_failed_greyscale",
                            ),
                            Schema.Literal(
                              "verification_document_failed_other",
                            ),
                            Schema.Literal(
                              "verification_document_failed_test_mode",
                            ),
                            Schema.Literal("verification_document_fraudulent"),
                            Schema.Literal(
                              "verification_document_id_number_mismatch",
                            ),
                            Schema.Literal(
                              "verification_document_id_number_missing",
                            ),
                            Schema.Literal("verification_document_incomplete"),
                            Schema.Literal("verification_document_invalid"),
                            Schema.Literal(
                              "verification_document_issue_or_expiry_date_missing",
                            ),
                            Schema.Literal("verification_document_manipulated"),
                            Schema.Literal(
                              "verification_document_missing_back",
                            ),
                            Schema.Literal(
                              "verification_document_missing_front",
                            ),
                            Schema.Literal(
                              "verification_document_name_mismatch",
                            ),
                            Schema.Literal(
                              "verification_document_name_missing",
                            ),
                            Schema.Literal(
                              "verification_document_nationality_mismatch",
                            ),
                            Schema.Literal(
                              "verification_document_not_readable",
                            ),
                            Schema.Literal("verification_document_not_signed"),
                            Schema.Literal(
                              "verification_document_not_uploaded",
                            ),
                            Schema.Literal(
                              "verification_document_photo_mismatch",
                            ),
                            Schema.Literal("verification_document_too_large"),
                            Schema.Literal(
                              "verification_document_type_not_supported",
                            ),
                            Schema.Literal("verification_extraneous_directors"),
                            Schema.Literal("verification_failed_address_match"),
                            Schema.Literal(
                              "verification_failed_business_iec_number",
                            ),
                            Schema.Literal(
                              "verification_failed_document_match",
                            ),
                            Schema.Literal(
                              "verification_failed_id_number_match",
                            ),
                            Schema.Literal(
                              "verification_failed_keyed_identity",
                            ),
                            Schema.Literal("verification_failed_keyed_match"),
                            Schema.Literal("verification_failed_name_match"),
                            Schema.Literal("verification_failed_other"),
                            Schema.Literal(
                              "verification_failed_representative_authority",
                            ),
                            Schema.Literal(
                              "verification_failed_residential_address",
                            ),
                            Schema.Literal("verification_failed_tax_id_match"),
                            Schema.Literal(
                              "verification_failed_tax_id_not_issued",
                            ),
                            Schema.Literal("verification_missing_directors"),
                            Schema.Literal("verification_missing_executives"),
                            Schema.Literal("verification_missing_owners"),
                            Schema.Literal(
                              "verification_requires_additional_memorandum_of_associations",
                            ),
                            Schema.Literal(
                              "verification_requires_additional_proof_of_registration",
                            ),
                            Schema.Literal(
                              "verification_selfie_document_missing_photo",
                            ),
                            Schema.Literal("verification_selfie_face_mismatch"),
                            Schema.Literal("verification_selfie_manipulated"),
                            Schema.Literal(
                              "verification_selfie_unverified_other",
                            ),
                            Schema.Literal("verification_supportability"),
                            Schema.Literal("verification_token_stale"),
                          ]).annotate({
                            description:
                              "Machine-readable code describing the error.",
                          }),
                          description: Schema.String.annotate({
                            description:
                              "Human-readable description of the error.",
                          }),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ),
                    ).annotate({
                      description:
                        "Descriptions of why the requirement must be collected, or why the collected information isn't satisfactory to Stripe.",
                    }),
                    impact: Schema.StructWithRest(
                      Schema.Struct({
                        restricts_capabilities: Schema.optionalKey(
                          Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                capability: Schema.Union([
                                  Schema.Literal("ach_debit_payments"),
                                  Schema.Literal("acss_debit_payments"),
                                  Schema.Literal("affirm_payments"),
                                  Schema.Literal("afterpay_clearpay_payments"),
                                  Schema.Literal("alma_payments"),
                                  Schema.Literal("amazon_pay_payments"),
                                  Schema.Literal("automatic_indirect_tax"),
                                  Schema.Literal("au_becs_debit_payments"),
                                  Schema.Literal("bacs_debit_payments"),
                                  Schema.Literal("bancontact_payments"),
                                  Schema.Literal("bank_accounts.ach"),
                                  Schema.Literal("bank_accounts.fedwire"),
                                  Schema.Literal("bank_accounts.fps"),
                                  Schema.Literal("bank_accounts.local"),
                                  Schema.Literal("bank_accounts.rtp"),
                                  Schema.Literal("bank_accounts.sepa"),
                                  Schema.Literal("bank_accounts.sepa_instant"),
                                  Schema.Literal("bank_accounts.swift"),
                                  Schema.Literal("bank_accounts.wire"),
                                  Schema.Literal("billie_payments"),
                                  Schema.Literal("blik_payments"),
                                  Schema.Literal("blik_recurring_payments"),
                                  Schema.Literal("boleto_payments"),
                                  Schema.Literal("cards"),
                                  Schema.Literal("card_payments"),
                                  Schema.Literal("cartes_bancaires_payments"),
                                  Schema.Literal("cashapp_payments"),
                                  Schema.Literal("eps_payments"),
                                  Schema.Literal("fpx_payments"),
                                  Schema.Literal("gb_bank_transfer_payments"),
                                  Schema.Literal("grabpay_payments"),
                                  Schema.Literal("ideal_payments"),
                                  Schema.Literal("jcb_payments"),
                                  Schema.Literal("jp_bank_transfer_payments"),
                                  Schema.Literal("kakao_pay_payments"),
                                  Schema.Literal("klarna_payments"),
                                  Schema.Literal("konbini_payments"),
                                  Schema.Literal("kr_card_payments"),
                                  Schema.Literal("link_payments"),
                                  Schema.Literal("mb_way_payments"),
                                  Schema.Literal("mobilepay_payments"),
                                  Schema.Literal("multibanco_payments"),
                                  Schema.Literal("mx_bank_transfer_payments"),
                                  Schema.Literal("naver_pay_payments"),
                                  Schema.Literal(
                                    "nz_bank_account_becs_debit_payments",
                                  ),
                                  Schema.Literal("oxxo_payments"),
                                  Schema.Literal("p24_payments"),
                                  Schema.Literal("payco_payments"),
                                  Schema.Literal("paynow_payments"),
                                  Schema.Literal("paypay_payments"),
                                  Schema.Literal("pay_by_bank_payments"),
                                  Schema.Literal("pix_payments"),
                                  Schema.Literal("promptpay_payments"),
                                  Schema.Literal("revolut_pay_payments"),
                                  Schema.Literal("samsung_pay_payments"),
                                  Schema.Literal("satispay_payments"),
                                  Schema.Literal("sepa_bank_transfer_payments"),
                                  Schema.Literal("sepa_debit_payments"),
                                  Schema.Literal("stripe_balance.payouts"),
                                  Schema.Literal(
                                    "stripe_balance.stripe_transfers",
                                  ),
                                  Schema.Literal("swish_payments"),
                                  Schema.Literal("twint_payments"),
                                  Schema.Literal("us_bank_transfer_payments"),
                                  Schema.Literal("wero_payments"),
                                  Schema.Literal("zip_payments"),
                                ]).annotate({
                                  description:
                                    "The name of the Capability which will be restricted.",
                                }),
                                configuration: Schema.Union([
                                  Schema.Literal("customer"),
                                  Schema.Literal("merchant"),
                                  Schema.Literal("recipient"),
                                ]).annotate({
                                  description:
                                    "The configuration which specifies the Capability which will be restricted.",
                                }),
                                deadline: Schema.StructWithRest(
                                  Schema.Struct({
                                    status: Schema.Union([
                                      Schema.Literal("currently_due"),
                                      Schema.Literal("eventually_due"),
                                      Schema.Literal("past_due"),
                                    ]).annotate({
                                      description:
                                        "The current status of the requirement's impact.",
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
                                ).annotate({
                                  description:
                                    "Details about when in the account lifecycle the requirement must be collected by the avoid the Capability restriction.",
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
                            ),
                          ).annotate({
                            description:
                              "The Capabilities that will be restricted if the requirement is not collected and satisfactory to Stripe.",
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
                      description:
                        "A hash describing the impact of not collecting the requirement, or Stripe not being able to verify the collected information.",
                    }),
                    minimum_deadline: Schema.StructWithRest(
                      Schema.Struct({
                        status: Schema.Union([
                          Schema.Literal("currently_due"),
                          Schema.Literal("eventually_due"),
                          Schema.Literal("past_due"),
                        ]).annotate({
                          description:
                            "The current status of the requirement's impact.",
                        }),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({
                      description:
                        "The soonest point when the account will be impacted by not providing the requirement.",
                    }),
                    reference: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          inquiry: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "If `inquiry` is the type, the inquiry token.",
                            }),
                          ),
                          resource: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "If the type is an API resource, such as `person` or `payment_method`, the ID of that resource.",
                            }),
                          ),
                          type: Schema.Union([
                            Schema.Literal("inquiry"),
                            Schema.Literal("payment_method"),
                            Schema.Literal("person"),
                          ]).annotate({
                            description:
                              'The type of the reference. If the type is "inquiry", the inquiry token can be found in the "inquiry" field.\nOtherwise the type is an API resource, the token for which can be found in the "resource" field.',
                          }),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({
                        description:
                          "A reference to the location of the requirement.",
                      }),
                    ),
                    requested_reasons: Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          code: Schema.Union([
                            Schema.Literal("routine_onboarding"),
                            Schema.Literal("routine_verification"),
                          ]).annotate({
                            description:
                              "Machine-readable description of Stripe's reason for collecting the requirement.",
                          }),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ),
                    ).annotate({
                      description:
                        "A list of reasons why Stripe is collecting the requirement.",
                    }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ),
              ).annotate({
                description: "A list of requirements for the Account.",
              }),
            ),
            summary: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  minimum_deadline: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        status: Schema.Union([
                          Schema.Literal("currently_due"),
                          Schema.Literal("eventually_due"),
                          Schema.Literal("past_due"),
                        ]).annotate({
                          description:
                            "The current strictest status of all requirements on the Account.",
                        }),
                        time: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The soonest RFC3339 date & time UTC value a requirement can impact the Account.",
                            format: "date-time",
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
                      description:
                        "The soonest deadline across the Account's requirements: `status` is the strictest current status of all requirements, and `time` is the soonest time a requirement can impact the Account.",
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
                description:
                  "An object containing an overview of requirements for the Account.",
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
          description:
            "Information about the active requirements for the Account, including what information needs to be collected, and by when.",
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
    identifier: "Stripev2.core.account",
    title: "Account",
    description:
      "An Account v2 object represents a company, individual, or other entity that your Stripe integration interacts with. It contains both identifying information and properties that control its behavior and functionality. An Account can have one or more configurations that enable sets of related features, such as allowing it to act as a merchant or customer.\nThe Accounts v2 API is broadly available to Connect platforms, and to other users in preview. The Accounts v2 API also supports the Global Payouts preview feature.",
  }),
);
export type Stripev2_core_account = typeof Stripev2_core_account.Type;
export const Stripev2_core_account_person_token =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        created: Schema.String.annotate({
          description:
            "Time at which the token was created. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
          format: "date-time",
        }),
        expires_at: Schema.String.annotate({
          description: "Time at which the token will expire.",
          format: "date-time",
        }),
        id: Schema.String.annotate({
          description: "Unique identifier for the token.",
        }),
        livemode: Schema.Boolean.annotate({
          description:
            "Has the value `true` if the token exists in live mode or the value `false` if the object exists in test mode.",
        }),
        object: Schema.Literal("v2.core.account_person_token").annotate({
          description:
            "String representing the object's type. Objects of the same type share the same value of the object field.",
        }),
        used: Schema.Boolean.annotate({
          description:
            "Determines if the token has already been used (tokens can only be used once).",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.core.account_person_token",
      title: "Person Token",
      description:
        "Person Tokens are single-use tokens which tokenize person information, and are used for creating or updating a Person.\nIn live mode, you must create person tokens using a live publishable key.\nIn a sandbox, you can create person tokens with secret or publishable keys.",
    }),
  );
export type Stripev2_core_account_person_token =
  typeof Stripev2_core_account_person_token.Type;
export const Stripev2_core_account_person = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        account: Schema.String.annotate({
          description: "The account ID which the individual belongs to.",
        }),
        additional_addresses: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                city: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "City, district, suburb, town, or village.",
                  }),
                ),
                country: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
                  }),
                ),
                line1: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Address line 1 (e.g., street, PO Box, or company name).",
                  }),
                ),
                line2: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Address line 2 (e.g., apartment, suite, unit, or building).",
                  }),
                ),
                postal_code: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "ZIP or postal code.",
                  }),
                ),
                purpose: Schema.Literal("registered").annotate({
                  description: "Purpose of additional address.",
                }),
                state: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "State, county, province, or region.",
                  }),
                ),
                town: Schema.optionalKey(
                  Schema.String.annotate({ description: "Town or district." }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description: "Additional addresses associated with the person.",
          }),
        ),
        additional_names: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                full_name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "The individual's full name.",
                  }),
                ),
                given_name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "The individual's first or given name.",
                  }),
                ),
                purpose: Schema.Union([
                  Schema.Literal("alias"),
                  Schema.Literal("maiden"),
                ]).annotate({
                  description: "The purpose or type of the additional name.",
                }),
                surname: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "The individual's last or family name.",
                  }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Additional names (e.g. aliases) associated with the person.",
          }),
        ),
        additional_terms_of_service: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              account: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    date: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "The time when the Account's representative accepted the terms of service. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
                        format: "date-time",
                      }),
                    ),
                    ip: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "The IP address from which the Account's representative accepted the terms of service.",
                      }),
                    ),
                    user_agent: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "The user agent of the browser from which the Account's representative accepted the terms of service.",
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
                  description: "Stripe terms of service agreement.",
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
            description:
              "Attestations of accepted terms of service agreements.",
          }),
        ),
        address: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              city: Schema.optionalKey(
                Schema.String.annotate({
                  description: "City, district, suburb, town, or village.",
                }),
              ),
              country: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
                }),
              ),
              line1: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Address line 1 (e.g., street, PO Box, or company name).",
                }),
              ),
              line2: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Address line 2 (e.g., apartment, suite, unit, or building).",
                }),
              ),
              postal_code: Schema.optionalKey(
                Schema.String.annotate({ description: "ZIP or postal code." }),
              ),
              state: Schema.optionalKey(
                Schema.String.annotate({
                  description: "State, county, province, or region.",
                }),
              ),
              town: Schema.optionalKey(
                Schema.String.annotate({ description: "Town or district." }),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ description: "The person's residential address." }),
        ),
        created: Schema.String.annotate({
          description:
            "Time at which the object was created. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
          format: "date-time",
        }),
        date_of_birth: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              day: Schema.Number.annotate({
                description: "The day of birth, between 1 and 31.",
              }).check(Schema.isInt()),
              month: Schema.Number.annotate({
                description: "The month of birth, between 1 and 12.",
              }).check(Schema.isInt()),
              year: Schema.Number.annotate({
                description: "The four-digit year of birth.",
              }).check(Schema.isInt()),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ description: "The person's date of birth." }),
        ),
        documents: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              company_authorization: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    files: Schema.Array(Schema.String).annotate({
                      description:
                        "One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.",
                    }),
                    type: Schema.Literal("files").annotate({
                      description:
                        "The format of the document. Currently supports `files` only.",
                    }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({
                  description:
                    "One or more documents that demonstrate proof that this person is authorized to represent the company.",
                }),
              ),
              passport: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    files: Schema.Array(Schema.String).annotate({
                      description:
                        "One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.",
                    }),
                    type: Schema.Literal("files").annotate({
                      description:
                        "The format of the document. Currently supports `files` only.",
                    }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({
                  description:
                    "One or more documents showing the person's passport page with photo and personal data.",
                }),
              ),
              primary_verification: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    front_back: Schema.StructWithRest(
                      Schema.Struct({
                        back: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "A [file upload](https://docs.stripe.com/api/files/create) token representing the back of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.",
                          }),
                        ),
                        front: Schema.String.annotate({
                          description:
                            "A [file upload](https://docs.stripe.com/api/files/create) token representing the front of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.",
                        }),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({
                      description:
                        "The [file upload](https://docs.stripe.com/api/files/create) tokens for the front and back of the verification document.",
                    }),
                    type: Schema.Literal("front_back").annotate({
                      description:
                        "The format of the verification document. Currently supports `front_back` only.",
                    }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({
                  description:
                    "An identifying document showing the person's name, either a passport or local ID card.",
                }),
              ),
              secondary_verification: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    front_back: Schema.StructWithRest(
                      Schema.Struct({
                        back: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "A [file upload](https://docs.stripe.com/api/files/create) token representing the back of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.",
                          }),
                        ),
                        front: Schema.String.annotate({
                          description:
                            "A [file upload](https://docs.stripe.com/api/files/create) token representing the front of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.",
                        }),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({
                      description:
                        "The [file upload](https://docs.stripe.com/api/files/create) tokens for the front and back of the verification document.",
                    }),
                    type: Schema.Literal("front_back").annotate({
                      description:
                        "The format of the verification document. Currently supports `front_back` only.",
                    }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({
                  description:
                    "A document showing address, either a passport, local ID card, or utility bill from a well-known utility company.",
                }),
              ),
              visa: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    files: Schema.Array(Schema.String).annotate({
                      description:
                        "One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.",
                    }),
                    type: Schema.Literal("files").annotate({
                      description:
                        "The format of the document. Currently supports `files` only.",
                    }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({
                  description:
                    "One or more documents showing the person's visa required for living in the country where they are residing.",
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
            description:
              "Documents that may be submitted to satisfy various informational requests.",
          }),
        ),
        email: Schema.optionalKey(
          Schema.String.annotate({
            description: "The person's email address.",
          }),
        ),
        given_name: Schema.optionalKey(
          Schema.String.annotate({ description: "The person's first name." }),
        ),
        id: Schema.String.annotate({
          description: "Unique identifier for the Person.",
        }),
        id_numbers: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                type: Schema.Union([
                  Schema.Literal("ae_eid"),
                  Schema.Literal("ao_nif"),
                  Schema.Literal("ar_cuil"),
                  Schema.Literal("ar_dni"),
                  Schema.Literal("at_stn"),
                  Schema.Literal("az_tin"),
                  Schema.Literal("bd_brc"),
                  Schema.Literal("bd_etin"),
                  Schema.Literal("bd_nid"),
                  Schema.Literal("be_nrn"),
                  Schema.Literal("bg_ucn"),
                  Schema.Literal("bn_nric"),
                  Schema.Literal("br_cpf"),
                  Schema.Literal("ca_sin"),
                  Schema.Literal("ch_oasi"),
                  Schema.Literal("cl_rut"),
                  Schema.Literal("cn_pp"),
                  Schema.Literal("co_nuip"),
                  Schema.Literal("cr_ci"),
                  Schema.Literal("cr_cpf"),
                  Schema.Literal("cr_dimex"),
                  Schema.Literal("cr_nite"),
                  Schema.Literal("cy_tic"),
                  Schema.Literal("cz_rc"),
                  Schema.Literal("de_stn"),
                  Schema.Literal("dk_cpr"),
                  Schema.Literal("do_cie"),
                  Schema.Literal("do_rcn"),
                  Schema.Literal("ec_ci"),
                  Schema.Literal("ee_ik"),
                  Schema.Literal("es_nif"),
                  Schema.Literal("fi_hetu"),
                  Schema.Literal("fr_nir"),
                  Schema.Literal("gb_nino"),
                  Schema.Literal("gr_afm"),
                  Schema.Literal("gt_nit"),
                  Schema.Literal("hk_id"),
                  Schema.Literal("hr_oib"),
                  Schema.Literal("hu_ad"),
                  Schema.Literal("id_nik"),
                  Schema.Literal("ie_ppsn"),
                  Schema.Literal("is_kt"),
                  Schema.Literal("it_cf"),
                  Schema.Literal("jp_inc"),
                  Schema.Literal("ke_pin"),
                  Schema.Literal("kz_iin"),
                  Schema.Literal("li_peid"),
                  Schema.Literal("lt_ak"),
                  Schema.Literal("lu_nif"),
                  Schema.Literal("lv_pk"),
                  Schema.Literal("mx_rfc"),
                  Schema.Literal("my_nric"),
                  Schema.Literal("mz_nuit"),
                  Schema.Literal("ng_nin"),
                  Schema.Literal("nl_bsn"),
                  Schema.Literal("no_nin"),
                  Schema.Literal("nz_ird"),
                  Schema.Literal("pe_dni"),
                  Schema.Literal("pk_cnic"),
                  Schema.Literal("pk_snic"),
                  Schema.Literal("pl_pesel"),
                  Schema.Literal("pt_nif"),
                  Schema.Literal("ro_cnp"),
                  Schema.Literal("rs_jmbg"),
                  Schema.Literal("sa_tin"),
                  Schema.Literal("se_pin"),
                  Schema.Literal("sg_fin"),
                  Schema.Literal("sg_nric"),
                  Schema.Literal("sk_dic"),
                  Schema.Literal("th_lc"),
                  Schema.Literal("th_pin"),
                  Schema.Literal("tr_tin"),
                  Schema.Literal("us_itin"),
                  Schema.Literal("us_itin_last_4"),
                  Schema.Literal("us_ssn"),
                  Schema.Literal("us_ssn_last_4"),
                  Schema.Literal("uy_dni"),
                  Schema.Literal("za_id"),
                ]).annotate({
                  description: "The ID number type of an individual.",
                }),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "The identification numbers (e.g., SSN) associated with the person.",
          }),
        ),
        legal_gender: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("female"),
            Schema.Literal("male"),
          ]).annotate({
            description:
              'The person\'s gender (International regulations require either "male" or "female").',
          }),
        ),
        livemode: Schema.Boolean.annotate({
          description:
            "Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.",
        }),
        metadata: Schema.optionalKey(
          Schema.Record(Schema.String, Schema.String).annotate({
            description:
              "Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
          }),
        ),
        nationalities: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              "The countries where the person is a national. Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
          }),
        ),
        object: Schema.Literal("v2.core.account_person").annotate({
          description:
            "String representing the object's type. Objects of the same type share the same value of the object field.",
        }),
        phone: Schema.optionalKey(
          Schema.String.annotate({ description: "The person's phone number." }),
        ),
        political_exposure: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("existing"),
            Schema.Literal("none"),
          ]).annotate({ description: "The person's political exposure." }),
        ),
        relationship: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              authorizer: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Whether the individual is an authorizer of the Account's identity.",
                }),
              ),
              director: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Whether the individual is a director of the Account's identity. Directors are typically members of the governing board of the company or are responsible for making sure that the company meets its regulatory obligations.",
                }),
              ),
              executive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Whether the individual has significant responsibility to control, manage, or direct the organization.",
                }),
              ),
              legal_guardian: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Whether the individual is the legal guardian of the Account's representative.",
                }),
              ),
              owner: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Whether the individual is an owner of the Account's identity.",
                }),
              ),
              percent_ownership: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The percentage of the Account's identity that the individual owns.",
                  format: "decimal",
                }),
              ),
              representative: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Whether the individual is authorized as the primary representative of the Account. This is the person nominated by the business to provide information about themselves, and general information about the account. There can only be one representative at any given time. At the time the account is created, this person should be set to the person responsible for opening the account.",
                }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The individual's title (e.g., CEO, Support Engineer).",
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
            description:
              "The relationship that this person has with the Account's business or legal entity.",
          }),
        ),
        script_addresses: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              kana: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    city: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "City, district, suburb, town, or village.",
                      }),
                    ),
                    country: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
                      }),
                    ),
                    line1: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "Address line 1 (e.g., street, PO Box, or company name).",
                      }),
                    ),
                    line2: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "Address line 2 (e.g., apartment, suite, unit, or building).",
                      }),
                    ),
                    postal_code: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "ZIP or postal code.",
                      }),
                    ),
                    state: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "State, county, province, or region.",
                      }),
                    ),
                    town: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "Town or district.",
                      }),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ description: "Kana Address." }),
              ),
              kanji: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    city: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "City, district, suburb, town, or village.",
                      }),
                    ),
                    country: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
                      }),
                    ),
                    line1: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "Address line 1 (e.g., street, PO Box, or company name).",
                      }),
                    ),
                    line2: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "Address line 2 (e.g., apartment, suite, unit, or building).",
                      }),
                    ),
                    postal_code: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "ZIP or postal code.",
                      }),
                    ),
                    state: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "State, county, province, or region.",
                      }),
                    ),
                    town: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "Town or district.",
                      }),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ description: "Kanji Address." }),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({
            description:
              "The script addresses (e.g., non-Latin characters) associated with the person.",
          }),
        ),
        script_names: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              kana: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    given_name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "The person's first or given name.",
                      }),
                    ),
                    surname: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "The person's last or family name.",
                      }),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ description: "Persons name in kana script." }),
              ),
              kanji: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    given_name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "The person's first or given name.",
                      }),
                    ),
                    surname: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "The person's last or family name.",
                      }),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ description: "Persons name in kanji script." }),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({
            description:
              "The script names (e.g. non-Latin characters) associated with the person.",
          }),
        ),
        surname: Schema.optionalKey(
          Schema.String.annotate({ description: "The person's last name." }),
        ),
        updated: Schema.String.annotate({
          description:
            "Time at which the object was last updated. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
          format: "date-time",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.core.account_person",
      title: "Person",
      description:
        "A Person represents an individual associated with an Account's identity (for example, an owner, director, executive, or representative). Use Persons to provide and update identity information for verification and compliance.",
    }),
);
export type Stripev2_core_account_person =
  typeof Stripev2_core_account_person.Type;
export const Stripev2_core_claimable_sandbox = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        channel: Schema.Union([
          Schema.Literal("public"),
          Schema.Literal("testing"),
        ]).annotate({
          description:
            "The distribution channel used to pre-install your Stripe App on the claimable sandbox.\nUse `testing` to install your app's external test version or `public` to install its published version.",
        }),
        claimed_at: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Time at which the sandbox was claimed. Set when the status is `claimed` or `live`.\nRepresented as an RFC 3339 timestamp in UTC with millisecond precision,\nfor example `2022-09-18T13:22:18.123Z`.",
            format: "date-time",
          }),
        ),
        created: Schema.String.annotate({
          description:
            "Time at which the sandbox was created. Represented as an RFC 3339 timestamp in UTC\nwith millisecond precision, for example `2022-09-18T13:22:18.123Z`.",
          format: "date-time",
        }),
        expires_at: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Time at which the unclaimed sandbox expires. Null when the status is `claimed` or `live`.\nRepresented as an RFC 3339 timestamp in UTC with millisecond precision,\nfor example `2022-09-18T13:22:18.123Z`.",
            format: "date-time",
          }),
        ),
        id: Schema.String.annotate({
          description: "Unique identifier for the claimable sandbox.",
        }),
        livemode: Schema.Boolean.annotate({
          description:
            "Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.",
        }),
        object: Schema.Literal("v2.core.claimable_sandbox").annotate({
          description:
            "String representing the object's type. Objects of the same type share the same value of the object field.",
        }),
        onboarding_link_details: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              expires_at: Schema.String.annotate({
                description:
                  "Time at which the onboarding link expires. Represented as an RFC 3339 timestamp in UTC\nwith millisecond precision, for example `2022-09-18T13:22:18.123Z`.",
                format: "date-time",
              }),
              refresh_url: Schema.String.annotate({
                description:
                  "The URL the user will be redirected to if the onboarding link is expired or invalid.\nThe URL specified should attempt to generate a new onboarding link,\nand re-direct the user to this new onboarding link so that they can proceed with the onboarding flow.",
              }),
              return_url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The URL offered to the user as a way back to your app after they claim the sandbox.",
                }),
              ),
              url: Schema.String.annotate({
                description:
                  "The URL that lets a user claim the sandbox or continue onboarding their Stripe account,\ndepending on the sandbox's status.",
              }),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({
            description:
              "Details about the onboarding link.\nNull when the sandbox status is `live` or `expired`.",
          }),
        ),
        owner_details: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              account: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The ID of the live mode Stripe account that owns the sandbox.\nThis field is only set when `owner_details.app_install_status` is `installed`.",
                }),
              ),
              app_install_status: Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("installed"),
                  Schema.Literal("pending_install"),
                  Schema.Literal("pending_onboarding"),
                ]).annotate({
                  description:
                    "Indicates whether the platform app is installed on the sandbox\u2019s live mode owner account.",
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
            description:
              "Details about the live mode owner account of the sandbox.\nThis will be null until the sandbox is claimed.",
          }),
        ),
        prefill: Schema.StructWithRest(
          Schema.Struct({
            country: Schema.String.annotate({
              description:
                "Country in which the account holder resides, or in which the business is legally established.\nUse two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
            }),
            email: Schema.String.annotate({
              description:
                "Email address of the user who will claim the sandbox.\nStripe sends this address an invitation to claim the sandbox and a reminder before the unclaimed sandbox expires.",
            }),
            name: Schema.String.annotate({
              description: "Name for the sandbox.",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description:
            "Values prefilled during the creation of the sandbox. When a user claims the sandbox, they will be able to update these values.",
        }),
        sandbox_details: Schema.StructWithRest(
          Schema.Struct({
            account: Schema.String.annotate({
              description: "The sandbox's Stripe account ID.",
            }),
            api_keys: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  mcp: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        created: Schema.String.annotate({
                          description:
                            "Time at which the API key was created. Represented as an RFC 3339 timestamp in UTC\nwith millisecond precision, for example `2022-09-18T13:22:18.123Z`.",
                          format: "date-time",
                        }),
                        expires_at: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Time at which the API key expires. Represented as an RFC 3339 timestamp in UTC\nwith millisecond precision, for example `2022-09-18T13:22:18.123Z`.",
                            format: "date-time",
                          }),
                        ),
                        id: Schema.String.annotate({
                          description: "Unique identifier of the API key.",
                        }),
                        secret_key: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              token: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "The plaintext token for the API key.",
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
                            description:
                              "Token for the secret key. Present only in the create response;\nnull in subsequent retrieve responses.",
                          }),
                        ),
                        status: Schema.Union([
                          Schema.Literal("active"),
                          Schema.Literal("expired"),
                        ]).annotate({
                          description: "Current status of the API key.",
                        }),
                        type: Schema.Literal("secret_key").annotate({
                          description: "Type of the API key.",
                        }),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({
                      description:
                        "Object hash for the sandbox's MCP key.\nNull unless `enable_mcp_access: true` was passed in the creation request.",
                    }),
                  ),
                  publishable: Schema.StructWithRest(
                    Schema.Struct({
                      created: Schema.String.annotate({
                        description:
                          "Time at which the API key was created. Represented as an RFC 3339 timestamp in UTC\nwith millisecond precision, for example `2022-09-18T13:22:18.123Z`.",
                        format: "date-time",
                      }),
                      expires_at: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "Time at which the API key expires. Represented as an RFC 3339 timestamp in UTC\nwith millisecond precision, for example `2022-09-18T13:22:18.123Z`.",
                          format: "date-time",
                        }),
                      ),
                      id: Schema.String.annotate({
                        description: "Unique identifier of the API key.",
                      }),
                      publishable_key: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            token: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  "The plaintext token for the API key.",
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
                          description:
                            "Token for the publishable key. Present only in the create response;\nnull in subsequent retrieve responses.",
                        }),
                      ),
                      status: Schema.Union([
                        Schema.Literal("active"),
                        Schema.Literal("expired"),
                      ]).annotate({
                        description: "Current status of the API key.",
                      }),
                      type: Schema.Literal("publishable_key").annotate({
                        description: "Type of the API key.",
                      }),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({
                    description:
                      "Object hash for the sandbox's publishable key.",
                  }),
                  secret: Schema.StructWithRest(
                    Schema.Struct({
                      created: Schema.String.annotate({
                        description:
                          "Time at which the API key was created. Represented as an RFC 3339 timestamp in UTC\nwith millisecond precision, for example `2022-09-18T13:22:18.123Z`.",
                        format: "date-time",
                      }),
                      expires_at: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "Time at which the API key expires. Represented as an RFC 3339 timestamp in UTC\nwith millisecond precision, for example `2022-09-18T13:22:18.123Z`.",
                          format: "date-time",
                        }),
                      ),
                      id: Schema.String.annotate({
                        description: "Unique identifier of the API key.",
                      }),
                      secret_key: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            token: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  "The plaintext token for the API key.",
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
                          description:
                            "Token for the secret key. Present only in the create response;\nnull in subsequent retrieve responses.",
                        }),
                      ),
                      status: Schema.Union([
                        Schema.Literal("active"),
                        Schema.Literal("expired"),
                      ]).annotate({
                        description: "Current status of the API key.",
                      }),
                      type: Schema.Literal("secret_key").annotate({
                        description: "Type of the API key.",
                      }),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({
                    description: "Object hash for the sandbox's secret key.",
                  }),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({
                description:
                  "Keys that can be used to set up an integration for this sandbox and operate on the account.\nPresent in the create response. To fetch this field in the retrieve response,\npass `sandbox_details.api_keys` in the `include` parameter.",
              }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ description: "Data about the Stripe sandbox object." }),
        status: Schema.Union([
          Schema.Literal("claimed"),
          Schema.Literal("expired"),
          Schema.Literal("live"),
          Schema.Literal("unclaimed"),
        ]).annotate({ description: "Status of the sandbox." }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.core.claimable_sandbox",
      title: "Claimable Sandbox",
      description:
        "A claimable sandbox is a Stripe sandbox that a user can claim into a new or existing Stripe account\nthrough an onboarding link. You can prefill it with an email address, sandbox name, and country.\nClaimable sandboxes have 60 days to be claimed. After this expiration time has passed,\nif the sandbox is not claimed, it will be deleted.",
    }),
);
export type Stripev2_core_claimable_sandbox =
  typeof Stripev2_core_claimable_sandbox.Type;
export const Stripev2_core_event_destination = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        amazon_eventbridge: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              aws_account_id: Schema.String.annotate({
                description:
                  "The AWS account ID that owns the event bus receiving events.",
              }),
              aws_event_source_arn: Schema.String.annotate({
                description:
                  "The ARN of the Stripe-created partner event source in your AWS account.",
              }),
              aws_event_source_status: Schema.Union([
                Schema.Literal("active"),
                Schema.Literal("deleted"),
                Schema.Literal("pending"),
                Schema.Literal("unknown"),
              ]).annotate({
                description:
                  "The AWS-reported lifecycle state of the partner event source.",
              }),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({
            description:
              "Configuration for delivering events through an Amazon EventBridge partner event source.",
          }),
        ),
        azure_event_grid: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              azure_partner_topic_name: Schema.String.annotate({
                description:
                  "The name of the Stripe-created partner topic that receives events.",
              }),
              azure_partner_topic_status: Schema.Union([
                Schema.Literal("activated"),
                Schema.Literal("deleted"),
                Schema.Literal("never_activated"),
                Schema.Literal("unknown"),
              ]).annotate({
                description:
                  "The Azure-reported lifecycle state of the partner topic.",
              }),
              azure_region: Schema.String.annotate({
                description:
                  "The Azure region where the partner topic is located.",
              }),
              azure_resource_group_name: Schema.String.annotate({
                description:
                  "The Azure resource group containing the partner topic.",
              }),
              azure_subscription_id: Schema.String.annotate({
                description:
                  "The Azure subscription containing the resource group and partner topic.",
              }),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({
            description:
              "Configuration for delivering events through an Azure Event Grid partner topic.",
          }),
        ),
        created: Schema.String.annotate({
          description: "The time when the destination was created.",
          format: "date-time",
        }),
        description: Schema.String.annotate({
          description:
            "An optional user-defined description of the destination's purpose.",
        }),
        enabled_events: Schema.Array(Schema.String).annotate({
          description:
            "The list of event types enabled for delivery to this destination.",
        }),
        event_payload: Schema.Union([
          Schema.Literal("snapshot"),
          Schema.Literal("thin"),
        ]).annotate({
          description: "Whether to deliver as snapshot or thin events.",
        }),
        events_from: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              "Specifies which accounts' events route to this destination.\n`@self`: Receive events from the account that owns the event destination.\n`@accounts`: Receive events emitted from other accounts you manage which includes your v1 and v2 accounts.\n`@organization_members`: Receive events from accounts directly linked to the organization.\n`@organization_members/@accounts`: Receive events from all accounts connected to any platform accounts in the organization.",
          }),
        ),
        id: Schema.String.annotate({
          description: "Unique identifier for the object.",
        }),
        livemode: Schema.Boolean.annotate({
          description:
            "Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.",
        }),
        metadata: Schema.optionalKey(
          Schema.Record(Schema.String, Schema.String).annotate({
            description:
              "User-defined key/value data for the destination; it has no effect on event matching or delivery.",
          }),
        ),
        name: Schema.String.annotate({
          description:
            "A user-defined label for identifying the destination in Stripe.",
        }),
        object: Schema.Literal("v2.core.event_destination").annotate({
          description:
            "String representing the object's type. Objects of the same type share the same value of the object field.",
        }),
        snapshot_api_version: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "For snapshot events only, the Stripe API version used to render event objects. You can't change this value after you create the event destination. Thin events are not pinned to an API version.",
          }),
        ),
        status: Schema.Union([
          Schema.Literal("disabled"),
          Schema.Literal("enabled"),
        ]).annotate({
          description:
            "Whether Stripe currently attempts delivery. Stripe attempts delivery to enabled destinations when their provider configuration is active; disabled destinations do not receive delivery attempts.",
        }),
        status_details: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              disabled: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    reason: Schema.Union([
                      Schema.Literal("no_aws_event_source_exists"),
                      Schema.Literal("no_azure_partner_topic_exists"),
                      Schema.Literal("user"),
                    ]).annotate({
                      description:
                        "Reason event destination has been disabled.",
                    }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({
                  description:
                    "Present when the destination was disabled; identifies the cause, time, and provider-side object involved when available.",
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
            description:
              "Additional lifecycle context for the destination status, when available.",
          }),
        ),
        type: Schema.Union([
          Schema.Literal("amazon_eventbridge"),
          Schema.Literal("azure_event_grid"),
          Schema.Literal("webhook_endpoint"),
        ]).annotate({
          description:
            "The delivery transport. Chosen when the destination is created and cannot be changed by update.",
        }),
        updated: Schema.String.annotate({
          description: "The time when the destination object was last updated.",
          format: "date-time",
        }),
        webhook_endpoint: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              signing_secret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The secret used to verify Stripe signatures on delivered events. Returned only in the create response when explicitly included; public API clients cannot retrieve it later.",
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The URL where Stripe sends matching events. Live mode requires HTTPS; sandbox mode also supports HTTP. Returned only when explicitly included.",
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
            description:
              "Configuration for delivering events to a webhook endpoint. Live mode requires HTTPS; sandbox mode also supports HTTP.",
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
      identifier: "Stripev2.core.event_destination",
      title: "Event Destination",
      description:
        "Set up an event destination to receive events from Stripe across multiple destination types, including [webhook endpoints](https://docs.stripe.com/webhooks), [Amazon EventBridge](https://docs.stripe.com/event-destinations/eventbridge), and [Azure Event Grid](https://docs.stripe.com/event-destinations/eventgrid). Event destinations support receiving [thin events](https://docs.stripe.com/api/v2/events) and [snapshot events](https://docs.stripe.com/api/events).",
    }),
);
export type Stripev2_core_event_destination =
  typeof Stripev2_core_event_destination.Type;
export const Stripev2_core_event = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      changes: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ).annotate({
          description:
            "Before and after changes for the primary related object.",
        }),
      ),
      context: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Authentication context needed to fetch the event or related object.",
        }),
      ),
      created: Schema.String.annotate({
        description: "Time at which the object was created.",
        format: "date-time",
      }),
      data: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ).annotate({ description: "Additional data about the event." }),
      ),
      id: Schema.String.annotate({
        description: "Unique identifier for the event.",
      }),
      livemode: Schema.Boolean.annotate({
        description:
          "Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.",
      }),
      object: Schema.Literal("v2.core.event").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value of the object field.",
      }),
      reason: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            request: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.String.annotate({
                    description: "ID of the API request that caused the event.",
                  }),
                  idempotency_key: Schema.String.annotate({
                    description:
                      "The idempotency key transmitted during the request.",
                  }),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({
                description:
                  "Information on the API request that instigated the event.",
              }),
            ),
            type: Schema.Literal("request").annotate({
              description: "Event reason type.",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ description: "Reason for the event." }),
      ),
      related_object: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Unique identifier for the object relevant to the event.",
              }),
            ),
            type: Schema.String.annotate({
              description: "Object tag of the resource relevant to the event.",
            }),
            url: Schema.String.annotate({
              description: "URL to retrieve the resource.",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description:
            "Object containing the reference to API resource relevant to the event.",
        }),
      ),
      snapshot_event: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "For thin events with a corresponding snapshot event, this is the snapshot event ID.",
        }),
      ),
      type: Schema.String.annotate({ description: "The type of the event." }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripev2.core.event",
    title: "Event",
    description:
      "Events are generated to keep you informed of activity in your business account. APIs in the /v2 namespace generate [thin events](https://docs.stripe.com/events/how-events-work#thin-events) which have small, unversioned payloads that include a reference to the ID of the object that has changed. The Events v2 API returns these new thin events. [Retrieve the event object](https://docs.stripe.com/events/how-events-work#fetch-data) for additional data about the event. Use the related object ID in the event payload to [fetch the API resource](https://docs.stripe.com/events/how-events-work#fetch-data) of the object associated with the event. Comparatively, events generated by most API v1 include a versioned snapshot of an API object in their payload.\nYou can access events through the [Retrieve Event API](https://docs.stripe.com/api/v2/core/events/retrieve) for 30 days.",
  }),
);
export type Stripev2_core_event = typeof Stripev2_core_event.Type;
export const Stripev2_core_vault_gb_bank_account =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        archived: Schema.Boolean.annotate({
          description:
            "Whether this bank account object was archived. Bank account objects can be archived through\nthe /archive API, and they will not be automatically archived by Stripe. Archived bank account objects\ncannot be used as outbound destinations and will not appear in the outbound destination list.",
        }),
        bank_account_type: Schema.Union([
          Schema.Literal("checking"),
          Schema.Literal("savings"),
        ]).annotate({
          description:
            "Closed Enum. The type of the bank account (checking or savings).",
        }),
        bank_name: Schema.String.annotate({
          description: "The name of the bank.",
        }),
        created: Schema.String.annotate({
          description: "Creation time.",
          format: "date-time",
        }),
        id: Schema.String.annotate({
          description: "The ID of the GBBankAccount object.",
        }),
        last4: Schema.String.annotate({
          description: "The last 4 digits of the account number or IBAN.",
        }),
        livemode: Schema.Boolean.annotate({
          description:
            "Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.",
        }),
        object: Schema.Literal("v2.core.vault.gb_bank_account").annotate({
          description:
            "String representing the object's type. Objects of the same type share the same value of the object field.",
        }),
        restricted: Schema.Boolean.annotate({
          description:
            "Whether the GB Bank Account is currently unusable for money movement, despite potentially being correctly set up. Please reach out to Stripe Support for more information.",
        }),
        sort_code: Schema.optionalKey(
          Schema.String.annotate({
            description: "The Sort Code of the bank account.",
          }),
        ),
        supported_currencies: Schema.Array(Schema.String).annotate({
          description: "The list of currencies supported by this bank account.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.core.vault.gb_bank_account",
      title: "GB Bank Account",
      description:
        "Use the GBBankAccounts API to create and manage GB bank account objects",
    }),
  );
export type Stripev2_core_vault_gb_bank_account =
  typeof Stripev2_core_vault_gb_bank_account.Type;
export const Stripev2_core_vault_us_bank_account =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        archived: Schema.Boolean.annotate({
          description: "Whether this USBankAccount object was archived.",
        }),
        bank_account_type: Schema.Union([
          Schema.Literal("checking"),
          Schema.Literal("savings"),
        ]).annotate({
          description:
            "Closed Enum. The type of bank account (checking or savings).",
        }),
        bank_name: Schema.String.annotate({
          description:
            "The name of the bank this bank account belongs to. This field is populated automatically by Stripe based on the routing number.",
        }),
        created: Schema.String.annotate({
          description: "Creation time of the object.",
          format: "date-time",
        }),
        fedwire_routing_number: Schema.optionalKey(
          Schema.String.annotate({
            description: "The fedwire routing number of the bank account.",
          }),
        ),
        financial_connections_account: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The ID of the Financial Connections Account used to create the bank account.",
          }),
        ),
        id: Schema.String.annotate({
          description: "The ID of the USBankAccount object.",
        }),
        last4: Schema.String.annotate({
          description: "The last 4 digits of the account number.",
        }),
        livemode: Schema.Boolean.annotate({
          description:
            "Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.",
        }),
        object: Schema.Literal("v2.core.vault.us_bank_account").annotate({
          description:
            "String representing the object's type. Objects of the same type share the same value of the object field.",
        }),
        restricted: Schema.Boolean.annotate({
          description:
            "Whether the US Bank Account is currently unusable for money movement, despite potentially being correctly set up. Please reach out to Stripe Support for more information.",
        }),
        routing_number: Schema.optionalKey(
          Schema.String.annotate({
            description: "The ACH routing number of the bank account.",
          }),
        ),
        supported_currencies: Schema.Array(Schema.String).annotate({
          description: "The list of currencies supported by this bank account.",
        }),
        verification: Schema.StructWithRest(
          Schema.Struct({
            microdeposit_verification_details: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  expires: Schema.String.annotate({
                    description:
                      "Time when microdeposits will expire and have to be re-sent.",
                    format: "date-time",
                  }),
                  microdeposit_type: Schema.Union([
                    Schema.Literal("amounts"),
                    Schema.Literal("descriptor_code"),
                  ]).annotate({
                    description:
                      "Microdeposit type can be `amounts` or `descriptor_code`.",
                  }),
                  sent: Schema.String.annotate({
                    description: "Time when microdeposits were sent.",
                    format: "date-time",
                  }),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({
                description:
                  "The microdeposit verification details if the status is awaiting verification.",
              }),
            ),
            status: Schema.Union([
              Schema.Literal("awaiting_verification"),
              Schema.Literal("unverified"),
              Schema.Literal("verification_failed"),
              Schema.Literal("verified"),
            ]).annotate({
              description: "The bank account verification status.",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ description: "The bank account verification details." }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.core.vault.us_bank_account",
      title: "US Bank Account",
      description:
        "Use the USBankAccounts API to create and manage US bank accounts objects that you can use to receive funds. Note that these are not interchangeable with v1 Tokens.",
    }),
  );
export type Stripev2_core_vault_us_bank_account =
  typeof Stripev2_core_vault_us_bank_account.Type;
