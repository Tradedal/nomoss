import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeRadarValueListItemResourceSchema } from "./StripeRadarValueListItemPropsSchema.js";
import { StripeRadarValueListItemPropsSchemaInputResourceInputProperties } from "./StripeRadarValueListItemPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeRadarValueListItemPropsEntity =
  StripeRadarValueListItemPropsSchemaInputResourceInputProperties;

export const StripeRadarValueListItemPropsEntitySchema = annotateResourceSchema(
  StripeRadarValueListItemPropsSchemaInputResourceInputProperties,
  StripeRadarValueListItemResourceSchema,
);
