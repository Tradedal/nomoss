import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core/resource/model";
import { StripeForwardingRequestPropsSchemaInputResourceInputProperties } from "./StripeForwardingRequestPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeForwardingRequestProps =
  StripeForwardingRequestPropsSchemaInputResourceInputProperties;

export const StripeForwardingRequestResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "forwarding-request",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/ForwardingRequestId"],
  });
export const StripeForwardingRequestPropsSchema = annotateResourceSchema(
  StripeForwardingRequestPropsSchemaInputResourceInputProperties,
  StripeForwardingRequestResourceSchema,
);
