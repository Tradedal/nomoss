import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeTestHelpersTestClockPropsSchemaInputResourceInputProperties } from "./StripeTestHelpersTestClockPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeTestHelpersTestClockProps =
  StripeTestHelpersTestClockPropsSchemaInputResourceInputProperties;

export const StripeTestHelpersTestClockResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "test-helpers-test-clock",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/TestHelpersTestClockId"],
  });
export const StripeTestHelpersTestClockPropsSchema = annotateResourceSchema(
  StripeTestHelpersTestClockPropsSchemaInputResourceInputProperties,
  StripeTestHelpersTestClockResourceSchema,
);
