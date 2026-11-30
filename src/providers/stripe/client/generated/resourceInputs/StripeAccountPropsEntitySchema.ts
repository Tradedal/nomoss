import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeAccountResourceSchema } from "./StripeAccountPropsSchema.js";
import { StripeAccountPropsSchemaInputResourceInputProperties } from "./StripeAccountPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeAccountPropsEntity =
  StripeAccountPropsSchemaInputResourceInputProperties;

export const StripeAccountPropsEntitySchema = annotateResourceSchema(
  StripeAccountPropsSchemaInputResourceInputProperties,
  StripeAccountResourceSchema,
);
