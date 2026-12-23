// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  type ResourceEntity,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  ResourceReferenceSchema,
} from "nomoss/core/resource/model";

export type StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties =
  {
    readonly headline?: string | "";
    readonly privacy_policy_url?: string;
    readonly terms_of_service_url?: string;
  } & { readonly [x: string]: Schema.Json };
export type StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives =
  | string
  | "";
export type StripeBillingPortalConfigurationPropsSchemaInputResourceInputItems =
  globalThis.ReadonlyArray<string>;
export type StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_1 =
  { readonly enabled: boolean } & { readonly [x: string]: Schema.Json };
export type StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_2 =
  {
    readonly allowed_updates?:
      | globalThis.ReadonlyArray<
          "address" | "email" | "name" | "phone" | "shipping" | "tax_id"
        >
      | "";
    readonly enabled: boolean;
  } & { readonly [x: string]: Schema.Json };
export type StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_3 =
  { readonly enabled: boolean } & { readonly [x: string]: Schema.Json };
export type StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_4 =
  {
    readonly enabled: boolean;
    readonly payment_method_configuration?: string | "";
  } & { readonly [x: string]: Schema.Json };
export type StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_1 =
  | globalThis.ReadonlyArray<
      | "customer_service"
      | "low_quality"
      | "missing_features"
      | "other"
      | "switched_service"
      | "too_complex"
      | "too_expensive"
      | "unused"
    >
  | "";
export type StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_2 =
  | "at_period_end"
  | "immediately";
export type StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_3 =
  | "always_invoice"
  | "create_prorations"
  | "none";
export type StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_5 =
  {
    readonly duration?: {
      readonly interval_options?:
        | globalThis.ReadonlyArray<
            {
              readonly interval: "day" | "month" | "week" | "year";
              readonly interval_count?: number;
            } & { readonly [x: string]: Schema.Json }
          >
        | "";
      readonly type: "indefinite" | "interval_options";
    } & { readonly [x: string]: Schema.Json };
    readonly enabled?: boolean;
  } & { readonly [x: string]: Schema.Json };
export type StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_4 =
  | "now"
  | "unchanged";
export type StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_5 =
  | globalThis.ReadonlyArray<"price" | "promotion_code" | "quantity">
  | "";
export type StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_6 =
  {
    readonly enabled: boolean;
    readonly maximum?: number;
    readonly minimum?: number;
  } & { readonly [x: string]: Schema.Json };
export type StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_6 =
  | "always_invoice"
  | "create_prorations"
  | "none";
export type StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_7 =
  {
    readonly conditions?: globalThis.ReadonlyArray<
      { readonly type: "decreasing_item_amount" | "shortening_interval" } & {
        readonly [x: string]: Schema.Json;
      }
    >;
  } & { readonly [x: string]: Schema.Json };
export type StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_7 =
  | "continue_trial"
  | "end_trial";
export type StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_8 =
  { readonly enabled: boolean } & { readonly [x: string]: Schema.Json };
export type StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_9 =
  { readonly [x: string]: string };
export type StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_8 =
  | string
  | "";
export type StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_9 =
  | globalThis.ReadonlyArray<
      ResourceEntity<{
        readonly provider: "stripe";
        readonly service: "billing";
        readonly resource: "billing-feedback-option";
      }>
    >
  | "";
export type StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_11 =
  {
    readonly enabled: boolean;
    readonly feedback_options?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_9;
    readonly options: StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_1;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_9;
  };
export type StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_10 =
  {
    readonly cancellation_reason?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_11;
    readonly enabled: boolean;
    readonly mode?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_2;
    readonly proration_behavior?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_3;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_11;
  };
export type StripeBillingPortalConfigurationPropsSchemaInputResourceInputItems_1 =
  globalThis.ReadonlyArray<
    ResourceEntity<{
      readonly provider: "stripe";
      readonly service: "billing";
      readonly resource: "price";
    }>
  >;
export type StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_11 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "product";
  }>;
