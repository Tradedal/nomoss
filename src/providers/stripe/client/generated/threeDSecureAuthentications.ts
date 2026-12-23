// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import {
  Stripeerror,
  Stripethree_d_secure_authentication,
} from "./models/common.js";
import { schemaPattern_52 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetThreeDSecureAuthenticationsInput =
  /* @__PURE__ */ initializeSchema(() =>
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
          Schema.Literal("canceled"),
          Schema.Literal("error"),
          Schema.Literal("failed"),
          Schema.Literal("requires_challenge"),
          Schema.Literal("requires_submission"),
          Schema.Literal("succeeded"),
        ]),
      ),
    }),
  );
export type GetThreeDSecureAuthenticationsInput =
  typeof GetThreeDSecureAuthenticationsInput.Type;
export const PostThreeDSecureAuthenticationsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      acquirer_details: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            acquirer_bin: Schema.String.check(Schema.isMaxCodePoints(11)),
            acquirer_country: Schema.String.check(Schema.isMaxCodePoints(5000)),
            acquirer_merchant_id: Schema.String.check(
              Schema.isMaxCodePoints(35),
            ),
            mcc: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            merchant_name: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(40)),
            ),
            requestor_id: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(35)),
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
        }),
      ),
      amount: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "A non-negative integer representing the amount in the [smallest currency unit](/currencies#zero-decimal). You can't include this parameter if `message_category` is `non_payment_authentication`",
        }).check(Schema.isInt()),
      ),
      channel: Schema.StructWithRest(
        Schema.Struct({
          browser: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                accept_header: Schema.String.check(
                  Schema.isMaxCodePoints(2048),
                ),
                color_depth: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                    Schema.isLessThanOrEqualTo(99).annotate({
                      expected: "a value less than or equal to 99",
                    }),
                  ),
                ),
                device_id: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(64)),
                ),
                ip_address: Schema.String.check(Schema.isMaxCodePoints(45)),
                java_enabled: Schema.optionalKey(Schema.Boolean),
                javascript_enabled: Schema.Boolean,
                language: Schema.String.check(Schema.isMaxCodePoints(35)),
                screen_height: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                    Schema.isLessThanOrEqualTo(999999).annotate({
                      expected: "a value less than or equal to 999999",
                    }),
                  ),
                ),
                screen_width: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                    Schema.isLessThanOrEqualTo(999999).annotate({
                      expected: "a value less than or equal to 999999",
                    }),
                  ),
                ),
                timezone_offset: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(-9999).annotate({
                      expected: "a value greater than or equal to -9999",
                    }),
                    Schema.isLessThanOrEqualTo(9999).annotate({
                      expected: "a value less than or equal to 9999",
                    }),
                  ),
                ),
                user_agent: Schema.String.check(Schema.isMaxCodePoints(2048)),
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
                  Schema.isMaxCodePoints(5000),
                ),
                type: Schema.Union([
                  Schema.Literal("delayed_shipment"),
                  Schema.Literal("other_payment"),
                  Schema.Literal("recurring"),
                  Schema.Literal("split_shipment"),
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
          type: Schema.Union([
            Schema.Literal("browser"),
            Schema.Literal("three_r_i"),
          ]),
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
      }),
      currency: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
          format: "currency",
        }),
      ),
      directory_server: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("american_express"),
          Schema.Literal("cartes_bancaires"),
          Schema.Literal("discover"),
          Schema.Literal("mastercard"),
          Schema.Literal("visa"),
        ]).annotate({
          description:
            "The 3DS directory server with which this 3DS Authentication was processed.",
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
      flow_preference: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            challenge: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  type: Schema.Union([
                    Schema.Literal("mandated"),
                    Schema.Literal("preferred"),
                  ]),
                }),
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
                  type: Schema.Union([
                    Schema.Literal("ds_specific"),
                    Schema.Literal("emv_standard"),
                  ]),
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
                Schema.Struct({
                  type: Schema.Union([
                    Schema.Literal("low_risk"),
                    Schema.Literal("none"),
                  ]),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "frictionless" }),
            ),
            type: Schema.Union([
              Schema.Literal("challenge"),
              Schema.Literal("data_share"),
              Schema.Literal("frictionless"),
            ]),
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
        }),
      ),
      future_usage: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            installment: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  amount: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0).annotate({
                      expected: "a value greater than or equal to 0",
                    }),
                  ),
                  expiry: Schema.StructWithRest(
                    Schema.Struct({
                      date: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                      type: Schema.Union([
                        Schema.Literal("date"),
                        Schema.Literal("never"),
                      ]),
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
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                      Schema.isLessThanOrEqualTo(9999).annotate({
                        expected: "a value less than or equal to 9999",
                      }),
                    ),
                  ),
                  number: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(2).annotate({
                      expected: "a value greater than or equal to 2",
                    }),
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
                  amount: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0).annotate({
                      expected: "a value greater than or equal to 0",
                    }),
                  ),
                  expiry: Schema.StructWithRest(
                    Schema.Struct({
                      date: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                      type: Schema.Union([
                        Schema.Literal("date"),
                        Schema.Literal("never"),
                      ]),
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
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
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
            type: Schema.Union([
              Schema.Literal("card_on_file"),
              Schema.Literal("installment"),
              Schema.Literal("recurring"),
            ]),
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
        }),
      ),
      message_category: Schema.Union([
        Schema.Literal("non_payment_authentication"),
        Schema.Literal("payment_authentication"),
      ]).annotate({
        description:
          "Indicates whether this 3DS Authentication is being performed for a payment or non-payment use case.",
      }),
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
      payment_method: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "ID of the payment method (a PaymentMethod object) to attach to this 3DS Authentication.",
        }).check(Schema.isMaxCodePoints(255)),
      ),
      payment_method_data: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            billing_details: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  address: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        city: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(50)),
                        ),
                        country: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
                        ),
                        line1: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(50)),
                        ),
                        line2: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(50)),
                        ),
                        postal_code: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(16)),
                        ),
                        state: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(3)),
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
                      Schema.isMinLength(1),
                      Schema.isMaxCodePoints(800),
                    ),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  exp_month: Schema.Number.check(Schema.isInt()),
                  exp_year: Schema.Number.check(Schema.isInt()),
                  number: Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                  token: Schema.String.check(Schema.isMaxCodePoints(5000)),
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
        }),
      ),
      reason: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("cardholder_authentication"),
          Schema.Literal("issuer_requested"),
          Schema.Literal("liability_shift"),
          Schema.Literal("processing_costs"),
          Schema.Literal("regulatory_compliance"),
        ]).annotate({
          description:
            "The reason for invoking standalone 3DS. This is tailored specifically for cases when you want Stripe to help determine the standalone 3DS flow to fit your use case instead of needing to select a specific 3DS flow.\n\nThis parameter is exclusive with `flow_preference`. You can either use `reason` for controlling 3DS according to your business requirements, or use `flow_preference` for having fine-grained control over your 3DS flow preference.",
        }),
      ),
      shipping_address: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            city: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(50)),
            ),
            country: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            line1: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(50)),
            ),
            line2: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(50)),
            ),
            postal_code: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(16)),
            ),
            state: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(3)),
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
        }),
      ),
      submit: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("always"),
          Schema.Literal("if_fingerprinting_not_supported"),
          Schema.Literal("never"),
        ]).annotate({
          description:
            "Set to `always` to skip the fingerprinting step and submit this Authentication immediately or `if_fingerprinting_not_supported` to submit this Authentication only if fingerprinting is not available. This parameter defaults to `never`.\n\nRefer to the [Submit at creation section of the standalone 3DS guide](/payments/3d-secure/standalone-3d-secure#submit-at-creation) for more information.",
        }),
      ),
    }),
  );
