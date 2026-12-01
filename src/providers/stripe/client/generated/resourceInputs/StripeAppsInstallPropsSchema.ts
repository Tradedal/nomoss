import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeAppsInstallPropsSchemaInputResourceInputProperties } from "./StripeAppsInstallPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeAppsInstallProps =
  StripeAppsInstallPropsSchemaInputResourceInputProperties;

export const StripeAppsInstallResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "apps-install",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/AppsInstallId"],
  });
export const StripeAppsInstallPropsSchema = annotateResourceSchema(
  StripeAppsInstallPropsSchemaInputResourceInputProperties,
  StripeAppsInstallResourceSchema,
);
