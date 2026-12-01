import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeWebhookEndpointRequestPropsSchemaInputResourceInputProperties } from "./StripeWebhookEndpointRequestPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeWebhookEndpointRequestProps =
  StripeWebhookEndpointRequestPropsSchemaInputResourceInputProperties;

export const StripeWebhookEndpointResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "webhook-endpoint",
    operation: "create",
    stateSecretOutputKeys: ["WebhookSigningSecret"],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["rotationKey"]],
    },
    primaryIdentifier: ["/properties/WebhookEndpointId"],
  });
export const StripeWebhookEndpointRequestPropsSchema = annotateResourceSchema(
  StripeWebhookEndpointRequestPropsSchemaInputResourceInputProperties,
  StripeWebhookEndpointResourceSchema,
);
