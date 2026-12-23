import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core/resource/model";
import { StripeClaimableSandboxPropsSchemaInputResourceInputProperties } from "./StripeClaimableSandboxPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeClaimableSandboxProps =
  StripeClaimableSandboxPropsSchemaInputResourceInputProperties;

export const StripeClaimableSandboxResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "core",
    resource: "claimable-sandbox",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/ClaimableSandboxId"],
  });
export const StripeClaimableSandboxPropsSchema = annotateResourceSchema(
  StripeClaimableSandboxPropsSchemaInputResourceInputProperties,
  StripeClaimableSandboxResourceSchema,
);
