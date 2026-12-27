import { DeregisterScalableTargetRequest } from "@nomoss/aws-sdk/application-auto-scaling/schemas";
import { Schema, SchemaTransformation } from "effect";

/**
 * The targetId codec carries all three parts of a CloudFormation target
 * reference into a policy. A table can have a separate target for reads
 * and writes, so the resource ID alone cannot identify the registration.
 *
 * @see ../../../../refs/aws-cdk/packages/aws-cdk-lib/aws-applicationautoscaling/lib/scalable-target.ts (scalableTargetId)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (TemplateLiteralParser and decodeTo)
 */
export const targetId = Schema.TemplateLiteralParser([
  Schema.String,
  "|",
  DeregisterScalableTargetRequest.fields.ScalableDimension,
  "|",
  DeregisterScalableTargetRequest.fields.ServiceNamespace,
]).pipe(
  Schema.decodeTo(
    DeregisterScalableTargetRequest,
    SchemaTransformation.transform({
      decode: ([ResourceId, , ScalableDimension, , ServiceNamespace]) => ({
        ResourceId,
        ScalableDimension,
        ServiceNamespace,
      }),
      encode: ({ ResourceId, ScalableDimension, ServiceNamespace }) => [
        ResourceId,
        "|",
        ScalableDimension,
        "|",
        ServiceNamespace,
      ],
    }),
  ),
);
