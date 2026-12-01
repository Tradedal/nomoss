import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeGBBankAccountResourceSchema } from "./StripeGBBankAccountPropsSchema.js";
import { StripeGBBankAccountPropsSchemaInputResourceInputProperties } from "./StripeGBBankAccountPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeGBBankAccountPropsEntity =
  StripeGBBankAccountPropsSchemaInputResourceInputProperties;

export const StripeGBBankAccountPropsEntitySchema = annotateResourceSchema(
  StripeGBBankAccountPropsSchemaInputResourceInputProperties,
  StripeGBBankAccountResourceSchema,
);
