import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeInboundTransferResourceSchema } from "./StripeInboundTransferPropsSchema.js";
import { StripeInboundTransferPropsSchemaInputResourceInputProperties } from "./StripeInboundTransferPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeInboundTransferPropsEntity =
  StripeInboundTransferPropsSchemaInputResourceInputProperties;

export const StripeInboundTransferPropsEntitySchema = annotateResourceSchema(
  StripeInboundTransferPropsSchemaInputResourceInputProperties,
  StripeInboundTransferResourceSchema,
);
