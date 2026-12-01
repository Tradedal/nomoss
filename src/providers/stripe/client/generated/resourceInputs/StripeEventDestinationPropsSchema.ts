import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeEventDestinationPropsSchemaInputResourceInputProperties } from "./StripeEventDestinationPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeEventDestinationProps =
  StripeEventDestinationPropsSchemaInputResourceInputProperties;

export const StripeEventDestinationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "core",
    resource: "event-destination",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/EventDestinationId"],
  });
export const StripeEventDestinationPropsSchema = annotateResourceSchema(
  StripeEventDestinationPropsSchemaInputResourceInputProperties,
  StripeEventDestinationResourceSchema,
);
