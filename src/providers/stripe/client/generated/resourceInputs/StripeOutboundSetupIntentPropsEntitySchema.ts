import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeOutboundSetupIntentResourceSchema } from "./StripeOutboundSetupIntentPropsSchema.js";
import { StripeOutboundSetupIntentPropsSchemaInputResourceInputProperties } from "./StripeOutboundSetupIntentPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeOutboundSetupIntentPropsEntity =
  StripeOutboundSetupIntentPropsSchemaInputResourceInputProperties;

export const StripeOutboundSetupIntentPropsEntitySchema =
  annotateResourceSchema(
    StripeOutboundSetupIntentPropsSchemaInputResourceInputProperties,
    StripeOutboundSetupIntentResourceSchema,
  );
