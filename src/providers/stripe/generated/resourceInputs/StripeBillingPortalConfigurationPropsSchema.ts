// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core/resource/model";
import {
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_1,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_2,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_3,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_4,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_5,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_6,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_7,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_8,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputItems,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_1,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_2,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_3,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_4,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_5,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_6,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_7,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_8,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_9,
} from "./StripeBillingPortalConfigurationPropsValidators.js";

export type StripeBillingPortalConfigurationProps = {
  readonly business_profile?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties;
  readonly default_return_url?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives;
  readonly expand?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputItems;
  readonly features: {
    readonly browser_binding?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_1;
    readonly customer_update?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_2;
    readonly invoice_history?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_3;
    readonly payment_method_update?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_4;
    readonly subscription_cancel?: {
      readonly cancellation_reason?: {
        readonly enabled: boolean;
        readonly feedback_options?: globalThis.ReadonlyArray<string> | "";
        readonly options: StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_1;
      } & { readonly [x: string]: Schema.Json };
      readonly enabled: boolean;
      readonly mode?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_2;
      readonly proration_behavior?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_3;
    } & { readonly [x: string]: Schema.Json };
    readonly subscription_pause?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_5;
    readonly subscription_update?: {
      readonly billing_cycle_anchor?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_4;
      readonly default_allowed_updates?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_5;
      readonly enabled: boolean;
      readonly products?:
        | globalThis.ReadonlyArray<
            {
              readonly adjustable_quantity?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_6;
              readonly prices: globalThis.ReadonlyArray<string>;
              readonly product: string;
            } & { readonly [x: string]: Schema.Json }
          >
        | "";
      readonly proration_behavior?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_6;
      readonly schedule_at_period_end?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_7;
      readonly trial_update_behavior?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_7;
    } & { readonly [x: string]: Schema.Json };
  } & { readonly [x: string]: Schema.Json };
  readonly login_page?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_8;
  readonly metadata?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_9;
  readonly name?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_8;
};

export const StripeBillingPortalConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "billing-portal-configuration",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/BillingPortalConfigurationId"],
  });
export const StripeBillingPortalConfigurationPropsSchema =
  annotateResourceSchema(
    Schema.Struct({
      business_profile: Schema.optionalKey(
        StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties,
      ),
      default_return_url: Schema.optionalKey(
        StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives,
      ),
      expand: Schema.optionalKey(
        StripeBillingPortalConfigurationPropsSchemaInputResourceInputItems,
      ),
      features: Schema.StructWithRest(
        Schema.Struct({
          browser_binding: Schema.optionalKey(
            StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_1,
          ),
          customer_update: Schema.optionalKey(
            StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_2,
          ),
          invoice_history: Schema.optionalKey(
            StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_3,
          ),
          payment_method_update: Schema.optionalKey(
            StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_4,
          ),
          subscription_cancel: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                cancellation_reason: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      enabled: Schema.Boolean,
                      feedback_options: Schema.optionalKey(
                        Schema.Union([
                          Schema.Array(
                            Schema.String.check(
                              Schema.isMaxCodePoints(5000).annotate({
                                expected:
                                  "a string with at most 5000 code points",
                              }),
                            ),
                          ),
                          Schema.Literal(""),
                        ]),
                      ),
                      options:
                        StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_1,
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({
                    title: "subscription_cancellation_reason_creation_param",
                  }),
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
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "subscription_cancel_creation_param" }),
          ),
          subscription_pause: Schema.optionalKey(
            StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_5,
          ),
          subscription_update: Schema.optionalKey(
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
                  Schema.Union([
                    Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          adjustable_quantity: Schema.optionalKey(
                            StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_6,
                          ),
                          prices: Schema.Array(
                            Schema.String.check(
                              Schema.isMaxCodePoints(5000).annotate({
                                expected:
                                  "a string with at most 5000 code points",
                              }),
                            ),
                          ),
                          product: Schema.String.check(
                            Schema.isMaxCodePoints(5000).annotate({
                              expected:
                                "a string with at most 5000 code points",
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
                        title: "subscription_update_product_param",
                      }),
                    ),
                    Schema.Literal(""),
                  ]),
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
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "subscription_update_creation_param" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "features_creation_param",
        description: "Information about the features available in the portal.",
      }),
      login_page: Schema.optionalKey(
        StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_8,
      ),
      metadata: Schema.optionalKey(
        StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_9,
      ),
      name: Schema.optionalKey(
        StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_8,
      ),
    }),
    StripeBillingPortalConfigurationResourceSchema,
  );
