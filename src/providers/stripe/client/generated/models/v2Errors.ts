// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Function as Fn, Schema } from "effect";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const Stripev2_error = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Short code to identify the error, should not be handled programmatically",
          }),
          doc_url: Schema.optionalKey(
            Schema.String.annotate({
              description: "A URL to more information about the error reported",
            }),
          ),
          message: Schema.String.annotate({
            description:
              "A human-readable message providing more details about the error",
          }),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: "The type of error returned",
            }),
          ),
          user_message: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ description: "Information about the error that occurred" }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripev2.error",
    description: "Stripe error response",
  }),
);
export type Stripev2_error = typeof Stripev2_error.Type;
export const Stripev2_error_not_found = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.Literal("not_found").annotate({
            description:
              "Short code to identify the error, should not be handled programmatically",
          }),
          message: Schema.String.annotate({
            description:
              "A human-readable message providing more details about the error",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ description: "Information about the error that occurred" }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripev2.error.not_found",
    description: "The resource wasn't found.",
  }),
);
export type Stripev2_error_not_found = typeof Stripev2_error_not_found.Type;
export const Stripev2_error_resource_missing = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("resource_missing").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.resource_missing",
      description:
        "Returned when looking up a non-existent product catalog import.",
    }),
);
export type Stripev2_error_resource_missing =
  typeof Stripev2_error_resource_missing.Type;
export const Stripev2_error_account_rate_limit_exceeded =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("account_rate_limit_exceeded").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("rate_limit").annotate({
              description: "The type of error returned",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.account_rate_limit_exceeded",
      description:
        "Account cannot exceed a configured concurrency rate limit on updates.",
    }),
  );
export type Stripev2_error_account_rate_limit_exceeded =
  typeof Stripev2_error_account_rate_limit_exceeded.Type;
export const Stripev2_error_non_connect_platform_accounts_v2_access_blocked =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "non_connect_platform_accounts_v2_access_blocked",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.non_connect_platform_accounts_v2_access_blocked",
      description: "Needs to use the newer API version or onboard to Connect.",
    }),
  );
export type Stripev2_error_non_connect_platform_accounts_v2_access_blocked =
  typeof Stripev2_error_non_connect_platform_accounts_v2_access_blocked.Type;
export const Stripev2_error_platform_registration_required =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("platform_registration_required").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.platform_registration_required",
      description:
        "The direct merchant has not signed up for Connect and cannot create connected accounts.",
    }),
  );
export type Stripev2_error_platform_registration_required =
  typeof Stripev2_error_platform_registration_required.Type;
export const Stripev2_error_token_must_be_created_with_publishable_key =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "token_must_be_created_with_publishable_key",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.token_must_be_created_with_publishable_key",
      description: "Token must be created with publishable key.",
    }),
  );
export type Stripev2_error_token_must_be_created_with_publishable_key =
  typeof Stripev2_error_token_must_be_created_with_publishable_key.Type;
export const Stripev2_error_accounts_v2_access_blocked =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("accounts_v2_access_blocked").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.accounts_v2_access_blocked",
      description: "Accounts v2 is not enabled for your merchant.",
    }),
  );
export type Stripev2_error_accounts_v2_access_blocked =
  typeof Stripev2_error_accounts_v2_access_blocked.Type;
export const Stripev2_error_kyc_access_not_allowed_for_account_list =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "kyc_access_not_allowed_for_account_list",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.kyc_access_not_allowed_for_account_list",
      description:
        "KYC Read restricted API keys don't support listing accounts.",
    }),
  );
export type Stripev2_error_kyc_access_not_allowed_for_account_list =
  typeof Stripev2_error_kyc_access_not_allowed_for_account_list.Type;
export const Stripev2_error_account_capability_not_supported =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("account_capability_not_supported").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.account_capability_not_supported",
      description: "Requested capability is not available.",
    }),
  );
export type Stripev2_error_account_capability_not_supported =
  typeof Stripev2_error_account_capability_not_supported.Type;
export const Stripev2_error_account_configuration_not_supported =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "account_configuration_not_supported",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.account_configuration_not_supported",
      description:
        "The requested configuration is not available for the account.",
    }),
  );
export type Stripev2_error_account_configuration_not_supported =
  typeof Stripev2_error_account_configuration_not_supported.Type;
export const Stripev2_error_account_controller_express_dash_without_application_losses_or_fees =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "account_controller_express_dash_without_application_losses_or_fees",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.account_controller_express_dash_without_application_losses_or_fees",
      description:
        "If `dashboard` is `express`, `fees_collector` must be `application` and `losses_collector` must be `application`.",
    }),
  );
export type Stripev2_error_account_controller_express_dash_without_application_losses_or_fees =
  typeof Stripev2_error_account_controller_express_dash_without_application_losses_or_fees.Type;
export const Stripev2_error_account_controller_stripe_pricing_platform_liable =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "account_controller_stripe_pricing_platform_liable",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.account_controller_stripe_pricing_platform_liable",
      description:
        "If `losses_collector` is `application`, `fees_collector` must also be `application`.",
    }),
  );
export type Stripev2_error_account_controller_stripe_pricing_platform_liable =
  typeof Stripev2_error_account_controller_stripe_pricing_platform_liable.Type;
export const Stripev2_error_account_controller_ua_unsupported_configuration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "account_controller_ua_unsupported_configuration",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            doc_url: Schema.String.annotate({
              description: "A URL to more information about the error reported",
            }),
            invalid_permutation: Schema.StructWithRest(
              Schema.Struct({
                dashboard: Schema.String.annotate({
                  description: "The value provided for the dashboard field.",
                }),
                fees_collector: Schema.String.annotate({
                  description:
                    "The value provided for the fees_collector field.",
                }),
                losses_collector: Schema.String.annotate({
                  description:
                    "The value provided for the losses_collector field.",
                }),
                requirements_collector: Schema.String.annotate({
                  description:
                    "The value provided for the requirements_collector field.",
                }),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ description: "The invalid permutation provided." }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.account_controller_ua_unsupported_configuration",
      description:
        "Connect integration combination is not supported when UA beta is enabled.",
    }),
  );
export type Stripev2_error_account_controller_ua_unsupported_configuration =
  typeof Stripev2_error_account_controller_ua_unsupported_configuration.Type;
export const Stripev2_error_account_controller_unsupported_configuration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "account_controller_unsupported_configuration",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            doc_url: Schema.String.annotate({
              description: "A URL to more information about the error reported",
            }),
            invalid_permutation: Schema.StructWithRest(
              Schema.Struct({
                dashboard: Schema.String.annotate({
                  description: "The value provided for the dashboard field.",
                }),
                fees_collector: Schema.String.annotate({
                  description:
                    "The value provided for the fees_collector field.",
                }),
                losses_collector: Schema.String.annotate({
                  description:
                    "The value provided for the losses_collector field.",
                }),
                requirements_collector: Schema.String.annotate({
                  description:
                    "The value provided for the requirements_collector field.",
                }),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ description: "The invalid permutation provided." }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.account_controller_unsupported_configuration",
      description:
        "Connect integration combination is not supported when UA beta is disabled.",
    }),
  );
export type Stripev2_error_account_controller_unsupported_configuration =
  typeof Stripev2_error_account_controller_unsupported_configuration.Type;
export const Stripev2_error_account_controller_unsupported_configuration_private_preview =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "account_controller_unsupported_configuration_private_preview",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.account_controller_unsupported_configuration_private_preview",
      description:
        "Responsibility combinations is not supported in private preview.",
    }),
  );
export type Stripev2_error_account_controller_unsupported_configuration_private_preview =
  typeof Stripev2_error_account_controller_unsupported_configuration_private_preview.Type;
export const Stripev2_error_account_country_unsupported_currency =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "account_country_unsupported_currency",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.account_country_unsupported_currency",
      description: "Currency is not allowed for the account's country.",
    }),
  );
export type Stripev2_error_account_country_unsupported_currency =
  typeof Stripev2_error_account_country_unsupported_currency.Type;
export const Stripev2_error_account_create_activation_required =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("account_create_activation_required").annotate(
              {
                description:
                  "Short code to identify the error, should not be handled programmatically",
              },
            ),
            doc_url: Schema.String.annotate({
              description: "A URL to more information about the error reported",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.account_create_activation_required",
      description: "Platform must be activated to create connected accounts.",
    }),
  );
export type Stripev2_error_account_create_activation_required =
  typeof Stripev2_error_account_create_activation_required.Type;
export const Stripev2_error_account_creation_blocked_due_to_suspicious_activity =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "account_creation_blocked_due_to_suspicious_activity",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.account_creation_blocked_due_to_suspicious_activity",
      description:
        "Account creation is temporarily restricted. Confirm in the Stripe Dashboard\nthat you intended to create this account, then retry.",
    }),
  );
export type Stripev2_error_account_creation_blocked_due_to_suspicious_activity =
  typeof Stripev2_error_account_creation_blocked_due_to_suspicious_activity.Type;
export const Stripev2_error_account_creation_identity_verification_incomplete =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "account_creation_identity_verification_incomplete",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.account_creation_identity_verification_incomplete",
      description:
        "Identity verification is required before creating a connected account where your platform is liable for negative balances.",
    }),
  );
export type Stripev2_error_account_creation_identity_verification_incomplete =
  typeof Stripev2_error_account_creation_identity_verification_incomplete.Type;
export const Stripev2_error_account_creation_invalid =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("account_creation_invalid").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.account_creation_invalid",
      description: "Account creation is invalid.",
    }),
  );
export type Stripev2_error_account_creation_invalid =
  typeof Stripev2_error_account_creation_invalid.Type;
export const Stripev2_error_account_creation_liability_unacknowledged =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "account_creation_liability_unacknowledged",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            doc_url: Schema.String.annotate({
              description: "A URL to more information about the error reported",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.account_creation_liability_unacknowledged",
      description: "Account creation error - liability unacknowledged.",
    }),
  );
export type Stripev2_error_account_creation_liability_unacknowledged =
  typeof Stripev2_error_account_creation_liability_unacknowledged.Type;
export const Stripev2_error_account_creation_liability_unacknowledged_and_identity_verification_incomplete =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "account_creation_liability_unacknowledged_and_identity_verification_incomplete",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            doc_url: Schema.String.annotate({
              description: "A URL to more information about the error reported",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.account_creation_liability_unacknowledged_and_identity_verification_incomplete",
      description:
        "Identity verification and loss liability acknowledgement are required.",
    }),
  );
export type Stripev2_error_account_creation_liability_unacknowledged_and_identity_verification_incomplete =
  typeof Stripev2_error_account_creation_liability_unacknowledged_and_identity_verification_incomplete.Type;
export const Stripev2_error_account_creation_losses_collector_unavailable =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "account_creation_losses_collector_unavailable",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            doc_url: Schema.String.annotate({
              description: "A URL to more information about the error reported",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.account_creation_losses_collector_unavailable",
      description: "Account creation error - losses collector unavailable.",
    }),
  );
export type Stripev2_error_account_creation_losses_collector_unavailable =
  typeof Stripev2_error_account_creation_losses_collector_unavailable.Type;
export const Stripev2_error_account_creation_requirement_collection_and_liability_unacknowledged =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "account_creation_requirement_collection_and_liability_unacknowledged",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            doc_url: Schema.String.annotate({
              description: "A URL to more information about the error reported",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.account_creation_requirement_collection_and_liability_unacknowledged",
      description:
        "Account creation error - requirement collection and liability unacknowledged.",
    }),
  );
export type Stripev2_error_account_creation_requirement_collection_and_liability_unacknowledged =
  typeof Stripev2_error_account_creation_requirement_collection_and_liability_unacknowledged.Type;
export const Stripev2_error_account_creation_requirement_collection_and_liability_unacknowledged_and_identity_verification_incomplete =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "account_creation_requirement_collection_and_liability_unacknowledged_and_identity_verification_incomplete",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            doc_url: Schema.String.annotate({
              description: "A URL to more information about the error reported",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.account_creation_requirement_collection_and_liability_unacknowledged_and_identity_verification_incomplete",
      description:
        "Identity verification and acknowledgement of loss liability and requirements collection responsibilities are required.",
    }),
  );
export type Stripev2_error_account_creation_requirement_collection_and_liability_unacknowledged_and_identity_verification_incomplete =
  typeof Stripev2_error_account_creation_requirement_collection_and_liability_unacknowledged_and_identity_verification_incomplete.Type;
export const Stripev2_error_account_creation_requirement_collection_unacknowledged =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "account_creation_requirement_collection_unacknowledged",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            doc_url: Schema.String.annotate({
              description: "A URL to more information about the error reported",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.account_creation_requirement_collection_unacknowledged",
      description:
        "Account creation error - requirement collection unacknowledged.",
    }),
  );
export type Stripev2_error_account_creation_requirement_collection_unacknowledged =
  typeof Stripev2_error_account_creation_requirement_collection_unacknowledged.Type;
export const Stripev2_error_account_creation_requirement_collection_unacknowledged_and_identity_verification_incomplete =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "account_creation_requirement_collection_unacknowledged_and_identity_verification_incomplete",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            doc_url: Schema.String.annotate({
              description: "A URL to more information about the error reported",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.account_creation_requirement_collection_unacknowledged_and_identity_verification_incomplete",
      description:
        "Identity verification and requirements collection acknowledgement are required.",
    }),
  );
export type Stripev2_error_account_creation_requirement_collection_unacknowledged_and_identity_verification_incomplete =
  typeof Stripev2_error_account_creation_requirement_collection_unacknowledged_and_identity_verification_incomplete.Type;
export const Stripev2_error_account_terms_of_service_not_accepted =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "account_terms_of_service_not_accepted",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.account_terms_of_service_not_accepted",
      description:
        "Terms of service must be accepted before adding merchant configuration.",
    }),
  );
export type Stripev2_error_account_terms_of_service_not_accepted =
  typeof Stripev2_error_account_terms_of_service_not_accepted.Type;
export const Stripev2_error_account_token_required =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("account_token_required").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            doc_url: Schema.String.annotate({
              description: "A URL to more information about the error reported",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.account_token_required",
      description:
        "Account token required for platforms in mandated countries (e.g., France).",
    }),
  );
export type Stripev2_error_account_token_required =
  typeof Stripev2_error_account_token_required.Type;
export const Stripev2_error_address_characters_invalid =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("address_characters_invalid").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.address_characters_invalid",
      description: "Invalid characters are provided for address fields.",
    }),
  );
export type Stripev2_error_address_characters_invalid =
  typeof Stripev2_error_address_characters_invalid.Type;
export const Stripev2_error_address_country_identity_country_mismatch =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "address_country_identity_country_mismatch",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.address_country_identity_country_mismatch",
      description: "Address country doesn't match identity country.",
    }),
  );
export type Stripev2_error_address_country_identity_country_mismatch =
  typeof Stripev2_error_address_country_identity_country_mismatch.Type;
export const Stripev2_error_address_postal_code_invalid =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("address_postal_code_invalid").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.address_postal_code_invalid",
      description: "Address postal code is invalid.",
    }),
  );
export type Stripev2_error_address_postal_code_invalid =
  typeof Stripev2_error_address_postal_code_invalid.Type;
export const Stripev2_error_address_state_invalid =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("address_state_invalid").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.address_state_invalid",
      description: "Address state is invalid.",
    }),
  );
export type Stripev2_error_address_state_invalid =
  typeof Stripev2_error_address_state_invalid.Type;
export const Stripev2_error_address_town_invalid =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("address_town_invalid").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.address_town_invalid",
      description: "Address town is invalid.",
    }),
  );
export type Stripev2_error_address_town_invalid =
  typeof Stripev2_error_address_town_invalid.Type;
export const Stripev2_error_bgn_bank_accounts_unsupported =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("bgn_bank_accounts_unsupported").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            doc_url: Schema.String.annotate({
              description: "A URL to more information about the error reported",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.bgn_bank_accounts_unsupported",
      description:
        "Creating accounts with the BGN currency is no longer supported, as Bulgaria is now using the Euro as of 2026-01-01.",
    }),
  );
export type Stripev2_error_bgn_bank_accounts_unsupported =
  typeof Stripev2_error_bgn_bank_accounts_unsupported.Type;
export const Stripev2_error_can_create_platform_owned_onboarding_accounts_required =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "can_create_platform_owned_onboarding_accounts_required",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.can_create_platform_owned_onboarding_accounts_required",
      description:
        "Dormant accounts cannot create accounts where requirements collector is application (this is an account takeover prevention measure).",
    }),
  );
export type Stripev2_error_can_create_platform_owned_onboarding_accounts_required =
  typeof Stripev2_error_can_create_platform_owned_onboarding_accounts_required.Type;
export const Stripev2_error_cannot_create_connected_account =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("cannot_create_connected_account").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            doc_url: Schema.String.annotate({
              description: "A URL to more information about the error reported",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.cannot_create_connected_account",
      description:
        "Platform is in an invalid state and cannot create connected accounts.",
    }),
  );
export type Stripev2_error_cannot_create_connected_account =
  typeof Stripev2_error_cannot_create_connected_account.Type;
export const Stripev2_error_cannot_create_new_account_rejected =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("cannot_create_new_account_rejected").annotate(
              {
                description:
                  "Short code to identify the error, should not be handled programmatically",
              },
            ),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.cannot_create_new_account_rejected",
      description:
        "Platform is in a rejected state and cannot create connected accounts.",
    }),
  );
export type Stripev2_error_cannot_create_new_account_rejected =
  typeof Stripev2_error_cannot_create_new_account_rejected.Type;
export const Stripev2_error_capability_cannot_be_unrequested_due_to_other_capability_requirement =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "capability_cannot_be_unrequested_due_to_other_capability_requirement",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.capability_cannot_be_unrequested_due_to_other_capability_requirement",
      description:
        "Feature cannot be unrequested due to being a requirement for another feature.",
    }),
  );
export type Stripev2_error_capability_cannot_be_unrequested_due_to_other_capability_requirement =
  typeof Stripev2_error_capability_cannot_be_unrequested_due_to_other_capability_requirement.Type;
export const Stripev2_error_capability_management_not_distributable =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "capability_management_not_distributable",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.capability_management_not_distributable",
      description:
        "The platform cannot request this capability for connected accounts.",
    }),
  );
export type Stripev2_error_capability_management_not_distributable =
  typeof Stripev2_error_capability_management_not_distributable.Type;
export const Stripev2_error_capability_not_available_for_dashboard_type =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "capability_not_available_for_dashboard_type",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.capability_not_available_for_dashboard_type",
      description: "Feature cannot be requested for the dashboard type.",
    }),
  );
