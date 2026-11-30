import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeEntitlementsFeatureResourceSchema } from "./StripeEntitlementsFeaturePropsSchema.js";
import { StripeEntitlementsFeaturePropsSchemaInputResourceInputProperties } from "./StripeEntitlementsFeaturePropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeEntitlementsFeaturePropsEntity =
  StripeEntitlementsFeaturePropsSchemaInputResourceInputProperties;

export const StripeEntitlementsFeaturePropsEntitySchema =
  annotateResourceSchema(
    StripeEntitlementsFeaturePropsSchemaInputResourceInputProperties,
    StripeEntitlementsFeatureResourceSchema,
  );
