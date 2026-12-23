// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core/resource/model";
import {
  StripeV1AccountPropsSchemaInputResourceInputAlternatives,
  StripeV1AccountPropsSchemaInputResourceInputAlternatives_1,
  StripeV1AccountPropsSchemaInputResourceInputAlternatives_2,
  StripeV1AccountPropsSchemaInputResourceInputAlternatives_3,
  StripeV1AccountPropsSchemaInputResourceInputAlternatives_4,
  StripeV1AccountPropsSchemaInputResourceInputAlternatives_5,
  StripeV1AccountPropsSchemaInputResourceInputAlternatives_6,
  StripeV1AccountPropsSchemaInputResourceInputAlternatives_7,
  StripeV1AccountPropsSchemaInputResourceInputAlternatives_8,
  StripeV1AccountPropsSchemaInputResourceInputAlternatives_9,
  StripeV1AccountPropsSchemaInputResourceInputAlternatives_10,
  StripeV1AccountPropsSchemaInputResourceInputItems,
  StripeV1AccountPropsSchemaInputResourceInputProperties,
  StripeV1AccountPropsSchemaInputResourceInputProperties_1,
  StripeV1AccountPropsSchemaInputResourceInputProperties_2,
  StripeV1AccountPropsSchemaInputResourceInputProperties_3,
  StripeV1AccountPropsSchemaInputResourceInputProperties_4,
  StripeV1AccountPropsSchemaInputResourceInputProperties_5,
  StripeV1AccountPropsSchemaInputResourceInputProperties_6,
  StripeV1AccountPropsSchemaInputResourceInputProperties_7,
  StripeV1AccountPropsSchemaInputResourceInputProperties_8,
  StripeV1AccountPropsSchemaInputResourceInputProperties_9,
  StripeV1AccountPropsSchemaInputResourceInputProperties_10,
  StripeV1AccountPropsSchemaInputResourceInputProperties_11,
  StripeV1AccountPropsSchemaInputResourceInputProperties_12,
  StripeV1AccountPropsSchemaInputResourceInputProperties_13,
  StripeV1AccountPropsSchemaInputResourceInputProperties_14,
  StripeV1AccountPropsSchemaInputResourceInputProperties_15,
  StripeV1AccountPropsSchemaInputResourceInputProperties_16,
  StripeV1AccountPropsSchemaInputResourceInputProperties_17,
  StripeV1AccountPropsSchemaInputResourceInputProperties_18,
  StripeV1AccountPropsSchemaInputResourceInputProperties_19,
  StripeV1AccountPropsSchemaInputResourceInputProperties_20,
  StripeV1AccountPropsSchemaInputResourceInputProperties_21,
  StripeV1AccountPropsSchemaInputResourceInputProperties_22,
  StripeV1AccountPropsSchemaInputResourceInputProperties_23,
  StripeV1AccountPropsSchemaInputResourceInputProperties_24,
  StripeV1AccountPropsSchemaInputResourceInputProperties_25,
  StripeV1AccountPropsSchemaInputResourceInputProperties_26,
  StripeV1AccountPropsSchemaInputResourceInputProperties_27,
  StripeV1AccountPropsSchemaInputResourceInputProperties_28,
} from "./StripeV1AccountPropsValidators.js";

