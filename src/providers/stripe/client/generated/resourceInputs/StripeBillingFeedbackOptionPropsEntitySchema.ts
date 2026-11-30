import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeBillingFeedbackOptionResourceSchema } from "./StripeBillingFeedbackOptionPropsSchema.js";
import { StripeBillingFeedbackOptionPropsSchemaInputResourceInputProperties } from "./StripeBillingFeedbackOptionPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeBillingFeedbackOptionPropsEntity =
  StripeBillingFeedbackOptionPropsSchemaInputResourceInputProperties;

export const StripeBillingFeedbackOptionPropsEntitySchema =
  annotateResourceSchema(
    StripeBillingFeedbackOptionPropsSchemaInputResourceInputProperties,
    StripeBillingFeedbackOptionResourceSchema,
  );
