import { annotateResourceSchema } from "../../../../../core/resource/model.js";
import { StripeCouponResourceSchema } from "./StripeCouponPropsSchema.js";
import { StripeCouponPropsSchemaInputResourceInputProperties } from "./StripeCouponPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeCouponPropsEntity =
  StripeCouponPropsSchemaInputResourceInputProperties;

export const StripeCouponPropsEntitySchema = annotateResourceSchema(
  StripeCouponPropsSchemaInputResourceInputProperties,
  StripeCouponResourceSchema,
);
