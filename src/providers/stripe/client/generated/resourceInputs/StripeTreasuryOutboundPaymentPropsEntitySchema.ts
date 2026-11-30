import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeTreasuryOutboundPaymentResourceSchema } from "./StripeTreasuryOutboundPaymentPropsSchema.js";
import { StripeTreasuryOutboundPaymentPropsSchemaInputResourceInputProperties } from "./StripeTreasuryOutboundPaymentPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTreasuryOutboundPaymentPropsEntity =
  StripeTreasuryOutboundPaymentPropsSchemaInputResourceInputProperties;

export const StripeTreasuryOutboundPaymentPropsEntitySchema =
  annotateResourceSchema(
    StripeTreasuryOutboundPaymentPropsSchemaInputResourceInputProperties,
    StripeTreasuryOutboundPaymentResourceSchema,
  );
