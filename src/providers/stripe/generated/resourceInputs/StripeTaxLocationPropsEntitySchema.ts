import { annotateResourceSchema } from "nomoss/core/resource/model";
import { StripeTaxLocationResourceSchema } from "./StripeTaxLocationPropsSchema.js";
import { StripeTaxLocationPropsSchemaInputResourceInputProperties } from "./StripeTaxLocationPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTaxLocationPropsEntity =
  StripeTaxLocationPropsSchemaInputResourceInputProperties;

export const StripeTaxLocationPropsEntitySchema = annotateResourceSchema(
  StripeTaxLocationPropsSchemaInputResourceInputProperties,
  StripeTaxLocationResourceSchema,
);
