import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeTokenPropsSchemaInputResourceInputProperties } from "./StripeTokenPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTokenProps =
  StripeTokenPropsSchemaInputResourceInputProperties;

export const StripeTokenResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "stripe",
  service: "billing",
  resource: "token",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/TokenId"],
});
export const StripeTokenPropsSchema = annotateResourceSchema(
  StripeTokenPropsSchemaInputResourceInputProperties,
  StripeTokenResourceSchema,
);
