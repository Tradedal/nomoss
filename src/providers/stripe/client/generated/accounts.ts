// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripev2_deleted_object } from "./models/common.js";
import {
  Stripev2_core_account,
  Stripev2_core_account_person,
  Stripev2_core_account_person_token,
} from "./models/v2Accounts.js";
import {
  Stripev2_error,
  Stripev2_error_account_capability_not_supported,
  Stripev2_error_account_configuration_not_supported,
  Stripev2_error_account_configuration_update_not_supported,
  Stripev2_error_account_controller_express_dash_without_application_losses_or_fees,
  Stripev2_error_account_controller_stripe_pricing_platform_liable,
  Stripev2_error_account_controller_ua_unsupported_configuration,
  Stripev2_error_account_controller_unsupported_configuration,
  Stripev2_error_account_controller_unsupported_configuration_private_preview,
  Stripev2_error_account_country_unsupported_currency,
  Stripev2_error_account_create_activation_required,
  Stripev2_error_account_creation_blocked_due_to_suspicious_activity,
  Stripev2_error_account_creation_identity_verification_incomplete,
  Stripev2_error_account_creation_invalid,
  Stripev2_error_account_creation_liability_unacknowledged,
  Stripev2_error_account_creation_liability_unacknowledged_and_identity_verification_incomplete,
  Stripev2_error_account_creation_losses_collector_unavailable,
  Stripev2_error_account_creation_requirement_collection_and_liability_unacknowledged,
  Stripev2_error_account_creation_requirement_collection_and_liability_unacknowledged_and_identity_verification_incomplete,
  Stripev2_error_account_creation_requirement_collection_unacknowledged,
  Stripev2_error_account_creation_requirement_collection_unacknowledged_and_identity_verification_incomplete,
  Stripev2_error_account_not_rejected_by_platform,
  Stripev2_error_account_not_yet_compatible_with_v2,
  Stripev2_error_account_rate_limit_exceeded,
  Stripev2_error_account_rejection_not_permitted,
  Stripev2_error_account_terms_of_service_not_accepted,
  Stripev2_error_account_token_required,
  Stripev2_error_account_update_not_supported,
  Stripev2_error_accounts_v2_access_blocked,
  Stripev2_error_additional_legal_guardian_not_allowed,
  Stripev2_error_additional_representative_not_allowed,
  Stripev2_error_additional_tos_only_allowed_for_legal_guardian,
  Stripev2_error_address_characters_invalid,
  Stripev2_error_address_country_identity_country_mismatch,
  Stripev2_error_address_country_mismatch,
  Stripev2_error_address_country_required,
  Stripev2_error_address_postal_code_invalid,
  Stripev2_error_address_state_invalid,
  Stripev2_error_address_town_invalid,
  Stripev2_error_attach_payment_method_to_customer,
  Stripev2_error_authorizer_duplicate,
  Stripev2_error_authorizer_relationship_invalid_for_representative,
  Stripev2_error_bgn_bank_accounts_unsupported,
  Stripev2_error_can_create_platform_owned_onboarding_accounts_required,
  Stripev2_error_cannot_add_connect_due_to_incompatible_default_payout_method,
  Stripev2_error_cannot_create_connected_account,
  Stripev2_error_cannot_create_new_account_rejected,
  Stripev2_error_cannot_delete_account_with_balance,
  Stripev2_error_cannot_delete_customer_with_available_cash_balance,
  Stripev2_error_cannot_use_validate_location_on_customer_create,
  Stripev2_error_capability_cannot_be_unrequested_due_to_other_capability_requirement,
  Stripev2_error_capability_management_not_distributable,
  Stripev2_error_capability_not_available_for_dashboard_type,
  Stripev2_error_capability_not_available_for_entity_type_in_country,
  Stripev2_error_capability_not_available_for_loss_collector,
  Stripev2_error_capability_not_available_in_country,
  Stripev2_error_capability_not_available_in_platform_country,
  Stripev2_error_capability_not_available_without_other_capability,
  Stripev2_error_capability_not_available_without_other_capability_in_country,
  Stripev2_error_capability_not_distributable,
  Stripev2_error_configs_must_match_to_close,
  Stripev2_error_configuration_cannot_be_deactivated,
  Stripev2_error_configuration_cannot_be_deactivated_due_to_other_capability_requirement,
  Stripev2_error_configuration_cannot_be_deactivated_due_to_other_configuration,
  Stripev2_error_configuration_cannot_be_updated_while_deactivated,
  Stripev2_error_configuration_creation_invalid,
  Stripev2_error_configuration_not_distributable,
  Stripev2_error_connect_identity_not_verified,
  Stripev2_error_connect_profile_not_submitted,
  Stripev2_error_cross_border_connected_account_creation_not_allowed,
  Stripev2_error_custom_account_beta,
  Stripev2_error_customer_invalid_tax_location,
  Stripev2_error_date_of_birth_age_restriction,
  Stripev2_error_date_of_birth_invalid,
  Stripev2_error_default_currency_immutable,
  Stripev2_error_default_outbound_destination_invalid,
  Stripev2_error_default_payment_method_invalid,
  Stripev2_error_default_payment_method_invalid_type,
  Stripev2_error_directorship_declaration_not_allowed_during_account_creation,
  Stripev2_error_document_invalid,
  Stripev2_error_document_purpose_invalid,
  Stripev2_error_duplicate_person_not_allowed,
  Stripev2_error_email_domain_invalid_for_recipient,
  Stripev2_error_email_invalid,
  Stripev2_error_entity_type_not_supported_in_country,
  Stripev2_error_high_risk_activities_none_cant_be_combined_with_other_options,
  Stripev2_error_id_number_invalid,
  Stripev2_error_idempotency_error,
  Stripev2_error_identity_country_required,
  Stripev2_error_immutable_identity_param,
  Stripev2_error_incompatible_default_payout_method,
  Stripev2_error_incorrect_account_for_person_token,
  Stripev2_error_incorrect_id_number_for_country,
  Stripev2_error_incorrect_token_wrong_type,
  Stripev2_error_individual_additional_person_not_allowed,
  Stripev2_error_invalid_account_token,
  Stripev2_error_invalid_fields,
  Stripev2_error_invalid_id_number_for_structure,
  Stripev2_error_invalid_id_number_registrar,
  Stripev2_error_invalid_konbini_payments_support_hours,
  Stripev2_error_invalid_konbini_payments_support_phone_number,
  Stripev2_error_invalid_person_token,
  Stripev2_error_invalid_relationship_for_identity_type_structure_and_country,
  Stripev2_error_invalid_sepa_creditor_id_format,
  Stripev2_error_invalid_timezone,
  Stripev2_error_invoice_rendering_template_invalid,
  Stripev2_error_ip_address_invalid,
  Stripev2_error_kyc_access_full_service_agreement_not_supported,
  Stripev2_error_kyc_access_not_allowed_for_account_list,
  Stripev2_error_kyc_access_not_allowed_for_country,
  Stripev2_error_kyc_access_not_allowed_service_agreement,
  Stripev2_error_legal_guardian_representative_not_allowed,
  Stripev2_error_legal_guardian_requires_existing_representative,
  Stripev2_error_mcc_invalid,
  Stripev2_error_non_connect_platform_accounts_v2_access_blocked,
  Stripev2_error_non_jp_kana_kanji_address,
  Stripev2_error_not_found,
  Stripev2_error_ownership_declaration_not_allowed_during_account_creation,
  Stripev2_error_param_alongside_account_token,
  Stripev2_error_param_alongside_person_token,
  Stripev2_error_payout_method_incompatible_type,
  Stripev2_error_pending_transactions_cannot_be_deleted,
  Stripev2_error_person_percent_ownership_invalid,
  Stripev2_error_person_token_required,
  Stripev2_error_phone_invalid,
  Stripev2_error_platform_registration_required,
  Stripev2_error_platform_rejected_cannot_unreject,
  Stripev2_error_postal_code_required_for_jp_address,
  Stripev2_error_purpose_of_funds_description_must_be_empty_for_non_other_purpose_of_funds,
  Stripev2_error_registration_date_invalid,
  Stripev2_error_script_characters_invalid,
  Stripev2_error_sepa_debit_creditor_identifier_not_allowed,
  Stripev2_error_sepa_debit_stripe_creditor_identifier,
  Stripev2_error_shipping_address_required,
  Stripev2_error_shipping_name_required,
  Stripev2_error_statement_descriptor_invalid,
  Stripev2_error_stripe_loss_liable_cannot_be_deleted,
  Stripev2_error_structure_incompatible_for_entity_type_country,
  Stripev2_error_test_clock_disallowed_on_live_mode,
  Stripev2_error_test_clock_invalid,
  Stripev2_error_test_clocks_advance_in_progress,
  Stripev2_error_test_clocks_customer_limit_reached,
  Stripev2_error_token_already_used,
  Stripev2_error_token_expired,
  Stripev2_error_token_must_be_created_with_publishable_key,
  Stripev2_error_tos_acceptance_on_behalf_not_allowed,
  Stripev2_error_total_person_ownership_exceeded,
  Stripev2_error_unsupported_field_for_configs,
  Stripev2_error_unsupported_identity_field_for_configs,
  Stripev2_error_unsupported_postal_code,
  Stripev2_error_unsupported_state,
  Stripev2_error_url_invalid,
  Stripev2_error_v1_account_instead_of_v2_account,
  Stripev2_error_v1_customer_instead_of_v2_account,
  Stripev2_error_v1_token_invalid_in_v2,
} from "./models/v2Errors.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetV2CoreAccountsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    applied_configurations: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Literal("customer"),
          Schema.Literal("merchant"),
          Schema.Literal("recipient"),
        ]),
      ),
    ),
    closed: Schema.optionalKey(Schema.Boolean),
    limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    page: Schema.optionalKey(Schema.String),
  }),
);
export type GetV2CoreAccountsInput = typeof GetV2CoreAccountsInput.Type;
export const PostV2CoreAccountsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    account_token: Schema.optionalKey(
      Schema.String.annotate({
        description: "The account token generated by the account token API.",
      }),
    ),
    configuration: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          customer: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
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
                            'Describes the customer\'s tax exemption status, which is `none`, `exempt`, or `reverse`. When set to reverse, invoice and receipt PDFs include the following text: "Reverse charge".',
                        }),
                      ),
                      ip_address: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "A recent IP address of the customer used for tax reporting and tax location inference.",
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
                      "Automatic indirect tax settings to be used when automatic tax calculation is enabled on the customer's invoices, subscriptions, checkout sessions, or payment links. Surfaces if automatic tax calculation is possible given the current customer location information.",
                  }),
                ),
                billing: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      invoice: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            custom_fields: Schema.optionalKey(
                              Schema.Array(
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
                                  "The list of up to 4 default custom fields to be displayed on invoices for this customer.",
                              }),
                            ),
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                      "Billing settings - default settings used for this customer in Billing flows such as Invoices and Subscriptions.",
                  }),
                ),
                capabilities: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      automatic_indirect_tax: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                          description: "Customer phone (including extension).",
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
                bacs_debit_payments: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      display_name: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "Display name for Bacs Direct Debit payments.",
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
                    description: "Settings used for Bacs debit payments.",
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
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process ACH debit payments.",
                        }),
                      ),
                      acss_debit_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process ACSS debit payments.",
                        }),
                      ),
                      affirm_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Affirm payments.",
                        }),
                      ),
                      afterpay_clearpay_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Afterpay/Clearpay payments.",
                        }),
                      ),
                      alma_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Alma payments.",
                        }),
                      ),
                      amazon_pay_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Amazon Pay payments.",
                        }),
                      ),
                      au_becs_debit_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Australian BECS Direct Debit payments.",
                        }),
                      ),
                      bacs_debit_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process BACS Direct Debit payments.",
                        }),
                      ),
                      bancontact_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Bancontact payments.",
                        }),
                      ),
                      billie_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Billie payments.",
                        }),
                      ),
                      blik_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process BLIK payments.",
                        }),
                      ),
                      blik_recurring_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process recurring BLIK payments.",
                        }),
                      ),
                      boleto_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Boleto payments.",
                        }),
                      ),
                      card_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to collect card payments.",
                        }),
                      ),
                      cartes_bancaires_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Cartes Bancaires payments.",
                        }),
                      ),
                      cashapp_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Cash App payments.",
                        }),
                      ),
                      eps_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process EPS payments.",
                        }),
                      ),
                      fpx_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process FPX payments.",
                        }),
                      ),
                      gb_bank_transfer_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process UK bank transfer payments.",
                        }),
                      ),
                      grabpay_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process GrabPay payments.",
                        }),
                      ),
                      ideal_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process iDEAL payments.",
                        }),
                      ),
                      jcb_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process JCB card payments.",
                        }),
                      ),
                      jp_bank_transfer_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Japanese bank transfer payments.",
                        }),
                      ),
                      kakao_pay_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Kakao Pay payments.",
                        }),
                      ),
                      klarna_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Klarna payments.",
                        }),
                      ),
                      konbini_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Konbini convenience store payments.",
                        }),
                      ),
                      kr_card_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Korean card payments.",
                        }),
                      ),
                      link_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Link payments.",
                        }),
                      ),
                      mb_way_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process MB WAY payments.",
                        }),
                      ),
                      mobilepay_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process MobilePay payments.",
                        }),
                      ),
                      multibanco_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Multibanco payments.",
                        }),
                      ),
                      mx_bank_transfer_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Mexican bank transfer payments.",
                        }),
                      ),
                      naver_pay_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Naver Pay payments.",
                        }),
                      ),
                      nz_bank_account_becs_debit_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process New Zealand BECS Direct Debit payments.",
                        }),
                      ),
                      oxxo_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process OXXO payments.",
                        }),
                      ),
                      p24_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Przelewy24 (P24) payments.",
                        }),
                      ),
                      pay_by_bank_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Pay by Bank payments.",
                        }),
                      ),
                      payco_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process PAYCO payments.",
                        }),
                      ),
                      paynow_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process PayNow payments.",
                        }),
                      ),
                      paypay_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process PayPay payments.",
                        }),
                      ),
                      pix_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Pix payments.",
                        }),
                      ),
                      promptpay_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process PromptPay payments.",
                        }),
                      ),
                      revolut_pay_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Revolut Pay payments.",
                        }),
                      ),
                      samsung_pay_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Samsung Pay payments.",
                        }),
                      ),
                      satispay_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Satispay payments.",
                        }),
                      ),
                      sepa_bank_transfer_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process SEPA bank transfer payments.",
                        }),
                      ),
                      sepa_debit_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process SEPA Direct Debit payments.",
                        }),
                      ),
                      sequra_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process SeQura payments.",
                        }),
                      ),
                      sunbit_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Sunbit payments.",
                        }),
                      ),
                      swish_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Swish payments.",
                        }),
                      ),
                      twint_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process TWINT payments.",
                        }),
                      ),
                      us_bank_transfer_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process US bank transfer payments.",
                        }),
                      ),
                      wero_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Wero payments.",
                        }),
                      ),
                      zip_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                      "Capabilities to request on the Merchant Configuration.",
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                      "The Merchant Category Code (MCC) for the Merchant Configuration. MCCs classify businesses based on the goods or services they provide.",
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
                                  password: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        "The password needed to access the business's website.",
                                    }),
                                  ),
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                  ).annotate({ description: "Settings for PayPay payments." }),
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                    description:
                      "Settings used for SEPA Direct Debit payments.",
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
                            country: Schema.String.annotate({
                              description:
                                "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
                            }),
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                capabilities: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      bank_accounts: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            ach: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  requested: Schema.Boolean.annotate({
                                    description:
                                      "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                                  requested: Schema.Boolean.annotate({
                                    description:
                                      "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                                  requested: Schema.Boolean.annotate({
                                    description:
                                      "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                                  requested: Schema.Boolean.annotate({
                                    description:
                                      "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                                  requested: Schema.Boolean.annotate({
                                    description:
                                      "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                                  requested: Schema.Boolean.annotate({
                                    description:
                                      "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                                  requested: Schema.Boolean.annotate({
                                    description:
                                      "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                                  requested: Schema.Boolean.annotate({
                                    description:
                                      "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                            requested: Schema.Boolean.annotate({
                              description:
                                "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Capabilities that enable OutboundPayments to a card linked to this Account.",
                        }),
                      ),
                      stripe_balance: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            stripe_transfers: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  requested: Schema.Boolean.annotate({
                                    description:
                                      "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                      "Capabilities to be requested on the Recipient Configuration.",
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
          "An Account Configuration which allows the Account to take on a key persona across Stripe products.",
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
                    description: "The name which is used by the business.",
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
          responsibilities: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                fees_collector: Schema.Union([
                  Schema.Literal("application"),
                  Schema.Literal("application_custom"),
                  Schema.Literal("application_express"),
                  Schema.Literal("stripe"),
                ]).annotate({
                  description:
                    "Controls who pays Stripe fees for direct charges and other pricing-control-eligible Stripe products. For new integrations, setting `losses_collector=application` requires `fees_collector=application`; legacy Custom and Express accounts can also use `application_custom` or `application_express`. For destination charges and separate charges and transfers, Stripe bills the platform regardless of this setting. Learn more about [fee behavior on connected accounts](https://docs.stripe.com/connect/direct-charges-fee-payer-behavior), including application fees and pricing considerations.",
                }),
                losses_collector: Schema.Union([
                  Schema.Literal("application"),
                  Schema.Literal("stripe"),
                ]).annotate({
                  description:
                    "Controls who is responsible for payment-related negative balances on this account. The platform remains liable for negative balances on its own account. To use Stripe negative balance liability, your integration must meet [Managed Risk requirements](https://docs.stripe.com/connect/risk-management/managed-risk).",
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
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        description: "Default values to be used on Account Configurations.",
      }),
    ),
    display_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A descriptive name for the Account. This name will be surfaced in the Stripe Dashboard and on any invoices sent to the Account.",
      }),
    ),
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
                          Schema.Literal("qualifies_as_financial_institution"),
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
                            date: Schema.String.annotate({
                              description:
                                "The time when the Account's representative accepted the terms of service. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
                              format: "date-time",
                            }),
                            ip: Schema.String.annotate({
                              description:
                                "The IP address from which the Account's representative accepted the terms of service.",
                            }),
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
                      country: Schema.String.annotate({
                        description:
                          "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
                      }),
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
                    description:
                      "The business registration address of the business entity.",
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
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({
                          description:
                            "A non-negative integer representing the amount in the smallest currency unit.",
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
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({
                          description:
                            "One or more documents that support the bank account ownership verification requirement. Must be a document associated with the account's primary active bank account that displays the last 4 digits of the account number, either a statement or a check.",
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                                "The [file upload](https://docs.stripe.com/api/files/create) tokens referring to each side of the document.",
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                                    description: "Person signing the document.",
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                    description: "A document verifying the business.",
                  }),
                ),
                estimated_worker_count: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      "Estimated maximum number of workers currently engaged by the business (including employees, contractors, and vendors).",
                  }).check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0).annotate({
                      expected: "a value greater than or equal to 0",
                    }),
                    Schema.isLessThanOrEqualTo(5000000).annotate({
                      expected: "a value less than or equal to 5000000",
                    }),
                  ),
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
                        value: Schema.String.annotate({
                          description: "The value of the ID number.",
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
                    description: "The ID numbers of a business entity.",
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
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({
                          description:
                            "A non-negative integer representing the amount in the smallest currency unit.",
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
                      "An estimate of the monthly revenue of the business.",
                  }),
                ),
                phone: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "The phone number of the Business Entity.",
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
                      }).check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                        Schema.isLessThanOrEqualTo(31).annotate({
                          expected: "a value less than or equal to 31",
                        }),
                      ),
                      month: Schema.Number.annotate({
                        description:
                          "The month of registration, between 1 and 12.",
                      }).check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                        Schema.isLessThanOrEqualTo(12).annotate({
                          expected: "a value less than or equal to 12",
                        }),
                      ),
                      year: Schema.Number.annotate({
                        description: "The four-digit year of registration.",
                      }).check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1000).annotate({
                          expected: "a value greater than or equal to 1000",
                        }),
                        Schema.isLessThanOrEqualTo(9999).annotate({
                          expected: "a value less than or equal to 9999",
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
                            country: Schema.String.annotate({
                              description:
                                "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
                            }),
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
                            country: Schema.String.annotate({
                              description:
                                "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
                            }),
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
                                description: "Registered name of the business.",
                              }),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({ description: "Kana name." }),
                      ),
                      kanji: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            registered_name: Schema.optionalKey(
                              Schema.String.annotate({
                                description: "Registered name of the business.",
                              }),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                    description: "The business legal name in non latin script.",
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
                        country: Schema.String.annotate({
                          description:
                            "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
                        }),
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
                            description: "The person's full name.",
                          }),
                        ),
                        given_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description: "The person's first or given name.",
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
                    ),
                  ).annotate({
                    description:
                      "Additional names (e.g. aliases) associated with the individual.",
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
                      country: Schema.String.annotate({
                        description:
                          "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
                      }),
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
                date_of_birth: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      day: Schema.Number.annotate({
                        description: "The day of birth.",
                      }).check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                        Schema.isLessThanOrEqualTo(31).annotate({
                          expected: "a value less than or equal to 31",
                        }),
                      ),
                      month: Schema.Number.annotate({
                        description: "The month of birth.",
                      }).check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                        Schema.isLessThanOrEqualTo(12).annotate({
                          expected: "a value less than or equal to 12",
                        }),
                      ),
                      year: Schema.Number.annotate({
                        description: "The year of birth.",
                      }).check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1800).annotate({
                          expected: "a value greater than or equal to 1800",
                        }),
                        Schema.isLessThanOrEqualTo(9999).annotate({
                          expected: "a value less than or equal to 9999",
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
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
                                ),
                              ],
                            ).annotate({
                              description:
                                "The [file upload](https://docs.stripe.com/api/files/create) tokens referring to each side of the document.",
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
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
                                ),
                              ],
                            ).annotate({
                              description:
                                "The [file upload](https://docs.stripe.com/api/files/create) tokens referring to each side of the document.",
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
                    description:
                      "The individual's email address. You can only set this field when the Account is configured as a `merchant` or `recipient`. Use `contact_email` as the primary contact email for this Account.",
                  }),
                ),
                given_name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "The individual's first name.",
                  }),
                ),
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
                        value: Schema.String.annotate({
                          description: "The value of the ID number.",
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
                    description: "The individual's political exposure.",
                  }),
                ),
                relationship: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      director: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            "Whether the person is a director of the account's identity. Directors are typically members of the governing board of the company, or responsible for ensuring the company meets its regulatory obligations.",
                        }),
                      ),
                      executive: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            "Whether the person has significant responsibility to control, manage, or direct the organization.",
                        }),
                      ),
                      owner: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            "Whether the person is an owner of the account's identity.",
                        }),
                      ),
                      percent_ownership: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "The percent owned by the person of the account's legal entity.",
                          format: "decimal",
                        }),
                      ),
                      title: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "The person's title (e.g., CEO, Support Engineer).",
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
                      "The relationship that this individual has with the account's identity.",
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
                            country: Schema.String.annotate({
                              description:
                                "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
                            }),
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
                            country: Schema.String.annotate({
                              description:
                                "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
                            }),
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                      "The individuals primary name in non latin script.",
                  }),
                ),
                surname: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "The individual's last name.",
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
                "Information about the person represented by the account.",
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
    include: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Literal("configuration.customer"),
          Schema.Literal("configuration.merchant"),
          Schema.Literal("configuration.recipient"),
          Schema.Literal("defaults"),
          Schema.Literal("future_requirements"),
          Schema.Literal("identity"),
          Schema.Literal("requirements"),
        ]),
      ).annotate({
        description: "Additional fields to include in the response.",
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          "Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
      }),
    ),
  }),
);
export type PostV2CoreAccountsInput = typeof PostV2CoreAccountsInput.Type;
export const PostV2CoreAccountsAccountIdPersonTokensInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
                Schema.String.annotate({ description: "ZIP or postal code." }),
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
                  description: "The person's full name.",
                }),
              ),
              given_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The person's first or given name.",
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
                  shown_and_accepted: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        "The boolean value indicating if the terms of service have been accepted.",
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
                  "Details on the Person's acceptance of the [Stripe Services Agreement]; IP, date, and User Agent are expanded by Stripe.",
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
          description: "Attestations of accepted terms of service agreements.",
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
      date_of_birth: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            day: Schema.Number.annotate({
              description: "The day of the birth.",
            }).check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              Schema.isLessThanOrEqualTo(31).annotate({
                expected: "a value less than or equal to 31",
              }),
            ),
            month: Schema.Number.annotate({
              description: "The month of birth.",
            }).check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              Schema.isLessThanOrEqualTo(12).annotate({
                expected: "a value less than or equal to 12",
              }),
            ),
            year: Schema.Number.annotate({
              description: "The year of birth.",
            }).check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1800).annotate({
                expected: "a value greater than or equal to 1800",
              }),
              Schema.isLessThanOrEqualTo(9999).annotate({
                expected: "a value less than or equal to 9999",
              }),
            ),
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
                      front: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "A [file upload](https://docs.stripe.com/api/files/create) token representing the front of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.",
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
                      "The [file upload](https://docs.stripe.com/api/files/create) tokens referring to each side of the document.",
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
                      front: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "A [file upload](https://docs.stripe.com/api/files/create) token representing the front of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.",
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
                      "The [file upload](https://docs.stripe.com/api/files/create) tokens referring to each side of the document.",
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
        Schema.String.annotate({ description: "Email." }),
      ),
      given_name: Schema.optionalKey(
        Schema.String.annotate({ description: "The person's first name." }),
      ),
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
              value: Schema.String.annotate({
                description: "The value of the ID number.",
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
      metadata: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Union([Schema.String, Schema.Null]),
        ).annotate({
          description:
            "Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
        }),
      ),
      nationalities: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            "The nationalities (countries) this person is associated with.",
        }),
      ),
      phone: Schema.optionalKey(
        Schema.String.annotate({
          description: "The phone number for this person.",
        }),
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
                  "Indicates whether the person is a director of the associated legal entity.",
              }),
            ),
            executive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "Indicates whether the person is an executive of the associated legal entity.",
              }),
            ),
            legal_guardian: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "Indicates whether the person is a legal guardian of the associated legal entity.",
              }),
            ),
            owner: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "Indicates whether the person is an owner of the associated legal entity.",
              }),
            ),
            percent_ownership: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The percentage of ownership the person has in the associated legal entity.",
                format: "decimal",
              }),
            ),
            representative: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "Indicates whether the person is a representative of the associated legal entity.",
              }),
            ),
            title: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The title or position the person holds in the associated legal entity.",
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
      account_id: Schema.String,
    }),
  );
