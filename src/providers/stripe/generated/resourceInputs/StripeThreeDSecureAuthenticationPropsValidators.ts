// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";

export type StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties =
  {
    readonly acquirer_bin: string;
    readonly acquirer_country: string;
    readonly acquirer_merchant_id: string;
    readonly mcc?: string;
    readonly merchant_name?: string;
    readonly requestor_id?: string;
  } & { readonly [x: string]: Schema.Json };
export type StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties_1 =
  {
    readonly browser?: {
      readonly accept_header: string;
      readonly color_depth?: number;
      readonly device_id?: string;
      readonly ip_address: string;
      readonly java_enabled?: boolean;
      readonly javascript_enabled: boolean;
      readonly language: string;
      readonly screen_height?: number;
      readonly screen_width?: number;
      readonly timezone_offset?: number;
      readonly user_agent: string;
    } & { readonly [x: string]: Schema.Json };
    readonly three_r_i?: {
      readonly previous_authentication: string;
      readonly type:
        | "delayed_shipment"
        | "other_payment"
        | "recurring"
        | "split_shipment";
    } & { readonly [x: string]: Schema.Json };
    readonly type: "browser" | "three_r_i";
  } & { readonly [x: string]: Schema.Json };
export type StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputAlternatives =
  | "american_express"
  | "cartes_bancaires"
  | "discover"
  | "mastercard"
  | "visa";
export type StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputItems =
  globalThis.ReadonlyArray<string>;
export type StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties_2 =
  {
    readonly challenge?: { readonly type: "mandated" | "preferred" } & {
      readonly [x: string]: Schema.Json;
    };
    readonly data_share?: { readonly type: "ds_specific" | "emv_standard" } & {
      readonly [x: string]: Schema.Json;
    };
    readonly frictionless?: { readonly type: "low_risk" | "none" } & {
      readonly [x: string]: Schema.Json;
    };
    readonly type: "challenge" | "data_share" | "frictionless";
  } & { readonly [x: string]: Schema.Json };
export type StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties_3 =
  {
    readonly installment?: {
      readonly amount: number;
      readonly expiry: {
        readonly date?: string;
        readonly type: "date" | "never";
      } & { readonly [x: string]: Schema.Json };
      readonly interval?: "day";
      readonly interval_count?: number;
      readonly number: number;
    } & { readonly [x: string]: Schema.Json };
    readonly recurring?: {
      readonly amount: number;
      readonly expiry: {
        readonly date?: string;
        readonly type: "date" | "never";
      } & { readonly [x: string]: Schema.Json };
      readonly interval?: "day";
      readonly interval_count?: number;
    } & { readonly [x: string]: Schema.Json };
    readonly type: "card_on_file" | "installment" | "recurring";
  } & { readonly [x: string]: Schema.Json };
export type StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputAlternatives_1 =
  | "non_payment_authentication"
  | "payment_authentication";
export type StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputAlternatives_2 =
  | { readonly [x: string]: string }
  | "";
export type StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties_4 =
  {
    readonly billing_details?: {
      readonly address?: {
        readonly city?: string;
        readonly country?: string;
        readonly line1?: string;
        readonly line2?: string;
        readonly postal_code?: string;
        readonly state?: string;
      } & { readonly [x: string]: Schema.Json };
      readonly email?: string;
      readonly name?: string;
      readonly phone?: string;
    } & { readonly [x: string]: Schema.Json };
    readonly card:
      | ({
          readonly cvc?: string;
          readonly exp_month: number;
          readonly exp_year: number;
          readonly number: string;
        } & { readonly [x: string]: Schema.Json })
      | ({ readonly token: string } & { readonly [x: string]: Schema.Json });
    readonly type: "card";
  } & { readonly [x: string]: Schema.Json };
export type StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputAlternatives_3 =
  | "cardholder_authentication"
  | "issuer_requested"
  | "liability_shift"
  | "processing_costs"
  | "regulatory_compliance";
export type StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties_5 =
  {
    readonly city?: string;
    readonly country?: string;
    readonly line1?: string;
    readonly line2?: string;
    readonly postal_code?: string;
    readonly state?: string;
  } & { readonly [x: string]: Schema.Json };
export type StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputAlternatives_4 =
  | "always"
  | "if_fingerprinting_not_supported"
  | "never";

export const StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties =
  Schema.StructWithRest(
    Schema.Struct({
      acquirer_bin: Schema.String.check(
        Schema.isMaxCodePoints(11).annotate({
          expected: "a string with at most 11 code points",
        }),
      ),
      acquirer_country: Schema.String.check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
      acquirer_merchant_id: Schema.String.check(
        Schema.isMaxCodePoints(35).annotate({
          expected: "a string with at most 35 code points",
        }),
      ),
      mcc: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
      ),
      merchant_name: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(40).annotate({
            expected: "a string with at most 40 code points",
          }),
        ),
      ),
      requestor_id: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(35).annotate({
            expected: "a string with at most 35 code points",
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
    title: "acquirer_details",
    description:
      "Contains additional details about the acquirer for this 3DS Authentication.\n\nRefer to the [Pass acquirer details and directory server section of the standalone 3DS guide](/payments/3d-secure/standalone-3d-secure#pass-acquirer-details-and-directory-server) for more information.",
  });
