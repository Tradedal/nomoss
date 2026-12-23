// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import {
  Stripedeleted_terminal_reader,
  Stripeerror,
  Stripeterminal_reader,
} from "./models/common.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetTerminalReadersInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deployment_details: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          completion_statuses: Schema.Array(
            Schema.Union([
              Schema.Literal("deferred_battery_insufficient"),
              Schema.Literal("deferred_user"),
              Schema.Literal("failed_download"),
              Schema.Literal("failed_install"),
              Schema.Literal("failed_unknown"),
              Schema.Literal("pending"),
              Schema.Literal("served"),
              Schema.Literal("success"),
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ title: "deployment_details_filter_params" }),
    ),
    device_deploy_group: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    device_type: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("bbpos_chipper2x"),
        Schema.Literal("bbpos_wisepad3"),
        Schema.Literal("bbpos_wisepos_e"),
        Schema.Literal("mobile_phone_reader"),
        Schema.Literal("simulated_stripe_s700"),
        Schema.Literal("simulated_stripe_s710"),
        Schema.Literal("simulated_stripe_t600"),
        Schema.Literal("simulated_verifone_m425"),
        Schema.Literal("simulated_verifone_p630"),
        Schema.Literal("simulated_verifone_ux700"),
        Schema.Literal("simulated_verifone_v660p"),
        Schema.Literal("simulated_wisepos_e"),
        Schema.Literal("stripe_m2"),
        Schema.Literal("stripe_s700"),
        Schema.Literal("stripe_s700_devkit"),
        Schema.Literal("stripe_s710"),
        Schema.Literal("stripe_s710_devkit"),
        Schema.Literal("stripe_t600"),
        Schema.Literal("stripe_t600_devkit"),
        Schema.Literal("verifone_P400"),
        Schema.Literal("verifone_m425"),
        Schema.Literal("verifone_p630"),
        Schema.Literal("verifone_ux700"),
        Schema.Literal("verifone_ux700_devkit"),
        Schema.Literal("verifone_v660p"),
        Schema.Literal("verifone_v660p_devkit"),
      ]),
    ),
    ending_before: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    location: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    serial_number: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    starting_after: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    status: Schema.optionalKey(
      Schema.Union([Schema.Literal("offline"), Schema.Literal("online")]),
    ),
  }),
);
export type GetTerminalReadersInput = typeof GetTerminalReadersInput.Type;
export const PostTerminalReadersInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    label: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Custom label given to the reader for easier identification. If no label is specified, the registration code will be used.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    location: Schema.optionalKey(
      Schema.String.annotate({
        description: "The location to assign the reader to.",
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
    registration_code: Schema.String.annotate({
      description:
        "A code generated by the reader used for registering to an account.",
    }).check(Schema.isMaxCodePoints(5000)),
  }),
);
export type PostTerminalReadersInput = typeof PostTerminalReadersInput.Type;
export const GetTerminalReadersReaderInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      reader: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type GetTerminalReadersReaderInput =
  typeof GetTerminalReadersReaderInput.Type;
export const PostTerminalReadersReaderInput = /* @__PURE__ */ initializeSchema(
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
      label: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(5000)),
          Schema.Literal(""),
        ]).annotate({ description: "The new label of the reader." }),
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
      reader: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type PostTerminalReadersReaderInput =
  typeof PostTerminalReadersReaderInput.Type;
export const DeleteTerminalReadersReaderInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      reader: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type DeleteTerminalReadersReaderInput =
  typeof DeleteTerminalReadersReaderInput.Type;
export const PostTerminalReadersReaderCancelActionInput =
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
      reader: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostTerminalReadersReaderCancelActionInput =
  typeof PostTerminalReadersReaderCancelActionInput.Type;