export type Stripev2_error_capability_not_available_for_dashboard_type =
  typeof Stripev2_error_capability_not_available_for_dashboard_type.Type;
export const Stripev2_error_capability_not_available_for_entity_type_in_country =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "capability_not_available_for_entity_type_in_country",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.capability_not_available_for_entity_type_in_country",
      description:
        "Requested feature is not available for the entity type in your country.",
    }),
  );
export type Stripev2_error_capability_not_available_for_entity_type_in_country =
  typeof Stripev2_error_capability_not_available_for_entity_type_in_country.Type;
export const Stripev2_error_capability_not_available_for_loss_collector =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "capability_not_available_for_loss_collector",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.capability_not_available_for_loss_collector",
      description:
        "A v2 Account cannot have both the specified capability and Stripe-owned loss liability.",
    }),
  );
export type Stripev2_error_capability_not_available_for_loss_collector =
  typeof Stripev2_error_capability_not_available_for_loss_collector.Type;
export const Stripev2_error_capability_not_available_in_country =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "capability_not_available_in_country",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.capability_not_available_in_country",
      description: "Requested capability is not available in your country.",
    }),
  );
export type Stripev2_error_capability_not_available_in_country =
  typeof Stripev2_error_capability_not_available_in_country.Type;
export const Stripev2_error_capability_not_available_in_platform_country =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "capability_not_available_in_platform_country",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.capability_not_available_in_platform_country",
      description: "Feature cannot be requested given the platform's country.",
    }),
  );
export type Stripev2_error_capability_not_available_in_platform_country =
  typeof Stripev2_error_capability_not_available_in_platform_country.Type;
export const Stripev2_error_capability_not_available_without_other_capability =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "capability_not_available_without_other_capability",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.capability_not_available_without_other_capability",
      description:
        "Requested feature is not available without also requesting a different feature.",
    }),
  );
export type Stripev2_error_capability_not_available_without_other_capability =
  typeof Stripev2_error_capability_not_available_without_other_capability.Type;
export const Stripev2_error_capability_not_available_without_other_capability_in_country =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "capability_not_available_without_other_capability_in_country",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.capability_not_available_without_other_capability_in_country",
      description:
        "Requested feature is not available without also requesting a different feature in your country.",
    }),
  );
export type Stripev2_error_capability_not_available_without_other_capability_in_country =
  typeof Stripev2_error_capability_not_available_without_other_capability_in_country.Type;
export const Stripev2_error_capability_not_distributable =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("capability_not_distributable").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.capability_not_distributable",
      description: "Provisioning authority is restricted or rejected.",
    }),
  );
export type Stripev2_error_capability_not_distributable =
  typeof Stripev2_error_capability_not_distributable.Type;
export const Stripev2_error_configuration_creation_invalid =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("configuration_creation_invalid").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.configuration_creation_invalid",
      description: "Cannot create an account with an invalid configuration.",
    }),
  );
export type Stripev2_error_configuration_creation_invalid =
  typeof Stripev2_error_configuration_creation_invalid.Type;
export const Stripev2_error_configuration_not_distributable =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("configuration_not_distributable").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.configuration_not_distributable",
      description:
        "Provisioning authority has not been requested or is pending.",
    }),
  );
export type Stripev2_error_configuration_not_distributable =
  typeof Stripev2_error_configuration_not_distributable.Type;
export const Stripev2_error_connect_identity_not_verified =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("connect_identity_not_verified").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            doc_url: Schema.String.annotate({
              description: "A URL to more information about the error reported",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.connect_identity_not_verified",
      description:
        "Platform is not verified and cannot create connected accounts.",
    }),
  );
export type Stripev2_error_connect_identity_not_verified =
  typeof Stripev2_error_connect_identity_not_verified.Type;
export const Stripev2_error_connect_profile_not_submitted =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("connect_profile_not_submitted").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            doc_url: Schema.String.annotate({
              description: "A URL to more information about the error reported",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.connect_profile_not_submitted",
      description:
        "Platform has not completed platform questionnaire and cannot create connected accounts.",
    }),
  );
export type Stripev2_error_connect_profile_not_submitted =
  typeof Stripev2_error_connect_profile_not_submitted.Type;
export const Stripev2_error_cross_border_connected_account_creation_not_allowed =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "cross_border_connected_account_creation_not_allowed",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            doc_url: Schema.String.annotate({
              description: "A URL to more information about the error reported",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.cross_border_connected_account_creation_not_allowed",
      description:
        "Cross-border connected account creation is not allowed for this platform/account country combination.",
    }),
  );
export type Stripev2_error_cross_border_connected_account_creation_not_allowed =
  typeof Stripev2_error_cross_border_connected_account_creation_not_allowed.Type;
export const Stripev2_error_custom_account_beta =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("custom_account_beta").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.custom_account_beta",
      description: "Custom accounts cannot be created in certain countries.",
    }),
  );
export type Stripev2_error_custom_account_beta =
  typeof Stripev2_error_custom_account_beta.Type;
export const Stripev2_error_date_of_birth_age_restriction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            age_limit: Schema.String.annotate({
              description:
                "Representative age should be greater than or equal to the age_limit.",
            }),
            code: Schema.Literal("date_of_birth_age_restriction").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.date_of_birth_age_restriction",
      description: "Representative date of birth does not meet the age limit.",
    }),
  );
export type Stripev2_error_date_of_birth_age_restriction =
  typeof Stripev2_error_date_of_birth_age_restriction.Type;
export const Stripev2_error_date_of_birth_invalid =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("date_of_birth_invalid").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.date_of_birth_invalid",
      description:
        "Representative date of birth is provided an invalid date or a future date.",
    }),
  );
export type Stripev2_error_date_of_birth_invalid =
  typeof Stripev2_error_date_of_birth_invalid.Type;
export const Stripev2_error_default_currency_immutable =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("default_currency_immutable").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            doc_url: Schema.String.annotate({
              description: "A URL to more information about the error reported",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.default_currency_immutable",
      description: "Cannot change `defaults.currency` post account activation.",
    }),
  );
export type Stripev2_error_default_currency_immutable =
  typeof Stripev2_error_default_currency_immutable.Type;
export const Stripev2_error_default_payment_method_invalid =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("default_payment_method_invalid").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.default_payment_method_invalid",
      description:
        "Default payment method provided for a customer does not exist or is otherwise invalid.",
    }),
  );
export type Stripev2_error_default_payment_method_invalid =
  typeof Stripev2_error_default_payment_method_invalid.Type;
export const Stripev2_error_default_payment_method_invalid_type =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "default_payment_method_invalid_type",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.default_payment_method_invalid_type",
      description:
        "Specified payment method exists but its type is not allowed to be the default payment method.",
    }),
  );
export type Stripev2_error_default_payment_method_invalid_type =
  typeof Stripev2_error_default_payment_method_invalid_type.Type;
export const Stripev2_error_directorship_declaration_not_allowed_during_account_creation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "directorship_declaration_not_allowed_during_account_creation",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.directorship_declaration_not_allowed_during_account_creation",
      description:
        "Directorship declaration is not allowed during account creation.",
    }),
  );
export type Stripev2_error_directorship_declaration_not_allowed_during_account_creation =
  typeof Stripev2_error_directorship_declaration_not_allowed_during_account_creation.Type;
export const Stripev2_error_document_invalid = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("document_invalid").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.document_invalid",
      description:
        "Provided file tokens for documents are invalid, not found, deleted, or belong to a different account.",
    }),
);
export type Stripev2_error_document_invalid =
  typeof Stripev2_error_document_invalid.Type;
export const Stripev2_error_document_purpose_invalid =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("document_purpose_invalid").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.document_purpose_invalid",
      description:
        "Provided file tokens for documents are of the wrong purpose.",
    }),
  );
export type Stripev2_error_document_purpose_invalid =
  typeof Stripev2_error_document_purpose_invalid.Type;
export const Stripev2_error_email_domain_invalid_for_recipient =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("email_domain_invalid_for_recipient").annotate(
              {
                description:
                  "Short code to identify the error, should not be handled programmatically",
              },
            ),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.email_domain_invalid_for_recipient",
      description: "Email contains unsupported domain.",
    }),
  );
export type Stripev2_error_email_domain_invalid_for_recipient =
  typeof Stripev2_error_email_domain_invalid_for_recipient.Type;
export const Stripev2_error_email_invalid = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("email_invalid").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.email_invalid",
      description: "Incorrect email is provided.",
    }),
);
export type Stripev2_error_email_invalid =
  typeof Stripev2_error_email_invalid.Type;
export const Stripev2_error_entity_type_not_supported_in_country =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "entity_type_not_supported_in_country",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            doc_url: Schema.String.annotate({
              description: "A URL to more information about the error reported",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.entity_type_not_supported_in_country",
      description:
        "The `identity.entity_type` value is not supported in a given `identity.country`.",
    }),
  );
export type Stripev2_error_entity_type_not_supported_in_country =
  typeof Stripev2_error_entity_type_not_supported_in_country.Type;
export const Stripev2_error_high_risk_activities_none_cant_be_combined_with_other_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "high_risk_activities_none_cant_be_combined_with_other_options",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.high_risk_activities_none_cant_be_combined_with_other_options",
      description:
        "NONE is combined with another value in the HighRiskActivities list.",
    }),
  );
export type Stripev2_error_high_risk_activities_none_cant_be_combined_with_other_options =
  typeof Stripev2_error_high_risk_activities_none_cant_be_combined_with_other_options.Type;
export const Stripev2_error_id_number_invalid =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("id_number_invalid").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.id_number_invalid",
      description:
        "Provided ID number is of the wrong format for the given type.",
    }),
  );
export type Stripev2_error_id_number_invalid =
  typeof Stripev2_error_id_number_invalid.Type;
export const Stripev2_error_idempotency_error =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("idempotency_error").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.idempotency_error",
      description:
        "An idempotent retry occurred with different request parameters.",
    }),
  );
export type Stripev2_error_idempotency_error =
  typeof Stripev2_error_idempotency_error.Type;
export const Stripev2_error_identity_country_required =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("identity_country_required").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.identity_country_required",
      description: "The `identity.country` value is required but not provided.",
    }),
  );
export type Stripev2_error_identity_country_required =
  typeof Stripev2_error_identity_country_required.Type;
export const Stripev2_error_incorrect_id_number_for_country =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("incorrect_id_number_for_country").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.incorrect_id_number_for_country",
      description: "Incorrect ID number is provided for a country.",
    }),
  );
export type Stripev2_error_incorrect_id_number_for_country =
  typeof Stripev2_error_incorrect_id_number_for_country.Type;
export const Stripev2_error_incorrect_token_wrong_type =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("incorrect_token_wrong_type").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.incorrect_token_wrong_type",
      description: "The incorrect token type is provided .",
    }),
  );
export type Stripev2_error_incorrect_token_wrong_type =
  typeof Stripev2_error_incorrect_token_wrong_type.Type;
export const Stripev2_error_invalid_account_token =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("invalid_account_token").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.invalid_account_token",
      description: "Invalid account token.",
    }),
  );
export type Stripev2_error_invalid_account_token =
  typeof Stripev2_error_invalid_account_token.Type;
export const Stripev2_error_invalid_id_number_for_structure =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("invalid_id_number_for_structure").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.invalid_id_number_for_structure",
      description:
        "ID number is provided that is not permitted for the Identity's entity type and business structure.",
    }),
  );
export type Stripev2_error_invalid_id_number_for_structure =
  typeof Stripev2_error_invalid_id_number_for_structure.Type;
export const Stripev2_error_invalid_id_number_registrar =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("invalid_id_number_registrar").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            doc_url: Schema.String.annotate({
              description: "A URL to more information about the error reported",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.invalid_id_number_registrar",
      description:
        "The `identity.business_details.id_numbers.registrar` value is an invalid DE registrar.",
    }),
  );
export type Stripev2_error_invalid_id_number_registrar =
  typeof Stripev2_error_invalid_id_number_registrar.Type;
export const Stripev2_error_invalid_konbini_payments_support_hours =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "invalid_konbini_payments_support_hours",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.invalid_konbini_payments_support_hours",
      description: "Konbini Payments Support Hours is Invalid.",
    }),
  );
export type Stripev2_error_invalid_konbini_payments_support_hours =
  typeof Stripev2_error_invalid_konbini_payments_support_hours.Type;
export const Stripev2_error_invalid_konbini_payments_support_phone_number =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "invalid_konbini_payments_support_phone_number",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.invalid_konbini_payments_support_phone_number",
      description: "Konbini Payments Support Phone Number is Invalid.",
    }),
  );
export type Stripev2_error_invalid_konbini_payments_support_phone_number =
  typeof Stripev2_error_invalid_konbini_payments_support_phone_number.Type;
export const Stripev2_error_invalid_sepa_creditor_id_format =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("invalid_sepa_creditor_id_format").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.invalid_sepa_creditor_id_format",
      description: "The SEPA Creditor Identifier is invalid.",
    }),
  );
export type Stripev2_error_invalid_sepa_creditor_id_format =
  typeof Stripev2_error_invalid_sepa_creditor_id_format.Type;
export const Stripev2_error_invalid_timezone = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("invalid_timezone").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.invalid_timezone",
      description: "Timezone provided in account defaults is invalid.",
    }),
);
export type Stripev2_error_invalid_timezone =
  typeof Stripev2_error_invalid_timezone.Type;
export const Stripev2_error_invoice_rendering_template_invalid =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("invoice_rendering_template_invalid").annotate(
              {
                description:
                  "Short code to identify the error, should not be handled programmatically",
              },
            ),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.invoice_rendering_template_invalid",
      description:
        "Invoice rendering template does not exist or is otherwise invalid.",
    }),
  );
export type Stripev2_error_invoice_rendering_template_invalid =
  typeof Stripev2_error_invoice_rendering_template_invalid.Type;
export const Stripev2_error_ip_address_invalid =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("ip_address_invalid").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.ip_address_invalid",
      description: "Invalid IP address is provided.",
    }),
  );
export type Stripev2_error_ip_address_invalid =
  typeof Stripev2_error_ip_address_invalid.Type;
export const Stripev2_error_mcc_invalid = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.Literal("mcc_invalid").annotate({
            description:
              "Short code to identify the error, should not be handled programmatically",
          }),
          doc_url: Schema.String.annotate({
            description: "A URL to more information about the error reported",
          }),
          message: Schema.String.annotate({
            description:
              "A human-readable message providing more details about the error",
          }),
          user_message: Schema.String.annotate({
            description:
              "A user-friendly message that can be shown to end-users",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ description: "Information about the error that occurred" }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripev2.error.mcc_invalid",
    description: "MCC is invalid for `configuration.merchant.mcc`.",
  }),
);
export type Stripev2_error_mcc_invalid = typeof Stripev2_error_mcc_invalid.Type;
export const Stripev2_error_non_jp_kana_kanji_address =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("non_jp_kana_kanji_address").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.non_jp_kana_kanji_address",
      description: "Kana Kanji script addresses must have JP country.",
    }),
  );
export type Stripev2_error_non_jp_kana_kanji_address =
  typeof Stripev2_error_non_jp_kana_kanji_address.Type;
export const Stripev2_error_ownership_declaration_not_allowed_during_account_creation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "ownership_declaration_not_allowed_during_account_creation",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.ownership_declaration_not_allowed_during_account_creation",
      description:
        "Ownership declaration is not allowed during account creation.",
    }),
  );
export type Stripev2_error_ownership_declaration_not_allowed_during_account_creation =
  typeof Stripev2_error_ownership_declaration_not_allowed_during_account_creation.Type;
export const Stripev2_error_param_alongside_account_token =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("param_alongside_account_token").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.param_alongside_account_token",
      description: "Parameter cannot be passed alongside account_token.",
    }),
  );
export type Stripev2_error_param_alongside_account_token =
  typeof Stripev2_error_param_alongside_account_token.Type;
export const Stripev2_error_person_percent_ownership_invalid =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("person_percent_ownership_invalid").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.person_percent_ownership_invalid",
      description:
        "Error returned when relationship.owner is set to true but the ownership percentage is set to 0%.",
    }),
  );
export type Stripev2_error_person_percent_ownership_invalid =
  typeof Stripev2_error_person_percent_ownership_invalid.Type;
export const Stripev2_error_phone_invalid = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("phone_invalid").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.phone_invalid",
      description: "Phone number is invalid.",
    }),
);
export type Stripev2_error_phone_invalid =
  typeof Stripev2_error_phone_invalid.Type;
export const Stripev2_error_postal_code_required_for_jp_address =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "postal_code_required_for_jp_address",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.postal_code_required_for_jp_address",
      description: "Postal code is required for Japanese addresses.",
    }),
  );
export type Stripev2_error_postal_code_required_for_jp_address =
  typeof Stripev2_error_postal_code_required_for_jp_address.Type;
export const Stripev2_error_purpose_of_funds_description_must_be_empty_for_non_other_purpose_of_funds =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "purpose_of_funds_description_must_be_empty_for_non_other_purpose_of_funds",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.purpose_of_funds_description_must_be_empty_for_non_other_purpose_of_funds",
      description:
        "PurposeOfFundsDescription is not empty while PurposeOfFunds is not OTHER.",
    }),
  );
export type Stripev2_error_purpose_of_funds_description_must_be_empty_for_non_other_purpose_of_funds =
  typeof Stripev2_error_purpose_of_funds_description_must_be_empty_for_non_other_purpose_of_funds.Type;
export const Stripev2_error_registration_date_invalid =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("registration_date_invalid").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.registration_date_invalid",
      description: "Registration date must be in the past.",
    }),
  );
export type Stripev2_error_registration_date_invalid =
  typeof Stripev2_error_registration_date_invalid.Type;
export const Stripev2_error_script_characters_invalid =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("script_characters_invalid").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.script_characters_invalid",
      description: "Provided script characters are invalid for the script.",
    }),
  );
export type Stripev2_error_script_characters_invalid =
  typeof Stripev2_error_script_characters_invalid.Type;
export const Stripev2_error_sepa_debit_creditor_identifier_not_allowed =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "sepa_debit_creditor_identifier_not_allowed",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.sepa_debit_creditor_identifier_not_allowed",
      description:
        "The SEPA Creditor Identifier is blocked from use at Stripe.",
    }),
  );
export type Stripev2_error_sepa_debit_creditor_identifier_not_allowed =
  typeof Stripev2_error_sepa_debit_creditor_identifier_not_allowed.Type;
