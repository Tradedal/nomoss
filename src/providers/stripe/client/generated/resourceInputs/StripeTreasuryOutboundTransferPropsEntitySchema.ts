import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeTreasuryOutboundTransferResourceSchema } from "./StripeTreasuryOutboundTransferPropsSchema.js";
import { StripeTreasuryOutboundTransferPropsSchemaInputResourceInputProperties } from "./StripeTreasuryOutboundTransferPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTreasuryOutboundTransferPropsEntity =
  StripeTreasuryOutboundTransferPropsSchemaInputResourceInputProperties;

export const StripeTreasuryOutboundTransferPropsEntitySchema =
  annotateResourceSchema(
    StripeTreasuryOutboundTransferPropsSchemaInputResourceInputProperties,
    StripeTreasuryOutboundTransferResourceSchema,
  );
