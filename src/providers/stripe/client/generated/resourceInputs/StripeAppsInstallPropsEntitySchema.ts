import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeAppsInstallResourceSchema } from "./StripeAppsInstallPropsSchema.js";
import { StripeAppsInstallPropsSchemaInputResourceInputProperties } from "./StripeAppsInstallPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeAppsInstallPropsEntity =
  StripeAppsInstallPropsSchemaInputResourceInputProperties;

export const StripeAppsInstallPropsEntitySchema = annotateResourceSchema(
  StripeAppsInstallPropsSchemaInputResourceInputProperties,
  StripeAppsInstallResourceSchema,
);
