import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeFinancialAddressPropsSchemaInputResourceInputProperties } from "./StripeFinancialAddressPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeFinancialAddressProps =
  StripeFinancialAddressPropsSchemaInputResourceInputProperties;

export const StripeFinancialAddressResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "money_management",
    resource: "financial-address",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/FinancialAddressId"],
  });
export const StripeFinancialAddressPropsSchema = annotateResourceSchema(
  StripeFinancialAddressPropsSchemaInputResourceInputProperties,
  StripeFinancialAddressResourceSchema,
);
