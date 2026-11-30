import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeIdentityVerificationSessionPropsSchemaInputResourceInputProperties } from "./StripeIdentityVerificationSessionPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeIdentityVerificationSessionProps =
  StripeIdentityVerificationSessionPropsSchemaInputResourceInputProperties;

export const StripeIdentityVerificationSessionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "identity-verification-session",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/IdentityVerificationSessionId"],
  });
export const StripeIdentityVerificationSessionPropsSchema =
  annotateResourceSchema(
    StripeIdentityVerificationSessionPropsSchemaInputResourceInputProperties,
    StripeIdentityVerificationSessionResourceSchema,
  );