export type StripeV1AccountProps = {
  readonly account_token?: string;
  readonly bank_account?: StripeV1AccountPropsSchemaInputResourceInputAlternatives;
  readonly business_profile?: StripeV1AccountPropsSchemaInputResourceInputProperties;
  readonly business_type?: StripeV1AccountPropsSchemaInputResourceInputAlternatives_1;
  readonly capabilities?: StripeV1AccountPropsSchemaInputResourceInputProperties_1;
  readonly company?: {
    readonly address?: StripeV1AccountPropsSchemaInputResourceInputProperties_2;
    readonly address_kana?: StripeV1AccountPropsSchemaInputResourceInputProperties_3;
    readonly address_kanji?: StripeV1AccountPropsSchemaInputResourceInputProperties_4;
    readonly administrative_address?: StripeV1AccountPropsSchemaInputResourceInputProperties_5;
    readonly directors_provided?: boolean;
    readonly directorship_declaration?: StripeV1AccountPropsSchemaInputResourceInputProperties_6;
    readonly executives_provided?: boolean;
    readonly export_license_id?: string;
    readonly export_purpose_code?: string;
    readonly name?: string;
    readonly name_kana?: string;
    readonly name_kanji?: string;
    readonly owners_provided?: boolean;
    readonly ownership_declaration?: StripeV1AccountPropsSchemaInputResourceInputProperties_7;
    readonly ownership_exemption_reason?: StripeV1AccountPropsSchemaInputResourceInputAlternatives_2;
    readonly phone?: string;
    readonly physical_address?: StripeV1AccountPropsSchemaInputResourceInputProperties_8;
    readonly principal_place_of_business?: StripeV1AccountPropsSchemaInputResourceInputProperties_9;
    readonly registration_date?: StripeV1AccountPropsSchemaInputResourceInputAlternatives_3;
    readonly registration_number?: string;
    readonly representative_declaration?: StripeV1AccountPropsSchemaInputResourceInputProperties_10;
    readonly structure?: StripeV1AccountPropsSchemaInputResourceInputAlternatives_4;
    readonly tax_id?: string;
    readonly tax_id_registrar?: string;
    readonly vat_id?: string;
    readonly verification?: {
      readonly document?: {
        readonly back?: string;
        readonly front?: string;
      } & { readonly [x: string]: Schema.Json };
    } & { readonly [x: string]: Schema.Json };
  } & { readonly [x: string]: Schema.Json };
  readonly controller?: StripeV1AccountPropsSchemaInputResourceInputProperties_11;
  readonly country?: string;
  readonly default_currency?: string;
  readonly documents?: StripeV1AccountPropsSchemaInputResourceInputProperties_12;
  readonly email?: string;
  readonly expand?: StripeV1AccountPropsSchemaInputResourceInputItems;
  readonly external_account?: string;
  readonly groups?: StripeV1AccountPropsSchemaInputResourceInputProperties_13;
  readonly individual?: {
    readonly address?: StripeV1AccountPropsSchemaInputResourceInputProperties_14;
    readonly address_kana?: StripeV1AccountPropsSchemaInputResourceInputProperties_15;
    readonly address_kanji?: StripeV1AccountPropsSchemaInputResourceInputProperties_16;
    readonly dob?: StripeV1AccountPropsSchemaInputResourceInputAlternatives_5;
    readonly email?: string;
    readonly first_name?: string;
    readonly first_name_kana?: string;
    readonly first_name_kanji?: string;
    readonly full_name_aliases?: StripeV1AccountPropsSchemaInputResourceInputAlternatives_6;
    readonly gender?: string;
    readonly id_number?: string;
    readonly id_number_secondary?: string;
    readonly last_name?: string;
    readonly last_name_kana?: string;
    readonly last_name_kanji?: string;
    readonly maiden_name?: string;
    readonly metadata?: StripeV1AccountPropsSchemaInputResourceInputAlternatives_7;
    readonly phone?: string;
    readonly political_exposure?: StripeV1AccountPropsSchemaInputResourceInputAlternatives_8;
    readonly registered_address?: StripeV1AccountPropsSchemaInputResourceInputProperties_17;
    readonly relationship?: StripeV1AccountPropsSchemaInputResourceInputProperties_18;
    readonly ssn_last_4?: string;
    readonly verification?: {
      readonly additional_document?: {
        readonly back?: string;
        readonly front?: string;
      } & { readonly [x: string]: Schema.Json };
      readonly document?: {
        readonly back?: string;
        readonly front?: string;
      } & { readonly [x: string]: Schema.Json };
    } & { readonly [x: string]: Schema.Json };
  } & { readonly [x: string]: Schema.Json };
  readonly metadata?: StripeV1AccountPropsSchemaInputResourceInputAlternatives_9;
  readonly settings?: {
    readonly bacs_debit_payments?: StripeV1AccountPropsSchemaInputResourceInputProperties_19;
    readonly branding?: {
      readonly icon?: string;
      readonly logo?: string;
      readonly primary_color?: string;
      readonly secondary_color?: string;
    } & { readonly [x: string]: Schema.Json };
    readonly card_issuing?: StripeV1AccountPropsSchemaInputResourceInputProperties_20;
    readonly card_payments?: StripeV1AccountPropsSchemaInputResourceInputProperties_21;
    readonly invoices?: StripeV1AccountPropsSchemaInputResourceInputProperties_22;
    readonly payments?: StripeV1AccountPropsSchemaInputResourceInputProperties_23;
    readonly payouts?: StripeV1AccountPropsSchemaInputResourceInputProperties_24;
    readonly paypay_payments?: StripeV1AccountPropsSchemaInputResourceInputProperties_25;
    readonly sepa_debit_payments?: StripeV1AccountPropsSchemaInputResourceInputProperties_26;
    readonly treasury?: StripeV1AccountPropsSchemaInputResourceInputProperties_27;
  } & { readonly [x: string]: Schema.Json };
  readonly tos_acceptance?: StripeV1AccountPropsSchemaInputResourceInputProperties_28;
  readonly type?: StripeV1AccountPropsSchemaInputResourceInputAlternatives_10;
};

