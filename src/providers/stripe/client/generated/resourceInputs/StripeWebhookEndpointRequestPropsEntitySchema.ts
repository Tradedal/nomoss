import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeWebhookEndpointResourceSchema } from "./StripeWebhookEndpointRequestPropsSchema.js";
import { StripeWebhookEndpointRequestPropsSchemaInputResourceInputProperties } from "./StripeWebhookEndpointRequestPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeWebhookEndpointRequestPropsEntity =
  StripeWebhookEndpointRequestPropsSchemaInputResourceInputProperties;

export const StripeWebhookEndpointRequestPropsEntitySchema =
  annotateResourceSchema(
    StripeWebhookEndpointRequestPropsSchemaInputResourceInputProperties,
    StripeWebhookEndpointResourceSchema,
  );
