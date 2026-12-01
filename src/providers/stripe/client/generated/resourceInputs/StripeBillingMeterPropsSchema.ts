import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeBillingMeterPropsSchemaInputResourceInputProperties } from "./StripeBillingMeterPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeBillingMeterProps =
  StripeBillingMeterPropsSchemaInputResourceInputProperties;

export const StripeBillingMeterResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "billing-meter",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/BillingMeterId"],
  });
export const StripeBillingMeterPropsSchema = annotateResourceSchema(
  StripeBillingMeterPropsSchemaInputResourceInputProperties,
  StripeBillingMeterResourceSchema,
);