export type PostV2CoreAccountsAccountIdPersonTokensInput =
  typeof PostV2CoreAccountsAccountIdPersonTokensInput.Type;
export const GetV2CoreAccountsAccountIdPersonTokensIdInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      account_id: Schema.String,
      id: Schema.String,
    }),
  );
export type GetV2CoreAccountsAccountIdPersonTokensIdInput =
  typeof GetV2CoreAccountsAccountIdPersonTokensIdInput.Type;
export const GetV2CoreAccountsAccountIdPersonsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      account_id: Schema.String,
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      page: Schema.optionalKey(Schema.String),
    }),
  );
export type GetV2CoreAccountsAccountIdPersonsInput =
  typeof GetV2CoreAccountsAccountIdPersonsInput.Type;
export const PostV2CoreAccountsAccountIdPersonsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      additional_addresses: Schema.optionalKey(
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              city: Schema.optionalKey(
                Schema.String.annotate({
                  description: "City, district, suburb, town, or village.",
                }),
              ),
              country: Schema.String.annotate({
                description:
                  "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
              }),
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
                  description: "The person's full name.",
                }),
              ),
              given_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The person's first or given name.",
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
                  date: Schema.String.annotate({
                    description:
                      "The time when the Account's representative accepted the terms of service. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
                    format: "date-time",
                  }),
                  ip: Schema.String.annotate({
                    description:
                      "The IP address from which the Account's representative accepted the terms of service.",
                  }),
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
              ).annotate({ description: "Stripe terms of service agreement." }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Attestations of accepted terms of service agreements.",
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
            country: Schema.String.annotate({
              description:
                "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
            }),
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
      date_of_birth: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            day: Schema.Number.annotate({
              description: "The day of birth.",
            }).check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              Schema.isLessThanOrEqualTo(31).annotate({
                expected: "a value less than or equal to 31",
              }),
            ),
            month: Schema.Number.annotate({
              description: "The month of birth.",
            }).check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              Schema.isLessThanOrEqualTo(12).annotate({
                expected: "a value less than or equal to 12",
              }),
            ),
            year: Schema.Number.annotate({
              description: "The year of birth.",
            }).check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1800).annotate({
                expected: "a value greater than or equal to 1800",
              }),
              Schema.isLessThanOrEqualTo(9999).annotate({
                expected: "a value less than or equal to 9999",
              }),
            ),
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
                      "The [file upload](https://docs.stripe.com/api/files/create) tokens referring to each side of the document.",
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
                      "The [file upload](https://docs.stripe.com/api/files/create) tokens referring to each side of the document.",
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
        Schema.String.annotate({ description: "Email." }),
      ),
      given_name: Schema.optionalKey(
        Schema.String.annotate({ description: "The person's first name." }),
      ),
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
              value: Schema.String.annotate({
                description: "The value of the ID number.",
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
      metadata: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description:
            "Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
        }),
      ),
      nationalities: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            "The nationalities (countries) this person is associated with.",
        }),
      ),
      person_token: Schema.optionalKey(
        Schema.String.annotate({
          description: "The person token generated by the person token api.",
        }),
      ),
      phone: Schema.optionalKey(
        Schema.String.annotate({
          description: "The phone number for this person.",
        }),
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
                  "Indicates whether the person is a director of the associated legal entity.",
              }),
            ),
            executive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "Indicates whether the person is an executive of the associated legal entity.",
              }),
            ),
            legal_guardian: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "Indicates whether the person is a legal guardian of the associated legal entity.",
              }),
            ),
            owner: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "Indicates whether the person is an owner of the associated legal entity.",
              }),
            ),
            percent_ownership: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The percentage of ownership the person has in the associated legal entity.",
                format: "decimal",
              }),
            ),
            representative: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "Indicates whether the person is a representative of the associated legal entity.",
              }),
            ),
            title: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The title or position the person holds in the associated legal entity.",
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
                      description: "City, district, suburb, town, or village.",
                    }),
                  ),
                  country: Schema.String.annotate({
                    description:
                      "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
                  }),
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
                      description: "City, district, suburb, town, or village.",
                    }),
                  ),
                  country: Schema.String.annotate({
                    description:
                      "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
                  }),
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
      account_id: Schema.String,
    }),
  );
