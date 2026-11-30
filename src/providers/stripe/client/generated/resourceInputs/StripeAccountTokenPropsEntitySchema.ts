import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeAccountTokenResourceSchema } from "./StripeAccountTokenPropsSchema.js";
import { StripeAccountTokenPropsSchemaInputResourceInputProperties } from "./StripeAccountTokenPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeAccountTokenPropsEntity =
  StripeAccountTokenPropsSchemaInputResourceInputProperties;

export const StripeAccountTokenPropsEntitySchema = annotateResourceSchema(
  StripeAccountTokenPropsSchemaInputResourceInputProperties,
  StripeAccountTokenResourceSchema,
);
