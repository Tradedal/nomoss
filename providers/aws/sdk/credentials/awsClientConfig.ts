import { Layer } from "effect";
import { awsClientConfigLayerFromProvider as awsClientConfigLayer } from "../client-core/awsClientConfig.js";
import { awsSharedProfilesLayer } from "./awsSharedProfilesLayer.js";

export * from "../client-core/awsClientConfig.js";

/**
 * Use the awsClientConfigLayerFromProvider Layer on Node when signing as a
 * role obtained separately from the shared profile. Supply the credential
 * provider for that role. The profile can still supply the request region.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (provide)
 */
export const awsClientConfigLayerFromProvider = awsClientConfigLayer.pipe(
  Layer.provide(awsSharedProfilesLayer),
);
