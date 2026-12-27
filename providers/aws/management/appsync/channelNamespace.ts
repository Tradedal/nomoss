import { makeAppSyncClient } from "@nomoss/aws-sdk/appsync";
import { DeleteChannelNamespaceRequest } from "@nomoss/aws-sdk/appsync/schemas";
import { Context, Effect, Layer, Option, Schema } from "effect";
import type { ResourceNode } from "nomoss/core/resource/model";
import type { ResourceUpdate } from "nomoss/core/resource/resourceLifecycle";
import {
  AWSChannelNamespaceOutputsSchema as outputs,
  AWSChannelNamespaceRequestSchema as props,
} from "../../generated/resources/appsync/channelnamespace.js";
import { containsSettings } from "../resourceRequest.js";
import { appSyncText, channel } from "./requests.js";
import { appSyncResource, appSyncTags } from "./resource.js";

const identity = outputs.pipe(
  Schema.fieldsAssign({
    ChannelNamespaceArn: Schema.requiredKey(
      outputs.fields.ChannelNamespaceArn,
    ).pipe(Schema.brand("AppSyncChannelNamespaceArn")),
  }),
);
const project = (channelNamespaceArn?: string) =>
  Schema.decodeUnknownEffect(identity)({
    ChannelNamespaceArn: channelNamespaceArn,
  });

/**
 * A namespace can override publish and subscribe authorization
 * independently. AppSync identifies it by name within one Event API.
 *
 * @see ../../../../refs/aws-api-models/models/appsync/service/2017-07-25/appsync-2017-07-25.json (GetChannelNamespace, UpdateChannelNamespace)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (direct)
 */
export class AppSyncChannelNamespacePolicy extends Context.Service<AppSyncChannelNamespacePolicy>()(
  "@nomoss/aws-provider/management/appsync/channelNamespace/AppSyncChannelNamespacePolicy",
  {
    make: Effect.gen(function* () {
      const client = yield* makeAppSyncClient;
      const text = yield* appSyncText;
      const tags = yield* appSyncTags;
      const read = Effect.fnUntraced(function* (
        _: typeof identity.Type,
        { ApiId: apiId, Name: name }: typeof props.Type,
      ) {
        const { channelNamespace } = yield* client.getChannelNamespace({
          apiId,
          name,
        });
        const reply = yield* Effect.fromNullishOr(channelNamespace);
        const saved = yield* project(reply.channelNamespaceArn);

        return { outputs: saved, reply };
      });
      const { declared, lifecycle } = yield* appSyncResource(
        props,
        identity,
        read,
        (a, b) => a.ChannelNamespaceArn === b.ChannelNamespaceArn,
      );
      const prepare = Effect.fnUntraced(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const { Tags, CodeHandlers, CodeS3Location, ...settings } =
          yield* declared(node);
        const owned = yield* tags(Tags, update);
        const code = yield* text.source(CodeHandlers, CodeS3Location);
        const handler = Option.match(Option.fromUndefinedOr(code), {
          onNone: () => ({}),
          onSome: (CodeHandlers) => ({ CodeHandlers }),
        });
        const request = yield* Schema.decodeEffect(channel)({
          ...settings,
          ...handler,
        });

        return { request, owned };
      });
      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: ({ request, owned }) =>
          client
            .createChannelNamespace({ ...request, ...owned.create })
            .pipe(
              Effect.flatMap(({ channelNamespace }) =>
                project(channelNamespace?.channelNamespaceArn),
              ),
            ),
        update: ({ request, owned }, seen) =>
          client
            .updateChannelNamespace(request)
            .pipe(
              Effect.andThen(() =>
                owned.apply(seen.ChannelNamespaceArn, seen.reply?.tags),
              ),
            ),
        matches: ({ request, owned }, { reply }) =>
          reply !== undefined &&
          containsSettings(request, reply) &&
          owned.matches(reply.tags),
        destroy: (_, seen) =>
          Schema.decodeUnknownEffect(DeleteChannelNamespaceRequest)(
            seen.reply,
          ).pipe(
            Effect.flatMap((request) => client.deleteChannelNamespace(request)),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    AppSyncChannelNamespacePolicy,
    AppSyncChannelNamespacePolicy.make,
  );
}
