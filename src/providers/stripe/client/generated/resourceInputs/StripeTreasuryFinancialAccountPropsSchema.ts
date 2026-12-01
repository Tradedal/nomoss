import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeTreasuryFinancialAccountPropsSchemaInputResourceInputProperties } from "./StripeTreasuryFinancialAccountPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTreasuryFinancialAccountProps =
  StripeTreasuryFinancialAccountPropsSchemaInputResourceInputProperties;

export const StripeTreasuryFinancialAccountResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "treasury-financial-account",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/TreasuryFinancialAccountId"],
  });
export const StripeTreasuryFinancialAccountPropsSchema = annotateResourceSchema(
  StripeTreasuryFinancialAccountPropsSchemaInputResourceInputProperties,
  StripeTreasuryFinancialAccountResourceSchema,
);