export type PostThreeDSecureAuthenticationsInput =
  typeof PostThreeDSecureAuthenticationsInput.Type;
export const GetThreeDSecureAuthenticationsAuthenticationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      authentication: Schema.String.check(Schema.isMaxCodePoints(5000)),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
    }),
  );
export type GetThreeDSecureAuthenticationsAuthenticationInput =
  typeof GetThreeDSecureAuthenticationsAuthenticationInput.Type;
export const PostThreeDSecureAuthenticationsAuthenticationCancelInput =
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
      authentication: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostThreeDSecureAuthenticationsAuthenticationCancelInput =
  typeof PostThreeDSecureAuthenticationsAuthenticationCancelInput.Type;
export const PostThreeDSecureAuthenticationsAuthenticationSubmitInput =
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
      fingerprinting_result: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The fingerprinting result of the issuer fingerprinting step.\n\nRefer to the [Issuer fingerprinting section of the Standalone 3DS guide](/payments/3d-secure/standalone-3d-secure#issuer-fingerprinting) for more information.",
        }).check(Schema.isMaxCodePoints(5000)),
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
      authentication: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostThreeDSecureAuthenticationsAuthenticationSubmitInput =
  typeof PostThreeDSecureAuthenticationsAuthenticationSubmitInput.Type;
export const GetThreeDSecureAuthenticationsError =
  /* @__PURE__ */ initializeSchema(() => Stripeerror);
export type GetThreeDSecureAuthenticationsError =
  typeof GetThreeDSecureAuthenticationsError.Type;
export const PostThreeDSecureAuthenticationsError =
  GetThreeDSecureAuthenticationsError;
export type PostThreeDSecureAuthenticationsError =
  typeof PostThreeDSecureAuthenticationsError.Type;
