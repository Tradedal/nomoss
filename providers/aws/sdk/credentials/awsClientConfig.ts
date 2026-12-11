import { get, make } from "effect/Context";
import { cached, flatMap, map, promise } from "effect/Effect";
import * as Layer from "effect/Layer";
import { awsClientConfigLayerFromProvider as configWithProvider } from "../client-core/awsClientConfig.js";
import { AwsSharedProfiles } from "../client-core/awsSharedProfiles.js";

export * from "../client-core/awsClientConfig.js";

/**
 * The awsSharedProfilesLayer Layer gives Node credential providers the same
 * profile reader as request configuration. It also supplies filesystem access
 * so the providers can renew CLI sign-in tokens.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (unwrap and buildWithMemoMap)
 */
export const awsSharedProfilesLayer = /* @__PURE__ */ Layer.unwrap(
  /* @__PURE__ */ map(
    // biome-ignore lint/plugin/prevent-dynamic-imports: Node filesystem support loads on the first profile lookup or when a credential provider needs it.
    /* @__PURE__ */ promise(() => import("./awsNodeSharedProfiles.js")),
    ({ awsNodeSharedProfilesLayer }) => awsNodeSharedProfilesLayer,
  ),
);

/**
 * The awsRequestProfilesLayer Layer acquires Node filesystem services on its
 * first profile lookup. If the credential chain later needs the same reader,
 * it can acquire it from the same Effect scope and memo map.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (fromBuildMemo and buildWithMemoMap)
 */
const awsRequestProfilesLayer = /* @__PURE__ */ Layer.fromBuildMemo(
  (memoMap, scope) =>
    map(
      cached(
        Layer.buildWithMemoMap(awsSharedProfilesLayer, memoMap, scope).pipe(
          map(get(AwsSharedProfiles)),
        ),
      ),
      (profiles) =>
        make(AwsSharedProfiles, {
          load: () => profiles.pipe(flatMap((service) => service.load())),
          read: (name) =>
            profiles.pipe(flatMap((service) => service.read(name))),
          resolveHome: () =>
            profiles.pipe(flatMap((service) => service.resolveHome())),
        }),
    ),
);

/**
 * The awsClientConfigLayerFromProvider Layer lets Node applications use a
 * shared profile for request settings and sign with a role they acquired
 * separately. The caller supplies the credential provider for that role.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (provide)
 */
export const awsClientConfigLayerFromProvider = /* @__PURE__ */ Layer.provide(
  configWithProvider,
  awsRequestProfilesLayer,
);
