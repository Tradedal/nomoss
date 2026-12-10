import { get, make } from "effect/Context";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import { AwsCredentialProvider } from "../client-core/awsClientConfig.js";
import type { awsDefaultCredentialChainLayer } from "./awsDefaultCredentialChain.js";
import { credentialModuleLoadError } from "./awsCredentialModule.js";

/**
 * Supply the same HTTP client used for exchanges and metadata requests. The
 * first signature loads the credential chain in this Layer's scope. Requests
 * in the same runtime share that chain and its credential session.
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
      const provider = yield* Effect.tryPromise({
        try: () => import("./awsDefaultCredentialChain.js"),
        catch: credentialModuleLoadError,
      }).pipe(
        Effect.flatMap(({ awsDefaultCredentialChainLayer }) =>
          Layer.buildWithMemoMap(
            awsDefaultCredentialChainLayer,
            memoMap,
            scope,
          ).pipe(
            Effect.provideContext(context),
            Effect.map(get(AwsCredentialProvider)),
          ),
        ),
        Effect.cached,
      );

      return make(AwsCredentialProvider, {
        resolveCredentials: () =>
          provider.pipe(
            Effect.flatMap(({ resolveCredentials }) => resolveCredentials()),
          ),
      });
    }),
);
