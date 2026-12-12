import { awsClientLayer } from "@nomoss/aws-sdk-core";
import {
  type AwsCredentialProvider,
  awsClientConfigLayerFromEnvironment,
  awsEnvironmentCredentialProviderLayer,
} from "@nomoss/aws-sdk-core/config";
import * as Layer from "effect/Layer";
import { awsNodeHttpTransportLayer } from "./awsNodeHttpTransport.js";

/**
 * The awsNodeHttpClientLayer Layer acquires native HTTP agents when a Node
 * application builds it. The application's scope owns the agents and their
 * reusable connections.
 *
 * @see ../../../../refs/effect/packages/platform/node/src/NodeHttpClient.ts (makeAgent)
 */
export const awsNodeHttpClientLayer = awsNodeHttpTransportLayer;

/**
 * A provider that exchanges or renews credentials can use the same native
 * HTTP client as signed requests. Request settings come from the environment.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (provide)
 */
export const awsClientNodeLayerWithCredentialProvider = <E, R>(
  provider: Layer.Layer<AwsCredentialProvider, E, R>,
) =>
  awsClientLayer.pipe(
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
