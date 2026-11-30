import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeClimateOrderPropsSchemaInputResourceInputProperties } from "./StripeClimateOrderPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeClimateOrderProps =
  StripeClimateOrderPropsSchemaInputResourceInputProperties;

export const StripeClimateOrderResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "climate-order",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/ClimateOrderId"],
  });
export const StripeClimateOrderPropsSchema = annotateResourceSchema(
  StripeClimateOrderPropsSchemaInputResourceInputProperties,
  StripeClimateOrderResourceSchema,
);
