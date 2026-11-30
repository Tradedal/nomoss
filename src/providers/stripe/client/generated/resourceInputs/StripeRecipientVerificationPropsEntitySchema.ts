import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeRecipientVerificationResourceSchema } from "./StripeRecipientVerificationPropsSchema.js";
import { StripeRecipientVerificationPropsSchemaInputResourceInputProperties } from "./StripeRecipientVerificationPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeRecipientVerificationPropsEntity =
  StripeRecipientVerificationPropsSchemaInputResourceInputProperties;

export const StripeRecipientVerificationPropsEntitySchema =
  annotateResourceSchema(
    StripeRecipientVerificationPropsSchemaInputResourceInputProperties,
    StripeRecipientVerificationResourceSchema,
  );