export type PostV2CoreAccountsAccountIdPersonsInput =
  typeof PostV2CoreAccountsAccountIdPersonsInput.Type;
export const GetV2CoreAccountsAccountIdPersonsIdInput =
  GetV2CoreAccountsAccountIdPersonTokensIdInput;
export type GetV2CoreAccountsAccountIdPersonsIdInput =
  typeof GetV2CoreAccountsAccountIdPersonsIdInput.Type;
export const PostV2CoreAccountsAccountIdPersonsIdInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
                Schema.String.annotate({ description: "ZIP or postal code." }),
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
                  description: "The person's full name.",
                }),
              ),
              given_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The person's first or given name.",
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
              ).annotate({ description: "Stripe terms of service agreement." }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Attestations of accepted terms of service agreements.",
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
        ).annotate({
          description: "The primary address associated with the person.",
        }),
      ),
      date_of_birth: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            day: Schema.Number.annotate({
              description: "The day of the birth.",
            }).check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              Schema.isLessThanOrEqualTo(31).annotate({
                expected: "a value less than or equal to 31",
              }),
            ),
            month: Schema.Number.annotate({
              description: "The month of birth.",
            }).check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              Schema.isLessThanOrEqualTo(12).annotate({
                expected: "a value less than or equal to 12",
              }),
            ),
            year: Schema.Number.annotate({
              description: "The year of birth.",
            }).check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1800).annotate({
                expected: "a value greater than or equal to 1800",
              }),
              Schema.isLessThanOrEqualTo(9999).annotate({
                expected: "a value less than or equal to 9999",
              }),
            ),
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
                      front: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "A [file upload](https://docs.stripe.com/api/files/create) token representing the front of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.",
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
                      "The [file upload](https://docs.stripe.com/api/files/create) tokens referring to each side of the document.",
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
                      front: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "A [file upload](https://docs.stripe.com/api/files/create) token representing the front of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.",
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
                      "The [file upload](https://docs.stripe.com/api/files/create) tokens referring to each side of the document.",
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
        Schema.String.annotate({ description: "Email." }),
      ),
      given_name: Schema.optionalKey(
        Schema.String.annotate({ description: "The person's first name." }),
      ),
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
              value: Schema.String.annotate({
                description: "The value of the ID number.",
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
      metadata: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Union([Schema.String, Schema.Null]),
        ).annotate({
          description:
            "Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
        }),
      ),
      nationalities: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            "The nationalities (countries) this person is associated with.",
        }),
      ),
      person_token: Schema.optionalKey(
        Schema.String.annotate({
          description: "The person token generated by the person token api.",
        }),
      ),
      phone: Schema.optionalKey(
        Schema.String.annotate({
          description: "The phone number for this person.",
        }),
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
                  "Indicates whether the person is a director of the associated legal entity.",
              }),
            ),
            executive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "Indicates whether the person is an executive of the associated legal entity.",
              }),
            ),
            legal_guardian: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "Indicates whether the person is a legal guardian of the associated legal entity.",
              }),
            ),
            owner: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "Indicates whether the person is an owner of the associated legal entity.",
              }),
            ),
            percent_ownership: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The percentage of ownership the person has in the associated legal entity.",
                format: "decimal",
              }),
            ),
            representative: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "Indicates whether the person is a representative of the associated legal entity.",
              }),
            ),
            title: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The title or position the person holds in the associated legal entity.",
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
      account_id: Schema.String,
      id: Schema.String,
    }),
  );
export type PostV2CoreAccountsAccountIdPersonsIdInput =
  typeof PostV2CoreAccountsAccountIdPersonsIdInput.Type;
export const DeleteV2CoreAccountsAccountIdPersonsIdInput =
  GetV2CoreAccountsAccountIdPersonTokensIdInput;
export type DeleteV2CoreAccountsAccountIdPersonsIdInput =
  typeof DeleteV2CoreAccountsAccountIdPersonsIdInput.Type;
