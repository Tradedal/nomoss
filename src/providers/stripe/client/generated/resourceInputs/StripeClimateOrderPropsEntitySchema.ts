import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeClimateOrderResourceSchema } from "./StripeClimateOrderPropsSchema.js";
import { StripeClimateOrderPropsSchemaInputResourceInputProperties } from "./StripeClimateOrderPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeClimateOrderPropsEntity =
  StripeClimateOrderPropsSchemaInputResourceInputProperties;

export const StripeClimateOrderPropsEntitySchema = annotateResourceSchema(
  StripeClimateOrderPropsSchemaInputResourceInputProperties,
  StripeClimateOrderResourceSchema,
);