export const PostTerminalReadersReaderCollectInputsInput =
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
      inputs: Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            custom_text: Schema.StructWithRest(
              Schema.Struct({
                description: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(500)),
                ),
                skip_button: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(14)),
                ),
                submit_button: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(30)),
                ),
                title: Schema.String.check(Schema.isMaxCodePoints(40)),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "custom_text_params" }),
            required: Schema.optionalKey(Schema.Boolean),
            selection: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  choices: Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        id: Schema.String.check(Schema.isMaxCodePoints(50)),
                        style: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("primary"),
                            Schema.Literal("secondary"),
                          ]),
                        ),
                        text: Schema.String.check(Schema.isMaxCodePoints(30)),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "choice_params" }),
                  ).check(Schema.isMaxLength(4)),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "selection_params" }),
            ),
            toggles: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    default_value: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("disabled"),
                        Schema.Literal("enabled"),
                      ]),
                    ),
                    description: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(50)),
                    ),
                    title: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(50)),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "toggle_params" }),
              ).check(Schema.isMaxLength(4)),
            ),
            type: Schema.Union([
              Schema.Literal("email"),
              Schema.Literal("numeric"),
              Schema.Literal("phone"),
              Schema.Literal("selection"),
              Schema.Literal("signature"),
              Schema.Literal("text"),
            ]),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "input_params" }),
      )
        .annotate({
          description:
            "List of inputs to be collected from the customer using the Reader. Maximum 5 inputs.",
        })
        .check(Schema.isMaxLength(5)),
      metadata: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.check(Schema.isMaxCodePoints(500)),
        ).annotate({
          description:
            "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
        }),
      ),
      reader: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostTerminalReadersReaderCollectInputsInput =
  typeof PostTerminalReadersReaderCollectInputsInput.Type;
export const PostTerminalReadersReaderCollectPaymentMethodInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      collect_config: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            allow_redisplay: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("always"),
                Schema.Literal("limited"),
                Schema.Literal("unspecified"),
              ]),
            ),
            enable_customer_cancellation: Schema.optionalKey(Schema.Boolean),
            skip_tipping: Schema.optionalKey(Schema.Boolean),
            tipping: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  amount_eligible: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0).annotate({
                        expected: "a value greater than or equal to 0",
                      }),
                      Schema.isLessThanOrEqualTo(99999999).annotate({
                        expected: "a value less than or equal to 99999999",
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
              ).annotate({ title: "tipping_config" }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "collect_config",
          description:
            "Configuration overrides for this collection, such as tipping, surcharging, and customer cancellation settings.",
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
      payment_intent: Schema.String.annotate({
        description:
          "The ID of the PaymentIntent to collect a payment method for.",
      }).check(Schema.isMaxCodePoints(5000)),
      reader: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostTerminalReadersReaderCollectPaymentMethodInput =
  typeof PostTerminalReadersReaderCollectPaymentMethodInput.Type;
export const PostTerminalReadersReaderConfirmPaymentIntentInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      confirm_config: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            return_url: Schema.optionalKey(
              Schema.String.check(
                Schema.isMinLength(1),
                Schema.isMaxCodePoints(2048),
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
          title: "confirm_config",
          description:
            "Configuration overrides for this confirmation, such as surcharge settings and return URL.",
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
      payment_intent: Schema.String.annotate({
        description: "The ID of the PaymentIntent to confirm.",
      }).check(Schema.isMaxCodePoints(5000)),
      reader: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostTerminalReadersReaderConfirmPaymentIntentInput =
  typeof PostTerminalReadersReaderConfirmPaymentIntentInput.Type;
export const PostTerminalReadersReaderProcessPaymentIntentInput =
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
      payment_intent: Schema.String.annotate({
        description: "The ID of the PaymentIntent to process on the reader.",
      }).check(Schema.isMaxCodePoints(5000)),
      process_config: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            allow_redisplay: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("always"),
                Schema.Literal("limited"),
                Schema.Literal("unspecified"),
              ]),
            ),
            enable_customer_cancellation: Schema.optionalKey(Schema.Boolean),
            return_url: Schema.optionalKey(
              Schema.String.check(
                Schema.isMinLength(1),
                Schema.isMaxCodePoints(2048),
              ),
            ),
            skip_tipping: Schema.optionalKey(Schema.Boolean),
            tipping: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  amount_eligible: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0).annotate({
                        expected: "a value greater than or equal to 0",
                      }),
                      Schema.isLessThanOrEqualTo(99999999).annotate({
                        expected: "a value less than or equal to 99999999",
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
              ).annotate({ title: "tipping_config" }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "process_config",
          description:
            "Configuration overrides for this transaction, such as tipping and customer cancellation settings.",
        }),
      ),
      reader: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostTerminalReadersReaderProcessPaymentIntentInput =
  typeof PostTerminalReadersReaderProcessPaymentIntentInput.Type;
