import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeTreasuryOutboundTransferPropsSchemaInputResourceInputProperties } from "./StripeTreasuryOutboundTransferPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTreasuryOutboundTransferProps =
  StripeTreasuryOutboundTransferPropsSchemaInputResourceInputProperties;

export const StripeTreasuryOutboundTransferResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "treasury-outbound-transfer",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/TreasuryOutboundTransferId"],
  });
export const StripeTreasuryOutboundTransferPropsSchema = annotateResourceSchema(
  StripeTreasuryOutboundTransferPropsSchemaInputResourceInputProperties,
  StripeTreasuryOutboundTransferResourceSchema,
);
