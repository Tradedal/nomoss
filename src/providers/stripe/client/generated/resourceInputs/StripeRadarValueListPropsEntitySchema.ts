import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeRadarValueListResourceSchema } from "./StripeRadarValueListPropsSchema.js";
import { StripeRadarValueListPropsSchemaInputResourceInputProperties } from "./StripeRadarValueListPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeRadarValueListPropsEntity =
  StripeRadarValueListPropsSchemaInputResourceInputProperties;

export const StripeRadarValueListPropsEntitySchema = annotateResourceSchema(
  StripeRadarValueListPropsSchemaInputResourceInputProperties,
  StripeRadarValueListResourceSchema,
);
