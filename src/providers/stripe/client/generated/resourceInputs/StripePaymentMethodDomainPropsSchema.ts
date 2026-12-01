import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripePaymentMethodDomainPropsSchemaInputResourceInputProperties } from "./StripePaymentMethodDomainPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripePaymentMethodDomainProps =
  StripePaymentMethodDomainPropsSchemaInputResourceInputProperties;

export const StripePaymentMethodDomainResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "payment-method-domain",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/PaymentMethodDomainId"],
  });
export const StripePaymentMethodDomainPropsSchema = annotateResourceSchema(
  StripePaymentMethodDomainPropsSchemaInputResourceInputProperties,
  StripePaymentMethodDomainResourceSchema,
);
