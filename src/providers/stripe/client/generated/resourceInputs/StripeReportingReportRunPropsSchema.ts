import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeReportingReportRunPropsSchemaInputResourceInputProperties } from "./StripeReportingReportRunPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeReportingReportRunProps =
  StripeReportingReportRunPropsSchemaInputResourceInputProperties;

export const StripeReportingReportRunResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "reporting-report-run",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/ReportingReportRunId"],
  });
export const StripeReportingReportRunPropsSchema = annotateResourceSchema(
  StripeReportingReportRunPropsSchemaInputResourceInputProperties,
  StripeReportingReportRunResourceSchema,
);
