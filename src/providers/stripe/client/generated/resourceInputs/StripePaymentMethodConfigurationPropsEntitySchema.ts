import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripePaymentMethodConfigurationResourceSchema } from "./StripePaymentMethodConfigurationPropsSchema.js";
import { StripePaymentMethodConfigurationPropsSchemaInputResourceInputProperties } from "./StripePaymentMethodConfigurationPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripePaymentMethodConfigurationPropsEntity =
  StripePaymentMethodConfigurationPropsSchemaInputResourceInputProperties;

export const StripePaymentMethodConfigurationPropsEntitySchema =
  annotateResourceSchema(
    StripePaymentMethodConfigurationPropsSchemaInputResourceInputProperties,
    StripePaymentMethodConfigurationResourceSchema,
  );
