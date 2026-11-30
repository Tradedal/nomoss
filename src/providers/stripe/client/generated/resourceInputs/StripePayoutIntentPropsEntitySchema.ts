import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripePayoutIntentResourceSchema } from "./StripePayoutIntentPropsSchema.js";
import { StripePayoutIntentPropsSchemaInputResourceInputProperties } from "./StripePayoutIntentPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripePayoutIntentPropsEntity =
  StripePayoutIntentPropsSchemaInputResourceInputProperties;

export const StripePayoutIntentPropsEntitySchema = annotateResourceSchema(
  StripePayoutIntentPropsSchemaInputResourceInputProperties,
  StripePayoutIntentResourceSchema,
);
