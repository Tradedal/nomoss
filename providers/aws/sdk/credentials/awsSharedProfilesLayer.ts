import { get, make } from "effect/Context";
import { cached, flatMap, map, promise } from "effect/Effect";
import { buildWithMemoMap, fromBuildMemo, unwrap } from "effect/Layer";
import { AwsSharedProfiles } from "../client-core/awsSharedProfiles.js";

/**
 * Building this Layer loads Node's filesystem support. It supplies both the
 * profile reader and the filesystem services used to renew CLI sign-in tokens.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (unwrap)
 */
export const awsSharedProfilesLayer = /* @__PURE__ */ unwrap(
  /* @__PURE__ */ map(
    /* @__PURE__ */ promise(() => import("./awsNodeSharedProfiles.js")),
    ({ awsNodeSharedProfilesLayer }) => awsNodeSharedProfilesLayer,
  ),
);

/**
 * Inspection of client settings needs only the profile reader. Its first
 * read acquires the Node filesystem services in the scope shared with any
 * credential providers that also use them.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (fromBuildMemo and buildWithMemoMap)
 */
export const awsRequestProfilesLayer = /* @__PURE__ */ fromBuildMemo(
  (memoMap, scope) =>
    map(
      cached(
        buildWithMemoMap(awsSharedProfilesLayer, memoMap, scope).pipe(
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
