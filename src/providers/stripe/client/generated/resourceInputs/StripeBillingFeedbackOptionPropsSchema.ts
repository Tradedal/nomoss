import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeBillingFeedbackOptionPropsSchemaInputResourceInputProperties } from "./StripeBillingFeedbackOptionPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeBillingFeedbackOptionProps =
  StripeBillingFeedbackOptionPropsSchemaInputResourceInputProperties;

export const StripeBillingFeedbackOptionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "billing-feedback-option",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/BillingFeedbackOptionId"],
  });
export const StripeBillingFeedbackOptionPropsSchema = annotateResourceSchema(
  StripeBillingFeedbackOptionPropsSchemaInputResourceInputProperties,
  StripeBillingFeedbackOptionResourceSchema,
);
