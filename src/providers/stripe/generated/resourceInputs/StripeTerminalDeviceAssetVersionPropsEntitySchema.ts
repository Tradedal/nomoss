import { annotateResourceSchema } from "nomoss/core/resource/model";
import { StripeTerminalDeviceAssetVersionResourceSchema } from "./StripeTerminalDeviceAssetVersionPropsSchema.js";
import { StripeTerminalDeviceAssetVersionPropsSchemaInputResourceInputProperties } from "./StripeTerminalDeviceAssetVersionPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTerminalDeviceAssetVersionPropsEntity =
  StripeTerminalDeviceAssetVersionPropsSchemaInputResourceInputProperties;

export const StripeTerminalDeviceAssetVersionPropsEntitySchema =
  annotateResourceSchema(
    StripeTerminalDeviceAssetVersionPropsSchemaInputResourceInputProperties,
    StripeTerminalDeviceAssetVersionResourceSchema,
  );
