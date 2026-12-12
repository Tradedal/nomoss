import { annotateResourceSchema } from "nomoss/core/resource/model";
import { StripeCouponResourceSchema } from "./StripeCouponPropsSchema.js";
import { StripeCouponPropsSchemaInputResourceInputProperties } from "./StripeCouponPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeCouponPropsEntity =
  StripeCouponPropsSchemaInputResourceInputProperties;

export const StripeCouponPropsEntitySchema = annotateResourceSchema(
  StripeCouponPropsSchemaInputResourceInputProperties,
  StripeCouponResourceSchema,
);
