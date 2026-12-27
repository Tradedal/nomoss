import { makeAppSyncClient } from "@nomoss/aws-sdk/appsync";
import { DeleteResolverRequest } from "@nomoss/aws-sdk/appsync/schemas";
import { Context, Effect, Layer, Schema } from "effect";
import {
  AWSResolverOutputsSchema as outputs,
  AWSResolverRequestSchema as props,
} from "../../generated/resources/appsync/resolver.js";
import { containsSettings } from "../resourceRequest.js";
import { appSyncText, resolver } from "./requests.js";
import { appSyncResource } from "./resource.js";

const identity = outputs.pipe(
  Schema.fieldsAssign({
    ResolverArn: Schema.requiredKey(outputs.fields.ResolverArn).pipe(
      Schema.brand("AppSyncResolverArn"),
    ),
  }),
);
const project = (resolverArn?: string) =>
  Schema.decodeUnknownEffect(identity)({ ResolverArn: resolverArn });

/**
 * The type and field identify one resolver in an API. A pipeline
 * can change its functions while retaining the binding to that field.
 *
 * @see ../../../../refs/aws-api-models/models/appsync/service/2017-07-25/appsync-2017-07-25.json (GetResolver, UpdateResolver, DeleteResolver)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (direct)
 */
export class AppSyncResolverPolicy extends Context.Service<AppSyncResolverPolicy>()(
  "@nomoss/aws-provider/management/appsync/resolver/AppSyncResolverPolicy",
  {
    make: Effect.gen(function* () {
      const client = yield* makeAppSyncClient;
      const text = yield* appSyncText;
      const read = Effect.fnUntraced(function* (
        _: typeof identity.Type,
        {
          ApiId: apiId,
          TypeName: typeName,
          FieldName: fieldName,
        }: typeof props.Type,
      ) {
        const { resolver } = yield* client.getResolver({
          apiId,
          typeName,
          fieldName,
        });
        const reply = yield* Effect.fromNullishOr(resolver);
        const saved = yield* project(reply.resolverArn);

        return { outputs: saved, reply: { maxBatchSize: 0, ...reply, apiId } };
      });
      const { settings, lifecycle } = yield* appSyncResource(
        props,
        identity,
        read,
        (a, b) => a.ResolverArn === b.ResolverArn,
      );
      return lifecycle.direct({
        checkpoint: identity,
        prepare: (node, update) =>
          settings(node, update, { MaxBatchSize: 0 }).pipe(
            Effect.flatMap(text.templates),
            Effect.flatMap(Schema.decodeUnknownEffect(resolver)),
          ),
        create: (request) =>
          client
            .createResolver(request)
            .pipe(
              Effect.flatMap(({ resolver }) => project(resolver?.resolverArn)),
            ),
        update: (request) => client.updateResolver(request),
        matches: (request, { reply }) => containsSettings(request, reply),
        destroy: (_, seen) =>
          Schema.decodeUnknownEffect(DeleteResolverRequest)(seen.reply).pipe(
            Effect.flatMap((request) => client.deleteResolver(request)),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    AppSyncResolverPolicy,
    AppSyncResolverPolicy.make,
  );
}