export const Stripev2_error_sepa_debit_stripe_creditor_identifier =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "sepa_debit_stripe_creditor_identifier",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.sepa_debit_stripe_creditor_identifier",
      description:
        "A Stripe-owned shared SEPA Creditor Identifier cannot be set as a custom identifier.",
    }),
  );
export type Stripev2_error_sepa_debit_stripe_creditor_identifier =
  typeof Stripev2_error_sepa_debit_stripe_creditor_identifier.Type;
export const Stripev2_error_shipping_address_required =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("shipping_address_required").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.shipping_address_required",
      description: "Shipping address is required within the shipping hash.",
    }),
  );
export type Stripev2_error_shipping_address_required =
  typeof Stripev2_error_shipping_address_required.Type;
export const Stripev2_error_shipping_name_required =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("shipping_name_required").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.shipping_name_required",
      description: "Shipping name is required within the shipping hash.",
    }),
  );
export type Stripev2_error_shipping_name_required =
  typeof Stripev2_error_shipping_name_required.Type;
export const Stripev2_error_statement_descriptor_invalid =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("statement_descriptor_invalid").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.statement_descriptor_invalid",
      description: "Statement descriptor is invalid.",
    }),
  );
export type Stripev2_error_statement_descriptor_invalid =
  typeof Stripev2_error_statement_descriptor_invalid.Type;
export const Stripev2_error_structure_incompatible_for_entity_type_country =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "structure_incompatible_for_entity_type_country",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.structure_incompatible_for_entity_type_country",
      description:
        "The `business_details.structure` value is not valid for `identity.country` and `identity.entity_type`.",
    }),
  );
export type Stripev2_error_structure_incompatible_for_entity_type_country =
  typeof Stripev2_error_structure_incompatible_for_entity_type_country.Type;
export const Stripev2_error_test_clock_disallowed_on_live_mode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("test_clock_disallowed_on_live_mode").annotate(
              {
                description:
                  "Short code to identify the error, should not be handled programmatically",
              },
            ),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.test_clock_disallowed_on_live_mode",
      description: "Cannot set a test clock on a livemode customer.",
    }),
  );
export type Stripev2_error_test_clock_disallowed_on_live_mode =
  typeof Stripev2_error_test_clock_disallowed_on_live_mode.Type;
export const Stripev2_error_test_clock_invalid =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("test_clock_invalid").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.test_clock_invalid",
      description: "Test clock does not exist or is otherwise invalid.",
    }),
  );
export type Stripev2_error_test_clock_invalid =
  typeof Stripev2_error_test_clock_invalid.Type;
export const Stripev2_error_test_clocks_advance_in_progress =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("test_clocks_advance_in_progress").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.test_clocks_advance_in_progress",
      description: "Cannot modify a test clock that is currently advancing.",
    }),
  );
export type Stripev2_error_test_clocks_advance_in_progress =
  typeof Stripev2_error_test_clocks_advance_in_progress.Type;
export const Stripev2_error_test_clocks_customer_limit_reached =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("test_clocks_customer_limit_reached").annotate(
              {
                description:
                  "Short code to identify the error, should not be handled programmatically",
              },
            ),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.test_clocks_customer_limit_reached",
      description:
        "Cannot add customer to a test clock that has already reached its customer limit.",
    }),
  );
export type Stripev2_error_test_clocks_customer_limit_reached =
  typeof Stripev2_error_test_clocks_customer_limit_reached.Type;
export const Stripev2_error_token_already_used =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("token_already_used").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.token_already_used",
      description: "The token is re-used with a different idempotency key.",
    }),
  );
export type Stripev2_error_token_already_used =
  typeof Stripev2_error_token_already_used.Type;
export const Stripev2_error_token_expired = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("token_expired").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.token_expired",
      description: "Token has expired.",
    }),
);
export type Stripev2_error_token_expired =
  typeof Stripev2_error_token_expired.Type;
export const Stripev2_error_tos_acceptance_on_behalf_not_allowed =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "tos_acceptance_on_behalf_not_allowed",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.tos_acceptance_on_behalf_not_allowed",
      description:
        "TOS cannot be accepted on behalf of accounts when requirement collection is `stripe`.",
    }),
  );
export type Stripev2_error_tos_acceptance_on_behalf_not_allowed =
  typeof Stripev2_error_tos_acceptance_on_behalf_not_allowed.Type;
export const Stripev2_error_unsupported_field_for_configs =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("unsupported_field_for_configs").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.unsupported_field_for_configs",
      description:
        "Cannot set `dashboard` or `defaults.responsibilities` on the Account's current configurations.",
    }),
  );
export type Stripev2_error_unsupported_field_for_configs =
  typeof Stripev2_error_unsupported_field_for_configs.Type;
export const Stripev2_error_unsupported_identity_field_for_configs =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "unsupported_identity_field_for_configs",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.unsupported_identity_field_for_configs",
      description:
        "Cannot set identity fields when the Account is only configured as a customer.",
    }),
  );
export type Stripev2_error_unsupported_identity_field_for_configs =
  typeof Stripev2_error_unsupported_identity_field_for_configs.Type;
export const Stripev2_error_unsupported_postal_code =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("unsupported_postal_code").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.unsupported_postal_code",
      description: "Address is in an unsupported postal code.",
    }),
  );
export type Stripev2_error_unsupported_postal_code =
  typeof Stripev2_error_unsupported_postal_code.Type;
export const Stripev2_error_unsupported_state =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("unsupported_state").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.unsupported_state",
      description: "Address is in an unsupported state.",
    }),
  );
export type Stripev2_error_unsupported_state =
  typeof Stripev2_error_unsupported_state.Type;
export const Stripev2_error_url_invalid = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.Literal("url_invalid").annotate({
            description:
              "Short code to identify the error, should not be handled programmatically",
          }),
          message: Schema.String.annotate({
            description:
              "A human-readable message providing more details about the error",
          }),
          user_message: Schema.String.annotate({
            description:
              "A user-friendly message that can be shown to end-users",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ description: "Information about the error that occurred" }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripev2.error.url_invalid",
    description: "URL is invalid.",
  }),
);
export type Stripev2_error_url_invalid = typeof Stripev2_error_url_invalid.Type;
export const Stripev2_error_v1_token_invalid_in_v2 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("v1_token_invalid_in_v2").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.v1_token_invalid_in_v2",
      description: "A v1 token ID is passed in v2 APIs.",
    }),
  );
export type Stripev2_error_v1_token_invalid_in_v2 =
  typeof Stripev2_error_v1_token_invalid_in_v2.Type;
export const Stripev2_error_account_not_yet_compatible_with_v2 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("account_not_yet_compatible_with_v2").annotate(
              {
                description:
                  "Short code to identify the error, should not be handled programmatically",
              },
            ),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.account_not_yet_compatible_with_v2",
      description: "Account is not yet compatible with V2 APIs.",
    }),
  );
export type Stripev2_error_account_not_yet_compatible_with_v2 =
  typeof Stripev2_error_account_not_yet_compatible_with_v2.Type;
export const Stripev2_error_kyc_access_full_service_agreement_not_supported =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "kyc_access_full_service_agreement_not_supported",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            doc_url: Schema.String.annotate({
              description: "A URL to more information about the error reported",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.kyc_access_full_service_agreement_not_supported",
      description:
        "The connected account is not capable of accepting the full service agreement required for KYC read.",
    }),
  );
export type Stripev2_error_kyc_access_full_service_agreement_not_supported =
  typeof Stripev2_error_kyc_access_full_service_agreement_not_supported.Type;
export const Stripev2_error_kyc_access_not_allowed_for_country =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("kyc_access_not_allowed_for_country").annotate(
              {
                description:
                  "Short code to identify the error, should not be handled programmatically",
              },
            ),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.kyc_access_not_allowed_for_country",
      description:
        "The connected account's country doesn't support sharing KYC data via KYC read.",
    }),
  );
export type Stripev2_error_kyc_access_not_allowed_for_country =
  typeof Stripev2_error_kyc_access_not_allowed_for_country.Type;
export const Stripev2_error_kyc_access_not_allowed_service_agreement =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "kyc_access_not_allowed_service_agreement",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.kyc_access_not_allowed_service_agreement",
      description:
        "The connected account hasn't accepted the full service agreement required for KYC read.",
    }),
  );
export type Stripev2_error_kyc_access_not_allowed_service_agreement =
  typeof Stripev2_error_kyc_access_not_allowed_service_agreement.Type;
export const Stripev2_error_v1_account_instead_of_v2_account =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("v1_account_instead_of_v2_account").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.v1_account_instead_of_v2_account",
      description: "V1 Account ID cannot be used in V2 Account APIs.",
    }),
  );
export type Stripev2_error_v1_account_instead_of_v2_account =
  typeof Stripev2_error_v1_account_instead_of_v2_account.Type;
export const Stripev2_error_v1_customer_instead_of_v2_account =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("v1_customer_instead_of_v2_account").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.v1_customer_instead_of_v2_account",
      description: "V1 Customer ID cannot be used in V2 Account APIs.",
    }),
  );
export type Stripev2_error_v1_customer_instead_of_v2_account =
  typeof Stripev2_error_v1_customer_instead_of_v2_account.Type;
export const Stripev2_error_additional_legal_guardian_not_allowed =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "additional_legal_guardian_not_allowed",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.additional_legal_guardian_not_allowed",
      description: "More than one legal guardian is added to an account.",
    }),
  );
export type Stripev2_error_additional_legal_guardian_not_allowed =
  typeof Stripev2_error_additional_legal_guardian_not_allowed.Type;
export const Stripev2_error_additional_representative_not_allowed =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "additional_representative_not_allowed",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.additional_representative_not_allowed",
      description: "More than one representative is added to an account.",
    }),
  );
export type Stripev2_error_additional_representative_not_allowed =
  typeof Stripev2_error_additional_representative_not_allowed.Type;
export const Stripev2_error_additional_tos_only_allowed_for_legal_guardian =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "additional_tos_only_allowed_for_legal_guardian",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.additional_tos_only_allowed_for_legal_guardian",
      description:
        "Additional terms of service are signed by someone other than the legal guardian.",
    }),
  );
export type Stripev2_error_additional_tos_only_allowed_for_legal_guardian =
  typeof Stripev2_error_additional_tos_only_allowed_for_legal_guardian.Type;
export const Stripev2_error_address_country_mismatch =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("address_country_mismatch").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.address_country_mismatch",
      description:
        "Registered/script address country doesn't match residential address country.",
    }),
  );
export type Stripev2_error_address_country_mismatch =
  typeof Stripev2_error_address_country_mismatch.Type;
export const Stripev2_error_address_country_required =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("address_country_required").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.address_country_required",
      description: "Address country is required but not provided.",
    }),
  );
export type Stripev2_error_address_country_required =
  typeof Stripev2_error_address_country_required.Type;
export const Stripev2_error_authorizer_duplicate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("authorizer_duplicate").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.authorizer_duplicate",
      description: "There can only be one authorizer.",
    }),
  );
export type Stripev2_error_authorizer_duplicate =
  typeof Stripev2_error_authorizer_duplicate.Type;
export const Stripev2_error_authorizer_relationship_invalid_for_representative =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "authorizer_relationship_invalid_for_representative",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.authorizer_relationship_invalid_for_representative",
      description: "An authorizer cannot be a representative.",
    }),
  );
export type Stripev2_error_authorizer_relationship_invalid_for_representative =
  typeof Stripev2_error_authorizer_relationship_invalid_for_representative.Type;
export const Stripev2_error_duplicate_person_not_allowed =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("duplicate_person_not_allowed").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            duplicate_person_id: Schema.String.annotate({
              description: "The ID of the other person with identical fields.",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.duplicate_person_not_allowed",
      description: "Duplicate person is added to an account.",
    }),
  );
export type Stripev2_error_duplicate_person_not_allowed =
  typeof Stripev2_error_duplicate_person_not_allowed.Type;
export const Stripev2_error_incorrect_account_for_person_token =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("incorrect_account_for_person_token").annotate(
              {
                description:
                  "Short code to identify the error, should not be handled programmatically",
              },
            ),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.incorrect_account_for_person_token",
      description:
        "A person token is created with one account but used on a different account.",
    }),
  );
export type Stripev2_error_incorrect_account_for_person_token =
  typeof Stripev2_error_incorrect_account_for_person_token.Type;
export const Stripev2_error_individual_additional_person_not_allowed =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "individual_additional_person_not_allowed",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.individual_additional_person_not_allowed",
      description:
        "Additional person is added for an individual business type.",
    }),
  );
export type Stripev2_error_individual_additional_person_not_allowed =
  typeof Stripev2_error_individual_additional_person_not_allowed.Type;
export const Stripev2_error_invalid_person_token =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("invalid_person_token").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.invalid_person_token",
      description: "Invalid person token.",
    }),
  );
export type Stripev2_error_invalid_person_token =
  typeof Stripev2_error_invalid_person_token.Type;
export const Stripev2_error_invalid_relationship_for_identity_type_structure_and_country =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "invalid_relationship_for_identity_type_structure_and_country",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.invalid_relationship_for_identity_type_structure_and_country",
      description:
        "Some relationships are specific to type, structure, and country.",
    }),
  );
export type Stripev2_error_invalid_relationship_for_identity_type_structure_and_country =
  typeof Stripev2_error_invalid_relationship_for_identity_type_structure_and_country.Type;
export const Stripev2_error_legal_guardian_representative_not_allowed =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "legal_guardian_representative_not_allowed",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.legal_guardian_representative_not_allowed",
      description:
        "Person is designated as both legal guardian and representative.",
    }),
  );
export type Stripev2_error_legal_guardian_representative_not_allowed =
  typeof Stripev2_error_legal_guardian_representative_not_allowed.Type;
export const Stripev2_error_legal_guardian_requires_existing_representative =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "legal_guardian_requires_existing_representative",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.legal_guardian_requires_existing_representative",
      description:
        "A legal guardian may not be added to the account without an existing representative.",
    }),
  );
export type Stripev2_error_legal_guardian_requires_existing_representative =
  typeof Stripev2_error_legal_guardian_requires_existing_representative.Type;
export const Stripev2_error_param_alongside_person_token =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("param_alongside_person_token").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.param_alongside_person_token",
      description: "Parameter cannot be passed alongside person_token.",
    }),
  );
export type Stripev2_error_param_alongside_person_token =
  typeof Stripev2_error_param_alongside_person_token.Type;
export const Stripev2_error_person_token_required =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("person_token_required").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            doc_url: Schema.String.annotate({
              description: "A URL to more information about the error reported",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.person_token_required",
      description:
        "Person token required for platforms in mandated countries (e.g., France).",
    }),
  );
export type Stripev2_error_person_token_required =
  typeof Stripev2_error_person_token_required.Type;
export const Stripev2_error_total_person_ownership_exceeded =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("total_person_ownership_exceeded").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.total_person_ownership_exceeded",
      description:
        "Total ownership percentages of all Persons on the account exceeds 100%.",
    }),
  );
export type Stripev2_error_total_person_ownership_exceeded =
  typeof Stripev2_error_total_person_ownership_exceeded.Type;
export const Stripev2_error_immutable_identity_param =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("immutable_identity_param").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.immutable_identity_param",
      description:
        "Identity param has been made immutable due to the state of the account.",
    }),
  );
export type Stripev2_error_immutable_identity_param =
  typeof Stripev2_error_immutable_identity_param.Type;
export const Stripev2_error_account_configuration_update_not_supported =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "account_configuration_update_not_supported",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.account_configuration_update_not_supported",
      description:
        "Updating the supplied account configuration is not supported.",
    }),
  );
export type Stripev2_error_account_configuration_update_not_supported =
  typeof Stripev2_error_account_configuration_update_not_supported.Type;
export const Stripev2_error_account_update_not_supported =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("account_update_not_supported").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.account_update_not_supported",
      description:
        "Updating this account is not supported, regardless of the supplied fields.",
    }),
  );
export type Stripev2_error_account_update_not_supported =
  typeof Stripev2_error_account_update_not_supported.Type;
export const Stripev2_error_attach_payment_method_to_customer =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("attach_payment_method_to_customer").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            doc_url: Schema.String.annotate({
              description: "A URL to more information about the error reported",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.attach_payment_method_to_customer",
      description:
        "Default payment method is added to the customer config before attaching it to the account using `/v1/payment_methods`.",
    }),
  );
export type Stripev2_error_attach_payment_method_to_customer =
  typeof Stripev2_error_attach_payment_method_to_customer.Type;
export const Stripev2_error_cannot_add_connect_due_to_incompatible_default_payout_method =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "cannot_add_connect_due_to_incompatible_default_payout_method",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.cannot_add_connect_due_to_incompatible_default_payout_method",
      description:
        "A v2 account cannot have a Connect configuration applied because a default payout method is not supported in Connect.",
    }),
  );
export type Stripev2_error_cannot_add_connect_due_to_incompatible_default_payout_method =
  typeof Stripev2_error_cannot_add_connect_due_to_incompatible_default_payout_method.Type;
export const Stripev2_error_cannot_use_validate_location_on_customer_create =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "cannot_use_validate_location_on_customer_create",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.cannot_use_validate_location_on_customer_create",
      description:
        "Cannot set `automatic_indirect_tax.validate_location` when initially creating a customer configuration.",
    }),
  );
export type Stripev2_error_cannot_use_validate_location_on_customer_create =
  typeof Stripev2_error_cannot_use_validate_location_on_customer_create.Type;
export const Stripev2_error_configuration_cannot_be_deactivated =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "configuration_cannot_be_deactivated",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.configuration_cannot_be_deactivated",
      description: "Configuration cannot be deactivated.",
    }),
  );
export type Stripev2_error_configuration_cannot_be_deactivated =
  typeof Stripev2_error_configuration_cannot_be_deactivated.Type;
export const Stripev2_error_configuration_cannot_be_deactivated_due_to_other_capability_requirement =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "configuration_cannot_be_deactivated_due_to_other_capability_requirement",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.configuration_cannot_be_deactivated_due_to_other_capability_requirement",
      description:
        "Configuration cannot be deactivated due to a dependency with another capability.",
    }),
  );
export type Stripev2_error_configuration_cannot_be_deactivated_due_to_other_capability_requirement =
  typeof Stripev2_error_configuration_cannot_be_deactivated_due_to_other_capability_requirement.Type;
export const Stripev2_error_configuration_cannot_be_deactivated_due_to_other_configuration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "configuration_cannot_be_deactivated_due_to_other_configuration",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.configuration_cannot_be_deactivated_due_to_other_configuration",
      description:
        "Cannot deactivate a configuration due to another configuration depending on it.",
    }),
  );
