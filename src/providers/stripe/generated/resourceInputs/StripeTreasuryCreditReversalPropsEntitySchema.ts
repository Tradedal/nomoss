import { annotateResourceSchema } from "nomoss/core/resource/model";
import { StripeTreasuryCreditReversalResourceSchema } from "./StripeTreasuryCreditReversalPropsSchema.js";
import { StripeTreasuryCreditReversalPropsSchemaInputResourceInputProperties } from "./StripeTreasuryCreditReversalPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTreasuryCreditReversalPropsEntity =
  StripeTreasuryCreditReversalPropsSchemaInputResourceInputProperties;

export const StripeTreasuryCreditReversalPropsEntitySchema =
  annotateResourceSchema(
    StripeTreasuryCreditReversalPropsSchemaInputResourceInputProperties,
    StripeTreasuryCreditReversalResourceSchema,
  );
