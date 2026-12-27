import { makeAppSyncClient } from "@nomoss/aws-sdk/appsync";
import {
  CreateApiCacheRequest,
  UpdateApiCacheRequest,
} from "@nomoss/aws-sdk/appsync/schemas";
import { Context, Effect, Layer, Option, Schema } from "effect";
import {
  AWSApiCacheOutputsSchema as outputs,
  AWSApiCacheRequestSchema as props,
} from "../../generated/resources/appsync/apicache.js";
import { containsSettings, resourceRequest } from "../resourceRequest.js";
import { AppSyncFailure, appSyncResource } from "./resource.js";

const identity = outputs.pipe(
  Schema.fieldsAssign({
    Id: Schema.requiredKey(outputs.fields.Id).pipe(Schema.brand("AppSyncId")),
  }),
);
const project = (apiId?: string) =>
  Schema.decodeUnknownEffect(identity)({ Id: apiId });

/**
 * The API ID identifies its only cache. The cache must be available
 * before a resolver can use it. Changes to encryption require the old
 * cache to finish deleting before creation.
 *
 * @see ../../../../refs/aws-api-models/models/appsync/service/2017-07-25/appsync-2017-07-25.json (CreateApiCache, UpdateApiCache, ApiCacheStatus)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (direct)
 */
export class AppSyncApiCachePolicy extends Context.Service<AppSyncApiCachePolicy>()(
  "@nomoss/aws-provider/management/appsync/apiCache/AppSyncApiCachePolicy",
  {
    make: Effect.gen(function* () {
      const client = yield* makeAppSyncClient;
      const read = Effect.fnUntraced(function* (saved: typeof identity.Type) {
        const { apiCache } = yield* client.getApiCache({ apiId: saved.Id });
        const reply = yield* Effect.fromNullishOr(apiCache);

        return { outputs: saved, reply };
      });
      const { declared, lifecycle } = yield* appSyncResource(
        props,
        identity,
        read,
        (a, b) => a.Id === b.Id,
        "30 minutes",
        ({ status }) =>
          Option.liftPredicate(status, (value) => value === "FAILED").pipe(
            Option.map(
              () =>
                new AppSyncFailure({
                  message: "AppSync could not provision the API cache.",
                }),
            ),
          ),
      );
      return lifecycle.direct({
        checkpoint: identity,
        prepare: (node) =>
          declared(node).pipe(
            Effect.flatMap(
              Schema.decodeUnknownEffect(
                resourceRequest(CreateApiCacheRequest),
              ),
            ),
          ),
        create: (request) =>
          client
            .createApiCache(request)
            .pipe(Effect.flatMap(() => project(request.apiId))),
        update: (request) =>
          Schema.decodeEffect(UpdateApiCacheRequest)(request).pipe(
            Effect.flatMap((input) => client.updateApiCache(input)),
          ),
        matches: ({ apiId, ...settings }, { reply }) =>
          reply?.status === "AVAILABLE" && containsSettings(settings, reply),
        destroy: ({ Id: apiId }, seen) =>
          client
            .deleteApiCache({ apiId })
            .pipe(
              Effect.when(Effect.succeed(seen.reply?.status !== "DELETING")),
            ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    AppSyncApiCachePolicy,
    AppSyncApiCachePolicy.make,
  );
}