export type Stripev2_error_configuration_cannot_be_deactivated_due_to_other_configuration =
  typeof Stripev2_error_configuration_cannot_be_deactivated_due_to_other_configuration.Type;
export const Stripev2_error_configuration_cannot_be_updated_while_deactivated =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "configuration_cannot_be_updated_while_deactivated",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.configuration_cannot_be_updated_while_deactivated",
      description: "Configuration cannot be updated while deactivated.",
    }),
  );
export type Stripev2_error_configuration_cannot_be_updated_while_deactivated =
  typeof Stripev2_error_configuration_cannot_be_updated_while_deactivated.Type;
export const Stripev2_error_customer_invalid_tax_location =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("customer_invalid_tax_location").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            incorrect_fields: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  field: Schema.String.annotate({
                    description: "Incorrect field.",
                  }),
                  type: Schema.String.annotate({
                    description: "Reason the field is incorrect.",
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
                "A list of fields to fix on the v2 account to achieve a valid customer tax location.",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            validate_location: Schema.String.annotate({
              description:
                "The value of the request's 'automatic_indirect_tax.validate_location' field - defaults to `auto`.",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.customer_invalid_tax_location",
      description: "Invalid customer tax location.",
    }),
  );
export type Stripev2_error_customer_invalid_tax_location =
  typeof Stripev2_error_customer_invalid_tax_location.Type;
export const Stripev2_error_default_outbound_destination_invalid =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "default_outbound_destination_invalid",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.default_outbound_destination_invalid",
      description: "Outbound Destination ID is invalid.",
    }),
  );
export type Stripev2_error_default_outbound_destination_invalid =
  typeof Stripev2_error_default_outbound_destination_invalid.Type;
export const Stripev2_error_incompatible_default_payout_method =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("incompatible_default_payout_method").annotate(
              {
                description:
                  "Short code to identify the error, should not be handled programmatically",
              },
            ),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.incompatible_default_payout_method",
      description:
        "A `defaults.payout_methods` value is not supported as a default payout method in Connect.",
    }),
  );
export type Stripev2_error_incompatible_default_payout_method =
  typeof Stripev2_error_incompatible_default_payout_method.Type;
export const Stripev2_error_payout_method_incompatible_type =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("payout_method_incompatible_type").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            doc_url: Schema.String.annotate({
              description: "A URL to more information about the error reported",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.payout_method_incompatible_type",
      description:
        "A v1 External Account ID was passed as a `defaults.payout_methods` value, which is not supported in Accounts v2.",
    }),
  );
export type Stripev2_error_payout_method_incompatible_type =
  typeof Stripev2_error_payout_method_incompatible_type.Type;
export const Stripev2_error_cannot_delete_account_with_balance =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("cannot_delete_account_with_balance").annotate(
              {
                description:
                  "Short code to identify the error, should not be handled programmatically",
              },
            ),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.cannot_delete_account_with_balance",
      description:
        "Account with Merchant or Recipient configuration with transfers feature cannot be closed because the account has a cash balance.",
    }),
  );
export type Stripev2_error_cannot_delete_account_with_balance =
  typeof Stripev2_error_cannot_delete_account_with_balance.Type;
export const Stripev2_error_cannot_delete_customer_with_available_cash_balance =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "cannot_delete_customer_with_available_cash_balance",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            doc_url: Schema.String.annotate({
              description: "A URL to more information about the error reported",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.cannot_delete_customer_with_available_cash_balance",
      description:
        "Account with Customer configuration cannot be closed because the customer has a cash balance.",
    }),
  );
export type Stripev2_error_cannot_delete_customer_with_available_cash_balance =
  typeof Stripev2_error_cannot_delete_customer_with_available_cash_balance.Type;
export const Stripev2_error_configs_must_match_to_close =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            applied_configurations: Schema.Array(Schema.String).annotate({
              description:
                "The applied configurations that should be specified.",
            }),
            code: Schema.Literal("configs_must_match_to_close").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.configs_must_match_to_close",
      description:
        "Account cannot be closed without specifying the right configurations.",
    }),
  );
export type Stripev2_error_configs_must_match_to_close =
  typeof Stripev2_error_configs_must_match_to_close.Type;
export const Stripev2_error_pending_transactions_cannot_be_deleted =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "pending_transactions_cannot_be_deleted",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.pending_transactions_cannot_be_deleted",
      description: "Account cannot be closed due to other pending resources.",
    }),
  );
export type Stripev2_error_pending_transactions_cannot_be_deleted =
  typeof Stripev2_error_pending_transactions_cannot_be_deleted.Type;
export const Stripev2_error_stripe_loss_liable_cannot_be_deleted =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "stripe_loss_liable_cannot_be_deleted",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.stripe_loss_liable_cannot_be_deleted",
      description:
        "Account with Stripe-owned loss liability and dashboard cannot be deleted.",
    }),
  );
export type Stripev2_error_stripe_loss_liable_cannot_be_deleted =
  typeof Stripev2_error_stripe_loss_liable_cannot_be_deleted.Type;
export const Stripev2_error_account_rejection_not_permitted =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("account_rejection_not_permitted").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            doc_url: Schema.String.annotate({
              description: "A URL to more information about the error reported",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.account_rejection_not_permitted",
      description: "The Account cannot be rejected by the platform.",
    }),
  );
export type Stripev2_error_account_rejection_not_permitted =
  typeof Stripev2_error_account_rejection_not_permitted.Type;
export const Stripev2_error_invalid_fields = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("invalid_fields").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            flag_set_id: Schema.String,
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.invalid_fields",
      description: "",
    }),
);
export type Stripev2_error_invalid_fields =
  typeof Stripev2_error_invalid_fields.Type;
export const Stripev2_error_account_not_rejected_by_platform =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("account_not_rejected_by_platform").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.account_not_rejected_by_platform",
      description:
        "The Account does not have a platform rejection that can be reversed.",
    }),
  );
export type Stripev2_error_account_not_rejected_by_platform =
  typeof Stripev2_error_account_not_rejected_by_platform.Type;
export const Stripev2_error_platform_rejected_cannot_unreject =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("platform_rejected_cannot_unreject").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.platform_rejected_cannot_unreject",
      description:
        "The Account cannot be unrejected because the platform that controls it is rejected.",
    }),
  );
export type Stripev2_error_platform_rejected_cannot_unreject =
  typeof Stripev2_error_platform_rejected_cannot_unreject.Type;
export const Stripev2_error_claimable_sandbox_account_not_configured =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "claimable_sandbox_account_not_configured",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.claimable_sandbox_account_not_configured",
      description:
        "The account calling the API is not an app managed sandbox associated with a claimable sandbox Stripe App.\nSee the [claimable sandboxes guide](https://docs.stripe.com/sandboxes/claimable-sandboxes) on how to set up a claimable sandbox Stripe App.",
    }),
  );
export type Stripev2_error_claimable_sandbox_account_not_configured =
  typeof Stripev2_error_claimable_sandbox_account_not_configured.Type;
export const Stripev2_error_claimable_sandbox_app_public_version_missing =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "claimable_sandbox_app_public_version_missing",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.claimable_sandbox_app_public_version_missing",
      description:
        "When channel is set to public but the app does not have a published version configured.",
    }),
  );
export type Stripev2_error_claimable_sandbox_app_public_version_missing =
  typeof Stripev2_error_claimable_sandbox_app_public_version_missing.Type;
export const Stripev2_error_claimable_sandbox_app_test_version_missing =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "claimable_sandbox_app_test_version_missing",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.claimable_sandbox_app_test_version_missing",
      description:
        "When channel is set to testing but the app does not have a test version configured.",
    }),
  );
export type Stripev2_error_claimable_sandbox_app_test_version_missing =
  typeof Stripev2_error_claimable_sandbox_app_test_version_missing.Type;
export const Stripev2_error_claimable_sandbox_app_testing_channel_install_limit_exceeded =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "claimable_sandbox_app_testing_channel_install_limit_exceeded",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.claimable_sandbox_app_testing_channel_install_limit_exceeded",
      description:
        "When the account has reached its testing channel live mode install limit and can no longer provision new claimable sandboxes in the testing channel.",
    }),
  );
export type Stripev2_error_claimable_sandbox_app_testing_channel_install_limit_exceeded =
  typeof Stripev2_error_claimable_sandbox_app_testing_channel_install_limit_exceeded.Type;
export const Stripev2_error_claimable_sandbox_creation_rate_limit_exceeded =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "claimable_sandbox_creation_rate_limit_exceeded",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("rate_limit").annotate({
              description: "The type of error returned",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.claimable_sandbox_creation_rate_limit_exceeded",
      description:
        "When the account reaches its claimable sandbox creation rate limit for the public channel.",
    }),
  );
export type Stripev2_error_claimable_sandbox_creation_rate_limit_exceeded =
  typeof Stripev2_error_claimable_sandbox_creation_rate_limit_exceeded.Type;
export const Stripev2_error_claimable_sandbox_monthly_quota_exceeded =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "claimable_sandbox_monthly_quota_exceeded",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.claimable_sandbox_monthly_quota_exceeded",
      description:
        "When the account has reached its claimable sandbox creation limit for the rolling 30-day period.",
    }),
  );
export type Stripev2_error_claimable_sandbox_monthly_quota_exceeded =
  typeof Stripev2_error_claimable_sandbox_monthly_quota_exceeded.Type;
export const Stripev2_error_claimable_sandbox_testing_creation_rate_limit_exceeded =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "claimable_sandbox_testing_creation_rate_limit_exceeded",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("rate_limit").annotate({
              description: "The type of error returned",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.claimable_sandbox_testing_creation_rate_limit_exceeded",
      description:
        "When the account reaches its claimable sandbox creation rate limit for the testing channel.",
    }),
  );
export type Stripev2_error_claimable_sandbox_testing_creation_rate_limit_exceeded =
  typeof Stripev2_error_claimable_sandbox_testing_creation_rate_limit_exceeded.Type;
export const Stripev2_error_claimable_sandbox_cannot_renew_link =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "claimable_sandbox_cannot_renew_link",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.claimable_sandbox_cannot_renew_link",
      description:
        "When attempting to renew the claimable sandbox onboarding link, the sandbox is not `unclaimed` or `claimed`.",
    }),
  );
export type Stripev2_error_claimable_sandbox_cannot_renew_link =
  typeof Stripev2_error_claimable_sandbox_cannot_renew_link.Type;
export const Stripev2_error_expired_azure_partner_authorization =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "expired_azure_partner_authorization",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.expired_azure_partner_authorization",
      description:
        "Error returned when a user tries to create an event destination with an expired Azure partner authorization.",
    }),
  );
export type Stripev2_error_expired_azure_partner_authorization =
  typeof Stripev2_error_expired_azure_partner_authorization.Type;
export const Stripev2_error_invalid_azure_partner_authorization =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "invalid_azure_partner_authorization",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.invalid_azure_partner_authorization",
      description:
        "Error returned when a user tries to create an event destination without an Azure partner authorization.",
    }),
  );
export type Stripev2_error_invalid_azure_partner_authorization =
  typeof Stripev2_error_invalid_azure_partner_authorization.Type;
export const Stripev2_error_invalid_azure_partner_configuration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "invalid_azure_partner_configuration",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.invalid_azure_partner_configuration",
      description:
        "Error returned when no valid partner configuration is found using the user provided Azure subscription ID and Azure resource group name.",
    }),
  );
export type Stripev2_error_invalid_azure_partner_configuration =
  typeof Stripev2_error_invalid_azure_partner_configuration.Type;
export const Stripev2_error_blocked_gb_bank_account =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("blocked_gb_bank_account").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("blocked_by_stripe").annotate({
              description: "The type of error returned",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.blocked_gb_bank_account",
      description:
        "Returned in cases where the bank account cannot be used due to suspicious activity.",
    }),
  );
export type Stripev2_error_blocked_gb_bank_account =
  typeof Stripev2_error_blocked_gb_bank_account.Type;
export const Stripev2_error_gb_bank_account_incompatible_currency =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "gb_bank_account_incompatible_currency",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            currency: Schema.String.annotate({
              description:
                "The currency that is incompatible with the bank account.",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            reason: Schema.String,
            type: Schema.Literal("cannot_proceed").annotate({
              description: "The type of error returned",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.gb_bank_account_incompatible_currency",
      description:
        "Returned in cases where the currency provided is incompatible with GB bank accounts.\nThis occurs when the credentials provided do not match with the currency provided.",
    }),
  );
export type Stripev2_error_gb_bank_account_incompatible_currency =
  typeof Stripev2_error_gb_bank_account_incompatible_currency.Type;
export const Stripev2_error_gb_bank_account_unsupported_currency =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "gb_bank_account_unsupported_currency",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            currency: Schema.String.annotate({
              description:
                "The currency that is unsupported for the bank account.",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            reason: Schema.String,
            type: Schema.Literal("cannot_proceed").annotate({
              description: "The type of error returned",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.gb_bank_account_unsupported_currency",
      description:
        "Returned in cases where the currency provided is unsupported for the GB bank accounts.\nThis occurs when the currency provided is not supported for GB regardless of the credentials provided.",
    }),
  );
export type Stripev2_error_gb_bank_account_unsupported_currency =
  typeof Stripev2_error_gb_bank_account_unsupported_currency.Type;
export const Stripev2_error_invalid_gb_bank_account =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("invalid_gb_bank_account").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            invalid_param: Schema.Union([
              Schema.Literal("account_number"),
              Schema.Literal("currency"),
              Schema.Literal("iban"),
              Schema.Literal("sort_code"),
            ]).annotate({
              description:
                "Closed Enum. The field that already exists on the resource.",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("invalid_vaulted_credential").annotate({
              description: "The type of error returned",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.invalid_gb_bank_account",
      description:
        "Returned in cases where the bank account provided is not valid (wrong format of account number\nor a routing number that does not correspond to a banking institution).",
    }),
  );
export type Stripev2_error_invalid_gb_bank_account =
  typeof Stripev2_error_invalid_gb_bank_account.Type;
export const Stripev2_error_limit_gb_bank_account =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("limit_gb_bank_account").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("quota_exceeded").annotate({
              description: "The type of error returned",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.limit_gb_bank_account",
      description:
        "Returned when the number of GBBankAccount objects on a given V2 Account has exceeded the limit of 10.\nGBBankAccount objects may be archived with /archive, at which point they will not count against the limit.\nIf you are not passing a V2 Account ID in the Stripe-Context header you may receive this error since\nyou are creating all your GBBankAccount objects in your own workspace.",
    }),
  );
export type Stripev2_error_limit_gb_bank_account =
  typeof Stripev2_error_limit_gb_bank_account.Type;
export const Stripev2_error_unsupported_gb_bank =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("unsupported_gb_bank").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("blocked_by_stripe").annotate({
              description: "The type of error returned",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.unsupported_gb_bank",
      description:
        "Returned in cases where Stripe is unable to support this bank at this time.",
    }),
  );
export type Stripev2_error_unsupported_gb_bank =
  typeof Stripev2_error_unsupported_gb_bank.Type;
export const Stripev2_error_default_gb_bank_account_cannot_be_archived =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "default_gb_bank_account_cannot_be_archived",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            reason: Schema.String,
            type: Schema.Literal("cannot_proceed").annotate({
              description: "The type of error returned",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.default_gb_bank_account_cannot_be_archived",
      description:
        "Returned when the GB Bank Account object is set as default_for_currency and cannot be archived.",
    }),
  );
export type Stripev2_error_default_gb_bank_account_cannot_be_archived =
  typeof Stripev2_error_default_gb_bank_account_cannot_be_archived.Type;
export const Stripev2_error_gb_bank_account_cannot_be_archived =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("gb_bank_account_cannot_be_archived").annotate(
              {
                description:
                  "Short code to identify the error, should not be handled programmatically",
              },
            ),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("controlled_by_alternate_resource").annotate({
              description: "The type of error returned",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.gb_bank_account_cannot_be_archived",
      description:
        "Returned when the GB Bank Account is controlled by an alternate resource and cannot be archived.",
    }),
  );
export type Stripev2_error_gb_bank_account_cannot_be_archived =
  typeof Stripev2_error_gb_bank_account_cannot_be_archived.Type;
export const Stripev2_error_gb_bank_account_cannot_be_unarchived =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "gb_bank_account_cannot_be_unarchived",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("controlled_by_alternate_resource").annotate({
              description: "The type of error returned",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.gb_bank_account_cannot_be_unarchived",
      description:
        "Returned when the GB Bank Account is controlled by an alternate resource and cannot be unarchived.",
    }),
  );
export type Stripev2_error_gb_bank_account_cannot_be_unarchived =
  typeof Stripev2_error_gb_bank_account_cannot_be_unarchived.Type;
export const Stripev2_error_invalid_verification_status =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("invalid_verification_status").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.invalid_verification_status",
      description:
        "Returned when ListUsBankAccounts is called with an invalid verification_status param.",
    }),
  );
export type Stripev2_error_invalid_verification_status =
  typeof Stripev2_error_invalid_verification_status.Type;
export const Stripev2_error_blocked_us_bank_account =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("blocked_us_bank_account").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("blocked_by_stripe").annotate({
              description: "The type of error returned",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.blocked_us_bank_account",
      description:
        "Returned in cases where the bank account cannot be used due to suspicious activity.",
    }),
  );
export type Stripev2_error_blocked_us_bank_account =
  typeof Stripev2_error_blocked_us_bank_account.Type;
export const Stripev2_error_invalid_us_bank_account =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("invalid_us_bank_account").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            invalid_param: Schema.Union([
              Schema.Literal("account_number"),
              Schema.Literal("currency"),
              Schema.Literal("fedwire_routing_number"),
              Schema.Literal("routing_number"),
            ]),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("invalid_payment_method").annotate({
              description: "The type of error returned",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.invalid_us_bank_account",
      description:
        "Returned in cases where the bank account provided is not valid (wrong format of account number\nor a routing number that does not correspond to a banking institution).",
    }),
  );
export type Stripev2_error_invalid_us_bank_account =
  typeof Stripev2_error_invalid_us_bank_account.Type;
export const Stripev2_error_limit_us_bank_account =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("limit_us_bank_account").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("quota_exceeded").annotate({
              description: "The type of error returned",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.limit_us_bank_account",
      description:
        "Returned when the number of USBankAccount objects on a given V2 Account has exceeded the limit of 10.\nUSBankAccount objects may be archived with /archive, at which point they will not count against the limit.\nIf you are not passing a V2 Account ID in the Stripe-Context header you may receive this error since\nyou are creating all your USBankAccount objects in your own workspace.",
    }),
  );
