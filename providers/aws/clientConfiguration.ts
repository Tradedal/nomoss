import { awsClientConfigLayer } from "@nomoss/aws-credentials";
import { awsNodeHttpClientLayer } from "@nomoss/aws-http-node";
import { Layer } from "effect";

/**
 * Stack operations need the same native HTTP service for resource requests
 * and any credential exchange that signs those requests.
 *
 * @see ../../refs/effect/packages/effect/src/Layer.ts (provideMerge)
 */
export const awsClientConfigurationLayerLive = awsClientConfigLayer.pipe(
  Layer.provideMerge(awsNodeHttpClientLayer),
);
