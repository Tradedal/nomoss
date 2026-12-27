import { makeAppSyncClient } from "@nomoss/aws-sdk/appsync";
import type { Api } from "@nomoss/aws-sdk/appsync/schemas";
import type { Option } from "effect";
import { Context, Effect, Layer, Schema } from "effect";
import type { ResourceNode } from "nomoss/core/resource/model";
import type { ResourceUpdate } from "nomoss/core/resource/resourceLifecycle";
import {
  AWSApiOutputsSchema as outputs,
  AWSApiRequestSchema as props,
} from "../../generated/resources/appsync/api.js";
import { containsSettings } from "../resourceRequest.js";
import { events } from "./requests.js";
import { appSyncResource, appSyncTags } from "./resource.js";

const identity = outputs.pipe(
  Schema.fieldsAssign({
    ApiId: Schema.requiredKey(outputs.fields.ApiId).pipe(
      Schema.brand("AppSyncEventApiId"),
    ),
    ApiArn: Schema.requiredKey(outputs.fields.ApiArn),
  }),
);
const project = (api: Api) =>
  Schema.decodeUnknownEffect(identity)({
    ApiId: api.apiId,
    ApiArn: api.apiArn,
    Dns: { Http: api.dns?.HTTP, Realtime: api.dns?.REALTIME },
  });

/**
 * Event publishers and subscribers use different DNS names. A namespace
 * can use the API ID once AppSync has assigned both names.
 *
 * @see ../../../../refs/aws-api-models/models/appsync/service/2017-07-25/appsync-2017-07-25.json (Api.dns, GetApi, UpdateApi)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (direct)
 */
export class AppSyncApiPolicy extends Context.Service<AppSyncApiPolicy>()(
  "@nomoss/aws-provider/management/appsync/api/AppSyncApiPolicy",
  {
    make: Effect.gen(function* () {
      const client = yield* makeAppSyncClient;
      const tags = yield* appSyncTags;
      const read = Effect.fnUntraced(function* ({
        ApiId: apiId,
      }: typeof identity.Type) {
        const result = yield* client.getApi({ apiId });
        const reply = yield* Effect.fromNullishOr(result.api);
        const saved = yield* project(reply);

        return { outputs: saved, reply };
      });
      const { declared, lifecycle } = yield* appSyncResource(
        props,
        identity,
        read,
        (a, b) => a.ApiArn === b.ApiArn,
      );
      const prepare = Effect.fnUntraced(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const { Tags, ...settings } = yield* declared(node);
        const owned = yield* tags(Tags, update);
        const request = yield* Schema.decodeEffect(events)(settings);

        return { request, owned };
      });
      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: ({ request, owned }) =>
          client.createApi({ ...request, ...owned.create }).pipe(
            Effect.flatMap(({ api }) => Effect.fromNullishOr(api)),
            Effect.flatMap(project),
          ),
        update: ({ request, owned }, seen) =>
          client
            .updateApi({ ...request, apiId: seen.ApiId })
            .pipe(
              Effect.andThen(() => owned.apply(seen.ApiArn, seen.reply?.tags)),
            ),
        matches: ({ request, owned }, { reply }) =>
          reply !== undefined &&
          containsSettings(request, reply) &&
          owned.matches(reply.tags),
        destroy: ({ ApiId: apiId }) => client.deleteApi({ apiId }),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(AppSyncApiPolicy, AppSyncApiPolicy.make);
}