export type Stripev2_error_limit_us_bank_account =
  typeof Stripev2_error_limit_us_bank_account.Type;
export const Stripev2_error_unsupported_us_bank =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("unsupported_us_bank").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("blocked_by_stripe").annotate({
              description: "The type of error returned",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.unsupported_us_bank",
      description:
        "Returned in cases where Stripe is unable to support this bank at this time.",
    }),
  );
export type Stripev2_error_unsupported_us_bank =
  typeof Stripev2_error_unsupported_us_bank.Type;
export const Stripev2_error_us_bank_account_incompatible_currency =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "us_bank_account_incompatible_currency",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            currency: Schema.String.annotate({
              description:
                "The currency that is incompatible with the bank account.",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            reason: Schema.String,
            type: Schema.Literal("cannot_proceed").annotate({
              description: "The type of error returned",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.us_bank_account_incompatible_currency",
      description:
        "Returned in cases where the currency provided is incompatible with US bank accounts.\nThis occurs when the credentials provided do not match with the currency provided.",
    }),
  );
export type Stripev2_error_us_bank_account_incompatible_currency =
  typeof Stripev2_error_us_bank_account_incompatible_currency.Type;
export const Stripev2_error_us_bank_account_unsupported_currency =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "us_bank_account_unsupported_currency",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            currency: Schema.String.annotate({
              description:
                "The currency that is unsupported for the bank account.",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            reason: Schema.String,
            type: Schema.Literal("cannot_proceed").annotate({
              description: "The type of error returned",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.us_bank_account_unsupported_currency",
      description:
        "Returned in cases where the currency provided is unsupported for US bank accounts.\nThis occurs when the currency provided is not supported for US regardless of the credentials provided.",
    }),
  );
export type Stripev2_error_us_bank_account_unsupported_currency =
  typeof Stripev2_error_us_bank_account_unsupported_currency.Type;
export const Stripev2_error_archived_us_bank_account =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("archived_us_bank_account").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.archived_us_bank_account",
      description:
        "Returned in cases where the bank account cannot be updated due to being archived.",
    }),
  );
export type Stripev2_error_archived_us_bank_account =
  typeof Stripev2_error_archived_us_bank_account.Type;
export const Stripev2_error_us_bank_account_field_already_exists =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "us_bank_account_field_already_exists",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            invalid_field: Schema.Union([
              Schema.Literal("fedwire_routing_number"),
              Schema.Literal("routing_number"),
            ]).annotate({
              description:
                "Closed Enum. The field that already exists on the resource.",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.us_bank_account_field_already_exists",
      description:
        "Returned in cases where the bank account cannot be updated due to requesting\nto update a field that already exists.",
    }),
  );
export type Stripev2_error_us_bank_account_field_already_exists =
  typeof Stripev2_error_us_bank_account_field_already_exists.Type;
export const Stripev2_error_default_us_bank_account_cannot_be_archived =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "default_us_bank_account_cannot_be_archived",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            reason: Schema.String,
            type: Schema.Literal("cannot_proceed").annotate({
              description: "The type of error returned",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.default_us_bank_account_cannot_be_archived",
      description:
        "Returned when the US Bank Account object is set as default_for_currency and cannot be archived.",
    }),
  );
export type Stripev2_error_default_us_bank_account_cannot_be_archived =
  typeof Stripev2_error_default_us_bank_account_cannot_be_archived.Type;
export const Stripev2_error_us_bank_account_cannot_be_archived =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("us_bank_account_cannot_be_archived").annotate(
              {
                description:
                  "Short code to identify the error, should not be handled programmatically",
              },
            ),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("controlled_by_alternate_resource").annotate({
              description: "The type of error returned",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.us_bank_account_cannot_be_archived",
      description:
        "Returned when the US Bank Account in question is controlled by an alternate resource, and cannot be archived.",
    }),
  );
export type Stripev2_error_us_bank_account_cannot_be_archived =
  typeof Stripev2_error_us_bank_account_cannot_be_archived.Type;
export const Stripev2_error_us_bank_account_confirm_microdeposits_failure =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "us_bank_account_confirm_microdeposits_failure",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("verification_attempt_failed").annotate({
              description: "The type of error returned",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
            verification_status: Schema.Union([
              Schema.Literal("awaiting_verification"),
              Schema.Literal("unverified"),
              Schema.Literal("verification_failed"),
              Schema.Literal("verified"),
            ]).annotate({
              description:
                "Closed Enum. The verification status of the bank account associated with this error.",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.us_bank_account_confirm_microdeposits_failure",
      description:
        "Returned when the wrong values were provided to confirm microdeposits.",
    }),
  );
export type Stripev2_error_us_bank_account_confirm_microdeposits_failure =
  typeof Stripev2_error_us_bank_account_confirm_microdeposits_failure.Type;
export const Stripev2_error_us_bank_account_microdeposits_cannot_be_confirmed =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "us_bank_account_microdeposits_cannot_be_confirmed",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("controlled_by_alternate_resource").annotate({
              description: "The type of error returned",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.us_bank_account_microdeposits_cannot_be_confirmed",
      description:
        "Returned when microdeposits cannot be confirmed for the US bank account in its current state.",
    }),
  );
export type Stripev2_error_us_bank_account_microdeposits_cannot_be_confirmed =
  typeof Stripev2_error_us_bank_account_microdeposits_cannot_be_confirmed.Type;
export const Stripev2_error_us_bank_account_microdeposits_not_sent_before_confirming =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "us_bank_account_microdeposits_not_sent_before_confirming",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("verification_not_initiated").annotate({
              description: "The type of error returned",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
            verification_status: Schema.Union([
              Schema.Literal("awaiting_verification"),
              Schema.Literal("unverified"),
              Schema.Literal("verification_failed"),
              Schema.Literal("verified"),
            ]).annotate({
              description:
                "Closed Enum. The verification status of the bank account associated with this error.",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.us_bank_account_microdeposits_not_sent_before_confirming",
      description:
        "Returned when an attempt is made to confirm microdeposits before the microdeposits have been sent.",
    }),
  );
export type Stripev2_error_us_bank_account_microdeposits_not_sent_before_confirming =
  typeof Stripev2_error_us_bank_account_microdeposits_not_sent_before_confirming.Type;
export const Stripev2_error_us_bank_account_microdeposits_timed_out =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "us_bank_account_microdeposits_timed_out",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("verification_expired").annotate({
              description: "The type of error returned",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
            verification_status: Schema.Union([
              Schema.Literal("awaiting_verification"),
              Schema.Literal("unverified"),
              Schema.Literal("verification_failed"),
              Schema.Literal("verified"),
            ]).annotate({
              description:
                "Closed Enum. The verification status of the bank account associated with this error.",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.us_bank_account_microdeposits_timed_out",
      description:
        "Returned when an attempt to confirm microdeposits has failed because too much time has elapsed since the\nmicrodeposits were sent.",
    }),
  );
export type Stripev2_error_us_bank_account_microdeposits_timed_out =
  typeof Stripev2_error_us_bank_account_microdeposits_timed_out.Type;
export const Stripev2_error_us_bank_account_verification_failed =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "us_bank_account_verification_failed",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
            verification_status: Schema.Union([
              Schema.Literal("awaiting_verification"),
              Schema.Literal("unverified"),
              Schema.Literal("verification_failed"),
              Schema.Literal("verified"),
            ]).annotate({
              description:
                "Closed Enum. The verification status of the bank account associated with this error.",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.us_bank_account_verification_failed",
      description:
        "Returned when verification of a US bank account has failed, reaching a terminal failure state.",
    }),
  );
export type Stripev2_error_us_bank_account_verification_failed =
  typeof Stripev2_error_us_bank_account_verification_failed.Type;
export const Stripev2_error_us_bank_account_microdeposits_cannot_be_sent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "us_bank_account_microdeposits_cannot_be_sent",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("controlled_by_alternate_resource").annotate({
              description: "The type of error returned",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.us_bank_account_microdeposits_cannot_be_sent",
      description:
        "Returned when microdeposits cannot be sent to the US bank account in its current state.",
    }),
  );
export type Stripev2_error_us_bank_account_microdeposits_cannot_be_sent =
  typeof Stripev2_error_us_bank_account_microdeposits_cannot_be_sent.Type;
export const Stripev2_error_us_bank_account_microdeposits_failed_to_send =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "us_bank_account_microdeposits_failed_to_send",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
            verification_status: Schema.Union([
              Schema.Literal("awaiting_verification"),
              Schema.Literal("unverified"),
              Schema.Literal("verification_failed"),
              Schema.Literal("verified"),
            ]).annotate({
              description:
                "Closed Enum. The verification status of the bank account associated with this error.",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.us_bank_account_microdeposits_failed_to_send",
      description: "Returned when Stripe was unable to send the microdeposits.",
    }),
  );
export type Stripev2_error_us_bank_account_microdeposits_failed_to_send =
  typeof Stripev2_error_us_bank_account_microdeposits_failed_to_send.Type;
export const Stripev2_error_us_bank_account_microdeposits_requires_routing_number =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "us_bank_account_microdeposits_requires_routing_number",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            reason: Schema.String,
            type: Schema.Literal("cannot_proceed").annotate({
              description: "The type of error returned",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.us_bank_account_microdeposits_requires_routing_number",
      description:
        "Returned when microdeposits cannot be sent because the US bank account does not have a routing number.",
    }),
  );
export type Stripev2_error_us_bank_account_microdeposits_requires_routing_number =
  typeof Stripev2_error_us_bank_account_microdeposits_requires_routing_number.Type;
export const Stripev2_error_us_bank_account_cannot_be_unarchived =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "us_bank_account_cannot_be_unarchived",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("controlled_by_alternate_resource").annotate({
              description: "The type of error returned",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.us_bank_account_cannot_be_unarchived",
      description:
        "Returned when the US Bank Account is controlled by an alternate resource and cannot be unarchived.",
    }),
  );
export type Stripev2_error_us_bank_account_cannot_be_unarchived =
  typeof Stripev2_error_us_bank_account_cannot_be_unarchived.Type;
export const Stripev2_error_financial_address_invalid_page_token =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "financial_address_invalid_page_token",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.financial_address_invalid_page_token",
      description: "",
    }),
  );
export type Stripev2_error_financial_address_invalid_page_token =
  typeof Stripev2_error_financial_address_invalid_page_token.Type;
export const Stripev2_error_financial_account_balance_does_not_support_currency =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "financial_account_balance_does_not_support_currency",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.financial_account_balance_does_not_support_currency",
      description: "",
    }),
  );
export type Stripev2_error_financial_account_balance_does_not_support_currency =
  typeof Stripev2_error_financial_account_balance_does_not_support_currency.Type;
export const Stripev2_error_financial_account_capability_not_enabled =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "financial_account_capability_not_enabled",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.financial_account_capability_not_enabled",
      description:
        "Error thrown when attempting to add currencies that require capabilities that are not enabled.",
    }),
  );
export type Stripev2_error_financial_account_capability_not_enabled =
  typeof Stripev2_error_financial_account_capability_not_enabled.Type;
export const Stripev2_error_financial_account_capability_restricted =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "financial_account_capability_restricted",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.financial_account_capability_restricted",
      description:
        "Error thrown when attempting to add currencies that require capabilities that are restricted.",
    }),
  );
export type Stripev2_error_financial_account_capability_restricted =
  typeof Stripev2_error_financial_account_capability_restricted.Type;
export const Stripev2_error_financial_account_feature_restricted =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "financial_account_feature_restricted",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.financial_account_feature_restricted",
      description: "",
    }),
  );
export type Stripev2_error_financial_account_feature_restricted =
  typeof Stripev2_error_financial_account_feature_restricted.Type;
export const Stripev2_error_financial_account_not_in_open_status =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "financial_account_not_in_open_status",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("financial_account_not_open").annotate({
              description: "The type of error returned",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.financial_account_not_in_open_status",
      description: "",
    }),
  );
export type Stripev2_error_financial_account_not_in_open_status =
  typeof Stripev2_error_financial_account_not_in_open_status.Type;
export const Stripev2_error_financial_account_operation_unsupported_for_property =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "financial_account_operation_unsupported_for_property",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.financial_account_operation_unsupported_for_property",
      description:
        "Operation not supported on Financial Accounts with this type and property.",
    }),
  );
export type Stripev2_error_financial_account_operation_unsupported_for_property =
  typeof Stripev2_error_financial_account_operation_unsupported_for_property.Type;
export const Stripev2_error_financial_account_operation_unsupported_for_type =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "financial_account_operation_unsupported_for_type",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.financial_account_operation_unsupported_for_type",
      description:
        "Operation not supported on Financial Accounts with this type.",
    }),
  );
export type Stripev2_error_financial_account_operation_unsupported_for_type =
  typeof Stripev2_error_financial_account_operation_unsupported_for_type.Type;
export const Stripev2_error_financial_account_unsupported_currency =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "financial_account_unsupported_currency",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.financial_account_unsupported_currency",
      description:
        "Returned when a Financial Account cannot hold the requested settlement currency.",
    }),
  );
export type Stripev2_error_financial_account_unsupported_currency =
  typeof Stripev2_error_financial_account_unsupported_currency.Type;
export const Stripev2_error_financial_account_unsupported_type =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("financial_account_unsupported_type").annotate(
              {
                description:
                  "Short code to identify the error, should not be handled programmatically",
              },
            ),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.financial_account_unsupported_type",
      description:
        "Returned when a Financial Account type does not support crypto wallet Financial Addresses.",
    }),
  );
export type Stripev2_error_financial_account_unsupported_type =
  typeof Stripev2_error_financial_account_unsupported_type.Type;
export const Stripev2_error_financial_address_account_unsupported_configuration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "financial_address_account_unsupported_configuration",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.financial_address_account_unsupported_configuration",
      description:
        "Returned when an Account does not have a supported configuration.",
    }),
  );
export type Stripev2_error_financial_address_account_unsupported_configuration =
  typeof Stripev2_error_financial_address_account_unsupported_configuration.Type;
export const Stripev2_error_financial_address_type_and_settlement_currency_pair_unsupported =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "financial_address_type_and_settlement_currency_pair_unsupported",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.financial_address_type_and_settlement_currency_pair_unsupported",
      description: "",
    }),
  );
export type Stripev2_error_financial_address_type_and_settlement_currency_pair_unsupported =
  typeof Stripev2_error_financial_address_type_and_settlement_currency_pair_unsupported.Type;
export const Stripev2_error_financial_addresses_creation_limit_exceeded =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "financial_addresses_creation_limit_exceeded",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.financial_addresses_creation_limit_exceeded",
      description: "",
    }),
  );
export type Stripev2_error_financial_addresses_creation_limit_exceeded =
  typeof Stripev2_error_financial_addresses_creation_limit_exceeded.Type;
export const Stripev2_error_storer_capability_missing =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("storer_capability_missing").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("feature_not_enabled").annotate({
              description: "The type of error returned",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.storer_capability_missing",
      description: "The required storer capabilities are missing.",
    }),
  );
export type Stripev2_error_storer_capability_missing =
  typeof Stripev2_error_storer_capability_missing.Type;
export const Stripev2_error_storer_capability_not_active =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("storer_capability_not_active").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("feature_not_enabled").annotate({
              description: "The type of error returned",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.storer_capability_not_active",
      description: "The required storer capabilities are not active.",
    }),
  );
export type Stripev2_error_storer_capability_not_active =
  typeof Stripev2_error_storer_capability_not_active.Type;
export const Stripev2_error_unsupported_country_for_bank_account_financial_address =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "unsupported_country_for_bank_account_financial_address",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.unsupported_country_for_bank_account_financial_address",
      description:
        "Returned when the country is not supported for a bank_account Financial Address with the requested currency.",
    }),
  );
export type Stripev2_error_unsupported_country_for_bank_account_financial_address =
  typeof Stripev2_error_unsupported_country_for_bank_account_financial_address.Type;
export const Stripev2_error_unsupported_crypto_wallet_settlement_currency =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "unsupported_crypto_wallet_settlement_currency",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.unsupported_crypto_wallet_settlement_currency",
      description:
        "Returned when a crypto wallet cannot settle in the requested currency.",
    }),
  );
export type Stripev2_error_unsupported_crypto_wallet_settlement_currency =
  typeof Stripev2_error_unsupported_crypto_wallet_settlement_currency.Type;
export const Stripev2_error_unsupported_currency =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("unsupported_currency").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.unsupported_currency",
      description: "The currency is not supported for Financial Accounts.",
    }),
  );
export type Stripev2_error_unsupported_currency =
  typeof Stripev2_error_unsupported_currency.Type;
export const Stripev2_error_unsupported_operation_with_managed_financial_account =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "unsupported_operation_with_managed_financial_account",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.unsupported_operation_with_managed_financial_account",
      description:
        "Creation of an object is not allowed with a managed account.",
    }),
  );
export type Stripev2_error_unsupported_operation_with_managed_financial_account =
  typeof Stripev2_error_unsupported_operation_with_managed_financial_account.Type;
export const Stripev2_error_inbound_transfer_from_closed_financial_account_unsupported =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "inbound_transfer_from_closed_financial_account_unsupported",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.inbound_transfer_from_closed_financial_account_unsupported",
      description:
        "Returned if an InboundTransfer is made to a closed FinancialAccount.",
    }),
  );
export type Stripev2_error_inbound_transfer_from_closed_financial_account_unsupported =
  typeof Stripev2_error_inbound_transfer_from_closed_financial_account_unsupported.Type;
export const Stripev2_error_inbound_transfer_from_payment_method_mandate_inactive =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "inbound_transfer_from_payment_method_mandate_inactive",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.inbound_transfer_from_payment_method_mandate_inactive",
      description:
        "Returned when the payment method's scheme requires an active mandate but no active\nInboundTransferMandate authorizes Stripe to debit it.",
    }),
  );
export type Stripev2_error_inbound_transfer_from_payment_method_mandate_inactive =
  typeof Stripev2_error_inbound_transfer_from_payment_method_mandate_inactive.Type;
export const Stripev2_error_inbound_transfer_from_payment_method_not_found =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "inbound_transfer_from_payment_method_not_found",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.inbound_transfer_from_payment_method_not_found",
      description: "Returned when a PaymentMethod cannot be found.",
    }),
  );
export type Stripev2_error_inbound_transfer_from_payment_method_not_found =
  typeof Stripev2_error_inbound_transfer_from_payment_method_not_found.Type;
