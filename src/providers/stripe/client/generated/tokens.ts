// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeerror } from "./models/common.js";
import { Stripetoken } from "./models/paymentSources.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const PostTokensInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    account: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          business_type: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("company"),
              Schema.Literal("government_entity"),
              Schema.Literal("individual"),
              Schema.Literal("non_profit"),
            ]),
          ),
          company: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                address: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      city: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(100)),
                      ),
                      country: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                      line1: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(200)),
                      ),
                      line2: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(200)),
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
                  ).annotate({ title: "legal_entity_and_kyc_address_specs" }),
                ),
                address_kana: Schema.optionalKey(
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
                      town: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "japan_address_kana_specs" }),
                ),
                address_kanji: Schema.optionalKey(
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
                      town: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "japan_address_kanji_specs" }),
                ),
                administrative_address: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      city: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(100)),
                      ),
                      country: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                      line1: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(200)),
                      ),
                      line2: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(200)),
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
                  ).annotate({ title: "address_specs" }),
                ),
                directors_provided: Schema.optionalKey(Schema.Boolean),
                directorship_declaration: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      date: Schema.optionalKey(
                        Schema.Number.annotate({ format: "unix-time" }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                      ),
                      ip: Schema.optionalKey(
                        Schema.String.check(Schema.isMinCodePoints(2)),
                      ),
                      user_agent: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "company_directorship_declaration" }),
                ),
                executives_provided: Schema.optionalKey(Schema.Boolean),
                export_license_id: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                export_purpose_code: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                name: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(200)),
                ),
                name_kana: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(200)),
                ),
                name_kanji: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(200)),
                ),
                owners_provided: Schema.optionalKey(Schema.Boolean),
                ownership_declaration: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      date: Schema.optionalKey(
                        Schema.Number.annotate({ format: "unix-time" }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                      ),
                      ip: Schema.optionalKey(
                        Schema.String.check(Schema.isMinCodePoints(2)),
                      ),
                      user_agent: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "company_ownership_declaration" }),
                ),
                ownership_declaration_shown_and_signed: Schema.optionalKey(
                  Schema.Boolean,
                ),
                ownership_exemption_reason: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal(""),
                    Schema.Literal(
                      "qualified_entity_exceeds_ownership_threshold",
                    ),
                    Schema.Literal("qualifies_as_financial_institution"),
                  ]),
                ),
                phone: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                physical_address: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      city: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(100)),
                      ),
                      country: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                      line1: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(200)),
                      ),
                      line2: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(200)),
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
                  ).annotate({ title: "address_specs" }),
                ),
                principal_place_of_business: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      city: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(100)),
                      ),
                      country: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                      line1: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(200)),
                      ),
                      line2: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(200)),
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
                  ).annotate({ title: "address_specs" }),
                ),
                registration_date: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        day: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                          Schema.isLessThanOrEqualTo(31).annotate({
                            expected: "a value less than or equal to 31",
                          }),
                        ),
                        month: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                          Schema.isLessThanOrEqualTo(12).annotate({
                            expected: "a value less than or equal to 12",
                          }),
                        ),
                        year: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1000).annotate({
                            expected: "a value greater than or equal to 1000",
                          }),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "registration_date_specs" }),
                    Schema.Literal(""),
                  ]),
                ),
                registration_number: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                representative_declaration: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      date: Schema.optionalKey(
                        Schema.Number.annotate({ format: "unix-time" }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                      ),
                      ip: Schema.optionalKey(
                        Schema.String.check(Schema.isMinCodePoints(2)),
                      ),
                      user_agent: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "company_representative_declaration" }),
                ),
                structure: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal(""),
                    Schema.Literal("free_zone_establishment"),
                    Schema.Literal("free_zone_llc"),
                    Schema.Literal("government_instrumentality"),
                    Schema.Literal("governmental_unit"),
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
                    Schema.Literal("public_partnership"),
                    Schema.Literal("registered_charity"),
                    Schema.Literal("single_member_llc"),
                    Schema.Literal("sole_establishment"),
                    Schema.Literal("sole_proprietorship"),
                    Schema.Literal("tax_exempt_government_instrumentality"),
                    Schema.Literal("unincorporated_association"),
                    Schema.Literal("unincorporated_non_profit"),
                    Schema.Literal("unincorporated_partnership"),
                  ]),
                ),
                tax_id: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                tax_id_registrar: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                vat_id: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                verification: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      document: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            back: Schema.optionalKey(
                              Schema.String.check(Schema.isMaxCodePoints(500)),
                            ),
                            front: Schema.optionalKey(
                              Schema.String.check(Schema.isMaxCodePoints(500)),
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
            ).annotate({ title: "connect_js_account_token_company_specs" }),
          ),
          individual: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                address: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      city: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(100)),
                      ),
                      country: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                      line1: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(200)),
                      ),
                      line2: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(200)),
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
                  ).annotate({ title: "address_specs" }),
                ),
                address_kana: Schema.optionalKey(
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
                      town: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "japan_address_kana_specs" }),
                ),
                address_kanji: Schema.optionalKey(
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
                      town: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "japan_address_kanji_specs" }),
                ),
                dob: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        day: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                          Schema.isLessThanOrEqualTo(31).annotate({
                            expected: "a value less than or equal to 31",
                          }),
                        ),
                        month: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                          Schema.isLessThanOrEqualTo(12).annotate({
                            expected: "a value less than or equal to 12",
                          }),
                        ),
                        year: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1900).annotate({
                            expected: "a value greater than or equal to 1900",
                          }),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "date_of_birth_specs" }),
                    Schema.Literal(""),
                  ]),
                ),
                email: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(800)),
                ),
                first_name: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(100)),
                ),
                first_name_kana: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                first_name_kanji: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                full_name_aliases: Schema.optionalKey(
                  Schema.Union([
                    Schema.Array(
                      Schema.String.check(Schema.isMaxCodePoints(300)),
                    ),
                    Schema.Literal(""),
                  ]),
                ),
                gender: Schema.optionalKey(Schema.String),
                id_number: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                id_number_secondary: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                last_name: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(100)),
                ),
                last_name_kana: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                last_name_kanji: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                maiden_name: Schema.optionalKey(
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
                phone: Schema.optionalKey(Schema.String),
                political_exposure: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("existing"),
                    Schema.Literal("none"),
                  ]),
                ),
                registered_address: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      city: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(100)),
                      ),
                      country: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                      line1: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(200)),
                      ),
                      line2: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(200)),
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
                  ).annotate({ title: "address_specs" }),
                ),
                relationship: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      director: Schema.optionalKey(Schema.Boolean),
                      executive: Schema.optionalKey(Schema.Boolean),
                      owner: Schema.optionalKey(Schema.Boolean),
                      percent_ownership: Schema.optionalKey(
                        Schema.Union([
                          Schema.Number.check(
                            Schema.isFinite(),
                            Schema.isGreaterThanOrEqualTo(0).annotate({
                              expected: "a value greater than or equal to 0",
                            }),
                            Schema.isLessThanOrEqualTo(100).annotate({
                              expected: "a value less than or equal to 100",
                            }),
                          ),
                          Schema.Literal(""),
                        ]),
                      ),
                      title: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "individual_relationship_specs" }),
                ),
                ssn_last_4: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                verification: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      additional_document: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            back: Schema.optionalKey(
                              Schema.String.check(Schema.isMaxCodePoints(500)),
                            ),
                            front: Schema.optionalKey(
                              Schema.String.check(Schema.isMaxCodePoints(500)),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({
                          title: "person_verification_document_specs",
                        }),
                      ),
                      document: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            back: Schema.optionalKey(
                              Schema.String.check(Schema.isMaxCodePoints(500)),
                            ),
                            front: Schema.optionalKey(
                              Schema.String.check(Schema.isMaxCodePoints(500)),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({
                          title: "person_verification_document_specs",
                        }),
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
            ).annotate({ title: "individual_specs" }),
          ),
          tos_shown_and_accepted: Schema.optionalKey(Schema.Boolean),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "connect_js_account_token_specs",
        description: "Information for the account this token represents.",
      }),
    ),
    bank_account: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          account_holder_name: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          account_holder_type: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("company"),
              Schema.Literal("individual"),
            ]),
          ),
          account_number: Schema.String.check(Schema.isMaxCodePoints(5000)),
          account_type: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("checking"),
              Schema.Literal("futsu"),
              Schema.Literal("savings"),
              Schema.Literal("toza"),
            ]),
          ),
          country: Schema.String.check(Schema.isMaxCodePoints(5000)),
          currency: Schema.optionalKey(
            Schema.String.annotate({ format: "currency" }),
          ),
          payment_method: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          routing_number: Schema.optionalKey(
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
        title: "token_create_bank_account",
        description: "The bank account this token will represent.",
      }),
    ),
    card: Schema.optionalKey(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            address_city: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            address_country: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            address_line1: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            address_line2: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            address_state: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            address_zip: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            currency: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            cvc: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            exp_month: Schema.String.check(Schema.isMaxCodePoints(5000)),
            exp_year: Schema.String.check(Schema.isMaxCodePoints(5000)),
            name: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            networks: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  preferred: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("cartes_bancaires"),
                      Schema.Literal("mastercard"),
                      Schema.Literal("visa"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "networks_param_specs" }),
            ),
            number: Schema.String.check(Schema.isMaxCodePoints(5000)),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "credit_card_specs" }),
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ]).annotate({
        description:
          "The card this token will represent. If you also pass in a customer, the card must be the ID of a card belonging to the customer. Otherwise, if you do not pass in a customer, this is a dictionary containing a user's credit card details, with the options described below.",
      }),
    ),
    customer: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Create a token for the customer, which is owned by the application's account. You can only use this with an [OAuth access token](https://docs.stripe.com/connect/standard-accounts) or [Stripe-Account header](https://docs.stripe.com/connect/authentication). Learn more about [cloning saved payment methods](https://docs.stripe.com/connect/cloning-saved-payment-methods).",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    cvc_update: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          cvc: Schema.String.check(Schema.isMaxCodePoints(5000)),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "cvc_params",
        description: "The updated CVC value this token represents.",
      }),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    person: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          additional_tos_acceptances: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                account: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      date: Schema.optionalKey(
                        Schema.Number.annotate({ format: "unix-time" }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                      ),
                      ip: Schema.optionalKey(
                        Schema.String.check(Schema.isMinCodePoints(2)),
                      ),
                      user_agent: Schema.optionalKey(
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
                  ).annotate({ title: "settings_terms_of_service_specs" }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "person_additional_tos_acceptances_specs" }),
          ),
          address: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                city: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(100)),
                ),
                country: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                line1: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(200)),
                ),
                line2: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(200)),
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
            ).annotate({ title: "legal_entity_and_kyc_address_specs" }),
          ),
          address_kana: Schema.optionalKey(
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
                town: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "japan_address_kana_specs" }),
          ),
          address_kanji: Schema.optionalKey(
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
                town: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "japan_address_kanji_specs" }),
          ),
          dob: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  day: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                    Schema.isLessThanOrEqualTo(31).annotate({
                      expected: "a value less than or equal to 31",
                    }),
                  ),
                  month: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                    Schema.isLessThanOrEqualTo(12).annotate({
                      expected: "a value less than or equal to 12",
                    }),
                  ),
                  year: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1900).annotate({
                      expected: "a value greater than or equal to 1900",
                    }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "date_of_birth_specs" }),
              Schema.Literal(""),
            ]),
          ),
          documents: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                company_authorization: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      files: Schema.optionalKey(
                        Schema.Array(
                          Schema.Union([
                            Schema.String.check(Schema.isMaxCodePoints(500)),
                            Schema.Literal(""),
                          ]),
                        ),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "documents_param" }),
                ),
                passport: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      files: Schema.optionalKey(
                        Schema.Array(
                          Schema.Union([
                            Schema.String.check(Schema.isMaxCodePoints(500)),
                            Schema.Literal(""),
                          ]),
                        ),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "documents_param" }),
                ),
                visa: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      files: Schema.optionalKey(
                        Schema.Array(
                          Schema.Union([
                            Schema.String.check(Schema.isMaxCodePoints(500)),
                            Schema.Literal(""),
                          ]),
                        ),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "documents_param" }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "person_documents_specs" }),
          ),
          email: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(800)),
          ),
          first_name: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          first_name_kana: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          first_name_kanji: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          full_name_aliases: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
              Schema.Literal(""),
            ]),
          ),
          gender: Schema.optionalKey(Schema.String),
          id_number: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          id_number_secondary: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          last_name: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          last_name_kana: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          last_name_kanji: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          maiden_name: Schema.optionalKey(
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
          nationality: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          phone: Schema.optionalKey(Schema.String),
          political_exposure: Schema.optionalKey(
            Schema.Union([Schema.Literal("existing"), Schema.Literal("none")]),
          ),
          registered_address: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                city: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(100)),
                ),
                country: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                line1: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(200)),
                ),
                line2: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(200)),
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
            ).annotate({ title: "address_specs" }),
          ),
          relationship: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                authorizer: Schema.optionalKey(Schema.Boolean),
                director: Schema.optionalKey(Schema.Boolean),
                executive: Schema.optionalKey(Schema.Boolean),
                legal_guardian: Schema.optionalKey(Schema.Boolean),
                owner: Schema.optionalKey(Schema.Boolean),
                percent_ownership: Schema.optionalKey(
                  Schema.Union([
                    Schema.Number.check(
                      Schema.isFinite(),
                      Schema.isGreaterThanOrEqualTo(0).annotate({
                        expected: "a value greater than or equal to 0",
                      }),
                      Schema.isLessThanOrEqualTo(100).annotate({
                        expected: "a value less than or equal to 100",
                      }),
                    ),
                    Schema.Literal(""),
                  ]),
                ),
                representative: Schema.optionalKey(Schema.Boolean),
                title: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "relationship_specs" }),
          ),
          ssn_last_4: Schema.optionalKey(Schema.String),
          us_cfpb_data: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                ethnicity_details: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      ethnicity: Schema.optionalKey(
                        Schema.Array(
                          Schema.Union([
                            Schema.Literal("cuban"),
                            Schema.Literal("hispanic_or_latino"),
                            Schema.Literal("mexican"),
                            Schema.Literal("not_hispanic_or_latino"),
                            Schema.Literal("other_hispanic_or_latino"),
                            Schema.Literal("prefer_not_to_answer"),
                            Schema.Literal("puerto_rican"),
                          ]),
                        ),
                      ),
                      ethnicity_other: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "us_cfpb_ethnicity_details_specs" }),
                ),
                race_details: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      race: Schema.optionalKey(
                        Schema.Array(
                          Schema.Union([
                            Schema.Literal("african_american"),
                            Schema.Literal("american_indian_or_alaska_native"),
                            Schema.Literal("asian"),
                            Schema.Literal("asian_indian"),
                            Schema.Literal("black_or_african_american"),
                            Schema.Literal("chinese"),
                            Schema.Literal("ethiopian"),
                            Schema.Literal("filipino"),
                            Schema.Literal("guamanian_or_chamorro"),
                            Schema.Literal("haitian"),
                            Schema.Literal("jamaican"),
                            Schema.Literal("japanese"),
                            Schema.Literal("korean"),
                            Schema.Literal("native_hawaiian"),
                            Schema.Literal(
                              "native_hawaiian_or_other_pacific_islander",
                            ),
                            Schema.Literal("nigerian"),
                            Schema.Literal("other_asian"),
                            Schema.Literal("other_black_or_african_american"),
                            Schema.Literal("other_pacific_islander"),
                            Schema.Literal("prefer_not_to_answer"),
                            Schema.Literal("samoan"),
                            Schema.Literal("somali"),
                            Schema.Literal("vietnamese"),
                            Schema.Literal("white"),
                          ]),
                        ),
                      ),
                      race_other: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "us_cfpb_race_details_specs" }),
                ),
                self_identified_gender: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "us_cfpb_data_specs" }),
          ),
          verification: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                additional_document: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      back: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(500)),
                      ),
                      front: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(500)),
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
                        Schema.String.check(Schema.isMaxCodePoints(500)),
                      ),
                      front: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(500)),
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
        title: "person_token_specs",
        description: "Information for the person this token represents.",
      }),
    ),
    pii: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          id_number: Schema.optionalKey(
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
        title: "pii_token_specs",
        description: "The PII this token represents.",
      }),
    ),
  }),
);
export type PostTokensInput = typeof PostTokensInput.Type;
export const GetTokensTokenInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    token: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type GetTokensTokenInput = typeof GetTokensTokenInput.Type;
export const PostTokensError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type PostTokensError = typeof PostTokensError.Type;
export const GetTokensTokenError = PostTokensError;
export type GetTokensTokenError = typeof GetTokensTokenError.Type;
export const PostTokensOutput = /* @__PURE__ */ initializeSchema(
  () => Stripetoken,
);
export type PostTokensOutput = typeof PostTokensOutput.Type;
export const GetTokensTokenOutput = PostTokensOutput;
export type GetTokensTokenOutput = typeof GetTokensTokenOutput.Type;

