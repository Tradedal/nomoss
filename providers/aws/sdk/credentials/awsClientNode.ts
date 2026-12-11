import { get, make } from "effect/Context";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import {
  AwsCredentialProvider,
  awsClientConfigLayerFromProvider,
} from "./awsClientConfig.js";
import {
  awsClientRuntimeLayer,
  awsNodeHttpClientLayer,
} from "./awsClientNodeHttp.js";
import { loadCredentialProvider } from "./awsCredentialModule.js";
import type { awsDefaultCredentialChainLayer } from "./awsDefaultCredentialChain.js";

export { awsNodeHttpClientLayer } from "./awsClientNodeHttp.js";

/**
 * The awsDefaultCredentialsLayer Layer loads the credential chain when
 * the first request needs a signature. Requests in that runtime share its
 * session. The Layer needs an HTTP client for exchanges and metadata.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (fromBuildMemo and buildWithMemoMap)
 * @see ../../../../refs/effect/packages/effect/src/Effect.ts (cached)
 */
export const awsDefaultCredentialsLayer = /* @__PURE__ */ Layer.fromBuildMemo(
  (memoMap, scope) =>
    Effect.gen(function* () {
      const context =
        yield* Effect.context<
          Layer.Services<typeof awsDefaultCredentialChainLayer>
        >();

      const provider = yield* loadCredentialProvider(
        // biome-ignore lint/plugin/prevent-dynamic-imports: Only default credential discovery needs the full provider chain.
        () => import("./awsDefaultCredentialChain.js"),
        ({ awsDefaultCredentialChainLayer }) =>
          Layer.buildWithMemoMap(
            awsDefaultCredentialChainLayer,
            memoMap,
            scope,
          ).pipe(
            Effect.provideContext(context),
            Effect.map(get(AwsCredentialProvider)),
          ),
      );

      return make(AwsCredentialProvider, {
        resolveCredentials: () =>
          provider.pipe(
            Effect.flatMap(({ resolveCredentials }) => resolveCredentials()),
          ),
      });
    }),
);

/**
 * The awsClientConfigLayer Layer resolves request settings and discovers
 * signing credentials for Node applications. The caller supplies the HTTP
 * client used for credential exchanges and workload metadata.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (provide)
 */
export const awsClientConfigLayer = /* @__PURE__ */ Layer.provide(
  awsClientConfigLayerFromProvider,
  awsDefaultCredentialsLayer,
);

/**
 * The awsClientNodeLayer Layer uses Node's native HTTP/1 client for AWS
 * requests and for credential exchanges. An application that subscribes
 * to a Kinesis shard needs the HTTP/2 Layer from `@nomoss/aws/node-http2`.
 *
 * @see ../../../../refs/effect/packages/platform/node/src/NodeHttpClient.ts (layerNodeHttpOptions)
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (provide)
 */
export const awsClientNodeLayer = /* @__PURE__ */ Layer.provide(
  /* @__PURE__ */ Layer.provide(awsClientRuntimeLayer, awsClientConfigLayer),
  awsNodeHttpClientLayer,
);
