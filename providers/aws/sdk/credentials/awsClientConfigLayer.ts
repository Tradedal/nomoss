import { provide } from "effect/Layer";
import { awsClientConfigLayerFromProvider } from "./awsClientConfig.js";
import { awsDefaultCredentialsLayer } from "./awsDefaultCredentials.js";

/**
 * Provide the HTTP client that should serve credential exchanges and metadata
 * requests. Building this Layer makes the configured region and signing
 * session available without opening a Node HTTP agent.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (provide)
 */
export const awsClientConfigLayer = /* @__PURE__ */ provide(
  awsClientConfigLayerFromProvider,
  awsDefaultCredentialsLayer,
);
