import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeRecipientVerificationPropsSchemaInputResourceInputProperties } from "./StripeRecipientVerificationPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeRecipientVerificationProps =
  StripeRecipientVerificationPropsSchemaInputResourceInputProperties;

export const StripeRecipientVerificationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "money_management",
    resource: "recipient-verification",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/RecipientVerificationId"],
  });
export const StripeRecipientVerificationPropsSchema = annotateResourceSchema(
  StripeRecipientVerificationPropsSchemaInputResourceInputProperties,
  StripeRecipientVerificationResourceSchema,
);
