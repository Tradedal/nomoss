import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeTreasuryOutboundPaymentPropsSchemaInputResourceInputProperties } from "./StripeTreasuryOutboundPaymentPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTreasuryOutboundPaymentProps =
  StripeTreasuryOutboundPaymentPropsSchemaInputResourceInputProperties;

export const StripeTreasuryOutboundPaymentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "treasury-outbound-payment",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/TreasuryOutboundPaymentId"],
  });
export const StripeTreasuryOutboundPaymentPropsSchema = annotateResourceSchema(
  StripeTreasuryOutboundPaymentPropsSchemaInputResourceInputProperties,
  StripeTreasuryOutboundPaymentResourceSchema,
);
