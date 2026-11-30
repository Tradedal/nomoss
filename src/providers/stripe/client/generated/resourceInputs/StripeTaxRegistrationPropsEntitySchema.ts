import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeTaxRegistrationResourceSchema } from "./StripeTaxRegistrationPropsSchema.js";
import { StripeTaxRegistrationPropsSchemaInputResourceInputProperties } from "./StripeTaxRegistrationPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTaxRegistrationPropsEntity =
  StripeTaxRegistrationPropsSchemaInputResourceInputProperties;

export const StripeTaxRegistrationPropsEntitySchema = annotateResourceSchema(
  StripeTaxRegistrationPropsSchemaInputResourceInputProperties,
  StripeTaxRegistrationResourceSchema,
);
