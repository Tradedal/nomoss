import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeForwardingRequestResourceSchema } from "./StripeForwardingRequestPropsSchema.js";
import { StripeForwardingRequestPropsSchemaInputResourceInputProperties } from "./StripeForwardingRequestPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeForwardingRequestPropsEntity =
  StripeForwardingRequestPropsSchemaInputResourceInputProperties;

export const StripeForwardingRequestPropsEntitySchema = annotateResourceSchema(
  StripeForwardingRequestPropsSchemaInputResourceInputProperties,
  StripeForwardingRequestResourceSchema,
);