export const GetV2CoreAccountsIdInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.String,
    include: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Literal("configuration.customer"),
          Schema.Literal("configuration.merchant"),
          Schema.Literal("configuration.recipient"),
          Schema.Literal("defaults"),
          Schema.Literal("future_requirements"),
          Schema.Literal("identity"),
          Schema.Literal("requirements"),
        ]),
      ),
    ),
  }),
);
export type GetV2CoreAccountsIdInput = typeof GetV2CoreAccountsIdInput.Type;
export const PostV2CoreAccountsIdInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    account_token: Schema.optionalKey(
      Schema.String.annotate({
        description: "The account token generated by the account token API.",
      }),
    ),
    configuration: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          customer: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                applied: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      "Represents the state of the configuration, and can be updated to deactivate or re-apply a configuration.",
                  }),
                ),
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
                      validate_location: Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("auto"),
                          Schema.Literal("deferred"),
                          Schema.Literal("immediately"),
                        ]).annotate({
                          description:
                            "A per-request flag that indicates when Stripe should validate the customer tax location - defaults to `auto`.",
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
                      "Automatic indirect tax settings to be used when automatic tax calculation is enabled on the customer's invoices, subscriptions, checkout sessions, or payment links. Surfaces if automatic tax calculation is possible given the current customer location information.",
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
                            custom_fields: Schema.optionalKey(
                              Schema.Array(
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
                                  "The list of up to 4 default custom fields to be displayed on invoices for this customer.",
                              }),
                            ),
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                      "Billing settings - default settings used for this customer in Billing flows such as Invoices and Subscriptions.",
                  }),
                ),
                capabilities: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      automatic_indirect_tax: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                          description: "Customer phone (including extension).",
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
                "The Customer Configuration allows the Account to be charged.",
            }),
          ),
          merchant: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                applied: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      "Represents the state of the configuration, and can be updated to deactivate or re-apply a configuration.",
                  }),
                ),
                bacs_debit_payments: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      display_name: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "Display name for Bacs Direct Debit payments.",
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
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process ACH debit payments.",
                        }),
                      ),
                      acss_debit_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process ACSS debit payments.",
                        }),
                      ),
                      affirm_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Affirm payments.",
                        }),
                      ),
                      afterpay_clearpay_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Afterpay/Clearpay payments.",
                        }),
                      ),
                      alma_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Alma payments.",
                        }),
                      ),
                      amazon_pay_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Amazon Pay payments.",
                        }),
                      ),
                      au_becs_debit_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Australian BECS Direct Debit payments.",
                        }),
                      ),
                      bacs_debit_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process BACS Direct Debit payments.",
                        }),
                      ),
                      bancontact_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Bancontact payments.",
                        }),
                      ),
                      billie_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Billie payments.",
                        }),
                      ),
                      blik_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process BLIK payments.",
                        }),
                      ),
                      blik_recurring_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process recurring BLIK payments.",
                        }),
                      ),
                      boleto_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Boleto payments.",
                        }),
                      ),
                      card_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to collect card payments.",
                        }),
                      ),
                      cartes_bancaires_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Cartes Bancaires payments.",
                        }),
                      ),
                      cashapp_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Cash App payments.",
                        }),
                      ),
                      eps_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process EPS payments.",
                        }),
                      ),
                      fpx_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process FPX payments.",
                        }),
                      ),
                      gb_bank_transfer_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process UK bank transfer payments.",
                        }),
                      ),
                      grabpay_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process GrabPay payments.",
                        }),
                      ),
                      ideal_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process iDEAL payments.",
                        }),
                      ),
                      jcb_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process JCB card payments.",
                        }),
                      ),
                      jp_bank_transfer_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Japanese bank transfer payments.",
                        }),
                      ),
                      kakao_pay_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Kakao Pay payments.",
                        }),
                      ),
                      klarna_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Klarna payments.",
                        }),
                      ),
                      konbini_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Konbini convenience store payments.",
                        }),
                      ),
                      kr_card_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Korean card payments.",
                        }),
                      ),
                      link_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Link payments.",
                        }),
                      ),
                      mb_way_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process MB WAY payments.",
                        }),
                      ),
                      mobilepay_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process MobilePay payments.",
                        }),
                      ),
                      multibanco_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Multibanco payments.",
                        }),
                      ),
                      mx_bank_transfer_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Mexican bank transfer payments.",
                        }),
                      ),
                      naver_pay_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Naver Pay payments.",
                        }),
                      ),
                      nz_bank_account_becs_debit_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process New Zealand BECS Direct Debit payments.",
                        }),
                      ),
                      oxxo_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process OXXO payments.",
                        }),
                      ),
                      p24_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Przelewy24 (P24) payments.",
                        }),
                      ),
                      pay_by_bank_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Pay by Bank payments.",
                        }),
                      ),
                      payco_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process PAYCO payments.",
                        }),
                      ),
                      paynow_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process PayNow payments.",
                        }),
                      ),
                      paypay_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process PayPay payments.",
                        }),
                      ),
                      pix_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Pix payments.",
                        }),
                      ),
                      promptpay_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process PromptPay payments.",
                        }),
                      ),
                      revolut_pay_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Revolut Pay payments.",
                        }),
                      ),
                      samsung_pay_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Samsung Pay payments.",
                        }),
                      ),
                      satispay_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Satispay payments.",
                        }),
                      ),
                      sepa_bank_transfer_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process SEPA bank transfer payments.",
                        }),
                      ),
                      sepa_debit_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process SEPA Direct Debit payments.",
                        }),
                      ),
                      sequra_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process SeQura payments.",
                        }),
                      ),
                      sunbit_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Sunbit payments.",
                        }),
                      ),
                      swish_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Swish payments.",
                        }),
                      ),
                      twint_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process TWINT payments.",
                        }),
                      ),
                      us_bank_transfer_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process US bank transfer payments.",
                        }),
                      ),
                      wero_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Allow the merchant to process Wero payments.",
                        }),
                      ),
                      zip_payments: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                      "Capabilities to request on the Merchant Configuration.",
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                      additional_files: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            "Additional files supporting PayPay payments configuration.",
                        }),
                      ),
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
                                  password: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        "The password needed to access the business's website.",
                                    }),
                                  ),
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                  ).annotate({ description: "Settings for PayPay payments." }),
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                  ).annotate({
                    description:
                      "Settings for the default statement descriptor text.",
                  }),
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                applied: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      "Represents the state of the configuration, and can be updated to deactivate or re-apply a configuration.",
                  }),
                ),
                capabilities: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      bank_accounts: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            ach: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  requested: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                                  "Enables this Account to receive OutboundPayments to linked bank accounts over ACH rails.",
                              }),
                            ),
                            fedwire: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  requested: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                                  "Enables this Account to receive OutboundPayments to linked bank accounts over Fedwire or CHIPS.",
                              }),
                            ),
                            fps: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  requested: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                                  "Enables this Account to receive OutboundPayments to linked bank accounts over FPS rails.",
                              }),
                            ),
                            local: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  requested: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                                  "Enables this Account to receive OutboundPayments to linked bank accounts over local networks.",
                              }),
                            ),
                            rtp: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  requested: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                                  "Enables this Account to receive OutboundPayments to linked bank accounts over RTP rails.",
                              }),
                            ),
                            sepa: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  requested: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                                  "Enables this Account to receive OutboundPayments to linked bank accounts over SEPA rails.",
                              }),
                            ),
                            sepa_instant: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  requested: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                                  "Enables this Account to receive OutboundPayments to linked bank accounts over SEPA instant (real time) rails.",
                              }),
                            ),
                            swift: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  requested: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                                  "Enables this Account to receive OutboundPayments to linked bank accounts over SWIFT.",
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
                            "Capabilities that enable OutboundPayments to a bank account linked to this Account.",
                        }),
                      ),
                      cards: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            requested: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                            "Capability that enable OutboundPayments to a debit card linked to this Account.",
                        }),
                      ),
                      stripe_balance: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            stripe_transfers: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  requested: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        "To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.",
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
                                  "Enables this Account to receive /v1/transfers into their Stripe Balance (/v1/balance).",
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
                      "Capabilities to request on the Recipient Configuration.",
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
          "An Account Configuration which allows the Account to take on a key persona across Stripe products.",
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
                    description: "The name which is used by the business.",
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
          responsibilities: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                fees_collector: Schema.Union([
                  Schema.Literal("application"),
                  Schema.Literal("application_custom"),
                  Schema.Literal("application_express"),
                  Schema.Literal("stripe"),
                ]).annotate({
                  description:
                    "Controls who pays Stripe fees for direct charges and other pricing-control-eligible Stripe products. For new integrations, setting `losses_collector=application` requires `fees_collector=application`; legacy Custom and Express accounts can also use `application_custom` or `application_express`. For destination charges and separate charges and transfers, Stripe bills the platform regardless of this setting. Learn more about [fee behavior on connected accounts](https://docs.stripe.com/connect/direct-charges-fee-payer-behavior), including application fees and pricing considerations. Set this value when adding an applicable configuration to the account. You can't change it after it's set.",
                }),
                losses_collector: Schema.Union([
                  Schema.Literal("application"),
                  Schema.Literal("stripe"),
                ]).annotate({
                  description:
                    "Controls who is responsible for payment-related negative balances on this account. The platform remains liable for negative balances on its own account. To use Stripe negative balance liability, your integration must meet [Managed Risk requirements](https://docs.stripe.com/connect/risk-management/managed-risk). Set this value when adding an applicable configuration to the account. You can't change it after it's set.",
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
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        description: "Default values to be used on Account Configurations.",
      }),
    ),
    display_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A descriptive name for the Account. This name will be surfaced in the Stripe Dashboard and on any invoices sent to the Account.",
      }),
    ),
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
                          Schema.Literal("qualifies_as_financial_institution"),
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
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({
                          description:
                            "Details on the Account's acceptance of the Stripe Services Agreement.",
                        }),
                      ),
                      crypto_money_manager: Schema.optionalKey(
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
                          description:
                            "Details on the Account's acceptance of Crypto-specific terms of service.",
                        }),
                      ),
                      money_manager: Schema.optionalKey(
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
                          description:
                            "Details on the Account's acceptance of Treasury-specific terms of service.",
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
                    description:
                      "The business registration address of the business entity.",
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
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({
                          description:
                            "A non-negative integer representing the amount in the smallest currency unit.",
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
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({
                          description:
                            "One or more documents that support the bank account ownership verification requirement. Must be a document associated with the account's primary active bank account that displays the last 4 digits of the account number, either a statement or a check.",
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                                front: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      "A [file upload](https://docs.stripe.com/api/files/create) token representing the front of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.",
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
                                "The [file upload](https://docs.stripe.com/api/files/create) tokens referring to each side of the document.",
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                                    description: "Person signing the document.",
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
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({
                          description:
                            "One or more documents that demonstrate proof of ultimate beneficial ownership.",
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
                    description: "A document verifying the business.",
                  }),
                ),
                estimated_worker_count: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      "Estimated maximum number of workers currently engaged by the business (including employees, contractors, and vendors).",
                  }).check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0).annotate({
                      expected: "a value greater than or equal to 0",
                    }),
                    Schema.isLessThanOrEqualTo(5000000).annotate({
                      expected: "a value less than or equal to 5000000",
                    }),
                  ),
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
                        value: Schema.String.annotate({
                          description: "The value of the ID number.",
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
                    description: "The ID numbers of a business entity.",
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
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({
                          description:
                            "A non-negative integer representing the amount in the smallest currency unit.",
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
                      "An estimate of the monthly revenue of the business.",
                  }),
                ),
                phone: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "The phone number of the Business Entity.",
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
                      }).check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                        Schema.isLessThanOrEqualTo(31).annotate({
                          expected: "a value less than or equal to 31",
                        }),
                      ),
                      month: Schema.Number.annotate({
                        description:
                          "The month of registration, between 1 and 12.",
                      }).check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                        Schema.isLessThanOrEqualTo(12).annotate({
                          expected: "a value less than or equal to 12",
                        }),
                      ),
                      year: Schema.Number.annotate({
                        description: "The four-digit year of registration.",
                      }).check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1000).annotate({
                          expected: "a value greater than or equal to 1000",
                        }),
                        Schema.isLessThanOrEqualTo(9999).annotate({
                          expected: "a value less than or equal to 9999",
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
                                description: "Registered name of the business.",
                              }),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({ description: "Kana name." }),
                      ),
                      kanji: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            registered_name: Schema.optionalKey(
                              Schema.String.annotate({
                                description: "Registered name of the business.",
                              }),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                    description: "The business legal name in non latin script.",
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
                            description: "The person's full name.",
                          }),
                        ),
                        given_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description: "The person's first or given name.",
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
                    ),
                  ).annotate({
                    description:
                      "Additional names (e.g. aliases) associated with the individual.",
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
                date_of_birth: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      day: Schema.Number.annotate({
                        description: "The day of the birth.",
                      }).check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                        Schema.isLessThanOrEqualTo(31).annotate({
                          expected: "a value less than or equal to 31",
                        }),
                      ),
                      month: Schema.Number.annotate({
                        description: "The month of birth.",
                      }).check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                        Schema.isLessThanOrEqualTo(12).annotate({
                          expected: "a value less than or equal to 12",
                        }),
                      ),
                      year: Schema.Number.annotate({
                        description: "The year of birth.",
                      }).check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1800).annotate({
                          expected: "a value greater than or equal to 1800",
                        }),
                        Schema.isLessThanOrEqualTo(9999).annotate({
                          expected: "a value less than or equal to 9999",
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
                                front: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      "A [file upload](https://docs.stripe.com/api/files/create) token representing the front of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.",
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
                                "The [file upload](https://docs.stripe.com/api/files/create) tokens referring to each side of the document.",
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
                                front: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      "A [file upload](https://docs.stripe.com/api/files/create) token representing the front of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.",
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
                                "The [file upload](https://docs.stripe.com/api/files/create) tokens referring to each side of the document.",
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
                    description:
                      "The individual's email address. You can only set this field when the Account is configured as a `merchant` or `recipient`. Use `contact_email` as the primary contact email for this Account.",
                  }),
                ),
                given_name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "The individual's first name.",
                  }),
                ),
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
                        value: Schema.String.annotate({
                          description: "The value of the ID number.",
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
                  Schema.Record(
                    Schema.String,
                    Schema.Union([Schema.String, Schema.Null]),
                  ).annotate({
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
                phone: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "The individual's phone number. You can include a country calling code prefixed with `+`,\nfor example `+12025550123`, or omit it, for example `2025550123`. Spaces, hyphens, periods,\nand parentheses are optional and accepted. Numbers beginning with `+` are checked against\nthe numbering rules for their country calling code, including valid prefixes and number lengths.",
                  }),
                ),
                political_exposure: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("existing"),
                    Schema.Literal("none"),
                  ]).annotate({
                    description: "The individual's political exposure.",
                  }),
                ),
                relationship: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      director: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            "Whether the person is a director of the account's identity. Directors are typically members of the governing board of the company, or responsible for ensuring the company meets its regulatory obligations.",
                        }),
                      ),
                      executive: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            "Whether the person has significant responsibility to control, manage, or direct the organization.",
                        }),
                      ),
                      owner: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            "Whether the person is an owner of the account's identity.",
                        }),
                      ),
                      percent_ownership: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "The percent owned by the person of the account's legal entity.",
                          format: "decimal",
                        }),
                      ),
                      title: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "The person's title (e.g., CEO, Support Engineer).",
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
                      "The relationship that this individual has with the account's identity.",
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                      "The individuals primary name in non latin script.",
                  }),
                ),
                surname: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "The individual's last name.",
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
    include: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Literal("configuration.customer"),
          Schema.Literal("configuration.merchant"),
          Schema.Literal("configuration.recipient"),
          Schema.Literal("defaults"),
          Schema.Literal("future_requirements"),
          Schema.Literal("identity"),
          Schema.Literal("requirements"),
        ]),
      ).annotate({
        description: "Additional fields to include in the response.",
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Union([Schema.String, Schema.Null]),
      ).annotate({
        description:
          "Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
      }),
    ),
    id: Schema.String,
  }),
);
export type PostV2CoreAccountsIdInput = typeof PostV2CoreAccountsIdInput.Type;
export const PostV2CoreAccountsIdCloseInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      applied_configurations: Schema.optionalKey(
        Schema.Array(
          Schema.Union([
            Schema.Literal("customer"),
            Schema.Literal("merchant"),
            Schema.Literal("recipient"),
          ]),
        ).annotate({
          description:
            "Configurations on the Account to be closed. All configurations on the Account must be passed in for this request to succeed.",
        }),
      ),
      id: Schema.String,
    }),
);
export type PostV2CoreAccountsIdCloseInput =
  typeof PostV2CoreAccountsIdCloseInput.Type;
export const PostV2CoreAccountsIdRejectInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Array(
          Schema.Union([
            Schema.Literal("configuration.customer"),
            Schema.Literal("configuration.merchant"),
            Schema.Literal("configuration.recipient"),
            Schema.Literal("defaults"),
            Schema.Literal("future_requirements"),
            Schema.Literal("identity"),
            Schema.Literal("requirements"),
          ]),
        ).annotate({
          description: "Additional fields to include in the response.",
        }),
      ),
      preserve_operations: Schema.optionalKey(
        Schema.Array(Schema.Literal("payouts")).annotate({
          description:
            "Operations that remain unaffected by the rejection. Repeated requests replace the previous set; omitting this field clears any preserved operations.",
        }),
      ),
      reason: Schema.Union([
        Schema.Literal("credit"),
        Schema.Literal("fraud_no_intent_to_fulfill"),
        Schema.Literal("fraud_other"),
        Schema.Literal("fraud_payment_method_casher"),
        Schema.Literal("fraud_payment_method_tester"),
        Schema.Literal("other"),
        Schema.Literal("terms_of_service"),
      ]).annotate({
        description:
          "The reason for rejecting the Account. Repeated requests replace the previously recorded reason.",
      }),
      id: Schema.String,
    }),
);
export type PostV2CoreAccountsIdRejectInput =
  typeof PostV2CoreAccountsIdRejectInput.Type;
export const PostV2CoreAccountsIdUnrejectInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Array(
          Schema.Union([
            Schema.Literal("configuration.customer"),
            Schema.Literal("configuration.merchant"),
            Schema.Literal("configuration.recipient"),
            Schema.Literal("defaults"),
            Schema.Literal("future_requirements"),
            Schema.Literal("identity"),
            Schema.Literal("requirements"),
          ]),
        ).annotate({
          description: "Additional fields to include in the response.",
        }),
      ),
      id: Schema.String,
    }),
  );
export type PostV2CoreAccountsIdUnrejectInput =
  typeof PostV2CoreAccountsIdUnrejectInput.Type;
export const GetV2CoreAccountsAccountIdPersonTokensIdError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union(
      [
        Stripev2_error_account_rate_limit_exceeded,
        Stripev2_error_non_connect_platform_accounts_v2_access_blocked,
        Stripev2_error_not_found,
        Stripev2_error,
      ],
      {
        mode: "oneOf",
      },
    ),
  );
export type GetV2CoreAccountsAccountIdPersonTokensIdError =
  typeof GetV2CoreAccountsAccountIdPersonTokensIdError.Type;
export const PostV2CoreAccountsAccountIdPersonTokensError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union(
      [
        Stripev2_error_account_rate_limit_exceeded,
        Stripev2_error_non_connect_platform_accounts_v2_access_blocked,
        Stripev2_error_not_found,
        Stripev2_error_platform_registration_required,
        Stripev2_error_token_must_be_created_with_publishable_key,
        Stripev2_error,
      ],
      {
        mode: "oneOf",
      },
    ),
  );
export type PostV2CoreAccountsAccountIdPersonTokensError =
  typeof PostV2CoreAccountsAccountIdPersonTokensError.Type;
export const GetV2CoreAccountsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripev2_core_account).annotate({
        description: "A list of retrieved Account objects.",
      }),
      next_page_url: Schema.Union([
        Schema.String.annotate({
          description:
            "URL to fetch the next page of the list. If there are no more pages, the value is null.",
        }),
        Schema.Null,
      ]),
      previous_page_url: Schema.Union([
        Schema.String.annotate({
          description:
            "URL to fetch the previous page of the list. If there are no previous pages, the value is null.",
        }),
        Schema.Null,
      ]),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ),
);
export type GetV2CoreAccountsOutput = typeof GetV2CoreAccountsOutput.Type;
export const PostV2CoreAccountsOutput = /* @__PURE__ */ initializeSchema(
  () => Stripev2_core_account,
);
export type PostV2CoreAccountsOutput = typeof PostV2CoreAccountsOutput.Type;
export const GetV2CoreAccountsIdOutput = PostV2CoreAccountsOutput;
export type GetV2CoreAccountsIdOutput = typeof GetV2CoreAccountsIdOutput.Type;
export const PostV2CoreAccountsIdOutput = PostV2CoreAccountsOutput;
export type PostV2CoreAccountsIdOutput = typeof PostV2CoreAccountsIdOutput.Type;
export const PostV2CoreAccountsIdCloseOutput = PostV2CoreAccountsOutput;
export type PostV2CoreAccountsIdCloseOutput =
  typeof PostV2CoreAccountsIdCloseOutput.Type;
export const PostV2CoreAccountsIdRejectOutput = PostV2CoreAccountsOutput;
export type PostV2CoreAccountsIdRejectOutput =
  typeof PostV2CoreAccountsIdRejectOutput.Type;
export const PostV2CoreAccountsIdUnrejectOutput = PostV2CoreAccountsOutput;
export type PostV2CoreAccountsIdUnrejectOutput =
  typeof PostV2CoreAccountsIdUnrejectOutput.Type;
export const GetV2CoreAccountsError = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Stripev2_error_account_rate_limit_exceeded,
      Stripev2_error_accounts_v2_access_blocked,
      Stripev2_error_kyc_access_not_allowed_for_account_list,
      Stripev2_error_non_connect_platform_accounts_v2_access_blocked,
      Stripev2_error_not_found,
      Stripev2_error,
    ],
    {
      mode: "oneOf",
    },
  ),
);
export type GetV2CoreAccountsError = typeof GetV2CoreAccountsError.Type;
export const PostV2CoreAccountsError = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Stripev2_error_account_capability_not_supported,
      Stripev2_error_account_configuration_not_supported,
      Stripev2_error_account_controller_express_dash_without_application_losses_or_fees,
      Stripev2_error_account_controller_stripe_pricing_platform_liable,
      Stripev2_error_account_controller_ua_unsupported_configuration,
      Stripev2_error_account_controller_unsupported_configuration,
      Stripev2_error_account_controller_unsupported_configuration_private_preview,
      Stripev2_error_account_country_unsupported_currency,
      Stripev2_error_account_create_activation_required,
      Stripev2_error_account_creation_blocked_due_to_suspicious_activity,
      Stripev2_error_account_creation_identity_verification_incomplete,
      Stripev2_error_account_creation_invalid,
      Stripev2_error_account_creation_liability_unacknowledged,
      Stripev2_error_account_creation_liability_unacknowledged_and_identity_verification_incomplete,
      Stripev2_error_account_creation_losses_collector_unavailable,
      Stripev2_error_account_creation_requirement_collection_and_liability_unacknowledged,
      Stripev2_error_account_creation_requirement_collection_and_liability_unacknowledged_and_identity_verification_incomplete,
      Stripev2_error_account_creation_requirement_collection_unacknowledged,
      Stripev2_error_account_creation_requirement_collection_unacknowledged_and_identity_verification_incomplete,
      Stripev2_error_account_rate_limit_exceeded,
      Stripev2_error_account_terms_of_service_not_accepted,
      Stripev2_error_account_token_required,
      Stripev2_error_accounts_v2_access_blocked,
      Stripev2_error_address_characters_invalid,
      Stripev2_error_address_country_identity_country_mismatch,
      Stripev2_error_address_postal_code_invalid,
      Stripev2_error_address_state_invalid,
      Stripev2_error_address_town_invalid,
      Stripev2_error_bgn_bank_accounts_unsupported,
      Stripev2_error_can_create_platform_owned_onboarding_accounts_required,
      Stripev2_error_cannot_create_connected_account,
      Stripev2_error_cannot_create_new_account_rejected,
      Stripev2_error_capability_cannot_be_unrequested_due_to_other_capability_requirement,
      Stripev2_error_capability_management_not_distributable,
      Stripev2_error_capability_not_available_for_dashboard_type,
      Stripev2_error_capability_not_available_for_entity_type_in_country,
      Stripev2_error_capability_not_available_for_loss_collector,
      Stripev2_error_capability_not_available_in_country,
      Stripev2_error_capability_not_available_in_platform_country,
      Stripev2_error_capability_not_available_without_other_capability,
      Stripev2_error_capability_not_available_without_other_capability_in_country,
      Stripev2_error_capability_not_distributable,
      Stripev2_error_configuration_creation_invalid,
      Stripev2_error_configuration_not_distributable,
      Stripev2_error_connect_identity_not_verified,
      Stripev2_error_connect_profile_not_submitted,
      Stripev2_error_cross_border_connected_account_creation_not_allowed,
      Stripev2_error_custom_account_beta,
      Stripev2_error_date_of_birth_age_restriction,
      Stripev2_error_date_of_birth_invalid,
      Stripev2_error_default_currency_immutable,
      Stripev2_error_default_payment_method_invalid,
      Stripev2_error_default_payment_method_invalid_type,
      Stripev2_error_directorship_declaration_not_allowed_during_account_creation,
      Stripev2_error_document_invalid,
      Stripev2_error_document_purpose_invalid,
      Stripev2_error_email_domain_invalid_for_recipient,
      Stripev2_error_email_invalid,
      Stripev2_error_entity_type_not_supported_in_country,
      Stripev2_error_high_risk_activities_none_cant_be_combined_with_other_options,
      Stripev2_error_id_number_invalid,
      Stripev2_error_idempotency_error,
      Stripev2_error_identity_country_required,
      Stripev2_error_incorrect_id_number_for_country,
      Stripev2_error_incorrect_token_wrong_type,
      Stripev2_error_invalid_account_token,
      Stripev2_error_invalid_id_number_for_structure,
      Stripev2_error_invalid_id_number_registrar,
      Stripev2_error_invalid_konbini_payments_support_hours,
      Stripev2_error_invalid_konbini_payments_support_phone_number,
      Stripev2_error_invalid_sepa_creditor_id_format,
      Stripev2_error_invalid_timezone,
      Stripev2_error_invoice_rendering_template_invalid,
      Stripev2_error_ip_address_invalid,
      Stripev2_error_mcc_invalid,
      Stripev2_error_non_connect_platform_accounts_v2_access_blocked,
      Stripev2_error_non_jp_kana_kanji_address,
      Stripev2_error_not_found,
      Stripev2_error_ownership_declaration_not_allowed_during_account_creation,
      Stripev2_error_param_alongside_account_token,
      Stripev2_error_person_percent_ownership_invalid,
      Stripev2_error_phone_invalid,
      Stripev2_error_platform_registration_required,
      Stripev2_error_postal_code_required_for_jp_address,
      Stripev2_error_purpose_of_funds_description_must_be_empty_for_non_other_purpose_of_funds,
      Stripev2_error_registration_date_invalid,
      Stripev2_error_script_characters_invalid,
      Stripev2_error_sepa_debit_creditor_identifier_not_allowed,
      Stripev2_error_sepa_debit_stripe_creditor_identifier,
      Stripev2_error_shipping_address_required,
      Stripev2_error_shipping_name_required,
      Stripev2_error_statement_descriptor_invalid,
      Stripev2_error_structure_incompatible_for_entity_type_country,
      Stripev2_error_test_clock_disallowed_on_live_mode,
      Stripev2_error_test_clock_invalid,
      Stripev2_error_test_clocks_advance_in_progress,
      Stripev2_error_test_clocks_customer_limit_reached,
      Stripev2_error_token_already_used,
      Stripev2_error_token_expired,
      Stripev2_error_tos_acceptance_on_behalf_not_allowed,
      Stripev2_error_unsupported_field_for_configs,
      Stripev2_error_unsupported_identity_field_for_configs,
      Stripev2_error_unsupported_postal_code,
      Stripev2_error_unsupported_state,
      Stripev2_error_url_invalid,
      Stripev2_error_v1_token_invalid_in_v2,
      Stripev2_error,
    ],
    {
      mode: "oneOf",
    },
  ),
);
export type PostV2CoreAccountsError = typeof PostV2CoreAccountsError.Type;
export const PostV2CoreAccountsAccountIdPersonTokensOutput =
  /* @__PURE__ */ initializeSchema(() => Stripev2_core_account_person_token);
