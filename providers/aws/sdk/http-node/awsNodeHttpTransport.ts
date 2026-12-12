import { layerNodeHttpOptions } from "@effect/platform-node/NodeHttpClient";
import { AwsHttpVersion } from "@nomoss/aws-sdk-core/http-version";
import * as Effect from "effect/Effect";
import * as HttpClient from "effect/http/HttpClient";
import * as HttpClientError from "effect/http/HttpClientError";
import * as Layer from "effect/Layer";
import * as Option from "effect/Option";

/**
 * Calls that finish reading a response can reuse its connection on a later
 * request. The agents close their sockets when the owning Effect scope ends.
 *
 * @see ../../../../refs/effect/packages/platform/node/src/NodeHttpClient.ts (layerNodeHttpOptions and makeAgent)
 */
const nodeHttp1 = layerNodeHttpOptions({ keepAlive: true });

/**
 * An operation that requires HTTP/2 fails before sending an HTTP/1 request.
 * Its caller can supply the layer from `@nomoss/aws-http-node/http2` to open the
 * required connection.
 *
 * @see ../../../../refs/effect/packages/effect/src/http/HttpClient.ts (mapRequestInputEffect)
 */
export const awsNodeHttpTransportLayer = Layer.effect(HttpClient.HttpClient)(
  Effect.map(
    HttpClient.HttpClient,
    HttpClient.mapRequestInputEffect((request) =>
      Effect.flatMap(
        AwsHttpVersion,
        Option.match({
          onNone: () => Effect.succeed(request),
          onSome: () =>
            Effect.fail(
              new HttpClientError.HttpClientError({
                reason: new HttpClientError.TransportError({
                  request,
                  description:
                    "Use @nomoss/aws-http-node/http2 for AWS operations that require HTTP/2",
                }),
              }),
            ),
        }),
      ),
    ),
  ),
).pipe(Layer.provide(nodeHttp1));
