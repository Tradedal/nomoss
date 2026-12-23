// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  type ResourceInputJson,
  ResourceInputJsonSchema,
} from "nomoss/core/resource/model";
import { StripeBillingPortalConfigurationResourceSchema } from "./StripeBillingPortalConfigurationPropsSchema.js";
import {
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_8,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputItems,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_1,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_2,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_3,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_4,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_5,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_8,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_9,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_10,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_12,
} from "./StripeBillingPortalConfigurationPropsValidators.js";

export type StripeBillingPortalConfigurationPropsEntity = {
  readonly business_profile?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties;
  readonly default_return_url?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives;
  readonly expand?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputItems;
  readonly features: {
    readonly browser_binding?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_1;
    readonly customer_update?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_2;
    readonly invoice_history?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_3;
    readonly payment_method_update?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_4;
    readonly subscription_cancel?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_10;
    readonly subscription_pause?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_5;
    readonly subscription_update?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_12;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_10
      | StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_12;
  };
  readonly login_page?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_8;
  readonly metadata?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_9;
  readonly name?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_8;
};

export const StripeBillingPortalConfigurationPropsEntitySchema =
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
            StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_10,
          ),
          subscription_pause: Schema.optionalKey(
            StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_5,
          ),
          subscription_update: Schema.optionalKey(
            StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_12,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Union([
              ResourceInputJsonSchema,
              StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_10,
              StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_12,
            ]),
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
