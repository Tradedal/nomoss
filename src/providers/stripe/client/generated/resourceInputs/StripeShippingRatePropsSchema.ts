import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeShippingRatePropsSchemaInputResourceInputProperties } from "./StripeShippingRatePropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeShippingRateProps =
  StripeShippingRatePropsSchemaInputResourceInputProperties;

export const StripeShippingRateResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "shipping-rate",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/ShippingRateId"],
  });
export const StripeShippingRatePropsSchema = annotateResourceSchema(
  StripeShippingRatePropsSchemaInputResourceInputProperties,
  StripeShippingRateResourceSchema,
);
