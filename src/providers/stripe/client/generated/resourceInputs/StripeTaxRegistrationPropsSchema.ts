import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeTaxRegistrationPropsSchemaInputResourceInputProperties } from "./StripeTaxRegistrationPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTaxRegistrationProps =
  StripeTaxRegistrationPropsSchemaInputResourceInputProperties;

export const StripeTaxRegistrationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "tax-registration",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/TaxRegistrationId"],
  });
export const StripeTaxRegistrationPropsSchema = annotateResourceSchema(
  StripeTaxRegistrationPropsSchemaInputResourceInputProperties,
  StripeTaxRegistrationResourceSchema,
);
