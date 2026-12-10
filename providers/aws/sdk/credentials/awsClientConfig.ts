import * as Layer from "effect/Layer";
import { awsClientConfigLayerFromProvider as configWithProvider } from "../client-core/awsClientConfig.js";
import { awsRequestProfilesLayer } from "./awsSharedProfilesLayer.js";

export * from "../client-core/awsClientConfig.js";

/**
 * Use the awsClientConfigLayerFromProvider Layer on Node when signing as a
 * role obtained separately from the shared profile. Supply the credential
 * provider for that role. The profile can still supply the request region.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (provide)
 */
export const awsClientConfigLayerFromProvider = /* @__PURE__ */ Layer.provide(
  configWithProvider,
  awsRequestProfilesLayer,
);