export const StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties_1 =
  Schema.StructWithRest(
    Schema.Struct({
      browser: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            accept_header: Schema.String.check(
              Schema.isMaxCodePoints(2048).annotate({
                expected: "a string with at most 2048 code points",
              }),
            ),
            color_depth: Schema.optionalKey(
              Schema.Int.check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              ).check(
                Schema.isLessThanOrEqualTo(99).annotate({
                  expected: "a value less than or equal to 99",
                }),
              ),
            ),
            device_id: Schema.optionalKey(
              Schema.String.check(
                Schema.isMaxCodePoints(64).annotate({
                  expected: "a string with at most 64 code points",
                }),
              ),
            ),
            ip_address: Schema.String.check(
              Schema.isMaxCodePoints(45).annotate({
                expected: "a string with at most 45 code points",
              }),
            ),
            java_enabled: Schema.optionalKey(Schema.Boolean),
            javascript_enabled: Schema.Boolean,
            language: Schema.String.check(
              Schema.isMaxCodePoints(35).annotate({
                expected: "a string with at most 35 code points",
              }),
            ),
            screen_height: Schema.optionalKey(
              Schema.Int.check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              ).check(
                Schema.isLessThanOrEqualTo(999999).annotate({
                  expected: "a value less than or equal to 999999",
                }),
              ),
            ),
            screen_width: Schema.optionalKey(
              Schema.Int.check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              ).check(
                Schema.isLessThanOrEqualTo(999999).annotate({
                  expected: "a value less than or equal to 999999",
                }),
              ),
            ),
            timezone_offset: Schema.optionalKey(
              Schema.Int.check(
                Schema.isGreaterThanOrEqualTo(-9999).annotate({
                  expected: "a value greater than or equal to -9999",
                }),
              ).check(
                Schema.isLessThanOrEqualTo(9999).annotate({
                  expected: "a value less than or equal to 9999",
                }),
              ),
            ),
            user_agent: Schema.String.check(
              Schema.isMaxCodePoints(2048).annotate({
                expected: "a string with at most 2048 code points",
              }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "browser" }),
      ),
      three_r_i: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            previous_authentication: Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
            type: Schema.Literals([
              "delayed_shipment",
              "other_payment",
              "recurring",
              "split_shipment",
            ]),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "three_ri" }),
      ),
      type: Schema.Literals(["browser", "three_r_i"]),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "channel",
    description:
      "Contains additional details on the channel used for this 3DS Authentication.",
  });
export const StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputAlternatives =
  Schema.Literals([
    "american_express",
    "cartes_bancaires",
    "discover",
    "mastercard",
    "visa",
  ]).annotate({
    description:
      "The 3DS directory server with which this 3DS Authentication was processed.",
  });
export const StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputItems =
  Schema.Array(
    Schema.String.check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ).annotate({
    description: "Specifies which fields in the response should be expanded.",
  });
export const StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties_2 =
  Schema.StructWithRest(
    Schema.Struct({
      challenge: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ type: Schema.Literals(["mandated", "preferred"]) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "challenge" }),
      ),
      data_share: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            type: Schema.Literals(["ds_specific", "emv_standard"]),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "data_share" }),
      ),
      frictionless: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ type: Schema.Literals(["low_risk", "none"]) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "frictionless" }),
      ),
      type: Schema.Literals(["challenge", "data_share", "frictionless"]),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "flow_preference",
    description:
      "Contains additional details on your flow preference for this 3DS Authentication.\n\nRefer to the [Specify a flow preference section of the standalone 3DS guide](/payments/3d-secure/standalone-3d-secure#specify-a-flow-preference) for more information.",
  });
export const StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties_3 =
  Schema.StructWithRest(
    Schema.Struct({
      installment: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            amount: Schema.Int.check(
              Schema.isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
            ),
            expiry: Schema.StructWithRest(
              Schema.Struct({
                date: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isMaxCodePoints(5000).annotate({
                      expected: "a string with at most 5000 code points",
                    }),
                  ),
                ),
                type: Schema.Literals(["date", "never"]),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "expiry" }),
            interval: Schema.optionalKey(Schema.Literal("day")),
            interval_count: Schema.optionalKey(
              Schema.Int.check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              ).check(
                Schema.isLessThanOrEqualTo(9999).annotate({
                  expected: "a value less than or equal to 9999",
                }),
              ),
            ),
            number: Schema.Int.check(
              Schema.isGreaterThanOrEqualTo(2).annotate({
                expected: "a value greater than or equal to 2",
              }),
            ).check(
              Schema.isLessThanOrEqualTo(999).annotate({
                expected: "a value less than or equal to 999",
              }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "installment" }),
      ),
      recurring: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            amount: Schema.Int.check(
              Schema.isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
            ),
            expiry: Schema.StructWithRest(
              Schema.Struct({
                date: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isMaxCodePoints(5000).annotate({
                      expected: "a string with at most 5000 code points",
                    }),
                  ),
                ),
                type: Schema.Literals(["date", "never"]),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "expiry" }),
            interval: Schema.optionalKey(Schema.Literal("day")),
            interval_count: Schema.optionalKey(
              Schema.Int.check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              ).check(
                Schema.isLessThanOrEqualTo(9999).annotate({
                  expected: "a value less than or equal to 9999",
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
        ).annotate({ title: "recurring" }),
      ),
      type: Schema.Literals(["card_on_file", "installment", "recurring"]),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "future_usage",
    description:
      "Contains information about future usage of this 3DS Authentication",
  });
