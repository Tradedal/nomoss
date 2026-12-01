import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeProductCatalogImportResourceSchema } from "./StripeProductCatalogImportPropsSchema.js";
import { StripeProductCatalogImportPropsSchemaInputResourceInputProperties } from "./StripeProductCatalogImportPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeProductCatalogImportPropsEntity =
  StripeProductCatalogImportPropsSchemaInputResourceInputProperties;

export const StripeProductCatalogImportPropsEntitySchema =
  annotateResourceSchema(
    StripeProductCatalogImportPropsSchemaInputResourceInputProperties,
    StripeProductCatalogImportResourceSchema,
  );