export type PostV2CoreAccountsAccountIdPersonTokensOutput =
  typeof PostV2CoreAccountsAccountIdPersonTokensOutput.Type;
export const GetV2CoreAccountsAccountIdPersonTokensIdOutput =
  PostV2CoreAccountsAccountIdPersonTokensOutput;
export type GetV2CoreAccountsAccountIdPersonTokensIdOutput =
  typeof GetV2CoreAccountsAccountIdPersonTokensIdOutput.Type;
export const GetV2CoreAccountsAccountIdPersonsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripev2_core_account_person).annotate({
          description: "A list of retrieved Person objects.",
        }),
        next_page_url: Schema.Union([
          Schema.String.annotate({
            description:
              "URL to fetch the next page of the list. If there are no more pages, the value is null.",
          }),
          Schema.Null,
        ]),
        previous_page_url: Schema.Union([
          Schema.String.annotate({
            description:
              "URL to fetch the previous page of the list. If there are no previous pages, the value is null.",
          }),
          Schema.Null,
        ]),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
  );
export type GetV2CoreAccountsAccountIdPersonsOutput =
  typeof GetV2CoreAccountsAccountIdPersonsOutput.Type;
export const PostV2CoreAccountsAccountIdPersonsOutput =
  /* @__PURE__ */ initializeSchema(() => Stripev2_core_account_person);
export type PostV2CoreAccountsAccountIdPersonsOutput =
  typeof PostV2CoreAccountsAccountIdPersonsOutput.Type;
export const GetV2CoreAccountsAccountIdPersonsIdOutput =
  PostV2CoreAccountsAccountIdPersonsOutput;
export type GetV2CoreAccountsAccountIdPersonsIdOutput =
  typeof GetV2CoreAccountsAccountIdPersonsIdOutput.Type;
export const PostV2CoreAccountsAccountIdPersonsIdOutput =
  PostV2CoreAccountsAccountIdPersonsOutput;
export type PostV2CoreAccountsAccountIdPersonsIdOutput =
  typeof PostV2CoreAccountsAccountIdPersonsIdOutput.Type;
export const GetV2CoreAccountsAccountIdPersonsError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union(
      [
        Stripev2_error_account_not_yet_compatible_with_v2,
        Stripev2_error_account_rate_limit_exceeded,
        Stripev2_error_accounts_v2_access_blocked,
        Stripev2_error_kyc_access_full_service_agreement_not_supported,
        Stripev2_error_kyc_access_not_allowed_for_country,
        Stripev2_error_kyc_access_not_allowed_service_agreement,
        Stripev2_error_non_connect_platform_accounts_v2_access_blocked,
        Stripev2_error_not_found,
        Stripev2_error_v1_account_instead_of_v2_account,
        Stripev2_error_v1_customer_instead_of_v2_account,
        Stripev2_error,
      ],
      {
        mode: "oneOf",
      },
    ),
  );
export type GetV2CoreAccountsAccountIdPersonsError =
  typeof GetV2CoreAccountsAccountIdPersonsError.Type;
export const GetV2CoreAccountsAccountIdPersonsIdError =
  GetV2CoreAccountsAccountIdPersonsError;
export type GetV2CoreAccountsAccountIdPersonsIdError =
  typeof GetV2CoreAccountsAccountIdPersonsIdError.Type;
export const DeleteV2CoreAccountsAccountIdPersonsIdError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union(
      [
        Stripev2_error_account_not_yet_compatible_with_v2,
        Stripev2_error_account_rate_limit_exceeded,
        Stripev2_error_accounts_v2_access_blocked,
        Stripev2_error_non_connect_platform_accounts_v2_access_blocked,
        Stripev2_error_not_found,
        Stripev2_error_v1_account_instead_of_v2_account,
        Stripev2_error_v1_customer_instead_of_v2_account,
        Stripev2_error,
      ],
      {
        mode: "oneOf",
      },
    ),
  );
export type DeleteV2CoreAccountsAccountIdPersonsIdError =
  typeof DeleteV2CoreAccountsAccountIdPersonsIdError.Type;
export const GetV2CoreAccountsIdError = GetV2CoreAccountsAccountIdPersonsError;
export type GetV2CoreAccountsIdError = typeof GetV2CoreAccountsIdError.Type;
export const PostV2CoreAccountsAccountIdPersonsError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union(
      [
        Stripev2_error_account_not_yet_compatible_with_v2,
        Stripev2_error_account_rate_limit_exceeded,
        Stripev2_error_accounts_v2_access_blocked,
        Stripev2_error_additional_legal_guardian_not_allowed,
        Stripev2_error_additional_representative_not_allowed,
        Stripev2_error_additional_tos_only_allowed_for_legal_guardian,
        Stripev2_error_address_characters_invalid,
        Stripev2_error_address_country_identity_country_mismatch,
        Stripev2_error_address_country_mismatch,
        Stripev2_error_address_country_required,
        Stripev2_error_address_postal_code_invalid,
        Stripev2_error_address_state_invalid,
        Stripev2_error_address_town_invalid,
        Stripev2_error_authorizer_duplicate,
        Stripev2_error_authorizer_relationship_invalid_for_representative,
        Stripev2_error_date_of_birth_age_restriction,
        Stripev2_error_date_of_birth_invalid,
        Stripev2_error_document_invalid,
        Stripev2_error_document_purpose_invalid,
        Stripev2_error_duplicate_person_not_allowed,
        Stripev2_error_email_domain_invalid_for_recipient,
        Stripev2_error_email_invalid,
        Stripev2_error_id_number_invalid,
        Stripev2_error_identity_country_required,
        Stripev2_error_incorrect_account_for_person_token,
        Stripev2_error_incorrect_id_number_for_country,
        Stripev2_error_incorrect_token_wrong_type,
        Stripev2_error_individual_additional_person_not_allowed,
        Stripev2_error_invalid_person_token,
        Stripev2_error_invalid_relationship_for_identity_type_structure_and_country,
        Stripev2_error_ip_address_invalid,
        Stripev2_error_legal_guardian_representative_not_allowed,
        Stripev2_error_legal_guardian_requires_existing_representative,
        Stripev2_error_non_connect_platform_accounts_v2_access_blocked,
        Stripev2_error_non_jp_kana_kanji_address,
        Stripev2_error_not_found,
        Stripev2_error_param_alongside_person_token,
        Stripev2_error_person_percent_ownership_invalid,
        Stripev2_error_person_token_required,
        Stripev2_error_phone_invalid,
        Stripev2_error_platform_registration_required,
        Stripev2_error_postal_code_required_for_jp_address,
        Stripev2_error_script_characters_invalid,
        Stripev2_error_token_already_used,
        Stripev2_error_token_expired,
        Stripev2_error_total_person_ownership_exceeded,
        Stripev2_error_unsupported_postal_code,
        Stripev2_error_unsupported_state,
        Stripev2_error_v1_account_instead_of_v2_account,
        Stripev2_error_v1_customer_instead_of_v2_account,
        Stripev2_error_v1_token_invalid_in_v2,
        Stripev2_error,
      ],
      {
        mode: "oneOf",
      },
    ),
  );
export type PostV2CoreAccountsAccountIdPersonsError =
  typeof PostV2CoreAccountsAccountIdPersonsError.Type;
export const PostV2CoreAccountsAccountIdPersonsIdError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union(
      [
        Stripev2_error_account_not_yet_compatible_with_v2,
        Stripev2_error_account_rate_limit_exceeded,
        Stripev2_error_accounts_v2_access_blocked,
        Stripev2_error_additional_legal_guardian_not_allowed,
        Stripev2_error_additional_representative_not_allowed,
        Stripev2_error_additional_tos_only_allowed_for_legal_guardian,
        Stripev2_error_address_characters_invalid,
        Stripev2_error_address_country_identity_country_mismatch,
        Stripev2_error_address_country_mismatch,
        Stripev2_error_address_country_required,
        Stripev2_error_address_postal_code_invalid,
        Stripev2_error_address_state_invalid,
        Stripev2_error_address_town_invalid,
        Stripev2_error_date_of_birth_age_restriction,
        Stripev2_error_date_of_birth_invalid,
        Stripev2_error_document_invalid,
        Stripev2_error_document_purpose_invalid,
        Stripev2_error_duplicate_person_not_allowed,
        Stripev2_error_email_domain_invalid_for_recipient,
        Stripev2_error_email_invalid,
        Stripev2_error_id_number_invalid,
        Stripev2_error_identity_country_required,
        Stripev2_error_immutable_identity_param,
        Stripev2_error_incorrect_account_for_person_token,
        Stripev2_error_incorrect_id_number_for_country,
        Stripev2_error_incorrect_token_wrong_type,
        Stripev2_error_invalid_person_token,
        Stripev2_error_ip_address_invalid,
        Stripev2_error_legal_guardian_representative_not_allowed,
        Stripev2_error_legal_guardian_requires_existing_representative,
        Stripev2_error_non_connect_platform_accounts_v2_access_blocked,
        Stripev2_error_non_jp_kana_kanji_address,
        Stripev2_error_not_found,
        Stripev2_error_param_alongside_person_token,
        Stripev2_error_person_percent_ownership_invalid,
        Stripev2_error_person_token_required,
        Stripev2_error_phone_invalid,
        Stripev2_error_platform_registration_required,
        Stripev2_error_postal_code_required_for_jp_address,
        Stripev2_error_script_characters_invalid,
        Stripev2_error_token_already_used,
        Stripev2_error_token_expired,
        Stripev2_error_total_person_ownership_exceeded,
        Stripev2_error_unsupported_postal_code,
        Stripev2_error_unsupported_state,
        Stripev2_error_v1_account_instead_of_v2_account,
        Stripev2_error_v1_customer_instead_of_v2_account,
        Stripev2_error_v1_token_invalid_in_v2,
        Stripev2_error,
      ],
      {
        mode: "oneOf",
      },
    ),
  );
export type PostV2CoreAccountsAccountIdPersonsIdError =
  typeof PostV2CoreAccountsAccountIdPersonsIdError.Type;
export const DeleteV2CoreAccountsAccountIdPersonsIdOutput =
  /* @__PURE__ */ initializeSchema(() => Stripev2_deleted_object);
export type DeleteV2CoreAccountsAccountIdPersonsIdOutput =
  typeof DeleteV2CoreAccountsAccountIdPersonsIdOutput.Type;
