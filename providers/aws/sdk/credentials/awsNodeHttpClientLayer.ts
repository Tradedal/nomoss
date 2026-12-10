import { map, promise } from "effect/Effect";
import { unwrap } from "effect/Layer";

/**
 * The native HTTP agents share connections among calls and release them when
 * the Layer's scope closes.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (unwrap)
 * @see ../../../../refs/effect/packages/platform/node/src/NodeHttpClient.ts (makeAgent)
 */
export const awsNodeHttpClientLayer = /* @__PURE__ */ unwrap(
  /* @__PURE__ */ map(
    /* @__PURE__ */ promise(() => import("./awsNodeHttpTransport.js")),
    ({ awsNodeHttpTransportLayer }) => awsNodeHttpTransportLayer,
  ),
);
