import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeTestHelpersTestClockResourceSchema } from "./StripeTestHelpersTestClockPropsSchema.js";
import { StripeTestHelpersTestClockPropsSchemaInputResourceInputProperties } from "./StripeTestHelpersTestClockPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTestHelpersTestClockPropsEntity =
  StripeTestHelpersTestClockPropsSchemaInputResourceInputProperties;

export const StripeTestHelpersTestClockPropsEntitySchema =
  annotateResourceSchema(
    StripeTestHelpersTestClockPropsSchemaInputResourceInputProperties,
    StripeTestHelpersTestClockResourceSchema,
  );
