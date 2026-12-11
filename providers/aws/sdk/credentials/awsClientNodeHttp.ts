import { map, promise } from "effect/Effect";
import * as Layer from "effect/Layer";
import {
  type AwsCredentialProvider,
  awsClientConfigLayerFromEnvironment,
  awsEnvironmentCredentialProviderLayer,
} from "../client-core/awsClientConfig.js";
/**
 * The awsClientRuntimeLayer Layer loads route resolution and signing when
 * an application builds a Node client. Both Node transports provide their
 * dependencies to this same Layer.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (unwrap)
 */
export const awsClientRuntimeLayer = /* @__PURE__ */ Layer.unwrap(
  /* @__PURE__ */ map(
    // biome-ignore lint/plugin/prevent-dynamic-imports: The client runtime loads when a Node application builds the Layer.
    /* @__PURE__ */ promise(() => import("../client-core/awsClientLayer.js")),
    ({ awsClientLayer }) => awsClientLayer,
  ),
);

/**
 * The awsNodeHttpClientLayer Layer acquires native HTTP agents when a Node
 * application builds it. The application's scope owns the agents and their
 * reusable connections.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (unwrap)
 * @see ../../../../refs/effect/packages/platform/node/src/NodeHttpClient.ts (makeAgent)
 */
export const awsNodeHttpClientLayer = /* @__PURE__ */ Layer.unwrap(
  /* @__PURE__ */ map(
    // biome-ignore lint/plugin/prevent-dynamic-imports: The native HTTP implementation loads when the Layer acquires its agents.
    /* @__PURE__ */ promise(() => import("./awsNodeHttpTransport.js")),
    ({ awsNodeHttpTransportLayer }) => awsNodeHttpTransportLayer,
  ),
);

/**
 * A provider that exchanges or renews credentials can use the same native
 * HTTP client as signed requests. Request settings come from the environment.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (provide)
 */
export const awsClientNodeLayerWithCredentialProvider = <E, R>(
  provider: Layer.Layer<AwsCredentialProvider, E, R>,
) =>
  awsClientRuntimeLayer.pipe(
    Layer.provide(awsClientConfigLayerFromEnvironment),
    Layer.provide(provider),
    Layer.provide(awsNodeHttpClientLayer),
  );

/**
 * A Node workload that receives temporary keys in its environment can sign
 * each attempt using the current key pair and its session token.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (provide)
 */
export const awsClientNodeLayerFromEnvironment =
  /* @__PURE__ */ awsClientNodeLayerWithCredentialProvider(
    awsEnvironmentCredentialProviderLayer,
  );