export const GetThreeDSecureAuthenticationsAuthenticationError =
  GetThreeDSecureAuthenticationsError;
export type GetThreeDSecureAuthenticationsAuthenticationError =
  typeof GetThreeDSecureAuthenticationsAuthenticationError.Type;
export const PostThreeDSecureAuthenticationsAuthenticationCancelError =
  GetThreeDSecureAuthenticationsError;
export type PostThreeDSecureAuthenticationsAuthenticationCancelError =
  typeof PostThreeDSecureAuthenticationsAuthenticationCancelError.Type;
export const PostThreeDSecureAuthenticationsAuthenticationSubmitError =
  GetThreeDSecureAuthenticationsError;
export type PostThreeDSecureAuthenticationsAuthenticationSubmitError =
  typeof PostThreeDSecureAuthenticationsAuthenticationSubmitError.Type;
export const GetThreeDSecureAuthenticationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripethree_d_secure_authentication),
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
        }).check(Schema.isMaxCodePoints(5000), schemaPattern_52),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      title: "ThreeDSecureStandaloneResourceThreeDSecureAuthenticationList",
      description: "",
    }),
  );
export type GetThreeDSecureAuthenticationsOutput =
  typeof GetThreeDSecureAuthenticationsOutput.Type;
export const PostThreeDSecureAuthenticationsOutput =
  /* @__PURE__ */ initializeSchema(() => Stripethree_d_secure_authentication);
export type PostThreeDSecureAuthenticationsOutput =
  typeof PostThreeDSecureAuthenticationsOutput.Type;
export const GetThreeDSecureAuthenticationsAuthenticationOutput =
  PostThreeDSecureAuthenticationsOutput;
export type GetThreeDSecureAuthenticationsAuthenticationOutput =
  typeof GetThreeDSecureAuthenticationsAuthenticationOutput.Type;
export const PostThreeDSecureAuthenticationsAuthenticationCancelOutput =
  PostThreeDSecureAuthenticationsOutput;
export type PostThreeDSecureAuthenticationsAuthenticationCancelOutput =
  typeof PostThreeDSecureAuthenticationsAuthenticationCancelOutput.Type;
export const PostThreeDSecureAuthenticationsAuthenticationSubmitOutput =
  PostThreeDSecureAuthenticationsOutput;
export type PostThreeDSecureAuthenticationsAuthenticationSubmitOutput =
  typeof PostThreeDSecureAuthenticationsAuthenticationSubmitOutput.Type;