export const StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputAlternatives_1 =
  Schema.Literals([
    "non_payment_authentication",
    "payment_authentication",
  ]).annotate({
    description:
      "Indicates whether this 3DS Authentication is being performed for a payment or non-payment use case.",
  });
export const StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputAlternatives_2 =
  Schema.Union([
    Schema.Record(
      Schema.String,
      Schema.String.check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      ),
    ),
    Schema.Literal(""),
  ]).annotate({
    description:
      "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
  });
export const StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties_4 =
  Schema.StructWithRest(
    Schema.Struct({
      billing_details: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            address: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  city: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isMaxCodePoints(50).annotate({
                        expected: "a string with at most 50 code points",
                      }),
                    ),
                  ),
                  country: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isMaxCodePoints(5000).annotate({
                        expected: "a string with at most 5000 code points",
                      }),
                    ),
                  ),
                  line1: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isMaxCodePoints(50).annotate({
                        expected: "a string with at most 50 code points",
                      }),
                    ),
                  ),
                  line2: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isMaxCodePoints(50).annotate({
                        expected: "a string with at most 50 code points",
                      }),
                    ),
                  ),
                  postal_code: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isMaxCodePoints(16).annotate({
                        expected: "a string with at most 16 code points",
                      }),
                    ),
                  ),
                  state: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isMaxCodePoints(3).annotate({
                        expected: "a string with at most 3 code points",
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
              ).annotate({ title: "address" }),
            ),
            email: Schema.optionalKey(
              Schema.String.check(
                Schema.isMinLength(1).annotate({
                  expected: "a value with a length of at least 1",
                }),
              ).check(
                Schema.isMaxCodePoints(800).annotate({
                  expected: "a string with at most 800 code points",
                }),
              ),
            ),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.isMaxCodePoints(5000).annotate({
                  expected: "a string with at most 5000 code points",
                }),
              ),
            ),
            phone: Schema.optionalKey(Schema.String),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "billing_details" }),
      ),
      card: Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            cvc: Schema.optionalKey(
              Schema.String.check(
                Schema.isMaxCodePoints(5000).annotate({
                  expected: "a string with at most 5000 code points",
                }),
              ),
            ),
            exp_month: Schema.Int,
            exp_year: Schema.Int,
            number: Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "card" }),
        Schema.StructWithRest(
          Schema.Struct({
            token: Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "card_token" }),
      ]),
      type: Schema.Literal("card"),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "payment_method_data",
    description:
      "Hash used to generate the PaymentMethod to be used for this Authentication. This is mutually exclusive with the `payment_method` parameter.",
  });
export const StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputAlternatives_3 =
  Schema.Literals([
    "cardholder_authentication",
    "issuer_requested",
    "liability_shift",
    "processing_costs",
    "regulatory_compliance",
  ]).annotate({
    description:
      "The reason for invoking standalone 3DS. This is tailored specifically for cases when you want Stripe to help determine the standalone 3DS flow to fit your use case instead of needing to select a specific 3DS flow.\n\nThis parameter is exclusive with `flow_preference`. You can either use `reason` for controlling 3DS according to your business requirements, or use `flow_preference` for having fine-grained control over your 3DS flow preference.",
  });
export const StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties_5 =
  Schema.StructWithRest(
    Schema.Struct({
      city: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        ),
      ),
      country: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
      ),
      line1: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        ),
      ),
      line2: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        ),
      ),
      postal_code: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(16).annotate({
            expected: "a string with at most 16 code points",
          }),
        ),
      ),
      state: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(3).annotate({
            expected: "a string with at most 3 code points",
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
    title: "address",
    description:
      "The shipping address requested by the cardholder. You should try to include as complete address information as possible.",
  });
export const StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputAlternatives_4 =
  Schema.Literals([
    "always",
    "if_fingerprinting_not_supported",
    "never",
  ]).annotate({
    description:
      "Set to `always` to skip the fingerprinting step and submit this Authentication immediately or `if_fingerprinting_not_supported` to submit this Authentication only if fingerprinting is not available. This parameter defaults to `never`.\n\nRefer to the [Submit at creation section of the standalone 3DS guide](/payments/3d-secure/standalone-3d-secure#submit-at-creation) for more information.",
  });
