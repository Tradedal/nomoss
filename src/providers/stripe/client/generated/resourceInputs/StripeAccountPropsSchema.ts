import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeAccountPropsSchemaInputResourceInputProperties } from "./StripeAccountPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeAccountProps =
  StripeAccountPropsSchemaInputResourceInputProperties;

export const StripeAccountResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "stripe",
  service: "core",
  resource: "account",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/AccountId"],
});
export const StripeAccountPropsSchema = annotateResourceSchema(
  StripeAccountPropsSchemaInputResourceInputProperties,
  StripeAccountResourceSchema,
);