/**
 * The PostTokensOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTokensOperation: StripeOperation & {
  readonly input: typeof PostTokensInput;
  readonly output: typeof PostTokensOutput;
  readonly error: typeof PostTokensError;
} = {
  name: "PostTokens",
  method: "POST",
  path: "/v1/tokens",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTokensInput,
  output: PostTokensOutput,
  error: PostTokensError,
};
/**
 * The GetTokensTokenOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTokensTokenOperation: StripeOperation & {
  readonly input: typeof GetTokensTokenInput;
  readonly output: typeof GetTokensTokenOutput;
  readonly error: typeof GetTokensTokenError;
} = {
  name: "GetTokensToken",
  method: "GET",
  path: "/v1/tokens/{token}",
  pathParameters: ["token"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTokensTokenInput,
  output: GetTokensTokenOutput,
  error: GetTokensTokenError,
};
/**
 * The makeTokensClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeTokensClient = /* @__PURE__ */ Effect.gen(function* () {
  const client = yield* StripeClient;
  /**
   * The PostTokens function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostTokens = Effect.fn("tokens.PostTokens")(function* (
    input: PostTokensInput,
  ) {
    const response: PostTokensOutput = yield* client.invoke(
      PostTokensOperation,
      input,
    );
    return response;
  });
  /**
   * The GetTokensToken function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetTokensToken = Effect.fn("tokens.GetTokensToken")(function* (
    input: GetTokensTokenInput,
  ) {
    const response: GetTokensTokenOutput = yield* client.invoke(
      GetTokensTokenOperation,
      input,
    );
    return response;
  });
  return {
    PostTokens,
    GetTokensToken,
  };
});
