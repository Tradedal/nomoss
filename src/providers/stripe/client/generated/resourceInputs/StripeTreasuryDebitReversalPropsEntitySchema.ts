import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeTreasuryDebitReversalResourceSchema } from "./StripeTreasuryDebitReversalPropsSchema.js";
import { StripeTreasuryDebitReversalPropsSchemaInputResourceInputProperties } from "./StripeTreasuryDebitReversalPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTreasuryDebitReversalPropsEntity =
  StripeTreasuryDebitReversalPropsSchemaInputResourceInputProperties;

export const StripeTreasuryDebitReversalPropsEntitySchema =
  annotateResourceSchema(
    StripeTreasuryDebitReversalPropsSchemaInputResourceInputProperties,
    StripeTreasuryDebitReversalResourceSchema,
  );
