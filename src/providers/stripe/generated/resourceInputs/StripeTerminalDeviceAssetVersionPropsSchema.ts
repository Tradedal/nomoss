import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core/resource/model";
import { StripeTerminalDeviceAssetVersionPropsSchemaInputResourceInputProperties } from "./StripeTerminalDeviceAssetVersionPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTerminalDeviceAssetVersionProps =
  StripeTerminalDeviceAssetVersionPropsSchemaInputResourceInputProperties;

export const StripeTerminalDeviceAssetVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "terminal-device-asset-version",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/TerminalDeviceAssetVersionId"],
  });
export const StripeTerminalDeviceAssetVersionPropsSchema =
  annotateResourceSchema(
    StripeTerminalDeviceAssetVersionPropsSchemaInputResourceInputProperties,
    StripeTerminalDeviceAssetVersionResourceSchema,
  );