export const Stripev2_error_inbound_transfer_from_payment_method_type_unsupported =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "inbound_transfer_from_payment_method_type_unsupported",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.inbound_transfer_from_payment_method_type_unsupported",
      description:
        "Returned when a valid, but unsupported PaymentMethod for InboundTransfers is provided.",
    }),
  );
export type Stripev2_error_inbound_transfer_from_payment_method_type_unsupported =
  typeof Stripev2_error_inbound_transfer_from_payment_method_type_unsupported.Type;
export const Stripev2_error_inbound_transfer_from_payment_method_unusable =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "inbound_transfer_from_payment_method_unusable",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.inbound_transfer_from_payment_method_unusable",
      description:
        "Returned if the PM used for the inbound transfer is based on a tokenized account number that is no longer transactable.",
    }),
  );
export type Stripev2_error_inbound_transfer_from_payment_method_unusable =
  typeof Stripev2_error_inbound_transfer_from_payment_method_unusable.Type;
export const Stripev2_error_inbound_transfer_from_payment_method_unverified =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "inbound_transfer_from_payment_method_unverified",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.inbound_transfer_from_payment_method_unverified",
      description:
        "Returned when a PaymentMethod that has not been verified, is provided.",
    }),
  );
export type Stripev2_error_inbound_transfer_from_payment_method_unverified =
  typeof Stripev2_error_inbound_transfer_from_payment_method_unverified.Type;
export const Stripev2_error_inbound_transfer_not_allowed =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("inbound_transfer_not_allowed").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("blocked_by_stripe").annotate({
              description: "The type of error returned",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.inbound_transfer_not_allowed",
      description:
        "Returned if an InboundTransfer is not allowed for risk, legal, regulatory or other unforeseen reasons.",
    }),
  );
export type Stripev2_error_inbound_transfer_not_allowed =
  typeof Stripev2_error_inbound_transfer_not_allowed.Type;
export const Stripev2_error_inbound_transfer_to_financial_account_not_found =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "inbound_transfer_to_financial_account_not_found",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.inbound_transfer_to_financial_account_not_found",
      description: "Returned when a FinancialAccount cannot be found.",
    }),
  );
export type Stripev2_error_inbound_transfer_to_financial_account_not_found =
  typeof Stripev2_error_inbound_transfer_to_financial_account_not_found.Type;
export const Stripev2_error_invalid_filters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("invalid_filters").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            invalid_filters: Schema.Array(Schema.String).annotate({
              description:
                "The names of the filter parameters that were invalid.",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.invalid_filters",
      description:
        "Error returned when filter parameters in the request are invalid.",
    }),
);
export type Stripev2_error_invalid_filters =
  typeof Stripev2_error_invalid_filters.Type;
export const Stripev2_error_invalid_page_token =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("invalid_page_token").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.invalid_page_token",
      description:
        "Error returned when the page token provided in the OutboundPayments/OutboundTransfers list request is invalid.",
    }),
  );
export type Stripev2_error_invalid_page_token =
  typeof Stripev2_error_invalid_page_token.Type;
export const Stripev2_error_account_not_configured_as_recipient =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "account_not_configured_as_recipient",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.account_not_configured_as_recipient",
      description:
        "Error returned when the recipient account in the OutboundPayment request is not configured as a recipient.",
    }),
  );
export type Stripev2_error_account_not_configured_as_recipient =
  typeof Stripev2_error_account_not_configured_as_recipient.Type;
export const Stripev2_error_amount_too_large_for_payout_method =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("amount_too_large_for_payout_method").annotate(
              {
                description:
                  "Short code to identify the error, should not be handled programmatically",
              },
            ),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.amount_too_large_for_payout_method",
      description:
        "Error returned when the specified amount exceeds the payout method's amount limits.",
    }),
  );
export type Stripev2_error_amount_too_large_for_payout_method =
  typeof Stripev2_error_amount_too_large_for_payout_method.Type;
export const Stripev2_error_amount_too_large_for_preferred_networks =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "amount_too_large_for_preferred_networks",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.amount_too_large_for_preferred_networks",
      description:
        "Error returned when the amount is too large for the requested preferred_networks.",
    }),
  );
export type Stripev2_error_amount_too_large_for_preferred_networks =
  typeof Stripev2_error_amount_too_large_for_preferred_networks.Type;
export const Stripev2_error_amount_too_large_for_selected_delivery_option =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "amount_too_large_for_selected_delivery_option",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.amount_too_large_for_selected_delivery_option",
      description:
        "Error returned when user selected a delivery option but the specified amount exceeds the method limits.",
    }),
  );
export type Stripev2_error_amount_too_large_for_selected_delivery_option =
  typeof Stripev2_error_amount_too_large_for_selected_delivery_option.Type;
export const Stripev2_error_approval_required =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("approval_required").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            rule_instruction: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Deprecated: use approval_request_id instead. Still populated for backward compatibility; will be removed in a future API version.",
              }),
            ),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.approval_required",
      description: "This error is thrown when an operation requires approval.",
    }),
  );
export type Stripev2_error_approval_required =
  typeof Stripev2_error_approval_required.Type;
export const Stripev2_error_approvals_cannot_be_only_approver_of_own_request =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "approvals_cannot_be_only_approver_of_own_request",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.approvals_cannot_be_only_approver_of_own_request",
      description:
        "This error is thrown when a user is the only approver for their own request.",
    }),
  );
export type Stripev2_error_approvals_cannot_be_only_approver_of_own_request =
  typeof Stripev2_error_approvals_cannot_be_only_approver_of_own_request.Type;
export const Stripev2_error_approvals_conflicting_approval_request_exists =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "approvals_conflicting_approval_request_exists",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.approvals_conflicting_approval_request_exists",
      description:
        "This error is thrown when a conflicting approval request already exists.",
    }),
  );
export type Stripev2_error_approvals_conflicting_approval_request_exists =
  typeof Stripev2_error_approvals_conflicting_approval_request_exists.Type;
export const Stripev2_error_approvals_request_blocked =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("approvals_request_blocked").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.approvals_request_blocked",
      description:
        "This error is thrown when an approval rule blocks a request.",
    }),
  );
export type Stripev2_error_approvals_request_blocked =
  typeof Stripev2_error_approvals_request_blocked.Type;
export const Stripev2_error_blocked_payout_method =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("blocked_payout_method").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("blocked_by_stripe").annotate({
              description: "The type of error returned",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.blocked_payout_method",
      description: "Returned when a payout method is blocked by Stripe.",
    }),
  );
export type Stripev2_error_blocked_payout_method =
  typeof Stripev2_error_blocked_payout_method.Type;
export const Stripev2_error_business_network_insufficient_permissions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "business_network_insufficient_permissions",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.business_network_insufficient_permissions",
      description:
        "The authenticated party does not have sufficient permissions.",
    }),
  );
export type Stripev2_error_business_network_insufficient_permissions =
  typeof Stripev2_error_business_network_insufficient_permissions.Type;
export const Stripev2_error_business_network_profile_hidden =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("business_network_profile_hidden").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.business_network_profile_hidden",
      description: "The authenticated party's Stripe profile is hidden.",
    }),
  );
export type Stripev2_error_business_network_profile_hidden =
  typeof Stripev2_error_business_network_profile_hidden.Type;
export const Stripev2_error_business_network_profile_not_found =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("business_network_profile_not_found").annotate(
              {
                description:
                  "Short code to identify the error, should not be handled programmatically",
              },
            ),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.business_network_profile_not_found",
      description:
        "The authenticated party does not have a Stripe network profile.",
    }),
  );
export type Stripev2_error_business_network_profile_not_found =
  typeof Stripev2_error_business_network_profile_not_found.Type;
export const Stripev2_error_card_payout_method_not_supported =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("card_payout_method_not_supported").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.card_payout_method_not_supported",
      description:
        "Error returned when the provided Card payout method is not eligible for outbound payment or outbound transfer.",
    }),
  );
export type Stripev2_error_card_payout_method_not_supported =
  typeof Stripev2_error_card_payout_method_not_supported.Type;
export const Stripev2_error_cop_not_accepted = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("cop_not_accepted").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.cop_not_accepted",
      description:
        "Error returned when the Confirmation of Payee is not accepted.",
    }),
);
export type Stripev2_error_cop_not_accepted =
  typeof Stripev2_error_cop_not_accepted.Type;
export const Stripev2_error_currency_required =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("currency_required").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.currency_required",
      description:
        "Error returned when an OutboundPayment is created without a destination currency specified,\nno payout method is specified, and the recipient has more than one currency default pair set.",
    }),
  );
export type Stripev2_error_currency_required =
  typeof Stripev2_error_currency_required.Type;
export const Stripev2_error_default_payout_method_config_not_found =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "default_payout_method_config_not_found",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.default_payout_method_config_not_found",
      description:
        "Error returned when a payout method is not provided in the OutboundPayment request and the recipient account does not have a default payout method.",
    }),
  );
export type Stripev2_error_default_payout_method_config_not_found =
  typeof Stripev2_error_default_payout_method_config_not_found.Type;
export const Stripev2_error_delivery_option_not_available =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("delivery_option_not_available").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.delivery_option_not_available",
      description:
        "Error returned when real time rails are undergoing downtime.",
    }),
  );
export type Stripev2_error_delivery_option_not_available =
  typeof Stripev2_error_delivery_option_not_available.Type;
export const Stripev2_error_delivery_option_not_supported =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("delivery_option_not_supported").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.delivery_option_not_supported",
      description:
        "Error returned when the selected delivery option is not supported for the payout method.",
    }),
  );
export type Stripev2_error_delivery_option_not_supported =
  typeof Stripev2_error_delivery_option_not_supported.Type;
export const Stripev2_error_financial_address_creation_required =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "financial_address_creation_required",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.financial_address_creation_required",
      description:
        "Error returned when there is no active financial address required for GB and EU\nOBPs or OBTs.",
    }),
  );
export type Stripev2_error_financial_address_creation_required =
  typeof Stripev2_error_financial_address_creation_required.Type;
export const Stripev2_error_from_balance_type_not_found =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("from_balance_type_not_found").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.from_balance_type_not_found",
      description:
        "Deprecated. Error returned when balance type of provided financial account in the OutboundPayment/OutboundTransfer request cannot be identified.",
    }),
  );
export type Stripev2_error_from_balance_type_not_found =
  typeof Stripev2_error_from_balance_type_not_found.Type;
export const Stripev2_error_from_balance_unsupported_currency =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("from_balance_unsupported_currency").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.from_balance_unsupported_currency",
      description:
        "Error returned when the balance type in the OutboundPayment/OutboundTransfer request does not support the provided currency.",
    }),
  );
export type Stripev2_error_from_balance_unsupported_currency =
  typeof Stripev2_error_from_balance_unsupported_currency.Type;
export const Stripev2_error_from_financial_account_not_found =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("from_financial_account_not_found").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.from_financial_account_not_found",
      description:
        "Error returned when financial account in the OutboundPayment/OutboundTransfer request cannot be identified.",
    }),
  );
export type Stripev2_error_from_financial_account_not_found =
  typeof Stripev2_error_from_financial_account_not_found.Type;
export const Stripev2_error_fx_quote_expired = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("fx_quote_expired").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.fx_quote_expired",
      description:
        "Error returned when rate locking in the used OBPQ is expired.",
    }),
);
export type Stripev2_error_fx_quote_expired =
  typeof Stripev2_error_fx_quote_expired.Type;
export const Stripev2_error_hitl_confirmation_required =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            approval_request_id: Schema.String.annotate({
              description: "The ID of the approval request for this operation.",
            }),
            code: Schema.Literal("hitl_confirmation_required").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            confirmation_url: Schema.String.annotate({
              description:
                "The Dashboard page where the requester confirms this operation.",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.hitl_confirmation_required",
      description:
        "The requester must confirm the operation in the Dashboard before it can execute.",
    }),
  );
export type Stripev2_error_hitl_confirmation_required =
  typeof Stripev2_error_hitl_confirmation_required.Type;
export const Stripev2_error_idempotency_conflict =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("idempotency_conflict").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.idempotency_conflict",
      description: "An idempotent retry results in resource conflicts.",
    }),
  );
export type Stripev2_error_idempotency_conflict =
  typeof Stripev2_error_idempotency_conflict.Type;
export const Stripev2_error_incompatible_delivery_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("incompatible_delivery_options").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.incompatible_delivery_options",
      description:
        "Error returned when the delivery option type and speed chosen is incompatible.",
    }),
  );
export type Stripev2_error_incompatible_delivery_options =
  typeof Stripev2_error_incompatible_delivery_options.Type;
export const Stripev2_error_insufficient_funds =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("insufficient_funds").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("insufficient_funds").annotate({
              description: "The type of error returned",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.insufficient_funds",
      description:
        "Error returned when the balance of provided financial account and balance type in the OutboundPayment/OutboundTransfer request does not have enough funds.",
    }),
  );
export type Stripev2_error_insufficient_funds =
  typeof Stripev2_error_insufficient_funds.Type;
export const Stripev2_error_invalid_outbound_flow =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("invalid_outbound_flow").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.invalid_outbound_flow",
      description: "Error returned when the outbound flow is invalid.",
    }),
  );
export type Stripev2_error_invalid_outbound_flow =
  typeof Stripev2_error_invalid_outbound_flow.Type;
export const Stripev2_error_invalid_payout_method_country =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("invalid_payout_method_country").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.invalid_payout_method_country",
      description:
        "Error returned when the payout method country does not match the recipient account country.",
    }),
  );
export type Stripev2_error_invalid_payout_method_country =
  typeof Stripev2_error_invalid_payout_method_country.Type;
export const Stripev2_error_invalid_payout_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("invalid_payout_method_options").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.invalid_payout_method_options",
      description:
        "Error returned when payout method options do not match the supplied payout method type.",
    }),
  );
export type Stripev2_error_invalid_payout_method_options =
  typeof Stripev2_error_invalid_payout_method_options.Type;
export const Stripev2_error_large_rate_drift = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("large_rate_drift").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.large_rate_drift",
      description: "Error returned when the FX rate drift beyond threshold.",
    }),
);
export type Stripev2_error_large_rate_drift =
  typeof Stripev2_error_large_rate_drift.Type;
export const Stripev2_error_network_not_supported_for_payout_method =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "network_not_supported_for_payout_method",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.network_not_supported_for_payout_method",
      description:
        "Error returned when the requested networks are not supported for the provided payout method.",
    }),
  );
export type Stripev2_error_network_not_supported_for_payout_method =
  typeof Stripev2_error_network_not_supported_for_payout_method.Type;
export const Stripev2_error_no_suitable_delivery_options_for_large_amount =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "no_suitable_delivery_options_for_large_amount",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.no_suitable_delivery_options_for_large_amount",
      description:
        "Error returned when user does not specify the delivery option or provides automatic, and the amount exceeds all the possible delivery options for this payout method.",
    }),
  );
export type Stripev2_error_no_suitable_delivery_options_for_large_amount =
  typeof Stripev2_error_no_suitable_delivery_options_for_large_amount.Type;
export const Stripev2_error_outbound_flow_from_closed_financial_account_not_supported =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "outbound_flow_from_closed_financial_account_not_supported",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("capability_not_enabled").annotate({
              description: "The type of error returned",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.outbound_flow_from_closed_financial_account_not_supported",
      description:
        "The user attempts to create an outbound flow from a closed Financial Account.",
    }),
  );
export type Stripev2_error_outbound_flow_from_closed_financial_account_not_supported =
  typeof Stripev2_error_outbound_flow_from_closed_financial_account_not_supported.Type;
export const Stripev2_error_outbound_flow_from_closed_financial_account_unsupported =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "outbound_flow_from_closed_financial_account_unsupported",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("capability_not_enabled").annotate({
              description: "The type of error returned",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.outbound_flow_from_closed_financial_account_unsupported",
      description:
        "The user attempts to create an outbound flow from a closed Financial Account.",
    }),
  );
export type Stripev2_error_outbound_flow_from_closed_financial_account_unsupported =
  typeof Stripev2_error_outbound_flow_from_closed_financial_account_unsupported.Type;
export const Stripev2_error_outbound_flow_unsupported_country =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("outbound_flow_unsupported_country").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.outbound_flow_unsupported_country",
      description:
        "Error returned when the payout method country is not supported for the outbound payment.",
    }),
  );
export type Stripev2_error_outbound_flow_unsupported_country =
  typeof Stripev2_error_outbound_flow_unsupported_country.Type;
export const Stripev2_error_outbound_flow_unsupported_currency =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("outbound_flow_unsupported_currency").annotate(
              {
                description:
                  "Short code to identify the error, should not be handled programmatically",
              },
            ),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.outbound_flow_unsupported_currency",
      description:
        "Error returned when the payout method supported currencies are not supported for this outbound flow.",
    }),
  );
export type Stripev2_error_outbound_flow_unsupported_currency =
  typeof Stripev2_error_outbound_flow_unsupported_currency.Type;
export const Stripev2_error_outbound_payment_amount_limit_exceeded =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "outbound_payment_amount_limit_exceeded",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.outbound_payment_amount_limit_exceeded",
      description:
        "Error returned when the OutboundPayment would exceed a sending limit on your account.",
    }),
  );
export type Stripev2_error_outbound_payment_amount_limit_exceeded =
  typeof Stripev2_error_outbound_payment_amount_limit_exceeded.Type;
export const Stripev2_error_outbound_payment_cannot_be_processed =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "outbound_payment_cannot_be_processed",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.outbound_payment_cannot_be_processed",
      description:
        "Error returned when the OutboundPayment cannot be processed due to a Stripe review rejection.",
    }),
  );
export type Stripev2_error_outbound_payment_cannot_be_processed =
  typeof Stripev2_error_outbound_payment_cannot_be_processed.Type;
export const Stripev2_error_outbound_payment_check_recipient_name_too_long =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "outbound_payment_check_recipient_name_too_long",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.outbound_payment_check_recipient_name_too_long",
      description: "Error returned when the check recipient name is too long.",
    }),
  );
export type Stripev2_error_outbound_payment_check_recipient_name_too_long =
  typeof Stripev2_error_outbound_payment_check_recipient_name_too_long.Type;
export const Stripev2_error_outbound_payment_ineligible_recipient_address =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "outbound_payment_ineligible_recipient_address",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.outbound_payment_ineligible_recipient_address",
      description: "Error returned when the recipient's address is invalid.",
    }),
  );
