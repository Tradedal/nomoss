import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeTreasuryDebitReversalPropsSchemaInputResourceInputProperties } from "./StripeTreasuryDebitReversalPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTreasuryDebitReversalProps =
  StripeTreasuryDebitReversalPropsSchemaInputResourceInputProperties;

export const StripeTreasuryDebitReversalResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "treasury-debit-reversal",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/TreasuryDebitReversalId"],
  });
export const StripeTreasuryDebitReversalPropsSchema = annotateResourceSchema(
  StripeTreasuryDebitReversalPropsSchemaInputResourceInputProperties,
  StripeTreasuryDebitReversalResourceSchema,
);
