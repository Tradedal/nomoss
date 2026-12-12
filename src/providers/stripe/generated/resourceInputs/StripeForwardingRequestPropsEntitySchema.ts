import { annotateResourceSchema } from "nomoss/core/resource/model";
import { StripeForwardingRequestResourceSchema } from "./StripeForwardingRequestPropsSchema.js";
import { StripeForwardingRequestPropsSchemaInputResourceInputProperties } from "./StripeForwardingRequestPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeForwardingRequestPropsEntity =
  StripeForwardingRequestPropsSchemaInputResourceInputProperties;

export const StripeForwardingRequestPropsEntitySchema = annotateResourceSchema(
  StripeForwardingRequestPropsSchemaInputResourceInputProperties,
  StripeForwardingRequestResourceSchema,
);
