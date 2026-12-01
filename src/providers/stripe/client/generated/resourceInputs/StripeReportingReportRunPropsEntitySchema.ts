import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeReportingReportRunResourceSchema } from "./StripeReportingReportRunPropsSchema.js";
import { StripeReportingReportRunPropsSchemaInputResourceInputProperties } from "./StripeReportingReportRunPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeReportingReportRunPropsEntity =
  StripeReportingReportRunPropsSchemaInputResourceInputProperties;

export const StripeReportingReportRunPropsEntitySchema = annotateResourceSchema(
  StripeReportingReportRunPropsSchemaInputResourceInputProperties,
  StripeReportingReportRunResourceSchema,
);
