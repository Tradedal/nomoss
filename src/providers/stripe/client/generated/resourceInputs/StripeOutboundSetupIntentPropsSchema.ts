import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeOutboundSetupIntentPropsSchemaInputResourceInputProperties } from "./StripeOutboundSetupIntentPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeOutboundSetupIntentProps =
  StripeOutboundSetupIntentPropsSchemaInputResourceInputProperties;

export const StripeOutboundSetupIntentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "money_management",
    resource: "outbound-setup-intent",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/OutboundSetupIntentId"],
  });
export const StripeOutboundSetupIntentPropsSchema = annotateResourceSchema(
  StripeOutboundSetupIntentPropsSchemaInputResourceInputProperties,
  StripeOutboundSetupIntentResourceSchema,
);
