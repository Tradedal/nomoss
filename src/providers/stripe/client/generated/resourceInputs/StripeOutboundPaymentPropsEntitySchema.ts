import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeOutboundPaymentResourceSchema } from "./StripeOutboundPaymentPropsSchema.js";
import { StripeOutboundPaymentPropsSchemaInputResourceInputProperties } from "./StripeOutboundPaymentPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeOutboundPaymentPropsEntity =
  StripeOutboundPaymentPropsSchemaInputResourceInputProperties;

export const StripeOutboundPaymentPropsEntitySchema = annotateResourceSchema(
  StripeOutboundPaymentPropsSchemaInputResourceInputProperties,
  StripeOutboundPaymentResourceSchema,
);
