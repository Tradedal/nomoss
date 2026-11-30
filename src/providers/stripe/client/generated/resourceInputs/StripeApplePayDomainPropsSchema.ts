import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeApplePayDomainPropsSchemaInputResourceInputProperties } from "./StripeApplePayDomainPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeApplePayDomainProps =
  StripeApplePayDomainPropsSchemaInputResourceInputProperties;

export const StripeApplePayDomainResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "apple-pay-domain",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/ApplePayDomainId"],
  });
export const StripeApplePayDomainPropsSchema = annotateResourceSchema(
  StripeApplePayDomainPropsSchemaInputResourceInputProperties,
  StripeApplePayDomainResourceSchema,
);
