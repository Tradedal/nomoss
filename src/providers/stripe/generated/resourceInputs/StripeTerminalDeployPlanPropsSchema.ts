import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core/resource/model";
import { StripeTerminalDeployPlanPropsSchemaInputResourceInputProperties } from "./StripeTerminalDeployPlanPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTerminalDeployPlanProps =
  StripeTerminalDeployPlanPropsSchemaInputResourceInputProperties;

export const StripeTerminalDeployPlanResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "terminal-deploy-plan",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/TerminalDeployPlanId"],
  });
export const StripeTerminalDeployPlanPropsSchema = annotateResourceSchema(
  StripeTerminalDeployPlanPropsSchemaInputResourceInputProperties,
  StripeTerminalDeployPlanResourceSchema,
);