export type Stripev2_error_outbound_payment_ineligible_recipient_address =
  typeof Stripev2_error_outbound_payment_ineligible_recipient_address.Type;
export const Stripev2_error_outbound_payment_invalid_check_attachment =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "outbound_payment_invalid_check_attachment",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.outbound_payment_invalid_check_attachment",
      description: "Error returned when the check attachment is invalid.",
    }),
  );
export type Stripev2_error_outbound_payment_invalid_check_attachment =
  typeof Stripev2_error_outbound_payment_invalid_check_attachment.Type;
export const Stripev2_error_outbound_payment_invalid_check_signature =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "outbound_payment_invalid_check_signature",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.outbound_payment_invalid_check_signature",
      description: "Error returned when the check signature is invalid.",
    }),
  );
export type Stripev2_error_outbound_payment_invalid_check_signature =
  typeof Stripev2_error_outbound_payment_invalid_check_signature.Type;
export const Stripev2_error_outbound_payment_invalid_paper_check_attachment =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "outbound_payment_invalid_paper_check_attachment",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.outbound_payment_invalid_paper_check_attachment",
      description: "Error returned when the paper check attachment is invalid.",
    }),
  );
export type Stripev2_error_outbound_payment_invalid_paper_check_attachment =
  typeof Stripev2_error_outbound_payment_invalid_paper_check_attachment.Type;
export const Stripev2_error_outbound_payment_invalid_paper_check_signature =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "outbound_payment_invalid_paper_check_signature",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.outbound_payment_invalid_paper_check_signature",
      description: "Error returned when the paper check signature is invalid.",
    }),
  );
export type Stripev2_error_outbound_payment_invalid_paper_check_signature =
  typeof Stripev2_error_outbound_payment_invalid_paper_check_signature.Type;
export const Stripev2_error_outbound_payment_memo_restricted_term =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "outbound_payment_memo_restricted_term",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.outbound_payment_memo_restricted_term",
      description:
        "Error returned when the paper check outbound payment's memo contains restricted words.",
    }),
  );
export type Stripev2_error_outbound_payment_memo_restricted_term =
  typeof Stripev2_error_outbound_payment_memo_restricted_term.Type;
export const Stripev2_error_outbound_payment_not_allowed =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("outbound_payment_not_allowed").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.outbound_payment_not_allowed",
      description:
        "Error returned when the user is not allowed to make this OutboundPayment request.",
    }),
  );
export type Stripev2_error_outbound_payment_not_allowed =
  typeof Stripev2_error_outbound_payment_not_allowed.Type;
export const Stripev2_error_outbound_payment_paper_check_recipient_name_too_long =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "outbound_payment_paper_check_recipient_name_too_long",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.outbound_payment_paper_check_recipient_name_too_long",
      description:
        "Error returned when the paper check recipient name is too long.",
    }),
  );
export type Stripev2_error_outbound_payment_paper_check_recipient_name_too_long =
  typeof Stripev2_error_outbound_payment_paper_check_recipient_name_too_long.Type;
export const Stripev2_error_outbound_payment_quote_mismatch =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("outbound_payment_quote_mismatch").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.outbound_payment_quote_mismatch",
      description:
        "Error returned when key money movement fields on outbound payment quote creation request don\u2019t match outbound payment creation request, including from, to, amount and delivery_options.",
    }),
  );
export type Stripev2_error_outbound_payment_quote_mismatch =
  typeof Stripev2_error_outbound_payment_quote_mismatch.Type;
export const Stripev2_error_outbound_payment_quote_missing =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("outbound_payment_quote_missing").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.outbound_payment_quote_missing",
      description:
        "Error returned when outbound payment quote is missing for CBPs that requires fee and amount estimates prior to OBP initiation.",
    }),
  );
export type Stripev2_error_outbound_payment_quote_missing =
  typeof Stripev2_error_outbound_payment_quote_missing.Type;
export const Stripev2_error_outbound_payment_recipient_verification_already_consumed =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "outbound_payment_recipient_verification_already_consumed",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.outbound_payment_recipient_verification_already_consumed",
      description:
        "Error returned when the provided recipient verification has been used for another payment.",
    }),
  );
export type Stripev2_error_outbound_payment_recipient_verification_already_consumed =
  typeof Stripev2_error_outbound_payment_recipient_verification_already_consumed.Type;
export const Stripev2_error_outbound_payment_recipient_verification_awaiting_acknowledgement =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "outbound_payment_recipient_verification_awaiting_acknowledgement",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.outbound_payment_recipient_verification_awaiting_acknowledgement",
      description:
        "Error returned when provided recipient verification has not been acknowledged.",
    }),
  );
export type Stripev2_error_outbound_payment_recipient_verification_awaiting_acknowledgement =
  typeof Stripev2_error_outbound_payment_recipient_verification_awaiting_acknowledgement.Type;
export const Stripev2_error_outbound_payment_recipient_verification_expired =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "outbound_payment_recipient_verification_expired",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.outbound_payment_recipient_verification_expired",
      description:
        "Error returned when provided recipient verification is expired.",
    }),
  );
export type Stripev2_error_outbound_payment_recipient_verification_expired =
  typeof Stripev2_error_outbound_payment_recipient_verification_expired.Type;
export const Stripev2_error_outbound_payment_recipient_verification_missing =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "outbound_payment_recipient_verification_missing",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.outbound_payment_recipient_verification_missing",
      description:
        "Error returned when recipient verification is missing for OBPs which requires recipient verification prior to OBP initiation.",
    }),
  );
export type Stripev2_error_outbound_payment_recipient_verification_missing =
  typeof Stripev2_error_outbound_payment_recipient_verification_missing.Type;
export const Stripev2_error_outbound_payment_recipient_verification_not_found =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "outbound_payment_recipient_verification_not_found",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.outbound_payment_recipient_verification_not_found",
      description:
        "Error returned when the provided recipient verification cannot be identified.",
    }),
  );
export type Stripev2_error_outbound_payment_recipient_verification_not_found =
  typeof Stripev2_error_outbound_payment_recipient_verification_not_found.Type;
export const Stripev2_error_outbound_payment_recipient_verification_payout_method_mismatch =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "outbound_payment_recipient_verification_payout_method_mismatch",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.outbound_payment_recipient_verification_payout_method_mismatch",
      description:
        "Error returned when payout method on recipient verification creation request don\u2019t match outbound payment creation request.",
    }),
  );
export type Stripev2_error_outbound_payment_recipient_verification_payout_method_mismatch =
  typeof Stripev2_error_outbound_payment_recipient_verification_payout_method_mismatch.Type;
export const Stripev2_error_outbound_payment_recipient_verification_recipient_mismatch =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "outbound_payment_recipient_verification_recipient_mismatch",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.outbound_payment_recipient_verification_recipient_mismatch",
      description:
        "Error returned when recipient on recipient verification creation request don\u2019t match outbound payment creation request.",
    }),
  );
export type Stripev2_error_outbound_payment_recipient_verification_recipient_mismatch =
  typeof Stripev2_error_outbound_payment_recipient_verification_recipient_mismatch.Type;
export const Stripev2_error_outbound_payment_recipient_verification_recipient_name_outdated =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "outbound_payment_recipient_verification_recipient_name_outdated",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.outbound_payment_recipient_verification_recipient_name_outdated",
      description:
        "Error returned when the recipient account name of the recipient verification no longer matches the verified name.",
    }),
  );
export type Stripev2_error_outbound_payment_recipient_verification_recipient_name_outdated =
  typeof Stripev2_error_outbound_payment_recipient_verification_recipient_name_outdated.Type;
export const Stripev2_error_outbound_payment_requires_payout_intent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "outbound_payment_requires_payout_intent",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.outbound_payment_requires_payout_intent",
      description:
        "Error returned when an outbound payment requires upfront fee and FX disclosure, and a\nPayout Intent with an FX Quote is available to review them before confirming the payment.",
    }),
  );
export type Stripev2_error_outbound_payment_requires_payout_intent =
  typeof Stripev2_error_outbound_payment_requires_payout_intent.Type;
export const Stripev2_error_payout_method_archived =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("payout_method_archived").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.payout_method_archived",
      description:
        "Error returned when the payout method in the OutboundPayment/OutboundTransfer request is archived and invalid.",
    }),
  );
export type Stripev2_error_payout_method_archived =
  typeof Stripev2_error_payout_method_archived.Type;
export const Stripev2_error_payout_method_disabled =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("payout_method_disabled").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.payout_method_disabled",
      description:
        "Error returned when the payout method in the OutboundPayment/OutboundTransfer request is disabled\nand needs to be enabled via OutboundSetupIntent.",
    }),
  );
export type Stripev2_error_payout_method_disabled =
  typeof Stripev2_error_payout_method_disabled.Type;
export const Stripev2_error_payout_method_expired =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("payout_method_expired").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.payout_method_expired",
      description: "Error returned when the provided payout method is expired.",
    }),
  );
export type Stripev2_error_payout_method_expired =
  typeof Stripev2_error_payout_method_expired.Type;
export const Stripev2_error_payout_method_invalid =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("payout_method_invalid").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.payout_method_invalid",
      description:
        "Error returned when the payout method in the OutboundPayment/OutboundTransfer request cannot be identified.",
    }),
  );
export type Stripev2_error_payout_method_invalid =
  typeof Stripev2_error_payout_method_invalid.Type;
export const Stripev2_error_payout_method_unsupported_currency =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("payout_method_unsupported_currency").annotate(
              {
                description:
                  "Short code to identify the error, should not be handled programmatically",
              },
            ),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.payout_method_unsupported_currency",
      description:
        "Error returned when the payout method does not support the request's payout method currency.",
    }),
  );
export type Stripev2_error_payout_method_unsupported_currency =
  typeof Stripev2_error_payout_method_unsupported_currency.Type;
export const Stripev2_error_payout_method_unusable =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("payout_method_unusable").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.payout_method_unusable",
      description:
        "Returned if the payout method used for the outbound payment is based on a tokenized account number that is no longer transactable.",
    }),
  );
export type Stripev2_error_payout_method_unusable =
  typeof Stripev2_error_payout_method_unusable.Type;
export const Stripev2_error_pending_financial_account =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("pending_financial_account").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.pending_financial_account",
      description:
        "Error returned when the source financial account is in a pending state and not yet active.",
    }),
  );
export type Stripev2_error_pending_financial_account =
  typeof Stripev2_error_pending_financial_account.Type;
export const Stripev2_error_preferred_networks_not_available =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("preferred_networks_not_available").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.preferred_networks_not_available",
      description:
        "Error returned when the requested network is temporarily unavailable.",
    }),
  );
export type Stripev2_error_preferred_networks_not_available =
  typeof Stripev2_error_preferred_networks_not_available.Type;
export const Stripev2_error_recipient_amount_limit_exceeded =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("recipient_amount_limit_exceeded").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("quota_exceeded").annotate({
              description: "The type of error returned",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.recipient_amount_limit_exceeded",
      description:
        "Error returned when the recipient's recent total amount in outbound payments has exceeded its limit.",
    }),
  );
export type Stripev2_error_recipient_amount_limit_exceeded =
  typeof Stripev2_error_recipient_amount_limit_exceeded.Type;
export const Stripev2_error_recipient_capability_not_active =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("recipient_capability_not_active").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("capability_not_enabled").annotate({
              description: "The type of error returned",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.recipient_capability_not_active",
      description:
        "Error returned when recipient does not have the active capabilities required to receive funds from this request.",
    }),
  );
export type Stripev2_error_recipient_capability_not_active =
  typeof Stripev2_error_recipient_capability_not_active.Type;
export const Stripev2_error_recipient_count_limit_exceeded =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("recipient_count_limit_exceeded").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("quota_exceeded").annotate({
              description: "The type of error returned",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.recipient_count_limit_exceeded",
      description:
        "Error returned when the recipient's recent outbound payment count has exceeded its limit.",
    }),
  );
export type Stripev2_error_recipient_count_limit_exceeded =
  typeof Stripev2_error_recipient_count_limit_exceeded.Type;
export const Stripev2_error_recipient_email_does_not_exist =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("recipient_email_does_not_exist").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("recipient_not_notifiable").annotate({
              description: "The type of error returned",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.recipient_email_does_not_exist",
      description:
        "Error returned when the user enables notifications in the OutboundPayment request, but an email is not set up on the recipient account.",
    }),
  );
export type Stripev2_error_recipient_email_does_not_exist =
  typeof Stripev2_error_recipient_email_does_not_exist.Type;
export const Stripev2_error_recipient_feature_not_active =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("recipient_feature_not_active").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("feature_not_enabled").annotate({
              description: "The type of error returned",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.recipient_feature_not_active",
      description:
        "Error returned when recipient does not have the active features required to receive funds from this OutboundPayment request.",
    }),
  );
export type Stripev2_error_recipient_feature_not_active =
  typeof Stripev2_error_recipient_feature_not_active.Type;
export const Stripev2_error_recipient_feature_not_active_for_suitable_delivery_option =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "recipient_feature_not_active_for_suitable_delivery_option",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.recipient_feature_not_active_for_suitable_delivery_option",
      description:
        "Error returned when user does not specify the delivery option or provides automatic, and recipient feature is not active for suitable delivery option.",
    }),
  );
export type Stripev2_error_recipient_feature_not_active_for_suitable_delivery_option =
  typeof Stripev2_error_recipient_feature_not_active_for_suitable_delivery_option.Type;
export const Stripev2_error_submission_not_supported =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("submission_not_supported").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.submission_not_supported",
      description:
        "Error returned when an unsupported ACH submission value is provided.",
    }),
  );
export type Stripev2_error_submission_not_supported =
  typeof Stripev2_error_submission_not_supported.Type;
export const Stripev2_error_to_recipient_not_found =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("to_recipient_not_found").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.to_recipient_not_found",
      description:
        "Error returned when the recipient account in the OutboundPayment request cannot be identified.",
    }),
  );
export type Stripev2_error_to_recipient_not_found =
  typeof Stripev2_error_to_recipient_not_found.Type;
export const Stripev2_error_transaction_limit_exceeded =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("transaction_limit_exceeded").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.transaction_limit_exceeded",
      description:
        "Error returned when the OutboundPayment/OutboundTransfer would exceed a sending limit on your account.",
    }),
  );
export type Stripev2_error_transaction_limit_exceeded =
  typeof Stripev2_error_transaction_limit_exceeded.Type;
export const Stripev2_error_unsupported_parameter_delivery_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "unsupported_parameter_delivery_options",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.unsupported_parameter_delivery_options",
      description:
        "Error returned when delivery_options and payout_method_options are both specified (mutually exclusive).",
    }),
  );
export type Stripev2_error_unsupported_parameter_delivery_options =
  typeof Stripev2_error_unsupported_parameter_delivery_options.Type;
export const Stripev2_error_outbound_payment_already_canceled =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("outbound_payment_already_canceled").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("already_canceled").annotate({
              description: "The type of error returned",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.outbound_payment_already_canceled",
      description:
        "Error returned when user tries to cancel an OutboundPayment that was already canceled.",
    }),
  );
export type Stripev2_error_outbound_payment_already_canceled =
  typeof Stripev2_error_outbound_payment_already_canceled.Type;
export const Stripev2_error_outbound_payment_not_cancelable =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("outbound_payment_not_cancelable").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("not_cancelable").annotate({
              description: "The type of error returned",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.outbound_payment_not_cancelable",
      description:
        "Error returned when user tries to cancel an OutboundPayment that is not cancelable.",
    }),
  );
export type Stripev2_error_outbound_payment_not_cancelable =
  typeof Stripev2_error_outbound_payment_not_cancelable.Type;
export const Stripev2_error_active_outbound_setup_intent_exists_for_payout_method =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "active_outbound_setup_intent_exists_for_payout_method",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.active_outbound_setup_intent_exists_for_payout_method",
      description:
        "Returned when the outbound setup intent cannot be created for a given payout method because the payout method already has another active outbound setup intent.",
    }),
  );
export type Stripev2_error_active_outbound_setup_intent_exists_for_payout_method =
  typeof Stripev2_error_active_outbound_setup_intent_exists_for_payout_method.Type;
export const Stripev2_error_apple_pay_invalid_format =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("apple_pay_invalid_format").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.apple_pay_invalid_format",
      description:
        "Returned when the Apple Pay payment token is malformed or cannot be parsed.",
    }),
  );
export type Stripev2_error_apple_pay_invalid_format =
  typeof Stripev2_error_apple_pay_invalid_format.Type;
export const Stripev2_error_apple_pay_no_signing_key =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("apple_pay_no_signing_key").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.apple_pay_no_signing_key",
      description:
        "Returned when the Apple Pay payment token cannot be verified due to a missing signing key.",
    }),
  );
export type Stripev2_error_apple_pay_no_signing_key =
  typeof Stripev2_error_apple_pay_no_signing_key.Type;
export const Stripev2_error_apple_pay_payment_decryption =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("apple_pay_payment_decryption").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.apple_pay_payment_decryption",
      description:
        "Returned when the Apple Pay payment token could not be decrypted.",
    }),
  );
export type Stripev2_error_apple_pay_payment_decryption =
  typeof Stripev2_error_apple_pay_payment_decryption.Type;
export const Stripev2_error_apple_pay_pk_token_required =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("apple_pay_pk_token_required").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.apple_pay_pk_token_required",
      description:
        "Returned when the Apple Pay payment token is absent from the request.",
    }),
  );
export type Stripev2_error_apple_pay_pk_token_required =
  typeof Stripev2_error_apple_pay_pk_token_required.Type;
export const Stripev2_error_archived_payout_method =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("archived_payout_method").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.archived_payout_method",
      description:
        "Returned when the credential ID provided corresponds to an archived Payout Method.",
    }),
  );
export type Stripev2_error_archived_payout_method =
  typeof Stripev2_error_archived_payout_method.Type;
export const Stripev2_error_incompatible_payout_method_currency =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "incompatible_payout_method_currency",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            currency: Schema.String.annotate({
              description:
                "The currency that is incompatible with the payout method.",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            reason: Schema.String,
            type: Schema.Literal("cannot_proceed").annotate({
              description: "The type of error returned",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.incompatible_payout_method_currency",
      description:
        "Returned in cases where the currency provided is incompatible with the payout method.\nThis occurs when the credentials provided do not match with the currency provided.",
    }),
  );
export type Stripev2_error_incompatible_payout_method_currency =
  typeof Stripev2_error_incompatible_payout_method_currency.Type;
export const Stripev2_error_invalid_payout_method =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("invalid_payout_method").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("invalid_payout_method").annotate({
              description: "The type of error returned",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.invalid_payout_method",
      description:
        "Returned in cases where the ID provided doesn't correspond to a valid payout method.",
    }),
  );
