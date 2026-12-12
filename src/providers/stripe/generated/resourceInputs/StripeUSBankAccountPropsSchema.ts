import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core/resource/model";
import { StripeUSBankAccountPropsSchemaInputResourceInputProperties } from "./StripeUSBankAccountPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeUSBankAccountProps =
  StripeUSBankAccountPropsSchemaInputResourceInputProperties;

export const StripeUSBankAccountResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "core",
    resource: "usbank-account",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/USBankAccountId"],
  });
export const StripeUSBankAccountPropsSchema = annotateResourceSchema(
  StripeUSBankAccountPropsSchemaInputResourceInputProperties,
  StripeUSBankAccountResourceSchema,
);
