import { flatMap, map, promise } from "effect/Effect";
import { AwsClient } from "./awsClientService.js";
import { makeS3ExpressSessions } from "./awsS3ExpressSession.js";

export { awsPrefixHeaders } from "./awsHeaderCodec.js";
export { compileAwsHttpApi, compileAwsResponse } from "./awsHttpCodec.js";

/**
 * Named buffered operations can bind their Smithy HTTP fields without
 * initializing the response streaming or pagination client.
 *
 * @see ../../../../refs/effect/packages/effect/src/Effect.ts (promise and flatMap)
 */
export const awsHttpOperationClient = /* @__PURE__ */ flatMap(
  AwsClient,
  (client) =>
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

export const awsHttpApiClient = /* @__PURE__ */ flatMap(AwsClient, (client) =>
  promise(() => import("./awsRestClient.js")).pipe(
    map(({ makeAwsRestClient }) => makeAwsRestClient(client)),
  ),
);
