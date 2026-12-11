import * as FetchHttpClient from "effect/http/FetchHttpClient";
import * as Layer from "effect/Layer";
import { awsClientEnvironmentConfigLayer } from "./awsClientConfig.js";
import { awsClientLayer } from "./awsClientLayer.js";

/**
 * Supply AwsClientConfig with the request settings and signing credentials
 * for a browser or Node application that uses the platform's Fetch transport.
 * For example, a browser can obtain temporary credentials from its backend.
 *
 * @see ../../../../refs/effect/packages/effect/src/http/FetchHttpClient.ts (layer and Fetch)
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (provide)
 */
export const awsClientFetchLayer = awsClientLayer.pipe(
  Layer.provide(FetchHttpClient.layer),
);

/**
 * Use this Layer for a workload with an AWS region and credentials in its
 * environment. Each attempt reads the current credential pair and includes
 * AWS_SESSION_TOKEN when present. Use the Node credentials Layer for profile
 * discovery and operations that require the HTTP/2 transport.
 *
 * @see ../../../../refs/effect/packages/effect/src/Config.ts (configuration from the current provider)
 * @see ../../../../refs/effect/packages/effect/src/http/FetchHttpClient.ts (layer)
 */
export const awsClientFetchLayerFromEnvironment = awsClientFetchLayer.pipe(
  Layer.provide(awsClientEnvironmentConfigLayer),
);
