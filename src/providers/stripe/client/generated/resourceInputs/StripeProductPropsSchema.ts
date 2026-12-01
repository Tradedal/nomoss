import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeProductPropsSchemaInputResourceInputProperties } from "./StripeProductPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeProductProps =
  StripeProductPropsSchemaInputResourceInputProperties;

export const StripeProductResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "stripe",
  service: "billing",
  resource: "product",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/ProductId"],
});
export const StripeProductPropsSchema = annotateResourceSchema(
  StripeProductPropsSchemaInputResourceInputProperties,
  StripeProductResourceSchema,
);