export const PostTerminalReadersReaderProcessSetupIntentInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      allow_redisplay: Schema.Union([
        Schema.Literal("always"),
        Schema.Literal("limited"),
        Schema.Literal("unspecified"),
      ]).annotate({
        description:
          "This field indicates whether this payment method can be shown again to its customer in a checkout flow. Stripe products such as Checkout and Elements use this field to determine whether a payment method can be shown as a saved payment method in a checkout flow.",
      }),
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      process_config: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            enable_customer_cancellation: Schema.optionalKey(Schema.Boolean),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "process_setup_config",
          description:
            "Configuration overrides for this setup, such as MOTO and customer cancellation settings.",
        }),
      ),
      setup_intent: Schema.String.annotate({
        description: "The ID of the SetupIntent to process on the reader.",
      }).check(Schema.isMaxCodePoints(5000)),
      reader: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostTerminalReadersReaderProcessSetupIntentInput =
  typeof PostTerminalReadersReaderProcessSetupIntentInput.Type;
export const PostTerminalReadersReaderRefundPaymentInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      amount: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "A positive integer in __cents__ representing how much of this charge to refund.",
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
      charge: Schema.optionalKey(
        Schema.String.annotate({
          description: "ID of the Charge to refund.",
        }).check(Schema.isMaxCodePoints(5000)),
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
        Schema.Record(
          Schema.String,
          Schema.String.check(Schema.isMaxCodePoints(500)),
        ).annotate({
          description:
            "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
        }),
      ),
      payment_intent: Schema.optionalKey(
        Schema.String.annotate({
          description: "ID of the PaymentIntent to refund.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      refund_application_fee: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Boolean indicating whether the application fee should be refunded when refunding this charge. If a full charge refund is given, the full application fee will be refunded. Otherwise, the application fee will be refunded in an amount proportional to the amount of the charge refunded. An application fee can be refunded only by the application that created the charge.",
        }),
      ),
      refund_payment_config: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            enable_customer_cancellation: Schema.optionalKey(Schema.Boolean),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "refund_payment_config",
          description:
            "Configuration overrides for this refund, such as customer cancellation settings.",
        }),
      ),
      reverse_transfer: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Boolean indicating whether the transfer should be reversed when refunding this charge. The transfer will be reversed proportionally to the amount being refunded (either the entire or partial amount). A transfer can be reversed only by the application that created the charge.",
        }),
      ),
      reader: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostTerminalReadersReaderRefundPaymentInput =
  typeof PostTerminalReadersReaderRefundPaymentInput.Type;
