import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeIdentityVerificationSessionResourceSchema } from "./StripeIdentityVerificationSessionPropsSchema.js";
import { StripeIdentityVerificationSessionPropsSchemaInputResourceInputProperties } from "./StripeIdentityVerificationSessionPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeIdentityVerificationSessionPropsEntity =
  StripeIdentityVerificationSessionPropsSchemaInputResourceInputProperties;

export const StripeIdentityVerificationSessionPropsEntitySchema =
  annotateResourceSchema(
    StripeIdentityVerificationSessionPropsSchemaInputResourceInputProperties,
    StripeIdentityVerificationSessionResourceSchema,
  );
