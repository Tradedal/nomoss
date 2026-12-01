import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeEventDestinationResourceSchema } from "./StripeEventDestinationPropsSchema.js";
import { StripeEventDestinationPropsSchemaInputResourceInputProperties } from "./StripeEventDestinationPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeEventDestinationPropsEntity =
  StripeEventDestinationPropsSchemaInputResourceInputProperties;

export const StripeEventDestinationPropsEntitySchema = annotateResourceSchema(
  StripeEventDestinationPropsSchemaInputResourceInputProperties,
  StripeEventDestinationResourceSchema,
);
