import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeInboundTransferPropsSchemaInputResourceInputProperties } from "./StripeInboundTransferPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeInboundTransferProps =
  StripeInboundTransferPropsSchemaInputResourceInputProperties;

export const StripeInboundTransferResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "money_management",
    resource: "inbound-transfer",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/InboundTransferId"],
  });
export const StripeInboundTransferPropsSchema = annotateResourceSchema(
  StripeInboundTransferPropsSchemaInputResourceInputProperties,
  StripeInboundTransferResourceSchema,
);