export const PostV2CoreAccountsIdError = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Stripev2_error_account_capability_not_supported,
      Stripev2_error_account_configuration_not_supported,
      Stripev2_error_account_configuration_update_not_supported,
      Stripev2_error_account_controller_express_dash_without_application_losses_or_fees,
      Stripev2_error_account_controller_stripe_pricing_platform_liable,
      Stripev2_error_account_controller_unsupported_configuration,
      Stripev2_error_account_controller_unsupported_configuration_private_preview,
      Stripev2_error_account_country_unsupported_currency,
      Stripev2_error_account_creation_blocked_due_to_suspicious_activity,
      Stripev2_error_account_creation_identity_verification_incomplete,
      Stripev2_error_account_creation_liability_unacknowledged_and_identity_verification_incomplete,
      Stripev2_error_account_creation_requirement_collection_and_liability_unacknowledged_and_identity_verification_incomplete,
      Stripev2_error_account_creation_requirement_collection_unacknowledged_and_identity_verification_incomplete,
      Stripev2_error_account_not_yet_compatible_with_v2,
      Stripev2_error_account_rate_limit_exceeded,
      Stripev2_error_account_terms_of_service_not_accepted,
      Stripev2_error_account_token_required,
      Stripev2_error_account_update_not_supported,
      Stripev2_error_accounts_v2_access_blocked,
      Stripev2_error_address_characters_invalid,
      Stripev2_error_address_country_identity_country_mismatch,
      Stripev2_error_address_postal_code_invalid,
      Stripev2_error_address_state_invalid,
      Stripev2_error_address_town_invalid,
      Stripev2_error_attach_payment_method_to_customer,
      Stripev2_error_bgn_bank_accounts_unsupported,
      Stripev2_error_can_create_platform_owned_onboarding_accounts_required,
      Stripev2_error_cannot_add_connect_due_to_incompatible_default_payout_method,
      Stripev2_error_cannot_use_validate_location_on_customer_create,
      Stripev2_error_capability_cannot_be_unrequested_due_to_other_capability_requirement,
      Stripev2_error_capability_management_not_distributable,
      Stripev2_error_capability_not_available_for_dashboard_type,
      Stripev2_error_capability_not_available_for_entity_type_in_country,
      Stripev2_error_capability_not_available_for_loss_collector,
      Stripev2_error_capability_not_available_in_country,
      Stripev2_error_capability_not_available_in_platform_country,
      Stripev2_error_capability_not_available_without_other_capability,
      Stripev2_error_capability_not_available_without_other_capability_in_country,
      Stripev2_error_capability_not_distributable,
      Stripev2_error_configuration_cannot_be_deactivated,
      Stripev2_error_configuration_cannot_be_deactivated_due_to_other_capability_requirement,
      Stripev2_error_configuration_cannot_be_deactivated_due_to_other_configuration,
      Stripev2_error_configuration_cannot_be_updated_while_deactivated,
      Stripev2_error_configuration_creation_invalid,
      Stripev2_error_configuration_not_distributable,
      Stripev2_error_cross_border_connected_account_creation_not_allowed,
      Stripev2_error_custom_account_beta,
      Stripev2_error_customer_invalid_tax_location,
      Stripev2_error_date_of_birth_age_restriction,
      Stripev2_error_date_of_birth_invalid,
      Stripev2_error_default_currency_immutable,
      Stripev2_error_default_outbound_destination_invalid,
      Stripev2_error_default_payment_method_invalid,
      Stripev2_error_document_invalid,
      Stripev2_error_document_purpose_invalid,
      Stripev2_error_duplicate_person_not_allowed,
      Stripev2_error_email_domain_invalid_for_recipient,
      Stripev2_error_email_invalid,
      Stripev2_error_entity_type_not_supported_in_country,
      Stripev2_error_high_risk_activities_none_cant_be_combined_with_other_options,
      Stripev2_error_id_number_invalid,
      Stripev2_error_idempotency_error,
      Stripev2_error_identity_country_required,
      Stripev2_error_immutable_identity_param,
      Stripev2_error_incompatible_default_payout_method,
      Stripev2_error_incorrect_id_number_for_country,
      Stripev2_error_incorrect_token_wrong_type,
      Stripev2_error_invalid_account_token,
      Stripev2_error_invalid_id_number_for_structure,
      Stripev2_error_invalid_id_number_registrar,
      Stripev2_error_invalid_konbini_payments_support_hours,
      Stripev2_error_invalid_konbini_payments_support_phone_number,
      Stripev2_error_invalid_sepa_creditor_id_format,
      Stripev2_error_invalid_timezone,
      Stripev2_error_ip_address_invalid,
      Stripev2_error_mcc_invalid,
      Stripev2_error_non_connect_platform_accounts_v2_access_blocked,
      Stripev2_error_non_jp_kana_kanji_address,
      Stripev2_error_not_found,
      Stripev2_error_param_alongside_account_token,
      Stripev2_error_payout_method_incompatible_type,
      Stripev2_error_person_percent_ownership_invalid,
      Stripev2_error_phone_invalid,
      Stripev2_error_platform_registration_required,
      Stripev2_error_postal_code_required_for_jp_address,
      Stripev2_error_purpose_of_funds_description_must_be_empty_for_non_other_purpose_of_funds,
      Stripev2_error_registration_date_invalid,
      Stripev2_error_script_characters_invalid,
      Stripev2_error_sepa_debit_creditor_identifier_not_allowed,
      Stripev2_error_sepa_debit_stripe_creditor_identifier,
      Stripev2_error_shipping_address_required,
      Stripev2_error_shipping_name_required,
      Stripev2_error_statement_descriptor_invalid,
      Stripev2_error_structure_incompatible_for_entity_type_country,
      Stripev2_error_test_clock_disallowed_on_live_mode,
      Stripev2_error_test_clock_invalid,
      Stripev2_error_token_already_used,
      Stripev2_error_token_expired,
      Stripev2_error_tos_acceptance_on_behalf_not_allowed,
      Stripev2_error_total_person_ownership_exceeded,
      Stripev2_error_unsupported_field_for_configs,
      Stripev2_error_unsupported_identity_field_for_configs,
      Stripev2_error_unsupported_postal_code,
      Stripev2_error_unsupported_state,
      Stripev2_error_url_invalid,
      Stripev2_error_v1_account_instead_of_v2_account,
      Stripev2_error_v1_customer_instead_of_v2_account,
      Stripev2_error_v1_token_invalid_in_v2,
      Stripev2_error,
    ],
    {
      mode: "oneOf",
    },
  ),
);
export type PostV2CoreAccountsIdError = typeof PostV2CoreAccountsIdError.Type;
export const PostV2CoreAccountsIdCloseError = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union(
      [
        Stripev2_error_account_not_yet_compatible_with_v2,
        Stripev2_error_account_rate_limit_exceeded,
        Stripev2_error_accounts_v2_access_blocked,
        Stripev2_error_cannot_delete_account_with_balance,
        Stripev2_error_cannot_delete_customer_with_available_cash_balance,
        Stripev2_error_configs_must_match_to_close,
        Stripev2_error_non_connect_platform_accounts_v2_access_blocked,
        Stripev2_error_not_found,
        Stripev2_error_pending_transactions_cannot_be_deleted,
        Stripev2_error_platform_registration_required,
        Stripev2_error_stripe_loss_liable_cannot_be_deleted,
        Stripev2_error_v1_account_instead_of_v2_account,
        Stripev2_error_v1_customer_instead_of_v2_account,
        Stripev2_error,
      ],
      {
        mode: "oneOf",
      },
    ),
);
export type PostV2CoreAccountsIdCloseError =
  typeof PostV2CoreAccountsIdCloseError.Type;
export const PostV2CoreAccountsIdRejectError = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union(
      [
        Stripev2_error_account_rate_limit_exceeded,
        Stripev2_error_account_rejection_not_permitted,
        Stripev2_error_idempotency_error,
        Stripev2_error_invalid_fields,
        Stripev2_error_not_found,
        Stripev2_error_v1_account_instead_of_v2_account,
        Stripev2_error,
      ],
      {
        mode: "oneOf",
      },
    ),
);
export type PostV2CoreAccountsIdRejectError =
  typeof PostV2CoreAccountsIdRejectError.Type;
export const PostV2CoreAccountsIdUnrejectError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union(
      [
        Stripev2_error_account_not_rejected_by_platform,
        Stripev2_error_account_rate_limit_exceeded,
        Stripev2_error_account_rejection_not_permitted,
        Stripev2_error_idempotency_error,
        Stripev2_error_invalid_fields,
        Stripev2_error_not_found,
        Stripev2_error_platform_rejected_cannot_unreject,
        Stripev2_error_v1_account_instead_of_v2_account,
        Stripev2_error,
      ],
      {
        mode: "oneOf",
      },
    ),
  );
export type PostV2CoreAccountsIdUnrejectError =
  typeof PostV2CoreAccountsIdUnrejectError.Type;

