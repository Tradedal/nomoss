import * as Layer from "effect/Layer";
import { awsClientRuntimeLayer } from "../client-core/awsClientRuntime.js";
import { awsClientConfigLayer } from "./awsClientConfigLayer.js";
import { awsNodeHttpClientLayer } from "./awsNodeHttpClientLayer.js";

export { awsClientConfigLayer } from "./awsClientConfigLayer.js";
export { awsNodeHttpClientLayer } from "./awsNodeHttpClientLayer.js";

/**
 * Use this Layer for Node applications whose AWS operations use HTTP/1.
 * Shared profiles and Identity Center sessions work with Node's native HTTP
 * transport. Use `@nomoss/aws/node-http2` for operations that require HTTP/2.
 *
 * @see ../../../../refs/effect/packages/platform/node/src/NodeHttpClient.ts (layerNodeHttpOptions)
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (provide)
 */
export const awsClientNodeLayer = /* @__PURE__ */ Layer.provide(
  /* @__PURE__ */ Layer.provide(awsClientRuntimeLayer, awsClientConfigLayer),
  awsNodeHttpClientLayer,
);
