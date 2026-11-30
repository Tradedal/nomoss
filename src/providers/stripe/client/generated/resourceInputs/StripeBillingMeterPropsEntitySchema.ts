import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeBillingMeterResourceSchema } from "./StripeBillingMeterPropsSchema.js";
import { StripeBillingMeterPropsSchemaInputResourceInputProperties } from "./StripeBillingMeterPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeBillingMeterPropsEntity =
  StripeBillingMeterPropsSchemaInputResourceInputProperties;

export const StripeBillingMeterPropsEntitySchema = annotateResourceSchema(
  StripeBillingMeterPropsSchemaInputResourceInputProperties,
  StripeBillingMeterResourceSchema,
);
