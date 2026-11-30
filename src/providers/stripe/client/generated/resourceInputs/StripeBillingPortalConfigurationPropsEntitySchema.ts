// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  type ResourceInputJson,
  ResourceInputJsonSchema,
} from "../../../../../core/resource/model.js";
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
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_7,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_8,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_9,
  StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_11,
} from "./StripeBillingPortalConfigurationPropsValidators.js";

export type StripeBillingPortalConfigurationPropsEntity = {
  readonly business_profile?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties;
  readonly default_return_url?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives;
  readonly expand?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputItems;
  readonly features: {
    readonly customer_update?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_1;
    readonly invoice_history?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_2;
    readonly payment_method_update?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_3;
    readonly subscription_cancel?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_9;
    readonly subscription_pause?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_4;
    readonly subscription_update?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_11;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_9
      | StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_11;
  };
  readonly login_page?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_7;
  readonly metadata?: StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_8;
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
          customer_update: Schema.optionalKey(
            StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_1,
          ),
          invoice_history: Schema.optionalKey(
            StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_2,
          ),
          payment_method_update: Schema.optionalKey(
            StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_3,
          ),
          subscription_cancel: Schema.optionalKey(
            StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_9,
          ),
          subscription_pause: Schema.optionalKey(
            StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_4,
          ),
          subscription_update: Schema.optionalKey(
            StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_11,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Union([
              ResourceInputJsonSchema,
              StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_9,
              StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_11,
            ]),
          ),
        ],
      ).annotate({
        title: "features_creation_param",
        description: "Information about the features available in the portal.",
      }),
      login_page: Schema.optionalKey(
        StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_7,
      ),
      metadata: Schema.optionalKey(
        StripeBillingPortalConfigurationPropsSchemaInputResourceInputProperties_8,
      ),
      name: Schema.optionalKey(
        StripeBillingPortalConfigurationPropsSchemaInputResourceInputAlternatives_8,
      ),
    }),
    StripeBillingPortalConfigurationResourceSchema,
  );
