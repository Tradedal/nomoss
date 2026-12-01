import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeShippingRateResourceSchema } from "./StripeShippingRatePropsSchema.js";
import { StripeShippingRatePropsSchemaInputResourceInputProperties } from "./StripeShippingRatePropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeShippingRatePropsEntity =
  StripeShippingRatePropsSchemaInputResourceInputProperties;

export const StripeShippingRatePropsEntitySchema = annotateResourceSchema(
  StripeShippingRatePropsSchemaInputResourceInputProperties,
  StripeShippingRateResourceSchema,
);
