import { flatMap, map, promise } from "effect/Effect";
import { bindAwsClient } from "./awsClientService.js";
import { makeS3ExpressSessions } from "./awsS3ExpressSession.js";

export { awsPrefixHeaders } from "./awsHeaderCodec.js";
export { compileAwsHttpApi, compileAwsResponse } from "./awsHttpCodec.js";

/**
 * The awsHttpOperationClient effect lets a named buffered operation bind its
 * Smithy HTTP fields without loading the streaming or pagination client.
 *
 * @see ../../../../refs/effect/packages/effect/src/Effect.ts (promise and flatMap)
 */
export const awsHttpOperationClient = /* @__PURE__ */ flatMap(
  bindAwsClient,
  (client) =>
    // biome-ignore lint/plugin/prevent-dynamic-imports: Clients load the buffered HTTP codec when they bind a buffered call.
    promise(() => import("./awsBufferedHttpClient.js")).pipe(
      map(({ makeAwsBufferedClient }) => ({
        bindOperation: makeAwsBufferedClient(client).bindOperation,
      })),
    ),
);

export const awsSessionOperationClient = /* @__PURE__ */ map(
  awsHttpOperationClient,
  (client) => ({ ...client, makeS3ExpressSessions }),
);

export const awsHttpApiClient = /* @__PURE__ */ flatMap(
  bindAwsClient,
  (client) =>
    // biome-ignore lint/plugin/prevent-dynamic-imports: Only paginated and streaming REST clients need this module.
    promise(() => import("./awsRestClient.js")).pipe(
      map(({ makeAwsRestClient }) => makeAwsRestClient(client)),
    ),
);
