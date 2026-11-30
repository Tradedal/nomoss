import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeTaxRateResourceSchema } from "./StripeTaxRatePropsSchema.js";
import { StripeTaxRatePropsSchemaInputResourceInputProperties } from "./StripeTaxRatePropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTaxRatePropsEntity =
  StripeTaxRatePropsSchemaInputResourceInputProperties;

export const StripeTaxRatePropsEntitySchema = annotateResourceSchema(
  StripeTaxRatePropsSchemaInputResourceInputProperties,
  StripeTaxRateResourceSchema,
);