export const StripeV1AccountResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "v1-account",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/V1AccountId"],
  });
export const StripeV1AccountPropsSchema = annotateResourceSchema(
  Schema.Struct({
    account_token: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An [account token](https://docs.stripe.com/api#create_account_token), used to securely provide details to the account.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    bank_account: Schema.optionalKey(
      StripeV1AccountPropsSchemaInputResourceInputAlternatives,
    ),
    business_profile: Schema.optionalKey(
      StripeV1AccountPropsSchemaInputResourceInputProperties,
    ),
    business_type: Schema.optionalKey(
      StripeV1AccountPropsSchemaInputResourceInputAlternatives_1,
    ),
    capabilities: Schema.optionalKey(
      StripeV1AccountPropsSchemaInputResourceInputProperties_1,
    ),
    company: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          address: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputProperties_2,
          ),
          address_kana: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputProperties_3,
          ),
          address_kanji: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputProperties_4,
          ),
          administrative_address: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputProperties_5,
          ),
          directors_provided: Schema.optionalKey(Schema.Boolean),
          directorship_declaration: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputProperties_6,
          ),
          executives_provided: Schema.optionalKey(Schema.Boolean),
          export_license_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
          ),
          export_purpose_code: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(200).annotate({
                expected: "a string with at most 200 code points",
              }),
            ),
          ),
          name_kana: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(200).annotate({
                expected: "a string with at most 200 code points",
              }),
            ),
          ),
          name_kanji: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(200).annotate({
                expected: "a string with at most 200 code points",
              }),
            ),
          ),
          owners_provided: Schema.optionalKey(Schema.Boolean),
          ownership_declaration: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputProperties_7,
          ),
          ownership_exemption_reason: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputAlternatives_2,
          ),
          phone: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
          ),
          physical_address: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputProperties_8,
          ),
          principal_place_of_business: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputProperties_9,
          ),
          registration_date: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputAlternatives_3,
          ),
          registration_number: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
          ),
          representative_declaration: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputProperties_10,
          ),
          structure: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputAlternatives_4,
          ),
          tax_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
          ),
          tax_id_registrar: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
          ),
          vat_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
          ),
          verification: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                document: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      back: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isMaxCodePoints(500).annotate({
                            expected: "a string with at most 500 code points",
                          }),
                        ),
                      ),
                      front: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isMaxCodePoints(500).annotate({
                            expected: "a string with at most 500 code points",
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
                  ).annotate({ title: "verification_document_specs" }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "verification_specs" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "company_specs",
        description:
          "Information about the company or business. This field is available for any `business_type`. Once you create an [Account Link](/api/account_links) or [Account Session](/api/account_sessions), this property can only be updated for accounts where [controller.requirement_collection](/api/accounts/object#account_object-controller-requirement_collection) is `application`, which includes Custom accounts.",
      }),
    ),
    controller: Schema.optionalKey(
      StripeV1AccountPropsSchemaInputResourceInputProperties_11,
    ),
    country: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The country in which the account holder resides, or in which the business is legally established. This should be an ISO 3166-1 alpha-2 country code. For example, if you are in the United States and the business for which you're creating an account is legally represented in Canada, you would use `CA` as the country for the account being created. Available countries include [Stripe's global markets](https://stripe.com/global) as well as countries where [cross-border payouts](https://stripe.com/docs/connect/cross-border-payouts) are supported.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    default_currency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Three-letter ISO currency code representing the default currency for the account. This must be a currency that [Stripe supports in the account's country](https://docs.stripe.com/payouts).",
        format: "currency",
      }),
    ),
    documents: Schema.optionalKey(
      StripeV1AccountPropsSchemaInputResourceInputProperties_12,
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The email address of the account holder. This is only to make the account easier to identify to you. If [controller.requirement_collection](/api/accounts/object#account_object-controller-requirement_collection) is `application`, which includes Custom accounts, Stripe doesn't email the account without your consent.",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(800).annotate({
            expected: "a string with at most 800 code points",
          }),
        ),
    ),
    expand: Schema.optionalKey(
      StripeV1AccountPropsSchemaInputResourceInputItems,
    ),
    external_account: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A card or bank account to attach to the account for receiving [payouts](/connect/bank-debit-card-payouts) (you won’t be able to use it for top-ups). You can provide either a token, like the ones returned by [Stripe.js](/js), or a dictionary, as documented in the `external_account` parameter for [bank account](/api#account_create_bank_account) creation. <br><br>By default, providing an external account sets it as the new default external account for its currency, and deletes the old default if one exists. To add additional external accounts without replacing the existing default for the currency, use the [bank account](/api#account_create_bank_account) or [card creation](/api#account_create_card) APIs. After you create an [Account Link](/api/account_links) or [Account Session](/api/account_sessions), this property can only be updated for accounts where [controller.requirement_collection](/api/accounts/object#account_object-controller-requirement_collection) is `application`, which includes Custom accounts.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    groups: Schema.optionalKey(
      StripeV1AccountPropsSchemaInputResourceInputProperties_13,
    ),
    individual: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          address: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputProperties_14,
          ),
          address_kana: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputProperties_15,
          ),
          address_kanji: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputProperties_16,
          ),
          dob: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputAlternatives_5,
          ),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(800).annotate({
                expected: "a string with at most 800 code points",
              }),
            ),
          ),
          first_name: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(100).annotate({
                expected: "a string with at most 100 code points",
              }),
            ),
          ),
          first_name_kana: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
          ),
          first_name_kanji: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
          ),
          full_name_aliases: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputAlternatives_6,
          ),
          gender: Schema.optionalKey(Schema.String),
          id_number: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
          ),
          id_number_secondary: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
          ),
          last_name: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(100).annotate({
                expected: "a string with at most 100 code points",
              }),
            ),
          ),
          last_name_kana: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
          ),
          last_name_kanji: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
          ),
          maiden_name: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
          ),
          metadata: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputAlternatives_7,
          ),
          phone: Schema.optionalKey(Schema.String),
          political_exposure: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputAlternatives_8,
          ),
          registered_address: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputProperties_17,
          ),
          relationship: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputProperties_18,
          ),
          ssn_last_4: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
          ),
          verification: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                additional_document: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      back: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isMaxCodePoints(500).annotate({
                            expected: "a string with at most 500 code points",
                          }),
                        ),
                      ),
                      front: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isMaxCodePoints(500).annotate({
                            expected: "a string with at most 500 code points",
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
                  ).annotate({ title: "person_verification_document_specs" }),
                ),
                document: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      back: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isMaxCodePoints(500).annotate({
                            expected: "a string with at most 500 code points",
                          }),
                        ),
                      ),
                      front: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isMaxCodePoints(500).annotate({
                            expected: "a string with at most 500 code points",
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
                  ).annotate({ title: "person_verification_document_specs" }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "person_verification_specs" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "individual_specs",
        description:
          "Information about the person represented by the account. This field is null unless `business_type` is set to `individual`. Once you create an [Account Link](/api/account_links) or [Account Session](/api/account_sessions), this property can only be updated for accounts where [controller.requirement_collection](/api/accounts/object#account_object-controller-requirement_collection) is `application`, which includes Custom accounts.",
      }),
    ),
    metadata: Schema.optionalKey(
      StripeV1AccountPropsSchemaInputResourceInputAlternatives_9,
    ),
    settings: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          bacs_debit_payments: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputProperties_19,
          ),
          branding: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                icon: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isMaxCodePoints(5000).annotate({
                      expected: "a string with at most 5000 code points",
                    }),
                  ),
                ),
                logo: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isMaxCodePoints(5000).annotate({
                      expected: "a string with at most 5000 code points",
                    }),
                  ),
                ),
                primary_color: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isMaxCodePoints(5000).annotate({
                      expected: "a string with at most 5000 code points",
                    }),
                  ),
                ),
                secondary_color: Schema.optionalKey(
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
            ).annotate({ title: "branding_settings_specs" }),
          ),
          card_issuing: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputProperties_20,
          ),
          card_payments: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputProperties_21,
          ),
          invoices: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputProperties_22,
          ),
          payments: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputProperties_23,
          ),
          payouts: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputProperties_24,
          ),
          paypay_payments: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputProperties_25,
          ),
          sepa_debit_payments: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputProperties_26,
          ),
          treasury: Schema.optionalKey(
            StripeV1AccountPropsSchemaInputResourceInputProperties_27,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "settings_specs",
        description:
          "Options for customizing how the account functions within Stripe.",
      }),
    ),
    tos_acceptance: Schema.optionalKey(
      StripeV1AccountPropsSchemaInputResourceInputProperties_28,
    ),
    type: Schema.optionalKey(
      StripeV1AccountPropsSchemaInputResourceInputAlternatives_10,
    ),
  }),
  StripeV1AccountResourceSchema,
);
