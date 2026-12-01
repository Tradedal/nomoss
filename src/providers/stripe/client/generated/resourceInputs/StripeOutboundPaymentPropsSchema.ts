import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeOutboundPaymentPropsSchemaInputResourceInputProperties } from "./StripeOutboundPaymentPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeOutboundPaymentProps =
  StripeOutboundPaymentPropsSchemaInputResourceInputProperties;

export const StripeOutboundPaymentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "money_management",
    resource: "outbound-payment",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/OutboundPaymentId"],
  });
export const StripeOutboundPaymentPropsSchema = annotateResourceSchema(
  StripeOutboundPaymentPropsSchemaInputResourceInputProperties,
  StripeOutboundPaymentResourceSchema,
);
