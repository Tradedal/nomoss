import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripePaymentMethodConfigurationPropsSchemaInputResourceInputProperties } from "./StripePaymentMethodConfigurationPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripePaymentMethodConfigurationProps =
  StripePaymentMethodConfigurationPropsSchemaInputResourceInputProperties;

export const StripePaymentMethodConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "payment-method-configuration",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/PaymentMethodConfigurationId"],
  });
export const StripePaymentMethodConfigurationPropsSchema =
  annotateResourceSchema(
    StripePaymentMethodConfigurationPropsSchemaInputResourceInputProperties,
    StripePaymentMethodConfigurationResourceSchema,
  );
