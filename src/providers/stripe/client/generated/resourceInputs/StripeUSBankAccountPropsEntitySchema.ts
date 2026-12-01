import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeUSBankAccountResourceSchema } from "./StripeUSBankAccountPropsSchema.js";
import { StripeUSBankAccountPropsSchemaInputResourceInputProperties } from "./StripeUSBankAccountPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeUSBankAccountPropsEntity =
  StripeUSBankAccountPropsSchemaInputResourceInputProperties;

export const StripeUSBankAccountPropsEntitySchema = annotateResourceSchema(
  StripeUSBankAccountPropsSchemaInputResourceInputProperties,
  StripeUSBankAccountResourceSchema,
);
