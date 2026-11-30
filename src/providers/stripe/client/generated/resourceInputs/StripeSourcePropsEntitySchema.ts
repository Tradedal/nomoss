import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeSourceResourceSchema } from "./StripeSourcePropsSchema.js";
import { StripeSourcePropsSchemaInputResourceInputProperties } from "./StripeSourcePropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeSourcePropsEntity =
  StripeSourcePropsSchemaInputResourceInputProperties;

export const StripeSourcePropsEntitySchema = annotateResourceSchema(
  StripeSourcePropsSchemaInputResourceInputProperties,
  StripeSourceResourceSchema,
);