export type StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_10 =
  | globalThis.ReadonlyArray<
      {
        readonly adjustable_quantity?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_6;
        readonly prices: StripeBillingPortalConfigurationPropsSchemaInputResourceInputItems_1;
        readonly product: StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_11;
      } & {
        readonly [x: string]:
          | ResourceInputJson
          | StripeBillingPortalConfigurationPropsSchemaInputResourceInputItems_1
          | StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_11;
      }
    >
  | "";
export type StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_12 =
  {
    readonly billing_cycle_anchor?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_4;
    readonly default_allowed_updates?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_5;
    readonly enabled: boolean;
    readonly products?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_10;
    readonly proration_behavior?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_6;
    readonly schedule_at_period_end?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_7;
    readonly trial_update_behavior?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_7;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_10;
  };

export const StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties =
  Schema.StructWithRest(
    Schema.Struct({
      headline: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isMaxCodePoints(60).annotate({
              expected: "a string with at most 60 code points",
            }),
          ),
          Schema.Literal(""),
        ]),
      ),
      privacy_policy_url: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ).check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
      ),
      terms_of_service_url: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ).check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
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
    title: "business_profile_create_param",
    description: "The business information shown to customers in the portal.",
  });
export const StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives =
  Schema.Union([
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    Schema.Literal(""),
  ]).annotate({
    description:
      "The default URL to redirect customers to when they click on the portal's link to return to your website. This can be [overridden](https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-return_url) when creating the session.",
  });
export const StripeBillingPortalConfigurationPropsSchemaInputResourceInputItems =
  Schema.Array(
    Schema.String.check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ).annotate({
    description: "Specifies which fields in the response should be expanded.",
  });
export const StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_1 =
  Schema.StructWithRest(Schema.Struct({ enabled: Schema.Boolean }), [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ]).annotate({ title: "browser_binding_param" });
