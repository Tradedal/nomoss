import { map, promise } from "effect/Effect";
import { unwrap } from "effect/Layer";

/**
 * A Layer consumer can import this value without loading routing, signing, or
 * HTTP handling. Those services share the scope in which the Layer builds.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (unwrap)
 */
export const awsClientRuntimeLayer = /* @__PURE__ */ unwrap(
  /* @__PURE__ */ map(
    /* @__PURE__ */ promise(() => import("./awsClientLayer.js")),
    ({ awsClientLayer }) => awsClientLayer,
  ),
);
