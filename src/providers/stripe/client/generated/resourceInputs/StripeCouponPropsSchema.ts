import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core/resource/model";
import { StripeCouponPropsSchemaInputResourceInputProperties } from "./StripeCouponPropsValidators.js";

// This schema module comes from the selected resource contracts. Do not edit.
export type StripeCouponProps =
  StripeCouponPropsSchemaInputResourceInputProperties;

export const StripeCouponResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "stripe",
  service: "billing",
  resource: "coupon",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/CouponId"],
});
export const StripeCouponPropsSchema = annotateResourceSchema(
  StripeCouponPropsSchemaInputResourceInputProperties,
  StripeCouponResourceSchema,
);