export const StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_2 =
  Schema.StructWithRest(
    Schema.Struct({
      allowed_updates: Schema.optionalKey(
        Schema.Union([
          Schema.Array(
            Schema.Literals([
              "address",
              "email",
              "name",
              "phone",
              "shipping",
              "tax_id",
            ]),
          ),
          Schema.Literal(""),
        ]),
      ),
      enabled: Schema.Boolean,
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "customer_update_creation_param" });
export const StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_3 =
  Schema.StructWithRest(Schema.Struct({ enabled: Schema.Boolean }), [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ]).annotate({ title: "invoice_list_param" });
export const StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_4 =
  Schema.StructWithRest(
    Schema.Struct({
      enabled: Schema.Boolean,
      payment_method_configuration: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isMaxCodePoints(5000).annotate({
              expected: "a string with at most 5000 code points",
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
  ).annotate({ title: "payment_method_update_param" });
export const StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_1 =
  Schema.Union([
    Schema.Array(
      Schema.Literals([
        "customer_service",
        "low_quality",
        "missing_features",
        "other",
        "switched_service",
        "too_complex",
        "too_expensive",
        "unused",
      ]),
    ),
    Schema.Literal(""),
  ]);
export const StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_2 =
  Schema.Literals(["at_period_end", "immediately"]);
export const StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_3 =
  Schema.Literals(["always_invoice", "create_prorations", "none"]);
export const StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_5 =
  Schema.StructWithRest(
    Schema.Struct({
      duration: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            interval_options: Schema.optionalKey(
              Schema.Union([
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      interval: Schema.Literals([
                        "day",
                        "month",
                        "week",
                        "year",
                      ]),
                      interval_count: Schema.optionalKey(
                        Schema.Int.check(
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
                  ).annotate({
                    title: "subscription_pause_interval_option_param",
                  }),
                ),
                Schema.Literal(""),
              ]),
            ),
            type: Schema.Literals(["indefinite", "interval_options"]),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "subscription_pause_duration_param" }),
      ),
      enabled: Schema.optionalKey(Schema.Boolean),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "subscription_pause_param" });
export const StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_4 =
  Schema.Literals(["now", "unchanged"]);
export const StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_5 =
  Schema.Union([
    Schema.Array(Schema.Literals(["price", "promotion_code", "quantity"])),
    Schema.Literal(""),
  ]);
export const StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_6 =
  Schema.StructWithRest(
    Schema.Struct({
      enabled: Schema.Boolean,
      maximum: Schema.optionalKey(
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
        ),
      ),
      minimum: Schema.optionalKey(
        Schema.Int.check(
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
  ).annotate({
    title: "subscription_update_product_adjustable_quantity_param",
  });
export const StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_6 =
  Schema.Literals(["always_invoice", "create_prorations", "none"]);
export const StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_7 =
  Schema.StructWithRest(
    Schema.Struct({
      conditions: Schema.optionalKey(
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literals([
                "decreasing_item_amount",
                "shortening_interval",
              ]),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({
            title: "schedule_update_at_period_end_condition_param",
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
  ).annotate({ title: "schedule_update_at_period_end_creating_param" });
export const StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_7 =
  Schema.Literals(["continue_trial", "end_trial"]);
export const StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_8 =
  Schema.StructWithRest(Schema.Struct({ enabled: Schema.Boolean }), [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ]).annotate({
    title: "login_page_create_param",
    description:
      "The hosted login page for this configuration. Learn more about the portal login page in our [integration docs](https://docs.stripe.com/customer-management/activate-no-code-customer-portal#share).",
  });
export const StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_9 =
  Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ).annotate({
    description:
      "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
  });
export const StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_8 =
  Schema.Union([
    Schema.String.check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
    Schema.Literal(""),
  ]).annotate({ description: "The name of the configuration." });
export const StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_9 =
  Schema.Union([
    Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("stripe"),
              service: Schema.Literal("billing"),
              resource: Schema.Literal("billing-feedback-option"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["BillingFeedbackOptionId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
      ]),
    ),
    Schema.Literal(""),
  ]);
export const StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_11 =
  Schema.StructWithRest(
    Schema.Struct({
      enabled: Schema.Boolean,
      feedback_options: Schema.optionalKey(
        StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_9,
      ),
      options:
        StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_1,
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Union([
          ResourceInputJsonSchema,
          StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_9,
        ]),
      ),
    ],
  ).annotate({ title: "subscription_cancellation_reason_creation_param" });
export const StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_10 =
  Schema.StructWithRest(
    Schema.Struct({
      cancellation_reason: Schema.optionalKey(
        StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_11,
      ),
      enabled: Schema.Boolean,
      mode: Schema.optionalKey(
        StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_2,
      ),
      proration_behavior: Schema.optionalKey(
        StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_3,
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Union([
          ResourceInputJsonSchema,
          StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_11,
        ]),
      ),
    ],
  ).annotate({ title: "subscription_cancel_creation_param" });
export const StripeBillingPortalConfigurationPropsSchemaInputResourceInputItems_1 =
  Schema.Array(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("stripe"),
            service: Schema.Literal("billing"),
            resource: Schema.Literal("price"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["PriceId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
    ]),
  );
export const StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_11 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("product"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ProductId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_10 =
  Schema.Union([
    Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          adjustable_quantity: Schema.optionalKey(
            StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_6,
          ),
          prices:
            StripeBillingPortalConfigurationPropsSchemaInputResourceInputItems_1,
          product:
            StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_11,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Union([
              ResourceInputJsonSchema,
              StripeBillingPortalConfigurationPropsSchemaInputResourceInputItems_1,
              StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_11,
            ]),
          ),
        ],
      ).annotate({ title: "subscription_update_product_param" }),
    ),
    Schema.Literal(""),
  ]);
export const StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_12 =
  Schema.StructWithRest(
    Schema.Struct({
      billing_cycle_anchor: Schema.optionalKey(
        StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_4,
      ),
      default_allowed_updates: Schema.optionalKey(
        StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_5,
      ),
      enabled: Schema.Boolean,
      products: Schema.optionalKey(
        StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_10,
      ),
      proration_behavior: Schema.optionalKey(
        StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_6,
      ),
      schedule_at_period_end: Schema.optionalKey(
        StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_7,
      ),
      trial_update_behavior: Schema.optionalKey(
        StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_7,
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Union([
          ResourceInputJsonSchema,
          StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_10,
        ]),
      ),
    ],
  ).annotate({ title: "subscription_update_creation_param" });
