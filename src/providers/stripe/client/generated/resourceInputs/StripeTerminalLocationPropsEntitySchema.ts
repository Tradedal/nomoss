import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeTerminalLocationResourceSchema } from "./StripeTerminalLocationPropsSchema.js";
import { StripeTerminalLocationPropsSchemaInputResourceInputProperties } from "./StripeTerminalLocationPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTerminalLocationPropsEntity =
  StripeTerminalLocationPropsSchemaInputResourceInputProperties;

export const StripeTerminalLocationPropsEntitySchema = annotateResourceSchema(
  StripeTerminalLocationPropsSchemaInputResourceInputProperties,
  StripeTerminalLocationResourceSchema,
);
