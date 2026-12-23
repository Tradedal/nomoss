// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  type ResourceEntity,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  ResourceReferenceSchema,
} from "nomoss/core/resource/model";
import { StripeSubscriptionScheduleResourceSchema } from "./StripeSubscriptionSchedulePropsSchema.js";
import {
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_1,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_2,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_3,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_4,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_9,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_10,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_13,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_14,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_15,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_16,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_17,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_24,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_25,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_27,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_30,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_31,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_37,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_38,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_47,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputItems,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputItems_1,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputItems_2,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputItems_4,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_4,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_7,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_8,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_10,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_12,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_14,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_16,
} from "./StripeSubscriptionSchedulePropsValidators.js";

export type StripeSubscriptionSchedulePropsEntity = {
  readonly billing_mode?: StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties;
  readonly customer?: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "customer";
  }>;
  readonly customer_account?: string;
  readonly default_settings?: {
    readonly application_fee_percent?: number;
    readonly automatic_tax?: StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_8;
    readonly billing_cycle_anchor?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_1;
    readonly billing_thresholds?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_2;
    readonly collection_method?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_3;
    readonly default_payment_method?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_27;
    readonly description?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_4;
    readonly invoice_settings?: StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_10;
    readonly on_behalf_of?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_30;
    readonly transfer_data?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_31;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_8
      | StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_27
      | StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_10
      | StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_30
      | StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_31;
  };
  readonly end_behavior?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_9;
  readonly expand?: StripeSubscriptionSchedulePropsSchemaInputResourceInputItems;
  readonly from_subscription?: string;
  readonly metadata?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_10;
  readonly pause_schedules?: StripeSubscriptionSchedulePropsSchemaInputResourceInputItems_1;
  readonly phases?: globalThis.ReadonlyArray<
    {
      readonly add_invoice_items?: StripeSubscriptionSchedulePropsSchemaInputResourceInputItems_2;
      readonly application_fee_percent?: number;
      readonly automatic_tax?: StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_12;
      readonly billing_cycle_anchor?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_13;
      readonly billing_thresholds?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_14;
      readonly collection_method?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_15;
      readonly currency?: string;
      readonly default_payment_method?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_37;
      readonly default_tax_rates?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_16;
      readonly description?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_17;
      readonly discounts?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_38;
      readonly duration?: StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_4;
      readonly end_date?: number;
      readonly invoice_settings?: StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_14;
      readonly items: StripeSubscriptionSchedulePropsSchemaInputResourceInputItems_4;
      readonly metadata?: StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_7;
      readonly on_behalf_of?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_47;
      readonly proration_behavior?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_24;
      readonly transfer_data?: StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_16;
      readonly trial?: boolean;
      readonly trial_end?: number;
    } & {
      readonly [x: string]:
        | ResourceInputJson
        | StripeSubscriptionSchedulePropsSchemaInputResourceInputItems_2
        | StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_12
        | StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_37
        | StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_38
        | StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_14
        | StripeSubscriptionSchedulePropsSchemaInputResourceInputItems_4
        | StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_47
        | StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_16;
    }
  >;
  readonly start_date?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_25;
};

