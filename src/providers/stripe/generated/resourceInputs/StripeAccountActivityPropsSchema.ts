import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core/resource/model";
import { StripeAccountActivityPropsSchemaInputResourceInputProperties } from "./StripeAccountActivityPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeAccountActivityProps =
  StripeAccountActivityPropsSchemaInputResourceInputProperties;

export const StripeAccountActivityResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "signals",
    resource: "account-activity",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/AccountActivityId"],
  });
export const StripeAccountActivityPropsSchema = annotateResourceSchema(
  StripeAccountActivityPropsSchemaInputResourceInputProperties,
  StripeAccountActivityResourceSchema,
);
