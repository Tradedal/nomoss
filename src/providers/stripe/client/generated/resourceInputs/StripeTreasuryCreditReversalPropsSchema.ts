import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeTreasuryCreditReversalPropsSchemaInputResourceInputProperties } from "./StripeTreasuryCreditReversalPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTreasuryCreditReversalProps =
  StripeTreasuryCreditReversalPropsSchemaInputResourceInputProperties;

export const StripeTreasuryCreditReversalResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "treasury-credit-reversal",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/TreasuryCreditReversalId"],
  });
export const StripeTreasuryCreditReversalPropsSchema = annotateResourceSchema(
  StripeTreasuryCreditReversalPropsSchemaInputResourceInputProperties,
  StripeTreasuryCreditReversalResourceSchema,
);