export const PostTerminalReadersReaderSetReaderDisplayInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      cart: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            currency: Schema.String.annotate({ format: "currency" }),
            line_items: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  amount: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isLessThanOrEqualTo(99999999).annotate({
                      expected: "a value less than or equal to 99999999",
                    }),
                  ),
                  description: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                  quantity: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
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
              ).annotate({ title: "line_item" }),
            ),
            tax: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isLessThanOrEqualTo(99999999).annotate({
                  expected: "a value less than or equal to 99999999",
                }),
              ),
            ),
            total: Schema.Number.check(
              Schema.isInt(),
              Schema.isLessThanOrEqualTo(99999999).annotate({
                expected: "a value less than or equal to 99999999",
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
          title: "cart",
          description:
            "Cart details to display on the reader screen, including line items, amounts, and currency.",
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
      type: Schema.Literal("cart").annotate({
        description:
          "Type of information to display. Only `cart` is currently supported.",
      }),
      reader: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostTerminalReadersReaderSetReaderDisplayInput =
  typeof PostTerminalReadersReaderSetReaderDisplayInput.Type;
export const DeleteTerminalReadersReaderOutput =
  /* @__PURE__ */ initializeSchema(() => Stripedeleted_terminal_reader);
export type DeleteTerminalReadersReaderOutput =
  typeof DeleteTerminalReadersReaderOutput.Type;
export const GetTerminalReadersError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetTerminalReadersError = typeof GetTerminalReadersError.Type;
export const PostTerminalReadersError = GetTerminalReadersError;
export type PostTerminalReadersError = typeof PostTerminalReadersError.Type;
export const GetTerminalReadersReaderError = GetTerminalReadersError;
export type GetTerminalReadersReaderError =
  typeof GetTerminalReadersReaderError.Type;
export const PostTerminalReadersReaderError = GetTerminalReadersError;
export type PostTerminalReadersReaderError =
  typeof PostTerminalReadersReaderError.Type;
export const DeleteTerminalReadersReaderError = GetTerminalReadersError;
export type DeleteTerminalReadersReaderError =
  typeof DeleteTerminalReadersReaderError.Type;
export const PostTerminalReadersReaderCancelActionError =
  GetTerminalReadersError;
export type PostTerminalReadersReaderCancelActionError =
  typeof PostTerminalReadersReaderCancelActionError.Type;
export const PostTerminalReadersReaderCollectInputsError =
  GetTerminalReadersError;
export type PostTerminalReadersReaderCollectInputsError =
  typeof PostTerminalReadersReaderCollectInputsError.Type;
export const PostTerminalReadersReaderCollectPaymentMethodError =
  GetTerminalReadersError;
export type PostTerminalReadersReaderCollectPaymentMethodError =
  typeof PostTerminalReadersReaderCollectPaymentMethodError.Type;
export const PostTerminalReadersReaderConfirmPaymentIntentError =
  GetTerminalReadersError;
export type PostTerminalReadersReaderConfirmPaymentIntentError =
  typeof PostTerminalReadersReaderConfirmPaymentIntentError.Type;
export const PostTerminalReadersReaderProcessPaymentIntentError =
  GetTerminalReadersError;
export type PostTerminalReadersReaderProcessPaymentIntentError =
  typeof PostTerminalReadersReaderProcessPaymentIntentError.Type;
export const PostTerminalReadersReaderProcessSetupIntentError =
  GetTerminalReadersError;
export type PostTerminalReadersReaderProcessSetupIntentError =
  typeof PostTerminalReadersReaderProcessSetupIntentError.Type;
export const PostTerminalReadersReaderRefundPaymentError =
  GetTerminalReadersError;
export type PostTerminalReadersReaderRefundPaymentError =
  typeof PostTerminalReadersReaderRefundPaymentError.Type;
export const PostTerminalReadersReaderSetReaderDisplayError =
  GetTerminalReadersError;
export type PostTerminalReadersReaderSetReaderDisplayError =
  typeof PostTerminalReadersReaderSetReaderDisplayError.Type;
export const GetTerminalReadersOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripeterminal_reader).annotate({
        description: "A list of readers",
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
  ).annotate({ title: "TerminalReaderRetrieveReader", description: "" }),
);
export type GetTerminalReadersOutput = typeof GetTerminalReadersOutput.Type;
export const PostTerminalReadersOutput = /* @__PURE__ */ initializeSchema(
  () => Stripeterminal_reader,
);
export type PostTerminalReadersOutput = typeof PostTerminalReadersOutput.Type;
export const GetTerminalReadersReaderOutput = /* @__PURE__ */ initializeSchema(
  () => Schema.Union([Stripeterminal_reader, Stripedeleted_terminal_reader]),
);
export type GetTerminalReadersReaderOutput =
  typeof GetTerminalReadersReaderOutput.Type;
export const PostTerminalReadersReaderOutput = GetTerminalReadersReaderOutput;
export type PostTerminalReadersReaderOutput =
  typeof PostTerminalReadersReaderOutput.Type;
export const PostTerminalReadersReaderCancelActionOutput =
  GetTerminalReadersReaderOutput;
export type PostTerminalReadersReaderCancelActionOutput =
  typeof PostTerminalReadersReaderCancelActionOutput.Type;
export const PostTerminalReadersReaderCollectInputsOutput =
  GetTerminalReadersReaderOutput;
export type PostTerminalReadersReaderCollectInputsOutput =
  typeof PostTerminalReadersReaderCollectInputsOutput.Type;
export const PostTerminalReadersReaderCollectPaymentMethodOutput =
  GetTerminalReadersReaderOutput;
export type PostTerminalReadersReaderCollectPaymentMethodOutput =
  typeof PostTerminalReadersReaderCollectPaymentMethodOutput.Type;
export const PostTerminalReadersReaderConfirmPaymentIntentOutput =
  GetTerminalReadersReaderOutput;
export type PostTerminalReadersReaderConfirmPaymentIntentOutput =
  typeof PostTerminalReadersReaderConfirmPaymentIntentOutput.Type;
export const PostTerminalReadersReaderProcessPaymentIntentOutput =
  GetTerminalReadersReaderOutput;
export type PostTerminalReadersReaderProcessPaymentIntentOutput =
  typeof PostTerminalReadersReaderProcessPaymentIntentOutput.Type;
export const PostTerminalReadersReaderProcessSetupIntentOutput =
  GetTerminalReadersReaderOutput;
export type PostTerminalReadersReaderProcessSetupIntentOutput =
  typeof PostTerminalReadersReaderProcessSetupIntentOutput.Type;
export const PostTerminalReadersReaderRefundPaymentOutput =
  GetTerminalReadersReaderOutput;
export type PostTerminalReadersReaderRefundPaymentOutput =
  typeof PostTerminalReadersReaderRefundPaymentOutput.Type;
export const PostTerminalReadersReaderSetReaderDisplayOutput =
  GetTerminalReadersReaderOutput;
export type PostTerminalReadersReaderSetReaderDisplayOutput =
  typeof PostTerminalReadersReaderSetReaderDisplayOutput.Type;

/**
 * The GetTerminalReadersOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTerminalReadersOperation: StripeOperation & {
  readonly input: typeof GetTerminalReadersInput;
  readonly output: typeof GetTerminalReadersOutput;
  readonly error: typeof GetTerminalReadersError;
} = {
  name: "GetTerminalReaders",
  method: "GET",
  path: "/v1/terminal/readers",
  pathParameters: [],
  queryParameters: [
    "deployment_details",
    "device_deploy_group",
    "device_type",
    "ending_before",
    "expand",
    "limit",
    "location",
    "serial_number",
    "starting_after",
    "status",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTerminalReadersInput,
  output: GetTerminalReadersOutput,
  error: GetTerminalReadersError,
};
/**
 * The PostTerminalReadersOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTerminalReadersOperation: StripeOperation & {
  readonly input: typeof PostTerminalReadersInput;
  readonly output: typeof PostTerminalReadersOutput;
  readonly error: typeof PostTerminalReadersError;
} = {
  name: "PostTerminalReaders",
  method: "POST",
  path: "/v1/terminal/readers",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTerminalReadersInput,
  output: PostTerminalReadersOutput,
  error: PostTerminalReadersError,
};
/**
 * The GetTerminalReadersReaderOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTerminalReadersReaderOperation: StripeOperation & {
  readonly input: typeof GetTerminalReadersReaderInput;
  readonly output: typeof GetTerminalReadersReaderOutput;
  readonly error: typeof GetTerminalReadersReaderError;
} = {
  name: "GetTerminalReadersReader",
  method: "GET",
  path: "/v1/terminal/readers/{reader}",
  pathParameters: ["reader"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTerminalReadersReaderInput,
  output: GetTerminalReadersReaderOutput,
  error: GetTerminalReadersReaderError,
};
/**
 * The PostTerminalReadersReaderOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTerminalReadersReaderOperation: StripeOperation & {
  readonly input: typeof PostTerminalReadersReaderInput;
  readonly output: typeof PostTerminalReadersReaderOutput;
  readonly error: typeof PostTerminalReadersReaderError;
} = {
  name: "PostTerminalReadersReader",
  method: "POST",
  path: "/v1/terminal/readers/{reader}",
  pathParameters: ["reader"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTerminalReadersReaderInput,
  output: PostTerminalReadersReaderOutput,
  error: PostTerminalReadersReaderError,
};
/**
 * The DeleteTerminalReadersReaderOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const DeleteTerminalReadersReaderOperation: StripeOperation & {
  readonly input: typeof DeleteTerminalReadersReaderInput;
  readonly output: typeof DeleteTerminalReadersReaderOutput;
  readonly error: typeof DeleteTerminalReadersReaderError;
} = {
  name: "DeleteTerminalReadersReader",
  method: "DELETE",
  path: "/v1/terminal/readers/{reader}",
  pathParameters: ["reader"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: DeleteTerminalReadersReaderInput,
  output: DeleteTerminalReadersReaderOutput,
  error: DeleteTerminalReadersReaderError,
};
/**
 * The PostTerminalReadersReaderCancelActionOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTerminalReadersReaderCancelActionOperation: StripeOperation & {
  readonly input: typeof PostTerminalReadersReaderCancelActionInput;
  readonly output: typeof PostTerminalReadersReaderCancelActionOutput;
  readonly error: typeof PostTerminalReadersReaderCancelActionError;
} = {
  name: "PostTerminalReadersReaderCancelAction",
  method: "POST",
  path: "/v1/terminal/readers/{reader}/cancel_action",
  pathParameters: ["reader"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTerminalReadersReaderCancelActionInput,
  output: PostTerminalReadersReaderCancelActionOutput,
  error: PostTerminalReadersReaderCancelActionError,
};
/**
 * The PostTerminalReadersReaderCollectInputsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTerminalReadersReaderCollectInputsOperation: StripeOperation & {
  readonly input: typeof PostTerminalReadersReaderCollectInputsInput;
  readonly output: typeof PostTerminalReadersReaderCollectInputsOutput;
  readonly error: typeof PostTerminalReadersReaderCollectInputsError;
} = {
  name: "PostTerminalReadersReaderCollectInputs",
  method: "POST",
  path: "/v1/terminal/readers/{reader}/collect_inputs",
  pathParameters: ["reader"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTerminalReadersReaderCollectInputsInput,
  output: PostTerminalReadersReaderCollectInputsOutput,
  error: PostTerminalReadersReaderCollectInputsError,
};
/**
 * The PostTerminalReadersReaderCollectPaymentMethodOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTerminalReadersReaderCollectPaymentMethodOperation: StripeOperation & {
  readonly input: typeof PostTerminalReadersReaderCollectPaymentMethodInput;
  readonly output: typeof PostTerminalReadersReaderCollectPaymentMethodOutput;
  readonly error: typeof PostTerminalReadersReaderCollectPaymentMethodError;
} = {
  name: "PostTerminalReadersReaderCollectPaymentMethod",
  method: "POST",
  path: "/v1/terminal/readers/{reader}/collect_payment_method",
  pathParameters: ["reader"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTerminalReadersReaderCollectPaymentMethodInput,
  output: PostTerminalReadersReaderCollectPaymentMethodOutput,
  error: PostTerminalReadersReaderCollectPaymentMethodError,
};
/**
 * The PostTerminalReadersReaderConfirmPaymentIntentOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTerminalReadersReaderConfirmPaymentIntentOperation: StripeOperation & {
  readonly input: typeof PostTerminalReadersReaderConfirmPaymentIntentInput;
  readonly output: typeof PostTerminalReadersReaderConfirmPaymentIntentOutput;
  readonly error: typeof PostTerminalReadersReaderConfirmPaymentIntentError;
} = {
  name: "PostTerminalReadersReaderConfirmPaymentIntent",
  method: "POST",
  path: "/v1/terminal/readers/{reader}/confirm_payment_intent",
  pathParameters: ["reader"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTerminalReadersReaderConfirmPaymentIntentInput,
  output: PostTerminalReadersReaderConfirmPaymentIntentOutput,
  error: PostTerminalReadersReaderConfirmPaymentIntentError,
};
/**
 * The PostTerminalReadersReaderProcessPaymentIntentOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTerminalReadersReaderProcessPaymentIntentOperation: StripeOperation & {
  readonly input: typeof PostTerminalReadersReaderProcessPaymentIntentInput;
  readonly output: typeof PostTerminalReadersReaderProcessPaymentIntentOutput;
  readonly error: typeof PostTerminalReadersReaderProcessPaymentIntentError;
} = {
  name: "PostTerminalReadersReaderProcessPaymentIntent",
  method: "POST",
  path: "/v1/terminal/readers/{reader}/process_payment_intent",
  pathParameters: ["reader"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTerminalReadersReaderProcessPaymentIntentInput,
  output: PostTerminalReadersReaderProcessPaymentIntentOutput,
  error: PostTerminalReadersReaderProcessPaymentIntentError,
};
/**
 * The PostTerminalReadersReaderProcessSetupIntentOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTerminalReadersReaderProcessSetupIntentOperation: StripeOperation & {
  readonly input: typeof PostTerminalReadersReaderProcessSetupIntentInput;
  readonly output: typeof PostTerminalReadersReaderProcessSetupIntentOutput;
  readonly error: typeof PostTerminalReadersReaderProcessSetupIntentError;
} = {
  name: "PostTerminalReadersReaderProcessSetupIntent",
  method: "POST",
  path: "/v1/terminal/readers/{reader}/process_setup_intent",
  pathParameters: ["reader"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTerminalReadersReaderProcessSetupIntentInput,
  output: PostTerminalReadersReaderProcessSetupIntentOutput,
  error: PostTerminalReadersReaderProcessSetupIntentError,
};
/**
 * The PostTerminalReadersReaderRefundPaymentOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTerminalReadersReaderRefundPaymentOperation: StripeOperation & {
  readonly input: typeof PostTerminalReadersReaderRefundPaymentInput;
  readonly output: typeof PostTerminalReadersReaderRefundPaymentOutput;
  readonly error: typeof PostTerminalReadersReaderRefundPaymentError;
} = {
  name: "PostTerminalReadersReaderRefundPayment",
  method: "POST",
  path: "/v1/terminal/readers/{reader}/refund_payment",
  pathParameters: ["reader"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTerminalReadersReaderRefundPaymentInput,
  output: PostTerminalReadersReaderRefundPaymentOutput,
  error: PostTerminalReadersReaderRefundPaymentError,
};
/**
 * The PostTerminalReadersReaderSetReaderDisplayOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTerminalReadersReaderSetReaderDisplayOperation: StripeOperation & {
  readonly input: typeof PostTerminalReadersReaderSetReaderDisplayInput;
  readonly output: typeof PostTerminalReadersReaderSetReaderDisplayOutput;
  readonly error: typeof PostTerminalReadersReaderSetReaderDisplayError;
} = {
  name: "PostTerminalReadersReaderSetReaderDisplay",
  method: "POST",
  path: "/v1/terminal/readers/{reader}/set_reader_display",
  pathParameters: ["reader"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTerminalReadersReaderSetReaderDisplayInput,
  output: PostTerminalReadersReaderSetReaderDisplayOutput,
  error: PostTerminalReadersReaderSetReaderDisplayError,
};
/**
 * The makeTerminalReadersClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeTerminalReadersClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The GetTerminalReaders function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetTerminalReaders = Effect.fn("terminalReaders.GetTerminalReaders")(
      function* (input: GetTerminalReadersInput) {
        const response: GetTerminalReadersOutput = yield* client.invoke(
          GetTerminalReadersOperation,
          input,
        );
        return response;
      },
    );
    /**
     * The PostTerminalReaders function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTerminalReaders = Effect.fn(
      "terminalReaders.PostTerminalReaders",
    )(function* (input: PostTerminalReadersInput) {
      const response: PostTerminalReadersOutput = yield* client.invoke(
        PostTerminalReadersOperation,
        input,
      );
      return response;
    });
    /**
     * The GetTerminalReadersReader function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetTerminalReadersReader = Effect.fn(
      "terminalReaders.GetTerminalReadersReader",
    )(function* (input: GetTerminalReadersReaderInput) {
      const response: GetTerminalReadersReaderOutput = yield* client.invoke(
        GetTerminalReadersReaderOperation,
        input,
      );
      return response;
    });
    /**
     * The PostTerminalReadersReader function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTerminalReadersReader = Effect.fn(
      "terminalReaders.PostTerminalReadersReader",
    )(function* (input: PostTerminalReadersReaderInput) {
      const response: PostTerminalReadersReaderOutput = yield* client.invoke(
        PostTerminalReadersReaderOperation,
        input,
      );
      return response;
    });
    /**
     * The DeleteTerminalReadersReader function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const DeleteTerminalReadersReader = Effect.fn(
      "terminalReaders.DeleteTerminalReadersReader",
    )(function* (input: DeleteTerminalReadersReaderInput) {
      const response: DeleteTerminalReadersReaderOutput = yield* client.invoke(
        DeleteTerminalReadersReaderOperation,
        input,
      );
      return response;
    });
    /**
     * The PostTerminalReadersReaderCancelAction function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTerminalReadersReaderCancelAction = Effect.fn(
      "terminalReaders.PostTerminalReadersReaderCancelAction",
    )(function* (input: PostTerminalReadersReaderCancelActionInput) {
      const response: PostTerminalReadersReaderCancelActionOutput =
        yield* client.invoke(
          PostTerminalReadersReaderCancelActionOperation,
          input,
        );
      return response;
    });
    /**
     * The PostTerminalReadersReaderCollectInputs function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTerminalReadersReaderCollectInputs = Effect.fn(
      "terminalReaders.PostTerminalReadersReaderCollectInputs",
    )(function* (input: PostTerminalReadersReaderCollectInputsInput) {
      const response: PostTerminalReadersReaderCollectInputsOutput =
        yield* client.invoke(
          PostTerminalReadersReaderCollectInputsOperation,
          input,
        );
      return response;
    });
    /**
     * The PostTerminalReadersReaderCollectPaymentMethod function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTerminalReadersReaderCollectPaymentMethod = Effect.fn(
      "terminalReaders.PostTerminalReadersReaderCollectPaymentMethod",
    )(function* (input: PostTerminalReadersReaderCollectPaymentMethodInput) {
      const response: PostTerminalReadersReaderCollectPaymentMethodOutput =
        yield* client.invoke(
          PostTerminalReadersReaderCollectPaymentMethodOperation,
          input,
        );
      return response;
    });
    /**
     * The PostTerminalReadersReaderConfirmPaymentIntent function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTerminalReadersReaderConfirmPaymentIntent = Effect.fn(
      "terminalReaders.PostTerminalReadersReaderConfirmPaymentIntent",
    )(function* (input: PostTerminalReadersReaderConfirmPaymentIntentInput) {
      const response: PostTerminalReadersReaderConfirmPaymentIntentOutput =
        yield* client.invoke(
          PostTerminalReadersReaderConfirmPaymentIntentOperation,
          input,
        );
      return response;
    });
    /**
     * The PostTerminalReadersReaderProcessPaymentIntent function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTerminalReadersReaderProcessPaymentIntent = Effect.fn(
      "terminalReaders.PostTerminalReadersReaderProcessPaymentIntent",
    )(function* (input: PostTerminalReadersReaderProcessPaymentIntentInput) {
      const response: PostTerminalReadersReaderProcessPaymentIntentOutput =
        yield* client.invoke(
          PostTerminalReadersReaderProcessPaymentIntentOperation,
          input,
        );
      return response;
    });
    /**
     * The PostTerminalReadersReaderProcessSetupIntent function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTerminalReadersReaderProcessSetupIntent = Effect.fn(
      "terminalReaders.PostTerminalReadersReaderProcessSetupIntent",
    )(function* (input: PostTerminalReadersReaderProcessSetupIntentInput) {
      const response: PostTerminalReadersReaderProcessSetupIntentOutput =
        yield* client.invoke(
          PostTerminalReadersReaderProcessSetupIntentOperation,
          input,
        );
      return response;
    });
    /**
     * The PostTerminalReadersReaderRefundPayment function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTerminalReadersReaderRefundPayment = Effect.fn(
      "terminalReaders.PostTerminalReadersReaderRefundPayment",
    )(function* (input: PostTerminalReadersReaderRefundPaymentInput) {
      const response: PostTerminalReadersReaderRefundPaymentOutput =
        yield* client.invoke(
          PostTerminalReadersReaderRefundPaymentOperation,
          input,
        );
      return response;
    });
    /**
     * The PostTerminalReadersReaderSetReaderDisplay function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTerminalReadersReaderSetReaderDisplay = Effect.fn(
      "terminalReaders.PostTerminalReadersReaderSetReaderDisplay",
    )(function* (input: PostTerminalReadersReaderSetReaderDisplayInput) {
      const response: PostTerminalReadersReaderSetReaderDisplayOutput =
        yield* client.invoke(
          PostTerminalReadersReaderSetReaderDisplayOperation,
          input,
        );
      return response;
    });
    return {
      GetTerminalReaders,
      PostTerminalReaders,
      GetTerminalReadersReader,
      PostTerminalReadersReader,
      DeleteTerminalReadersReader,
      PostTerminalReadersReaderCancelAction,
      PostTerminalReadersReaderCollectInputs,
      PostTerminalReadersReaderCollectPaymentMethod,
      PostTerminalReadersReaderConfirmPaymentIntent,
      PostTerminalReadersReaderProcessPaymentIntent,
      PostTerminalReadersReaderProcessSetupIntent,
      PostTerminalReadersReaderRefundPayment,
      PostTerminalReadersReaderSetReaderDisplay,
    };
  },
);
