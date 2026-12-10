import * as Layer from "effect/Layer";
import {
  type AwsCredentialProvider,
  awsClientConfigLayerFromEnvironment,
  awsEnvironmentCredentialProviderLayer,
} from "../client-core/awsClientConfig.js";
import { awsClientRuntimeLayer } from "../client-core/awsClientRuntime.js";

import { awsNodeHttpClientLayer } from "./awsNodeHttpClientLayer.js";

export { awsNodeHttpClientLayer } from "./awsNodeHttpClientLayer.js";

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
