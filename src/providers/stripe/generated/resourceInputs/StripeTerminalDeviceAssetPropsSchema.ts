import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core/resource/model";
import { StripeTerminalDeviceAssetPropsSchemaInputResourceInputProperties } from "./StripeTerminalDeviceAssetPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTerminalDeviceAssetProps =
  StripeTerminalDeviceAssetPropsSchemaInputResourceInputProperties;

export const StripeTerminalDeviceAssetResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "terminal-device-asset",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/TerminalDeviceAssetId"],
  });
export const StripeTerminalDeviceAssetPropsSchema = annotateResourceSchema(
  StripeTerminalDeviceAssetPropsSchemaInputResourceInputProperties,
  StripeTerminalDeviceAssetResourceSchema,
);
