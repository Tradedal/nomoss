import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeGBBankAccountPropsSchemaInputResourceInputProperties } from "./StripeGBBankAccountPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeGBBankAccountProps =
  StripeGBBankAccountPropsSchemaInputResourceInputProperties;

export const StripeGBBankAccountResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "core",
    resource: "gbbank-account",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/GBBankAccountId"],
  });
export const StripeGBBankAccountPropsSchema = annotateResourceSchema(
  StripeGBBankAccountPropsSchemaInputResourceInputProperties,
  StripeGBBankAccountResourceSchema,
);
