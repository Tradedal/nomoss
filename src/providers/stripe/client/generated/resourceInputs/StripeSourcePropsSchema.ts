import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core/resource/model";
import { StripeSourcePropsSchemaInputResourceInputProperties } from "./StripeSourcePropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeSourceProps =
  StripeSourcePropsSchemaInputResourceInputProperties;

export const StripeSourceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "stripe",
  service: "billing",
  resource: "source",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/SourceId"],
});
export const StripeSourcePropsSchema = annotateResourceSchema(
  StripeSourcePropsSchemaInputResourceInputProperties,
  StripeSourceResourceSchema,
);
