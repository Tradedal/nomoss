import { flatMap, map, promise } from "effect/Effect";
import { AwsClient } from "./awsClientService.js";

export const awsQueryRequestRuntime = /* @__PURE__ */ promise(
  () => import("./awsQueryRequest.js"),
);

/**
 * Query request encoding starts when a generated factory binds a call to
 * the shared client. Named calls acquire the buffered Query binding.
 *
 * @see ../../../../refs/effect/packages/effect/src/Effect.ts (promise and flatMap)
 */
export const awsQueryOperationClient = /* @__PURE__ */ flatMap(
  AwsClient,
  (client) =>
    awsQueryRequestRuntime.pipe(
      map(({ makeAwsQueryOperationClient }) =>
        makeAwsQueryOperationClient(client),
      ),
    ),
);

export const awsQueryClient = /* @__PURE__ */ flatMap(AwsClient, (client) =>
  promise(() => import("./awsQueryPagination.js")).pipe(
    map(({ makeAwsQueryClient }) => makeAwsQueryClient(client)),
  ),
);
