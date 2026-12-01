import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeTreasuryInboundTransferResourceSchema } from "./StripeTreasuryInboundTransferPropsSchema.js";
import { StripeTreasuryInboundTransferPropsSchemaInputResourceInputProperties } from "./StripeTreasuryInboundTransferPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTreasuryInboundTransferPropsEntity =
  StripeTreasuryInboundTransferPropsSchemaInputResourceInputProperties;

export const StripeTreasuryInboundTransferPropsEntitySchema =
  annotateResourceSchema(
    StripeTreasuryInboundTransferPropsSchemaInputResourceInputProperties,
    StripeTreasuryInboundTransferResourceSchema,
  );
