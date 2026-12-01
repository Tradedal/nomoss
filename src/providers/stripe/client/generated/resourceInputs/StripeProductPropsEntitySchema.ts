import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeProductResourceSchema } from "./StripeProductPropsSchema.js";
import { StripeProductPropsSchemaInputResourceInputProperties } from "./StripeProductPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeProductPropsEntity =
  StripeProductPropsSchemaInputResourceInputProperties;

export const StripeProductPropsEntitySchema = annotateResourceSchema(
  StripeProductPropsSchemaInputResourceInputProperties,
  StripeProductResourceSchema,
);
