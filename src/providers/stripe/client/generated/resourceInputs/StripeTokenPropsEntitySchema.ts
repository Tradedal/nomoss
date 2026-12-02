import { annotateResourceSchema } from "nomoss/core/resource/model";
import { StripeTokenResourceSchema } from "./StripeTokenPropsSchema.js";
import { StripeTokenPropsSchemaInputResourceInputProperties } from "./StripeTokenPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTokenPropsEntity =
  StripeTokenPropsSchemaInputResourceInputProperties;

export const StripeTokenPropsEntitySchema = annotateResourceSchema(
  StripeTokenPropsSchemaInputResourceInputProperties,
  StripeTokenResourceSchema,
);
