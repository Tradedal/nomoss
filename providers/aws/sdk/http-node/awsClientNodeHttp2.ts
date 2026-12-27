import { isIP } from "node:net";
import { connect } from "node:tls";
import * as NodeHttpClient from "@effect/platform-node/NodeHttpClient";
import {
  type buildConnector,
  errors,
  H2CClient,
  Pool,
} from "@effect/platform-node/Undici";
import { awsClientLayer } from "@nomoss/aws-sdk-core";
import { awsClientConfigLayerFromEnvironment } from "@nomoss/aws-sdk-core/config";
import { AwsHttpVersion } from "@nomoss/aws-sdk-core/http-version";
import { Effect, Layer, Match, Option } from "effect";
import { HttpClient } from "effect/http";
import { awsNodeHttpClientLayer } from "./awsClientNodeHttp.js";

/**
 * Undici's preferH2 also offers HTTP/1.1, which a server can select even
 * for a shard subscription. Only offer h2 and verify the negotiated protocol
 * before the pool sends the signed request. Returning the socket lets the
 * dispatcher cancel a connection while TLS negotiation is still in progress.
 *
 * @see ../../../../refs/effect/packages/platform/node/src/Undici.ts (connector exports)
 * @see ../../../../node_modules/undici/docs/docs/api/Connector.md (preferH2 and connector options)
 * @see ../../../../node_modules/@types/node/tls.d.ts (connect and ALPNProtocols)
 */
const connectHttp2: buildConnector.connector = (
  { hostname, port, servername, localAddress, httpSocket },
  callback,
) => {
  const options = {
    host: hostname,
    port: Number(port || 443),
    servername:
      servername ||
      Option.getOrUndefined(
        Option.liftPredicate(hostname, (host) => !isIP(host)),
      ),
    localAddress: localAddress ?? undefined,
    socket: httpSocket,
    ALPNProtocols: ["h2"],
  };

  const socket = connect(options);
  const onError = (error: Error) => callback(error, null);
  const onTimeout = () => socket.destroy(new errors.ConnectTimeoutError());

  socket.setNoDelay(true).setKeepAlive(true, 60_000);
  socket.setTimeout(10_000, onTimeout);
  socket.once("error", onError);

  socket.once("secureConnect", () => {
    socket.setTimeout(0);
    socket.off("timeout", onTimeout);

    Match.value(socket.alpnProtocol).pipe(
      Match.when("h2", () => {
        socket.off("error", onError);
        callback(null, socket);
      }),
      Match.orElse(() =>
        socket.destroy(new Error("The AWS operation requires HTTP/2")),
      ),
    );
  });

  return socket;
};

const http2Dispatcher = NodeHttpClient.layerDispatcherOptions({
  factory: (origin, options) =>
    Match.value(new URL(origin).protocol).pipe(
      Match.when("http:", () => new H2CClient(origin)),
      Match.orElse(
        () =>
          new Pool(origin, {
            ...options,
            allowH2: true,
            connect: connectHttp2,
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
