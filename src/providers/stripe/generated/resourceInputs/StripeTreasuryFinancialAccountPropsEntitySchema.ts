import { annotateResourceSchema } from "nomoss/core/resource/model";
import { StripeTreasuryFinancialAccountResourceSchema } from "./StripeTreasuryFinancialAccountPropsSchema.js";
import { StripeTreasuryFinancialAccountPropsSchemaInputResourceInputProperties } from "./StripeTreasuryFinancialAccountPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTreasuryFinancialAccountPropsEntity =
  StripeTreasuryFinancialAccountPropsSchemaInputResourceInputProperties;

export const StripeTreasuryFinancialAccountPropsEntitySchema =
  annotateResourceSchema(
    StripeTreasuryFinancialAccountPropsSchemaInputResourceInputProperties,
    StripeTreasuryFinancialAccountResourceSchema,
  );
