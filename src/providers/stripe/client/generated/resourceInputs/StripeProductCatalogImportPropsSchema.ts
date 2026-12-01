import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeProductCatalogImportPropsSchemaInputResourceInputProperties } from "./StripeProductCatalogImportPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeProductCatalogImportProps =
  StripeProductCatalogImportPropsSchemaInputResourceInputProperties;

export const StripeProductCatalogImportResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "commerce",
    resource: "product-catalog-import",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/ProductCatalogImportId"],
  });
export const StripeProductCatalogImportPropsSchema = annotateResourceSchema(
  StripeProductCatalogImportPropsSchemaInputResourceInputProperties,
  StripeProductCatalogImportResourceSchema,
);
