import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core/resource/model";
import { StripeTerminalDeviceDeployGroupPropsSchemaInputResourceInputProperties } from "./StripeTerminalDeviceDeployGroupPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTerminalDeviceDeployGroupProps =
  StripeTerminalDeviceDeployGroupPropsSchemaInputResourceInputProperties;

export const StripeTerminalDeviceDeployGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "terminal-device-deploy-group",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/TerminalDeviceDeployGroupId"],
  });
export const StripeTerminalDeviceDeployGroupPropsSchema =
  annotateResourceSchema(
    StripeTerminalDeviceDeployGroupPropsSchemaInputResourceInputProperties,
    StripeTerminalDeviceDeployGroupResourceSchema,
  );
