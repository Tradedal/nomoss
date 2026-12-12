import { get, make } from "effect/Context";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import {
  AwsCredentialProvider,
  awsClientConfigLayerFromProvider,
} from "./awsClientConfig.js";
import { awsDefaultCredentialChainLayer } from "./awsDefaultCredentialChain.js";

/**
 * The default credential chain initializes when the first request needs a
 * signature. Requests in that runtime share its session. The application
 * supplies Effect's HTTP client for exchanges and metadata requests.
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

      const provider = yield* Effect.cached(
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
