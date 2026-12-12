import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core/resource/model";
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
