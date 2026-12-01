import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeFinancialAddressResourceSchema } from "./StripeFinancialAddressPropsSchema.js";
import { StripeFinancialAddressPropsSchemaInputResourceInputProperties } from "./StripeFinancialAddressPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeFinancialAddressPropsEntity =
  StripeFinancialAddressPropsSchemaInputResourceInputProperties;

export const StripeFinancialAddressPropsEntitySchema = annotateResourceSchema(
  StripeFinancialAddressPropsSchemaInputResourceInputProperties,
  StripeFinancialAddressResourceSchema,
);