/**
 * The GetV2CoreAccountsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetV2CoreAccountsOperation: StripeOperation & {
  readonly input: typeof GetV2CoreAccountsInput;
  readonly output: typeof GetV2CoreAccountsOutput;
  readonly error: typeof GetV2CoreAccountsError;
} = {
  name: "GetV2CoreAccounts",
  method: "GET",
  path: "/v2/core/accounts",
  pathParameters: [],
  queryParameters: ["applied_configurations", "closed", "limit", "page"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetV2CoreAccountsInput,
  output: GetV2CoreAccountsOutput,
  error: GetV2CoreAccountsError,
};
/**
 * The PostV2CoreAccountsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostV2CoreAccountsOperation: StripeOperation & {
  readonly input: typeof PostV2CoreAccountsInput;
  readonly output: typeof PostV2CoreAccountsOutput;
  readonly error: typeof PostV2CoreAccountsError;
} = {
  name: "PostV2CoreAccounts",
  method: "POST",
  path: "/v2/core/accounts",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/json",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostV2CoreAccountsInput,
  output: PostV2CoreAccountsOutput,
  error: PostV2CoreAccountsError,
};
/**
 * The PostV2CoreAccountsAccountIdPersonTokensOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostV2CoreAccountsAccountIdPersonTokensOperation: StripeOperation & {
  readonly input: typeof PostV2CoreAccountsAccountIdPersonTokensInput;
  readonly output: typeof PostV2CoreAccountsAccountIdPersonTokensOutput;
  readonly error: typeof PostV2CoreAccountsAccountIdPersonTokensError;
} = {
  name: "PostV2CoreAccountsAccountIdPersonTokens",
  method: "POST",
  path: "/v2/core/accounts/{account_id}/person_tokens",
  pathParameters: ["account_id"],
  queryParameters: [],
  contentType: "application/json",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostV2CoreAccountsAccountIdPersonTokensInput,
  output: PostV2CoreAccountsAccountIdPersonTokensOutput,
  error: PostV2CoreAccountsAccountIdPersonTokensError,
};
/**
 * The GetV2CoreAccountsAccountIdPersonTokensIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetV2CoreAccountsAccountIdPersonTokensIdOperation: StripeOperation & {
  readonly input: typeof GetV2CoreAccountsAccountIdPersonTokensIdInput;
  readonly output: typeof GetV2CoreAccountsAccountIdPersonTokensIdOutput;
  readonly error: typeof GetV2CoreAccountsAccountIdPersonTokensIdError;
} = {
  name: "GetV2CoreAccountsAccountIdPersonTokensId",
  method: "GET",
  path: "/v2/core/accounts/{account_id}/person_tokens/{id}",
  pathParameters: ["account_id", "id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetV2CoreAccountsAccountIdPersonTokensIdInput,
  output: GetV2CoreAccountsAccountIdPersonTokensIdOutput,
  error: GetV2CoreAccountsAccountIdPersonTokensIdError,
};
/**
 * The GetV2CoreAccountsAccountIdPersonsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetV2CoreAccountsAccountIdPersonsOperation: StripeOperation & {
  readonly input: typeof GetV2CoreAccountsAccountIdPersonsInput;
  readonly output: typeof GetV2CoreAccountsAccountIdPersonsOutput;
  readonly error: typeof GetV2CoreAccountsAccountIdPersonsError;
} = {
  name: "GetV2CoreAccountsAccountIdPersons",
  method: "GET",
  path: "/v2/core/accounts/{account_id}/persons",
  pathParameters: ["account_id"],
  queryParameters: ["limit", "page"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetV2CoreAccountsAccountIdPersonsInput,
  output: GetV2CoreAccountsAccountIdPersonsOutput,
  error: GetV2CoreAccountsAccountIdPersonsError,
};
/**
 * The PostV2CoreAccountsAccountIdPersonsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostV2CoreAccountsAccountIdPersonsOperation: StripeOperation & {
  readonly input: typeof PostV2CoreAccountsAccountIdPersonsInput;
  readonly output: typeof PostV2CoreAccountsAccountIdPersonsOutput;
  readonly error: typeof PostV2CoreAccountsAccountIdPersonsError;
} = {
  name: "PostV2CoreAccountsAccountIdPersons",
  method: "POST",
  path: "/v2/core/accounts/{account_id}/persons",
  pathParameters: ["account_id"],
  queryParameters: [],
  contentType: "application/json",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostV2CoreAccountsAccountIdPersonsInput,
  output: PostV2CoreAccountsAccountIdPersonsOutput,
  error: PostV2CoreAccountsAccountIdPersonsError,
};
/**
 * The GetV2CoreAccountsAccountIdPersonsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetV2CoreAccountsAccountIdPersonsIdOperation: StripeOperation & {
  readonly input: typeof GetV2CoreAccountsAccountIdPersonsIdInput;
  readonly output: typeof GetV2CoreAccountsAccountIdPersonsIdOutput;
  readonly error: typeof GetV2CoreAccountsAccountIdPersonsIdError;
} = {
  name: "GetV2CoreAccountsAccountIdPersonsId",
  method: "GET",
  path: "/v2/core/accounts/{account_id}/persons/{id}",
  pathParameters: ["account_id", "id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetV2CoreAccountsAccountIdPersonsIdInput,
  output: GetV2CoreAccountsAccountIdPersonsIdOutput,
  error: GetV2CoreAccountsAccountIdPersonsIdError,
};
/**
 * The PostV2CoreAccountsAccountIdPersonsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostV2CoreAccountsAccountIdPersonsIdOperation: StripeOperation & {
  readonly input: typeof PostV2CoreAccountsAccountIdPersonsIdInput;
  readonly output: typeof PostV2CoreAccountsAccountIdPersonsIdOutput;
  readonly error: typeof PostV2CoreAccountsAccountIdPersonsIdError;
} = {
  name: "PostV2CoreAccountsAccountIdPersonsId",
  method: "POST",
  path: "/v2/core/accounts/{account_id}/persons/{id}",
  pathParameters: ["account_id", "id"],
  queryParameters: [],
  contentType: "application/json",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostV2CoreAccountsAccountIdPersonsIdInput,
  output: PostV2CoreAccountsAccountIdPersonsIdOutput,
  error: PostV2CoreAccountsAccountIdPersonsIdError,
};
/**
 * The DeleteV2CoreAccountsAccountIdPersonsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const DeleteV2CoreAccountsAccountIdPersonsIdOperation: StripeOperation & {
  readonly input: typeof DeleteV2CoreAccountsAccountIdPersonsIdInput;
  readonly output: typeof DeleteV2CoreAccountsAccountIdPersonsIdOutput;
  readonly error: typeof DeleteV2CoreAccountsAccountIdPersonsIdError;
} = {
  name: "DeleteV2CoreAccountsAccountIdPersonsId",
  method: "DELETE",
  path: "/v2/core/accounts/{account_id}/persons/{id}",
  pathParameters: ["account_id", "id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: DeleteV2CoreAccountsAccountIdPersonsIdInput,
  output: DeleteV2CoreAccountsAccountIdPersonsIdOutput,
  error: DeleteV2CoreAccountsAccountIdPersonsIdError,
};
/**
 * The GetV2CoreAccountsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetV2CoreAccountsIdOperation: StripeOperation & {
  readonly input: typeof GetV2CoreAccountsIdInput;
  readonly output: typeof GetV2CoreAccountsIdOutput;
  readonly error: typeof GetV2CoreAccountsIdError;
} = {
  name: "GetV2CoreAccountsId",
  method: "GET",
  path: "/v2/core/accounts/{id}",
  pathParameters: ["id"],
  queryParameters: ["include"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetV2CoreAccountsIdInput,
  output: GetV2CoreAccountsIdOutput,
  error: GetV2CoreAccountsIdError,
};
/**
 * The PostV2CoreAccountsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostV2CoreAccountsIdOperation: StripeOperation & {
  readonly input: typeof PostV2CoreAccountsIdInput;
  readonly output: typeof PostV2CoreAccountsIdOutput;
  readonly error: typeof PostV2CoreAccountsIdError;
} = {
  name: "PostV2CoreAccountsId",
  method: "POST",
  path: "/v2/core/accounts/{id}",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/json",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostV2CoreAccountsIdInput,
  output: PostV2CoreAccountsIdOutput,
  error: PostV2CoreAccountsIdError,
};
/**
 * The PostV2CoreAccountsIdCloseOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostV2CoreAccountsIdCloseOperation: StripeOperation & {
  readonly input: typeof PostV2CoreAccountsIdCloseInput;
  readonly output: typeof PostV2CoreAccountsIdCloseOutput;
  readonly error: typeof PostV2CoreAccountsIdCloseError;
} = {
  name: "PostV2CoreAccountsIdClose",
  method: "POST",
  path: "/v2/core/accounts/{id}/close",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/json",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostV2CoreAccountsIdCloseInput,
  output: PostV2CoreAccountsIdCloseOutput,
  error: PostV2CoreAccountsIdCloseError,
};
/**
 * The PostV2CoreAccountsIdRejectOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostV2CoreAccountsIdRejectOperation: StripeOperation & {
  readonly input: typeof PostV2CoreAccountsIdRejectInput;
  readonly output: typeof PostV2CoreAccountsIdRejectOutput;
  readonly error: typeof PostV2CoreAccountsIdRejectError;
} = {
  name: "PostV2CoreAccountsIdReject",
  method: "POST",
  path: "/v2/core/accounts/{id}/reject",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/json",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostV2CoreAccountsIdRejectInput,
  output: PostV2CoreAccountsIdRejectOutput,
  error: PostV2CoreAccountsIdRejectError,
};
/**
 * The PostV2CoreAccountsIdUnrejectOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostV2CoreAccountsIdUnrejectOperation: StripeOperation & {
  readonly input: typeof PostV2CoreAccountsIdUnrejectInput;
  readonly output: typeof PostV2CoreAccountsIdUnrejectOutput;
  readonly error: typeof PostV2CoreAccountsIdUnrejectError;
} = {
  name: "PostV2CoreAccountsIdUnreject",
  method: "POST",
  path: "/v2/core/accounts/{id}/unreject",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/json",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostV2CoreAccountsIdUnrejectInput,
  output: PostV2CoreAccountsIdUnrejectOutput,
  error: PostV2CoreAccountsIdUnrejectError,
};
/**
 * The makeAccountsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeAccountsClient = /* @__PURE__ */ Effect.gen(function* () {
  const client = yield* StripeClient;
  /**
   * The GetV2CoreAccounts function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetV2CoreAccounts = Effect.fn("accounts.GetV2CoreAccounts")(function* (
    input: GetV2CoreAccountsInput,
  ) {
    const response: GetV2CoreAccountsOutput = yield* client.invoke(
      GetV2CoreAccountsOperation,
      input,
    );
    return response;
  });
  /**
   * The PostV2CoreAccounts function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostV2CoreAccounts = Effect.fn("accounts.PostV2CoreAccounts")(
    function* (input: PostV2CoreAccountsInput) {
      const response: PostV2CoreAccountsOutput = yield* client.invoke(
        PostV2CoreAccountsOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The PostV2CoreAccountsAccountIdPersonTokens function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostV2CoreAccountsAccountIdPersonTokens = Effect.fn(
    "accounts.PostV2CoreAccountsAccountIdPersonTokens",
  )(function* (input: PostV2CoreAccountsAccountIdPersonTokensInput) {
    const response: PostV2CoreAccountsAccountIdPersonTokensOutput =
      yield* client.invoke(
        PostV2CoreAccountsAccountIdPersonTokensOperation,
        input,
      );
    return response;
  });
  /**
   * The GetV2CoreAccountsAccountIdPersonTokensId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetV2CoreAccountsAccountIdPersonTokensId = Effect.fn(
    "accounts.GetV2CoreAccountsAccountIdPersonTokensId",
  )(function* (input: GetV2CoreAccountsAccountIdPersonTokensIdInput) {
    const response: GetV2CoreAccountsAccountIdPersonTokensIdOutput =
      yield* client.invoke(
        GetV2CoreAccountsAccountIdPersonTokensIdOperation,
        input,
      );
    return response;
  });
  /**
   * The GetV2CoreAccountsAccountIdPersons function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetV2CoreAccountsAccountIdPersons = Effect.fn(
    "accounts.GetV2CoreAccountsAccountIdPersons",
  )(function* (input: GetV2CoreAccountsAccountIdPersonsInput) {
    const response: GetV2CoreAccountsAccountIdPersonsOutput =
      yield* client.invoke(GetV2CoreAccountsAccountIdPersonsOperation, input);
    return response;
  });
  /**
   * The PostV2CoreAccountsAccountIdPersons function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostV2CoreAccountsAccountIdPersons = Effect.fn(
    "accounts.PostV2CoreAccountsAccountIdPersons",
  )(function* (input: PostV2CoreAccountsAccountIdPersonsInput) {
    const response: PostV2CoreAccountsAccountIdPersonsOutput =
      yield* client.invoke(PostV2CoreAccountsAccountIdPersonsOperation, input);
    return response;
  });
  /**
   * The GetV2CoreAccountsAccountIdPersonsId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetV2CoreAccountsAccountIdPersonsId = Effect.fn(
    "accounts.GetV2CoreAccountsAccountIdPersonsId",
  )(function* (input: GetV2CoreAccountsAccountIdPersonsIdInput) {
    const response: GetV2CoreAccountsAccountIdPersonsIdOutput =
      yield* client.invoke(GetV2CoreAccountsAccountIdPersonsIdOperation, input);
    return response;
  });
  /**
   * The PostV2CoreAccountsAccountIdPersonsId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostV2CoreAccountsAccountIdPersonsId = Effect.fn(
    "accounts.PostV2CoreAccountsAccountIdPersonsId",
  )(function* (input: PostV2CoreAccountsAccountIdPersonsIdInput) {
    const response: PostV2CoreAccountsAccountIdPersonsIdOutput =
      yield* client.invoke(
        PostV2CoreAccountsAccountIdPersonsIdOperation,
        input,
      );
    return response;
  });
  /**
   * The DeleteV2CoreAccountsAccountIdPersonsId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const DeleteV2CoreAccountsAccountIdPersonsId = Effect.fn(
    "accounts.DeleteV2CoreAccountsAccountIdPersonsId",
  )(function* (input: DeleteV2CoreAccountsAccountIdPersonsIdInput) {
    const response: DeleteV2CoreAccountsAccountIdPersonsIdOutput =
      yield* client.invoke(
        DeleteV2CoreAccountsAccountIdPersonsIdOperation,
        input,
      );
    return response;
  });
  /**
   * The GetV2CoreAccountsId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetV2CoreAccountsId = Effect.fn("accounts.GetV2CoreAccountsId")(
    function* (input: GetV2CoreAccountsIdInput) {
      const response: GetV2CoreAccountsIdOutput = yield* client.invoke(
        GetV2CoreAccountsIdOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The PostV2CoreAccountsId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostV2CoreAccountsId = Effect.fn("accounts.PostV2CoreAccountsId")(
    function* (input: PostV2CoreAccountsIdInput) {
      const response: PostV2CoreAccountsIdOutput = yield* client.invoke(
        PostV2CoreAccountsIdOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The PostV2CoreAccountsIdClose function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostV2CoreAccountsIdClose = Effect.fn(
    "accounts.PostV2CoreAccountsIdClose",
  )(function* (input: PostV2CoreAccountsIdCloseInput) {
    const response: PostV2CoreAccountsIdCloseOutput = yield* client.invoke(
      PostV2CoreAccountsIdCloseOperation,
      input,
    );
    return response;
  });
  /**
   * The PostV2CoreAccountsIdReject function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostV2CoreAccountsIdReject = Effect.fn(
    "accounts.PostV2CoreAccountsIdReject",
  )(function* (input: PostV2CoreAccountsIdRejectInput) {
    const response: PostV2CoreAccountsIdRejectOutput = yield* client.invoke(
      PostV2CoreAccountsIdRejectOperation,
      input,
    );
    return response;
  });
  /**
   * The PostV2CoreAccountsIdUnreject function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostV2CoreAccountsIdUnreject = Effect.fn(
    "accounts.PostV2CoreAccountsIdUnreject",
  )(function* (input: PostV2CoreAccountsIdUnrejectInput) {
    const response: PostV2CoreAccountsIdUnrejectOutput = yield* client.invoke(
      PostV2CoreAccountsIdUnrejectOperation,
      input,
    );
    return response;
  });
  return {
    GetV2CoreAccounts,
    PostV2CoreAccounts,
    PostV2CoreAccountsAccountIdPersonTokens,
    GetV2CoreAccountsAccountIdPersonTokensId,
    GetV2CoreAccountsAccountIdPersons,
    PostV2CoreAccountsAccountIdPersons,
    GetV2CoreAccountsAccountIdPersonsId,
    PostV2CoreAccountsAccountIdPersonsId,
    DeleteV2CoreAccountsAccountIdPersonsId,
    GetV2CoreAccountsId,
    PostV2CoreAccountsId,
    PostV2CoreAccountsIdClose,
    PostV2CoreAccountsIdReject,
    PostV2CoreAccountsIdUnreject,
  };
});
