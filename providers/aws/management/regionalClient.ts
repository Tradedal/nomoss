import { makeAwsClientLayer } from "@nomoss/aws-sdk-core";
import { AwsClientConfig } from "@nomoss/aws-sdk-core/config";
import type { AwsRegionName } from "@nomoss/aws-sdk-core/model";
import { Duration, Effect, Layer, LayerMap } from "effect";

/**
 * Some AWS operations address a resource in a different region from the
 * stack. A client using this Layer signs requests for the given region with
 * the same renewable credentials as the stack's regular client.
 *
 * @see ../sdk/client-core/awsClientLayer.ts (makeAwsClientLayer)
 * @see ../../../refs/effect/packages/effect/src/Layer.ts (provide)
 */
export const makeAwsRegionalClientLayer = (region: AwsRegionName) =>
  makeAwsClientLayer().pipe(
    Layer.provide(
      Layer.effect(
        AwsClientConfig,
        Effect.map(AwsClientConfig, (configured) => ({
          resolveCredentials: configured.resolveCredentials,
          resolveConfiguration: () =>
            configured
              .resolveConfiguration()
              .pipe(
                Effect.map((settings) => ({ ...settings, Region: region })),
              ),
        })),
      ),
    ),
  );

/**
 * A policy can borrow a client for a region for the duration of a request.
 * Calls to the same region share signing and transport services for the
 * lifetime of the policy.
 *
 * @see ../../../refs/effect/packages/effect/src/LayerMap.ts (make and contextEffect)
 */
export const makeAwsRegionalClients = LayerMap.make(
  makeAwsRegionalClientLayer,
  { idleTimeToLive: Duration.infinity },
);
