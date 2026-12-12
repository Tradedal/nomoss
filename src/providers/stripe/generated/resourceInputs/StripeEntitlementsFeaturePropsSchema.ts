import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core/resource/model";
import { StripeEntitlementsFeaturePropsSchemaInputResourceInputProperties } from "./StripeEntitlementsFeaturePropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeEntitlementsFeatureProps =
  StripeEntitlementsFeaturePropsSchemaInputResourceInputProperties;

export const StripeEntitlementsFeatureResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "entitlements-feature",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/EntitlementsFeatureId"],
  });
export const StripeEntitlementsFeaturePropsSchema = annotateResourceSchema(
  StripeEntitlementsFeaturePropsSchemaInputResourceInputProperties,
  StripeEntitlementsFeatureResourceSchema,
);
