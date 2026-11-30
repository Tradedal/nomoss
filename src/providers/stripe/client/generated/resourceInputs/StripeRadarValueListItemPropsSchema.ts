import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import { StripeRadarValueListItemPropsSchemaInputResourceInputProperties } from "./StripeRadarValueListItemPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeRadarValueListItemProps =
  StripeRadarValueListItemPropsSchemaInputResourceInputProperties;

export const StripeRadarValueListItemResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "radar-value-list-item",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/RadarValueListItemId"],
  });
export const StripeRadarValueListItemPropsSchema = annotateResourceSchema(
  StripeRadarValueListItemPropsSchemaInputResourceInputProperties,
  StripeRadarValueListItemResourceSchema,
);
