import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeTaxRatePropsSchemaInputResourceInputProperties } from "./StripeTaxRatePropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTaxRateProps =
  StripeTaxRatePropsSchemaInputResourceInputProperties;

export const StripeTaxRateResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "stripe",
  service: "billing",
  resource: "tax-rate",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/TaxRateId"],
});
export const StripeTaxRatePropsSchema = annotateResourceSchema(
  StripeTaxRatePropsSchemaInputResourceInputProperties,
  StripeTaxRateResourceSchema,
);
