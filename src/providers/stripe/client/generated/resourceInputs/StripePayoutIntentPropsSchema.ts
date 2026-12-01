import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripePayoutIntentPropsSchemaInputResourceInputProperties } from "./StripePayoutIntentPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripePayoutIntentProps =
  StripePayoutIntentPropsSchemaInputResourceInputProperties;

export const StripePayoutIntentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "money_management",
    resource: "payout-intent",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/PayoutIntentId"],
  });
export const StripePayoutIntentPropsSchema = annotateResourceSchema(
  StripePayoutIntentPropsSchemaInputResourceInputProperties,
  StripePayoutIntentResourceSchema,
);
