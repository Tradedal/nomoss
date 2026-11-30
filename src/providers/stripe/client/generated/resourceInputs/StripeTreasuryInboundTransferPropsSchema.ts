import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeTreasuryInboundTransferPropsSchemaInputResourceInputProperties } from "./StripeTreasuryInboundTransferPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTreasuryInboundTransferProps =
  StripeTreasuryInboundTransferPropsSchemaInputResourceInputProperties;

export const StripeTreasuryInboundTransferResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "treasury-inbound-transfer",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/TreasuryInboundTransferId"],
  });
export const StripeTreasuryInboundTransferPropsSchema = annotateResourceSchema(
  StripeTreasuryInboundTransferPropsSchemaInputResourceInputProperties,
  StripeTreasuryInboundTransferResourceSchema,
);
