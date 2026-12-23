import { annotateResourceSchema } from "nomoss/core/resource/model";
import { StripeTerminalDeviceAssetResourceSchema } from "./StripeTerminalDeviceAssetPropsSchema.js";
import { StripeTerminalDeviceAssetPropsSchemaInputResourceInputProperties } from "./StripeTerminalDeviceAssetPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTerminalDeviceAssetPropsEntity =
  StripeTerminalDeviceAssetPropsSchemaInputResourceInputProperties;

export const StripeTerminalDeviceAssetPropsEntitySchema =
  annotateResourceSchema(
    StripeTerminalDeviceAssetPropsSchemaInputResourceInputProperties,
    StripeTerminalDeviceAssetResourceSchema,
  );
