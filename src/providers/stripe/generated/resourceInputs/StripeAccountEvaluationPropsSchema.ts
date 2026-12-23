import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core/resource/model";
import { StripeAccountEvaluationPropsSchemaInputResourceInputProperties } from "./StripeAccountEvaluationPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeAccountEvaluationProps =
  StripeAccountEvaluationPropsSchemaInputResourceInputProperties;

export const StripeAccountEvaluationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "signals",
    resource: "account-evaluation",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/AccountEvaluationId"],
  });
export const StripeAccountEvaluationPropsSchema = annotateResourceSchema(
  StripeAccountEvaluationPropsSchemaInputResourceInputProperties,
  StripeAccountEvaluationResourceSchema,
);
