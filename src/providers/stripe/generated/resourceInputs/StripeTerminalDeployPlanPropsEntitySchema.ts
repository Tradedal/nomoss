import { annotateResourceSchema } from "nomoss/core/resource/model";
import { StripeTerminalDeployPlanResourceSchema } from "./StripeTerminalDeployPlanPropsSchema.js";
import { StripeTerminalDeployPlanPropsSchemaInputResourceInputProperties } from "./StripeTerminalDeployPlanPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTerminalDeployPlanPropsEntity =
  StripeTerminalDeployPlanPropsSchemaInputResourceInputProperties;

export const StripeTerminalDeployPlanPropsEntitySchema = annotateResourceSchema(
  StripeTerminalDeployPlanPropsSchemaInputResourceInputProperties,
  StripeTerminalDeployPlanResourceSchema,
);
