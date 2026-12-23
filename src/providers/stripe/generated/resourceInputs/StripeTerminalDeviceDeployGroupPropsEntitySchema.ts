import { annotateResourceSchema } from "nomoss/core/resource/model";
import { StripeTerminalDeviceDeployGroupResourceSchema } from "./StripeTerminalDeviceDeployGroupPropsSchema.js";
import { StripeTerminalDeviceDeployGroupPropsSchemaInputResourceInputProperties } from "./StripeTerminalDeviceDeployGroupPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTerminalDeviceDeployGroupPropsEntity =
  StripeTerminalDeviceDeployGroupPropsSchemaInputResourceInputProperties;

export const StripeTerminalDeviceDeployGroupPropsEntitySchema =
  annotateResourceSchema(
    StripeTerminalDeviceDeployGroupPropsSchemaInputResourceInputProperties,
    StripeTerminalDeviceDeployGroupResourceSchema,
  );
