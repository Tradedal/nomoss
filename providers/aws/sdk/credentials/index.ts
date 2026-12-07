import * as NodeHttpClient from "@effect/platform-node/NodeHttpClient";
import { buildConnector, H2CClient, Pool } from "@effect/platform-node/Undici";
import { awsClientLayer } from "@nomoss/aws";
import { awsClientConfigLayerFromProvider } from "@nomoss/aws/config";
import { Effect, Layer, Match, Option } from "effect";
import { HttpClient } from "effect/http";
import { AwsHttpVersion } from "../client-core/awsHttpContract.js";
import { awsDefaultCredentialsLayer } from "./awsDefaultCredentials.js";

export {
  AwsStsCredentials,
  awsAssumeRoleCredentialsLayer,
} from "./awsAssumeRole.js";
export { awsDefaultCredentialsLayer } from "./awsDefaultCredentials.js";

/**
 * The awsClientConfigLayer Layer lets an application choose its HTTP transport
 * while using the same AWS profile for region selection and credential discovery.
 * The application can construct its clients before signing in. Credential
 * discovery runs when a request needs a signature.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (provide)
 */
export const awsClientConfigLayer = awsClientConfigLayerFromProvider.pipe(
  Layer.provide(awsDefaultCredentialsLayer),
);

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
 * The awsHttpClientLayer Layer lets a stack use the Node transport with its
 * selected credentials. A streaming upload can supply a Content-Length for
 * signing because the transport sends the declared length with the stream.
 *
 * @see Effect NodeHttpClient.layerNodeHttp and Layer.provideMerge.
 */
export const awsHttpClientLayer = Layer.effect(HttpClient.HttpClient)(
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
).pipe(
  Layer.provide(Layer.merge(NodeHttpClient.layerNodeHttp, http2Dispatcher)),
);

/**
 * The awsClientConfigurationLayerLive Layer lets generated clients share
 * the credential session obtained from the environment or a shared profile.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (provideMerge)
 */
export const awsClientConfigurationLayerLive = awsClientConfigLayer.pipe(
  Layer.provideMerge(awsHttpClientLayer),
);

/**
 * The awsClientLayerLive Layer lets an application call a generated client
 * outside a stack using its environment or shared AWS profile.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (provide)
 */
export const awsClientLayerLive = awsClientLayer.pipe(
  Layer.provide(awsClientConfigurationLayerLive),
);
