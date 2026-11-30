import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripePaymentMethodDomainResourceSchema } from "./StripePaymentMethodDomainPropsSchema.js";
import { StripePaymentMethodDomainPropsSchemaInputResourceInputProperties } from "./StripePaymentMethodDomainPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripePaymentMethodDomainPropsEntity =
  StripePaymentMethodDomainPropsSchemaInputResourceInputProperties;

export const StripePaymentMethodDomainPropsEntitySchema =
  annotateResourceSchema(
    StripePaymentMethodDomainPropsSchemaInputResourceInputProperties,
    StripePaymentMethodDomainResourceSchema,
  );
