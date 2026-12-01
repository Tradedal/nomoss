import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeRadarValueListPropsSchemaInputResourceInputProperties } from "./StripeRadarValueListPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeRadarValueListProps =
  StripeRadarValueListPropsSchemaInputResourceInputProperties;

export const StripeRadarValueListResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "radar-value-list",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/RadarValueListId"],
  });
export const StripeRadarValueListPropsSchema = annotateResourceSchema(
  StripeRadarValueListPropsSchemaInputResourceInputProperties,
  StripeRadarValueListResourceSchema,
);
