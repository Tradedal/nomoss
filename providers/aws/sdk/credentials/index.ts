import type { AssumeRoleRequest } from "@nomoss/aws/sts/schemas";
import { map, tryPromise } from "effect/Effect";
import { provideMerge, unwrap } from "effect/Layer";
import { awsClientConfigLayer } from "./awsClientNode.js";
import { awsNodeHttpClientLayer } from "./awsClientNodeHttp.js";
import { credentialModuleLoadError } from "./awsCredentialModule.js";

export { AwsSessionCredentials as AwsStsCredentials } from "../client-core/awsCredentialSession.js";
export {
  awsClientConfigLayer,
  awsClientNodeLayer as awsClientLayerLive,
  awsDefaultCredentialsLayer,
} from "./awsClientNode.js";
export { awsNodeHttpClientLayer as awsHttpClientLayer } from "./awsClientNodeHttp.js";

/**
 * The awsAssumeRoleCredentialsLayer factory needs source credentials to sign
 * the STS request that obtains and renews the role session.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (unwrap)
 */
export const awsAssumeRoleCredentialsLayer = (
  region: string,
  request: AssumeRoleRequest,
) =>
  unwrap(
    tryPromise({
      // biome-ignore lint/plugin/prevent-dynamic-imports: Only callers that assume a role need the STS role provider.
      try: () => import("./awsAssumeRole.js"),
      catch: credentialModuleLoadError,
    }).pipe(
      map((provider) =>
        provider.awsAssumeRoleCredentialsLayer(region, request),
      ),
    ),
  );

/**
 * The awsClientConfigurationLayerLive Layer gives callers direct access
 * to region and credential resolution alongside the native HTTP/1 client.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (provideMerge)
 */
export const awsClientConfigurationLayerLive = /* @__PURE__ */ provideMerge(
  awsClientConfigLayer,
  awsNodeHttpClientLayer,
);
