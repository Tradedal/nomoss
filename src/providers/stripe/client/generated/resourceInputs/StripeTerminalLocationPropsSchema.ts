import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeTerminalLocationPropsSchemaInputResourceInputProperties } from "./StripeTerminalLocationPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTerminalLocationProps =
  StripeTerminalLocationPropsSchemaInputResourceInputProperties;

export const StripeTerminalLocationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "terminal-location",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/TerminalLocationId"],
  });
export const StripeTerminalLocationPropsSchema = annotateResourceSchema(
  StripeTerminalLocationPropsSchemaInputResourceInputProperties,
  StripeTerminalLocationResourceSchema,
);
