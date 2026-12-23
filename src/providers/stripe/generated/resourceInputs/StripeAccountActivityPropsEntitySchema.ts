import { annotateResourceSchema } from "nomoss/core/resource/model";
import { StripeAccountActivityResourceSchema } from "./StripeAccountActivityPropsSchema.js";
import { StripeAccountActivityPropsSchemaInputResourceInputProperties } from "./StripeAccountActivityPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeAccountActivityPropsEntity =
  StripeAccountActivityPropsSchemaInputResourceInputProperties;

export const StripeAccountActivityPropsEntitySchema = annotateResourceSchema(
  StripeAccountActivityPropsSchemaInputResourceInputProperties,
  StripeAccountActivityResourceSchema,
);