/**
 * The GetThreeDSecureAuthenticationsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetThreeDSecureAuthenticationsOperation: StripeOperation & {
  readonly input: typeof GetThreeDSecureAuthenticationsInput;
  readonly output: typeof GetThreeDSecureAuthenticationsOutput;
  readonly error: typeof GetThreeDSecureAuthenticationsError;
} = {
  name: "GetThreeDSecureAuthentications",
  method: "GET",
  path: "/v1/three_d_secure/authentications",
  pathParameters: [],
  queryParameters: [
    "created",
    "ending_before",
    "expand",
    "limit",
    "starting_after",
    "status",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetThreeDSecureAuthenticationsInput,
  output: GetThreeDSecureAuthenticationsOutput,
  error: GetThreeDSecureAuthenticationsError,
};
/**
 * The PostThreeDSecureAuthenticationsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostThreeDSecureAuthenticationsOperation: StripeOperation & {
  readonly input: typeof PostThreeDSecureAuthenticationsInput;
  readonly output: typeof PostThreeDSecureAuthenticationsOutput;
  readonly error: typeof PostThreeDSecureAuthenticationsError;
} = {
  name: "PostThreeDSecureAuthentications",
  method: "POST",
  path: "/v1/three_d_secure/authentications",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostThreeDSecureAuthenticationsInput,
  output: PostThreeDSecureAuthenticationsOutput,
  error: PostThreeDSecureAuthenticationsError,
};
/**
 * The GetThreeDSecureAuthenticationsAuthenticationOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetThreeDSecureAuthenticationsAuthenticationOperation: StripeOperation & {
  readonly input: typeof GetThreeDSecureAuthenticationsAuthenticationInput;
  readonly output: typeof GetThreeDSecureAuthenticationsAuthenticationOutput;
  readonly error: typeof GetThreeDSecureAuthenticationsAuthenticationError;
} = {
  name: "GetThreeDSecureAuthenticationsAuthentication",
  method: "GET",
  path: "/v1/three_d_secure/authentications/{authentication}",
  pathParameters: ["authentication"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetThreeDSecureAuthenticationsAuthenticationInput,
  output: GetThreeDSecureAuthenticationsAuthenticationOutput,
  error: GetThreeDSecureAuthenticationsAuthenticationError,
};
/**
 * The PostThreeDSecureAuthenticationsAuthenticationCancelOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostThreeDSecureAuthenticationsAuthenticationCancelOperation: StripeOperation & {
  readonly input: typeof PostThreeDSecureAuthenticationsAuthenticationCancelInput;
  readonly output: typeof PostThreeDSecureAuthenticationsAuthenticationCancelOutput;
  readonly error: typeof PostThreeDSecureAuthenticationsAuthenticationCancelError;
} = {
  name: "PostThreeDSecureAuthenticationsAuthenticationCancel",
  method: "POST",
  path: "/v1/three_d_secure/authentications/{authentication}/cancel",
  pathParameters: ["authentication"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostThreeDSecureAuthenticationsAuthenticationCancelInput,
  output: PostThreeDSecureAuthenticationsAuthenticationCancelOutput,
  error: PostThreeDSecureAuthenticationsAuthenticationCancelError,
};
/**
 * The PostThreeDSecureAuthenticationsAuthenticationSubmitOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostThreeDSecureAuthenticationsAuthenticationSubmitOperation: StripeOperation & {
  readonly input: typeof PostThreeDSecureAuthenticationsAuthenticationSubmitInput;
  readonly output: typeof PostThreeDSecureAuthenticationsAuthenticationSubmitOutput;
  readonly error: typeof PostThreeDSecureAuthenticationsAuthenticationSubmitError;
} = {
  name: "PostThreeDSecureAuthenticationsAuthenticationSubmit",
  method: "POST",
  path: "/v1/three_d_secure/authentications/{authentication}/submit",
  pathParameters: ["authentication"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostThreeDSecureAuthenticationsAuthenticationSubmitInput,
  output: PostThreeDSecureAuthenticationsAuthenticationSubmitOutput,
  error: PostThreeDSecureAuthenticationsAuthenticationSubmitError,
};
/**
 * The makeThreeDSecureAuthenticationsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeThreeDSecureAuthenticationsClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The GetThreeDSecureAuthentications function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetThreeDSecureAuthentications = Effect.fn(
      "threeDSecureAuthentications.GetThreeDSecureAuthentications",
    )(function* (input: GetThreeDSecureAuthenticationsInput) {
      const response: GetThreeDSecureAuthenticationsOutput =
        yield* client.invoke(GetThreeDSecureAuthenticationsOperation, input);
      return response;
    });
    /**
     * The PostThreeDSecureAuthentications function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostThreeDSecureAuthentications = Effect.fn(
      "threeDSecureAuthentications.PostThreeDSecureAuthentications",
    )(function* (input: PostThreeDSecureAuthenticationsInput) {
      const response: PostThreeDSecureAuthenticationsOutput =
        yield* client.invoke(PostThreeDSecureAuthenticationsOperation, input);
      return response;
    });
    /**
     * The GetThreeDSecureAuthenticationsAuthentication function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetThreeDSecureAuthenticationsAuthentication = Effect.fn(
      "threeDSecureAuthentications.GetThreeDSecureAuthenticationsAuthentication",
    )(function* (input: GetThreeDSecureAuthenticationsAuthenticationInput) {
      const response: GetThreeDSecureAuthenticationsAuthenticationOutput =
        yield* client.invoke(
          GetThreeDSecureAuthenticationsAuthenticationOperation,
          input,
        );
      return response;
    });
    /**
     * The PostThreeDSecureAuthenticationsAuthenticationCancel function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostThreeDSecureAuthenticationsAuthenticationCancel = Effect.fn(
      "threeDSecureAuthentications.PostThreeDSecureAuthenticationsAuthenticationCancel",
    )(function* (
      input: PostThreeDSecureAuthenticationsAuthenticationCancelInput,
    ) {
      const response: PostThreeDSecureAuthenticationsAuthenticationCancelOutput =
        yield* client.invoke(
          PostThreeDSecureAuthenticationsAuthenticationCancelOperation,
          input,
        );
      return response;
    });
    /**
     * The PostThreeDSecureAuthenticationsAuthenticationSubmit function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostThreeDSecureAuthenticationsAuthenticationSubmit = Effect.fn(
      "threeDSecureAuthentications.PostThreeDSecureAuthenticationsAuthenticationSubmit",
    )(function* (
      input: PostThreeDSecureAuthenticationsAuthenticationSubmitInput,
    ) {
      const response: PostThreeDSecureAuthenticationsAuthenticationSubmitOutput =
        yield* client.invoke(
          PostThreeDSecureAuthenticationsAuthenticationSubmitOperation,
          input,
        );
      return response;
    });
    return {
      GetThreeDSecureAuthentications,
      PostThreeDSecureAuthentications,
      GetThreeDSecureAuthenticationsAuthentication,
      PostThreeDSecureAuthenticationsAuthenticationCancel,
      PostThreeDSecureAuthenticationsAuthenticationSubmit,
    };
  },
);
