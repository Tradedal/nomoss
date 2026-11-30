import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeTaxLocationPropsSchemaInputResourceInputProperties } from "./StripeTaxLocationPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTaxLocationProps =
  StripeTaxLocationPropsSchemaInputResourceInputProperties;

export const StripeTaxLocationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "tax-location",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/TaxLocationId"],
  });
export const StripeTaxLocationPropsSchema = annotateResourceSchema(
  StripeTaxLocationPropsSchemaInputResourceInputProperties,
  StripeTaxLocationResourceSchema,
);
