import { annotateResourceSchema } from "nomoss/core/resource/model";
import { StripeAccountEvaluationResourceSchema } from "./StripeAccountEvaluationPropsSchema.js";
import { StripeAccountEvaluationPropsSchemaInputResourceInputProperties } from "./StripeAccountEvaluationPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeAccountEvaluationPropsEntity =
  StripeAccountEvaluationPropsSchemaInputResourceInputProperties;

export const StripeAccountEvaluationPropsEntitySchema = annotateResourceSchema(
  StripeAccountEvaluationPropsSchemaInputResourceInputProperties,
  StripeAccountEvaluationResourceSchema,
);