export type Stripev2_error_invalid_payout_method =
  typeof Stripev2_error_invalid_payout_method.Type;
export const Stripev2_error_invalid_payout_method_data =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            bank_account_data_error: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  invalid_param: Schema.Union([
                    Schema.Literal("account_number"),
                    Schema.Literal("branch_number"),
                    Schema.Literal("currency"),
                    Schema.Literal("routing_number"),
                    Schema.Literal("swift_code"),
                  ]).annotate({
                    description: "Open Enum. The invalid parameter field.",
                  }),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({
                description: "Details for invalid bank account data error.",
              }),
            ),
            card_data_error: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  invalid_param: Schema.Union([
                    Schema.Literal("currency"),
                    Schema.Literal("exp_date"),
                    Schema.Literal("exp_month"),
                    Schema.Literal("exp_year"),
                    Schema.Literal("number"),
                  ]).annotate({
                    description: "Open Enum. The invalid parameter field.",
                  }),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({
                description: "Details for invalid card data error.",
              }),
            ),
            code: Schema.Literal("invalid_payout_method_data").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            crypto_wallet_data_error: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  invalid_param: Schema.Union([
                    Schema.Literal("address"),
                    Schema.Literal("memo"),
                    Schema.Literal("network"),
                  ]).annotate({
                    description: "Open Enum. The invalid parameter field.",
                  }),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({
                description: "Details for invalid crypto wallet data error.",
              }),
            ),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            pix_data_error: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  invalid_param: Schema.Union([
                    Schema.Literal("br_code"),
                    Schema.Literal("pix_key"),
                  ]).annotate({
                    description: "Open Enum. The invalid parameter field.",
                  }),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({
                description: "Details for invalid PIX data error.",
              }),
            ),
            type: Schema.Literal("invalid_payout_method").annotate({
              description: "The type of error returned",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.invalid_payout_method_data",
      description:
        "Returned in cases where the PayoutMethod object provided is not valid (wrong format of\ncredentials that does not correspond to a valid payout method).",
    }),
  );
export type Stripev2_error_invalid_payout_method_data =
  typeof Stripev2_error_invalid_payout_method_data.Type;
export const Stripev2_error_invalid_payout_method_update =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("invalid_payout_method_update").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            fields: Schema.Array(Schema.String).annotate({
              description: "The fields that were not updatable.",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.invalid_payout_method_update",
      description:
        "Returned when attempting to update non-updatable credential data.",
    }),
  );
export type Stripev2_error_invalid_payout_method_update =
  typeof Stripev2_error_invalid_payout_method_update.Type;
export const Stripev2_error_invalid_status_payout_method =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("invalid_status_payout_method").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.invalid_status_payout_method",
      description:
        "Returned when the credential ID provided corresponds to a resource that does not allow usage as a payout method.",
    }),
  );
export type Stripev2_error_invalid_status_payout_method =
  typeof Stripev2_error_invalid_status_payout_method.Type;
export const Stripev2_error_limit_payout_method =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("limit_payout_method").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            limit: Schema.Number.annotate({
              description:
                "The maximum number of credentials per workspace for the given type.",
            }).check(Schema.isInt()),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("quota_exceeded").annotate({
              description: "The type of error returned",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.limit_payout_method",
      description:
        "Returned when the number of payout methods has exceeded the limit in a given workspace.\nPayoutMethod objects may be archived with the /archive API, at which point they will not count against the limit.\nIf you are not passing a V2 Account ID in the Stripe-Context header you may receive this error since\nyou are creating all your payout method objects in your own workspace.",
    }),
  );
export type Stripev2_error_limit_payout_method =
  typeof Stripev2_error_limit_payout_method.Type;
export const Stripev2_error_parameter_pair_exclusive =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("parameter_pair_exclusive").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.parameter_pair_exclusive",
      description:
        "Two mutually exclusive parameters were provided in the request.",
    }),
  );
export type Stripev2_error_parameter_pair_exclusive =
  typeof Stripev2_error_parameter_pair_exclusive.Type;
export const Stripev2_error_payment_method_unsupported_for_payouts =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "payment_method_unsupported_for_payouts",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.payment_method_unsupported_for_payouts",
      description:
        "Returned when the payment method referenced in from_resource is not supported for payouts.",
    }),
  );
export type Stripev2_error_payment_method_unsupported_for_payouts =
  typeof Stripev2_error_payment_method_unsupported_for_payouts.Type;
export const Stripev2_error_payout_method_cannot_be_updated =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("payout_method_cannot_be_updated").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("controlled_by_alternate_resource").annotate({
              description: "The type of error returned",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.payout_method_cannot_be_updated",
      description:
        "Returned when attempting to update a Payout Method controlled by another resource.",
    }),
  );
export type Stripev2_error_payout_method_cannot_be_updated =
  typeof Stripev2_error_payout_method_cannot_be_updated.Type;
export const Stripev2_error_resource_not_found =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("resource_not_found").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            id: Schema.String.annotate({
              description:
                "The identifier of the resource that could not be found.",
            }),
            location: Schema.String.annotate({
              description: "The field that referenced the missing resource.",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.resource_not_found",
      description:
        "Returned when the request references a resource that cannot be found.",
    }),
  );
export type Stripev2_error_resource_not_found =
  typeof Stripev2_error_resource_not_found.Type;
export const Stripev2_error_unsupported_payout_method =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("unsupported_payout_method").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("blocked_by_stripe").annotate({
              description: "The type of error returned",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.unsupported_payout_method",
      description:
        "Returned in cases where Stripe is unable to support this payout method at this time.",
    }),
  );
export type Stripev2_error_unsupported_payout_method =
  typeof Stripev2_error_unsupported_payout_method.Type;
export const Stripev2_error_unsupported_payout_method_currency =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("unsupported_payout_method_currency").annotate(
              {
                description:
                  "Short code to identify the error, should not be handled programmatically",
              },
            ),
            currency: Schema.String.annotate({
              description:
                "The currency that is unsupported for the payout method.",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            reason: Schema.String,
            type: Schema.Literal("cannot_proceed").annotate({
              description: "The type of error returned",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.unsupported_payout_method_currency",
      description:
        "Returned in cases where the currency provided is unsupported for the payout method.\nThis occurs when the currency provided is not supported regardless of the credentials provided.",
    }),
  );
export type Stripev2_error_unsupported_payout_method_currency =
  typeof Stripev2_error_unsupported_payout_method_currency.Type;
export const Stripev2_error_cannot_update_terminal_outbound_setup_intent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "cannot_update_terminal_outbound_setup_intent",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.cannot_update_terminal_outbound_setup_intent",
      description:
        "Returned when attempting to update an outbound setup intent in a terminal state (canceled or succeeded).",
    }),
  );
export type Stripev2_error_cannot_update_terminal_outbound_setup_intent =
  typeof Stripev2_error_cannot_update_terminal_outbound_setup_intent.Type;
export const Stripev2_error_cannot_cancel_terminal_outbound_setup_intent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "cannot_cancel_terminal_outbound_setup_intent",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.cannot_cancel_terminal_outbound_setup_intent",
      description:
        "Returned when attempting to cancel an outbound setup intent in a terminal state (canceled or succeeded).",
    }),
  );
export type Stripev2_error_cannot_cancel_terminal_outbound_setup_intent =
  typeof Stripev2_error_cannot_cancel_terminal_outbound_setup_intent.Type;
export const Stripev2_error_manual_confirmation_not_supported_with_schedule_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "manual_confirmation_not_supported_with_schedule_options",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.manual_confirmation_not_supported_with_schedule_options",
      description:
        "Error returned when confirmation_method=manual is used with schedule_options.",
    }),
  );
export type Stripev2_error_manual_confirmation_not_supported_with_schedule_options =
  typeof Stripev2_error_manual_confirmation_not_supported_with_schedule_options.Type;
export const Stripev2_error_payout_intent_scheduled_date_exceed_maximum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "payout_intent_scheduled_date_exceed_maximum",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.payout_intent_scheduled_date_exceed_maximum",
      description:
        "Error returned when the scheduled date exceeds the maximum allowed range.",
    }),
  );
export type Stripev2_error_payout_intent_scheduled_date_exceed_maximum =
  typeof Stripev2_error_payout_intent_scheduled_date_exceed_maximum.Type;
export const Stripev2_error_payout_intent_scheduled_date_too_soon =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "payout_intent_scheduled_date_too_soon",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.payout_intent_scheduled_date_too_soon",
      description:
        "Error returned when the scheduled date is not in the future.",
    }),
  );
export type Stripev2_error_payout_intent_scheduled_date_too_soon =
  typeof Stripev2_error_payout_intent_scheduled_date_too_soon.Type;
export const Stripev2_error_schedule_options_incompatible_with_confirmation_required =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "schedule_options_incompatible_with_confirmation_required",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.schedule_options_incompatible_with_confirmation_required",
      description:
        "Error returned when schedule_options is used with a payout intent that requires confirmation.",
    }),
  );
export type Stripev2_error_schedule_options_incompatible_with_confirmation_required =
  typeof Stripev2_error_schedule_options_incompatible_with_confirmation_required.Type;
export const Stripev2_error_payout_intent_cannot_be_modified =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("payout_intent_cannot_be_modified").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.payout_intent_cannot_be_modified",
      description: "Error returned when the payout intent cannot be modified.",
    }),
  );
export type Stripev2_error_payout_intent_cannot_be_modified =
  typeof Stripev2_error_payout_intent_cannot_be_modified.Type;
export const Stripev2_error_payout_intent_not_cancelable =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("payout_intent_not_cancelable").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("not_cancelable").annotate({
              description: "The type of error returned",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.payout_intent_not_cancelable",
      description: "Error returned when the payout intent cannot be canceled.",
    }),
  );
export type Stripev2_error_payout_intent_not_cancelable =
  typeof Stripev2_error_payout_intent_not_cancelable.Type;
export const Stripev2_error_payout_intent_fx_quote_expired =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("payout_intent_fx_quote_expired").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("fx_quote_needs_refresh").annotate({
              description: "The type of error returned",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.payout_intent_fx_quote_expired",
      description:
        "Error returned when the FX quote rate lock for a PayoutIntent has expired.",
    }),
  );
export type Stripev2_error_payout_intent_fx_quote_expired =
  typeof Stripev2_error_payout_intent_fx_quote_expired.Type;
export const Stripev2_error_payout_intent_large_rate_drift =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("payout_intent_large_rate_drift").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            type: Schema.Literal("fx_quote_needs_refresh").annotate({
              description: "The type of error returned",
            }),
            user_message: Schema.String.annotate({
              description:
                "A user-friendly message that can be shown to end-users",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.payout_intent_large_rate_drift",
      description:
        "Error returned when the FX quote rate lock for a PayoutIntent has drifted too far.",
    }),
  );
export type Stripev2_error_payout_intent_large_rate_drift =
  typeof Stripev2_error_payout_intent_large_rate_drift.Type;
export const Stripev2_error_payout_intent_not_confirmable =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("payout_intent_not_confirmable").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.payout_intent_not_confirmable",
      description:
        "Error returned when a payout intent is not confirmable. A payout intent is only confirmable\nwhen it has status=requires_action.",
    }),
  );
export type Stripev2_error_payout_intent_not_confirmable =
  typeof Stripev2_error_payout_intent_not_confirmable.Type;
export const Stripev2_error_fx_quote_invalid_for_payout_intent_without_fx =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "fx_quote_invalid_for_payout_intent_without_fx",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.fx_quote_invalid_for_payout_intent_without_fx",
      description:
        "Error returned attempting to create FX quote for a PayoutIntent without FX.",
    }),
  );
export type Stripev2_error_fx_quote_invalid_for_payout_intent_without_fx =
  typeof Stripev2_error_fx_quote_invalid_for_payout_intent_without_fx.Type;
export const Stripev2_error_recipient_verification_account_not_configured_as_recipient =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "recipient_verification_account_not_configured_as_recipient",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.recipient_verification_account_not_configured_as_recipient",
      description:
        "Error returned when the recipient account in the RECVER request is not configured as a recipient.",
    }),
  );
export type Stripev2_error_recipient_verification_account_not_configured_as_recipient =
  typeof Stripev2_error_recipient_verification_account_not_configured_as_recipient.Type;
export const Stripev2_error_recipient_verification_invalid_payout_method_country =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "recipient_verification_invalid_payout_method_country",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.recipient_verification_invalid_payout_method_country",
      description:
        "Error returned when the payout method country does not match the recipient account country.",
    }),
  );
export type Stripev2_error_recipient_verification_invalid_payout_method_country =
  typeof Stripev2_error_recipient_verification_invalid_payout_method_country.Type;
export const Stripev2_error_recipient_verification_invalid_payout_method_currency =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "recipient_verification_invalid_payout_method_currency",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.recipient_verification_invalid_payout_method_currency",
      description:
        "Error returned when the country and currency of the payout method means it does not require recipient verification.",
    }),
  );
export type Stripev2_error_recipient_verification_invalid_payout_method_currency =
  typeof Stripev2_error_recipient_verification_invalid_payout_method_currency.Type;
export const Stripev2_error_recipient_verification_not_supported =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "recipient_verification_not_supported",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.recipient_verification_not_supported",
      description:
        "Error returned when the user initiating the RECVER request is not from EU/SEPA areas.",
    }),
  );
export type Stripev2_error_recipient_verification_not_supported =
  typeof Stripev2_error_recipient_verification_not_supported.Type;
export const Stripev2_error_recipient_verification_payout_method_not_found =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "recipient_verification_payout_method_not_found",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripev2.error.recipient_verification_payout_method_not_found",
      description:
        "Error returned when the payout method in the request cannot be identified.",
    }),
  );
export type Stripev2_error_recipient_verification_payout_method_not_found =
  typeof Stripev2_error_recipient_verification_payout_method_not_found.Type;
export const Stripev2_error_recipient_verification_recipient_not_found =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "recipient_verification_recipient_not_found",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.recipient_verification_recipient_not_found",
      description:
        "Error returned when the recipient account in the request or the required account information of the recipient cannot be identified.",
    }),
  );
export type Stripev2_error_recipient_verification_recipient_not_found =
  typeof Stripev2_error_recipient_verification_recipient_not_found.Type;
export const Stripev2_error_recipient_verification_not_acknowledgable =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal(
              "recipient_verification_not_acknowledgable",
            ).annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.recipient_verification_not_acknowledgable",
      description:
        "Error returned when the user tries to acknowledge a RECVER that is not in awaiting_acknowledgement status.",
    }),
  );
export type Stripev2_error_recipient_verification_not_acknowledgable =
  typeof Stripev2_error_recipient_verification_not_acknowledgable.Type;
export const Stripev2_error_account_inaccessible =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("account_inaccessible").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.account_inaccessible",
      description:
        "Error returned when the caller does not have access to the requested account.",
    }),
  );
export type Stripev2_error_account_inaccessible =
  typeof Stripev2_error_account_inaccessible.Type;
export const Stripev2_error_invalid_account_details =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("invalid_account_details").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.invalid_account_details",
      description:
        "Error returned when account_details does not specify exactly one selector accepted by the endpoint.",
    }),
  );
export type Stripev2_error_invalid_account_details =
  typeof Stripev2_error_invalid_account_details.Type;
export const Stripev2_error_signal_inaccessible =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("signal_inaccessible").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.signal_inaccessible",
      description:
        "Error returned when the caller does not have access to the requested signal.",
    }),
  );
export type Stripev2_error_signal_inaccessible =
  typeof Stripev2_error_signal_inaccessible.Type;
export const Stripev2_error_account_activity_permission_denied =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("account_activity_permission_denied").annotate(
              {
                description:
                  "Short code to identify the error, should not be handled programmatically",
              },
            ),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.account_activity_permission_denied",
      description:
        "Error returned when the caller does not have access to the Account Activity API.",
    }),
  );
export type Stripev2_error_account_activity_permission_denied =
  typeof Stripev2_error_account_activity_permission_denied.Type;
export const Stripev2_error_fraudulent_website_quota_exceeded =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("fraudulent_website_quota_exceeded").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.fraudulent_website_quota_exceeded",
      description:
        "Error returned when the caller has exhausted its monthly quota for the fraudulent_website signal.",
    }),
  );
export type Stripev2_error_fraudulent_website_quota_exceeded =
  typeof Stripev2_error_fraudulent_website_quota_exceeded.Type;
export const Stripev2_error_missing_data_for_evaluation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("missing_data_for_evaluation").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            missing_data: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  path: Schema.String.annotate({
                    description:
                      "Path of the required account data that is missing.",
                  }),
                  signals: Schema.Array(
                    Schema.Union([
                      Schema.Literal("fraudulent_website"),
                      Schema.Literal("user_account_sharing"),
                      Schema.Literal("user_multi_accounting"),
                    ]),
                  ).annotate({
                    description:
                      "List of signals that require the missing data.",
                  }),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({ description: "List of missing data requirements." }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.missing_data_for_evaluation",
      description:
        "Error returned when required data for evaluation is missing.",
    }),
  );
export type Stripev2_error_missing_data_for_evaluation =
  typeof Stripev2_error_missing_data_for_evaluation.Type;
export const Stripev2_error_signal_type_access_denied =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("signal_type_access_denied").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
            signal_types_failed: Schema.Array(
              Schema.Union([
                Schema.Literal("fraudulent_merchant"),
                Schema.Literal("fraudulent_website"),
                Schema.Literal("user_account_sharing"),
                Schema.Literal("user_multi_accounting"),
              ]),
            ).annotate({
              description:
                "The signal types for which the caller lacks product access.",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.signal_type_access_denied",
      description:
        "Error returned when the caller does not have access to the requested signal type,\ne.g. the user is not onboarded to a product that provides this signal.",
    }),
  );
export type Stripev2_error_signal_type_access_denied =
  typeof Stripev2_error_signal_type_access_denied.Type;
export const Stripev2_error_account_evaluation_inaccessible =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({
            code: Schema.Literal("account_evaluation_inaccessible").annotate({
              description:
                "Short code to identify the error, should not be handled programmatically",
            }),
            message: Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Information about the error that occurred",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.error.account_evaluation_inaccessible",
      description:
        "Error returned when the requested account evaluation is missing or inaccessible.",
    }),
  );
export type Stripev2_error_account_evaluation_inaccessible =
  typeof Stripev2_error_account_evaluation_inaccessible.Type;
