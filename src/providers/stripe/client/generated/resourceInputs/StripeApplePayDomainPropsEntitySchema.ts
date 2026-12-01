import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeApplePayDomainResourceSchema } from "./StripeApplePayDomainPropsSchema.js";
import { StripeApplePayDomainPropsSchemaInputResourceInputProperties } from "./StripeApplePayDomainPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeApplePayDomainPropsEntity =
  StripeApplePayDomainPropsSchemaInputResourceInputProperties;

export const StripeApplePayDomainPropsEntitySchema = annotateResourceSchema(
  StripeApplePayDomainPropsSchemaInputResourceInputProperties,
  StripeApplePayDomainResourceSchema,
);