export const StripeSubscriptionSchedulePropsEntitySchema =
  annotateResourceSchema(
    Schema.Struct({
      billing_mode: Schema.optionalKey(
        StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties,
      ),
      customer: Schema.optionalKey(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("stripe"),
                service: Schema.Literal("billing"),
                resource: Schema.Literal("customer"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["CustomerId"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
        ]),
      ),
      customer_account: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The identifier of the account to create the subscription schedule for.",
        }).check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
      ),
      default_settings: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            application_fee_percent: Schema.optionalKey(
              Schema.Finite.check(
                Schema.isGreaterThanOrEqualTo(0).annotate({
                  expected: "a value greater than or equal to 0",
                }),
              ).check(
                Schema.isLessThanOrEqualTo(100).annotate({
                  expected: "a value less than or equal to 100",
                }),
              ),
            ),
            automatic_tax: Schema.optionalKey(
              StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_8,
            ),
            billing_cycle_anchor: Schema.optionalKey(
              StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_1,
            ),
            billing_thresholds: Schema.optionalKey(
              StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_2,
            ),
            collection_method: Schema.optionalKey(
              StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_3,
            ),
            default_payment_method: Schema.optionalKey(
              StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_27,
            ),
            description: Schema.optionalKey(
              StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_4,
            ),
            invoice_settings: Schema.optionalKey(
              StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_10,
            ),
            on_behalf_of: Schema.optionalKey(
              StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_30,
            ),
            transfer_data: Schema.optionalKey(
              StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_31,
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Union([
                ResourceInputJsonSchema,
                StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_8,
                StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_27,
                StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_10,
                StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_30,
                StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_31,
              ]),
            ),
          ],
        ).annotate({
          title: "default_settings_params",
          description:
            "Object representing the subscription schedule's default settings.",
        }),
      ),
      end_behavior: Schema.optionalKey(
        StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_9,
      ),
      expand: Schema.optionalKey(
        StripeSubscriptionSchedulePropsSchemaInputResourceInputItems,
      ),
      from_subscription: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Migrate an existing subscription to be managed by a subscription schedule. If this parameter is set, a subscription schedule will be created using the subscription's item(s), set to auto-renew using the subscription's interval. When using this parameter, other parameters (such as phase values) cannot be set. To create a subscription schedule with other modifications, we recommend making two separate API calls.",
        }).check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
      ),
      metadata: Schema.optionalKey(
        StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_10,
      ),
      pause_schedules: Schema.optionalKey(
        StripeSubscriptionSchedulePropsSchemaInputResourceInputItems_1,
      ),
      phases: Schema.optionalKey(
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              add_invoice_items: Schema.optionalKey(
                StripeSubscriptionSchedulePropsSchemaInputResourceInputItems_2,
              ),
              application_fee_percent: Schema.optionalKey(
                Schema.Finite.check(
                  Schema.isGreaterThanOrEqualTo(0).annotate({
                    expected: "a value greater than or equal to 0",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(100).annotate({
                    expected: "a value less than or equal to 100",
                  }),
                ),
              ),
              automatic_tax: Schema.optionalKey(
                StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_12,
              ),
              billing_cycle_anchor: Schema.optionalKey(
                StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_13,
              ),
              billing_thresholds: Schema.optionalKey(
                StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_14,
              ),
              collection_method: Schema.optionalKey(
                StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_15,
              ),
              currency: Schema.optionalKey(
                Schema.String.annotate({ format: "currency" }),
              ),
              default_payment_method: Schema.optionalKey(
                StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_37,
              ),
              default_tax_rates: Schema.optionalKey(
                StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_16,
              ),
              description: Schema.optionalKey(
                StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_17,
              ),
              discounts: Schema.optionalKey(
                StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_38,
              ),
              duration: Schema.optionalKey(
                StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_4,
              ),
              end_date: Schema.optionalKey(
                Schema.Number.annotate({ format: "unix-time" })
                  .check(Schema.isInt().annotate({ expected: "an integer" }))
                  .check(
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ),
              ),
              invoice_settings: Schema.optionalKey(
                StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_14,
              ),
              items:
                StripeSubscriptionSchedulePropsSchemaInputResourceInputItems_4,
              metadata: Schema.optionalKey(
                StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_7,
              ),
              on_behalf_of: Schema.optionalKey(
                StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_47,
              ),
              proration_behavior: Schema.optionalKey(
                StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_24,
              ),
              transfer_data: Schema.optionalKey(
                StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_16,
              ),
              trial: Schema.optionalKey(Schema.Boolean),
              trial_end: Schema.optionalKey(
                Schema.Number.annotate({ format: "unix-time" })
                  .check(Schema.isInt().annotate({ expected: "an integer" }))
                  .check(
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Union([
                  ResourceInputJsonSchema,
                  StripeSubscriptionSchedulePropsSchemaInputResourceInputItems_2,
                  StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_12,
                  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_37,
                  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_38,
                  StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_14,
                  StripeSubscriptionSchedulePropsSchemaInputResourceInputItems_4,
                  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_47,
                  StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_16,
                ]),
              ),
            ],
          ).annotate({ title: "phase_configuration_params" }),
        ).annotate({
          description:
            "List representing phases of the subscription schedule. Each phase can be customized to have different durations, plans, and coupons. If there are multiple phases, the `end_date` of one phase will always equal the `start_date` of the next phase.",
        }),
      ),
      start_date: Schema.optionalKey(
        StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_25,
      ),
    }),
    StripeSubscriptionScheduleResourceSchema,
  );
