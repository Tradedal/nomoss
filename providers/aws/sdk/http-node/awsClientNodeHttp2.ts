import * as NodeHttpClient from "@effect/platform-node/NodeHttpClient";
import { buildConnector, H2CClient, Pool } from "@effect/platform-node/Undici";
import { awsClientLayer } from "@nomoss/aws-sdk-core";
import { awsClientConfigLayerFromEnvironment } from "@nomoss/aws-sdk-core/config";
import { AwsHttpVersion } from "@nomoss/aws-sdk-core/http-version";
import { Effect, Layer, Match, Option } from "effect";
import { HttpClient } from "effect/http";
import { awsNodeHttpClientLayer } from "./awsClientNodeHttp.js";

/**
 * The HTTP/2 connector rejects a TLS downgrade before sending the signed
 * request. The agent uses the cleartext HTTP/2 client for HTTP origins.
 *
 * @see ../../../../node_modules/undici/docs/docs/api/Connector.md (validating a connected socket)
 * @see ../../../../node_modules/undici/docs/docs/api/Agent.md (factory)
 * @see ../../../../refs/effect/packages/platform/node/src/NodeHttpClient.ts (layerDispatcherOptions)
 */
const connectHttp2 = buildConnector({ allowH2: true, preferH2: true });
const http2Dispatcher = NodeHttpClient.layerDispatcherOptions({
  factory: (origin, options) =>
    Match.value(new URL(origin).protocol).pipe(
      Match.when("http:", () => new H2CClient(origin)),
      Match.orElse(
        () =>
          new Pool(origin, {
            ...options,
            allowH2: true,
            connect: (connection, callback) =>
              connectHttp2(connection, (...result) =>
                Match.value(result).pipe(
                  Match.when([Match.defined, null], ([error]) =>
                    callback(error, null),
                  ),
                  Match.when([null, Match.defined], ([, socket]) =>
                    Match.value(
                      "alpnProtocol" in socket && socket.alpnProtocol === "h2",
                    ).pipe(
                      Match.when(true, () => callback(null, socket)),
                      Match.orElse(() => {
                        socket.destroy();
                        callback(
                          new Error("The AWS operation requires HTTP/2"),
                          null,
                        );
                      }),
                    ),
                  ),
                  Match.exhaustive,
                ),
              ),
          }),
      ),
    ),
});

/**
 * Operations that declare HTTP/2 use their own connection pool. Ordinary
 * calls share the native Node HTTP/1 agents, including credential requests.
 *
 * @see ../../../../refs/effect/packages/platform/node/src/NodeHttpClient.ts (makeUndici and layerNodeHttpOptions)
 */
export const awsNodeHttp2ClientLayer = Layer.effect(HttpClient.HttpClient)(
  Effect.gen(function* () {
    const http1 = yield* HttpClient.HttpClient;
    const http2 = yield* NodeHttpClient.makeUndici;
    const select = Option.match({
      onNone: () => http1,
      onSome: () => http2,
    });

    return HttpClient.makeWith(
      (request: Parameters<HttpClient.HttpClient["postprocess"]>[0]) =>
        AwsHttpVersion.pipe(
          Effect.flatMap((version) => select(version).postprocess(request)),
        ),
      (request) =>
        AwsHttpVersion.pipe(
          Effect.flatMap((version) => select(version).preprocess(request)),
        ),
    );
  }),
).pipe(Layer.provide(Layer.merge(awsNodeHttpClientLayer, http2Dispatcher)));

/**
 * Supply this layer to applications that stream Kinesis shard subscriptions.
 * The application supplies the credential provider shared by HTTP/1 and
 * HTTP/2 calls. The owning scope closes both transports.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (provide)
 */
export const awsClientNodeHttp2Layer = awsClientLayer.pipe(
  Layer.provide(awsClientConfigLayerFromEnvironment),
  Layer.provide(awsNodeHttp2ClientLayer),
);
