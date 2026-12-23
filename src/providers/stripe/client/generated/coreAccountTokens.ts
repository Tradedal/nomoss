// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripev2_core_account_token } from "./models/v2Accounts.js";
import {
  Stripev2_error,
  Stripev2_error_account_rate_limit_exceeded,
  Stripev2_error_non_connect_platform_accounts_v2_access_blocked,
  Stripev2_error_not_found,
  Stripev2_error_platform_registration_required,
  Stripev2_error_token_must_be_created_with_publishable_key,
} from "./models/v2Errors.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const PostV2CoreAccountTokensInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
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
                        attested: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "A boolean indicating if the directors information has been attested.",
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
                        "This hash is used to attest that the directors information provided to Stripe is both current and correct; IP, date, and User Agent are expanded by Stripe.",
                    }),
                  ),
                  ownership_declaration: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        attested: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "A boolean indicating if the beneficial owner information has been attested.",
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
                        "This hash is used to attest that the beneficial owner information provided to Stripe is both current and correct; IP, date, and User Agent are expanded by Stripe.",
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
                        attested: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "A boolean indicating if the representative is authorized to act as the representative of their legal entity.",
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
                        "This hash is used to attest that the representative is authorized to act as the representative of their legal entity; IP, date, and User Agent are expanded by Stripe.",
                    }),
                  ),
                  terms_of_service: Schema.optionalKey(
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
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({
                            description:
                              "Details on the Account's acceptance of the [Stripe Services Agreement]; IP, date, and User Agent are expanded by Stripe.",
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
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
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
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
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
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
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
            entity_type: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("company"),
                Schema.Literal("government_entity"),
                Schema.Literal("individual"),
                Schema.Literal("non_profit"),
              ]).annotate({ description: "The entity type." }),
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
    }),
);
export type PostV2CoreAccountTokensInput =
  typeof PostV2CoreAccountTokensInput.Type;
export const GetV2CoreAccountTokensIdInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      id: Schema.String,
    }),
);
export type GetV2CoreAccountTokensIdInput =
  typeof GetV2CoreAccountTokensIdInput.Type;
export const PostV2CoreAccountTokensOutput = /* @__PURE__ */ initializeSchema(
  () => Stripev2_core_account_token,
);
export type PostV2CoreAccountTokensOutput =
  typeof PostV2CoreAccountTokensOutput.Type;
export const GetV2CoreAccountTokensIdOutput = PostV2CoreAccountTokensOutput;
export type GetV2CoreAccountTokensIdOutput =
  typeof GetV2CoreAccountTokensIdOutput.Type;
export const GetV2CoreAccountTokensIdError = /* @__PURE__ */ initializeSchema(
  () =>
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
export type GetV2CoreAccountTokensIdError =
  typeof GetV2CoreAccountTokensIdError.Type;
export const PostV2CoreAccountTokensError = /* @__PURE__ */ initializeSchema(
  () =>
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
export type PostV2CoreAccountTokensError =
  typeof PostV2CoreAccountTokensError.Type;

/**
 * The PostV2CoreAccountTokensOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostV2CoreAccountTokensOperation: StripeOperation & {
  readonly input: typeof PostV2CoreAccountTokensInput;
  readonly output: typeof PostV2CoreAccountTokensOutput;
  readonly error: typeof PostV2CoreAccountTokensError;
} = {
  name: "PostV2CoreAccountTokens",
  method: "POST",
  path: "/v2/core/account_tokens",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/json",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostV2CoreAccountTokensInput,
  output: PostV2CoreAccountTokensOutput,
  error: PostV2CoreAccountTokensError,
};
/**
 * The GetV2CoreAccountTokensIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetV2CoreAccountTokensIdOperation: StripeOperation & {
  readonly input: typeof GetV2CoreAccountTokensIdInput;
  readonly output: typeof GetV2CoreAccountTokensIdOutput;
  readonly error: typeof GetV2CoreAccountTokensIdError;
} = {
  name: "GetV2CoreAccountTokensId",
  method: "GET",
  path: "/v2/core/account_tokens/{id}",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetV2CoreAccountTokensIdInput,
  output: GetV2CoreAccountTokensIdOutput,
  error: GetV2CoreAccountTokensIdError,
};
/**
 * The makeCoreAccountTokensClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeCoreAccountTokensClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The PostV2CoreAccountTokens function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostV2CoreAccountTokens = Effect.fn(
      "coreAccountTokens.PostV2CoreAccountTokens",
    )(function* (input: PostV2CoreAccountTokensInput) {
      const response: PostV2CoreAccountTokensOutput = yield* client.invoke(
        PostV2CoreAccountTokensOperation,
        input,
      );
      return response;
    });
    /**
     * The GetV2CoreAccountTokensId function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetV2CoreAccountTokensId = Effect.fn(
      "coreAccountTokens.GetV2CoreAccountTokensId",
    )(function* (input: GetV2CoreAccountTokensIdInput) {
      const response: GetV2CoreAccountTokensIdOutput = yield* client.invoke(
        GetV2CoreAccountTokensIdOperation,
        input,
      );
      return response;
    });
    return {
      PostV2CoreAccountTokens,
      GetV2CoreAccountTokensId,
    };
  },
);
