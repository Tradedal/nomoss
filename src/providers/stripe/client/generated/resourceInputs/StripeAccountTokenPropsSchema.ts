import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeAccountTokenPropsSchemaInputResourceInputProperties } from "./StripeAccountTokenPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeAccountTokenProps =
  StripeAccountTokenPropsSchemaInputResourceInputProperties;

export const StripeAccountTokenResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "core",
    resource: "account-token",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/AccountTokenId"],
  });
export const StripeAccountTokenPropsSchema = annotateResourceSchema(
  StripeAccountTokenPropsSchemaInputResourceInputProperties,
  StripeAccountTokenResourceSchema,
);
