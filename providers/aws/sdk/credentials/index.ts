import type { AssumeRoleRequest } from "@nomoss/aws/sts/schemas";
import { map, tryPromise } from "effect/Effect";
import { provideMerge, unwrap } from "effect/Layer";
import { awsClientConfigLayer } from "./awsClientConfigLayer.js";
import { awsNodeHttpClientLayer } from "./awsNodeHttpClientLayer.js";
import { credentialModuleLoadError } from "./awsCredentialModule.js";

export { AwsSessionCredentials as AwsStsCredentials } from "../client-core/awsCredentialSession.js";
export { awsClientConfigLayer } from "./awsClientConfigLayer.js";
export { awsClientNodeLayer as awsClientLayerLive } from "./awsClientNode.js";
export { awsNodeHttpClientLayer as awsHttpClientLayer } from "./awsNodeHttpClientLayer.js";
export { awsDefaultCredentialsLayer } from "./awsDefaultCredentials.js";

/**
 * Supply the source credentials for the role. Building this Layer loads the
 * STS exchange used to obtain and renew that role's session.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (unwrap)
 */
export const awsAssumeRoleCredentialsLayer = (
  region: string,
  request: AssumeRoleRequest,
) =>
  unwrap(
    tryPromise({
      try: () => import("./awsAssumeRole.js"),
      catch: credentialModuleLoadError,
    }).pipe(
      map((provider) =>
        provider.awsAssumeRoleCredentialsLayer(region, request),
      ),
    ),
  );

/**
 * Supply the shared credential session and the native HTTP/1 transport to
 * callers that also need to resolve region or credentials directly.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (provideMerge)
 */
export const awsClientConfigurationLayerLive = /* @__PURE__ */ provideMerge(
  awsClientConfigLayer,
  awsNodeHttpClientLayer,
);
