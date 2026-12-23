import { annotateResourceSchema } from "nomoss/core/resource/model";
import { StripeClaimableSandboxResourceSchema } from "./StripeClaimableSandboxPropsSchema.js";
import { StripeClaimableSandboxPropsSchemaInputResourceInputProperties } from "./StripeClaimableSandboxPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeClaimableSandboxPropsEntity =
  StripeClaimableSandboxPropsSchemaInputResourceInputProperties;

export const StripeClaimableSandboxPropsEntitySchema = annotateResourceSchema(
  StripeClaimableSandboxPropsSchemaInputResourceInputProperties,
  StripeClaimableSandboxResourceSchema,
);
