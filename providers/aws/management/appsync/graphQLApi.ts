import { makeAppSyncClient } from "@nomoss/aws-sdk/appsync";
import {
  type GraphqlApi,
  UpdateGraphqlApiRequest,
} from "@nomoss/aws-sdk/appsync/schemas";
import {
  Context,
  Effect,
  Equal,
  Layer,
  type Option,
  Predicate,
  Record,
  Schema,
} from "effect";
import type { ResourceNode } from "nomoss/core/resource/model";
import type { ResourceUpdate } from "nomoss/core/resource/resourceLifecycle";
import {
  AWSGraphQLApiOutputsSchema as outputs,
  AWSGraphQLApiRequestSchema as props,
} from "../../generated/resources/appsync/graphqlapi.js";
import { containsSettings } from "../resourceRequest.js";
import { graphql } from "./requests.js";
import { appSyncResource, appSyncTags } from "./resource.js";

const identity = outputs.pipe(
  Schema.fieldsAssign({
    ApiId: Schema.requiredKey(outputs.fields.ApiId).pipe(
      Schema.brand("AppSyncGraphQLApiId"),
    ),
    Arn: Schema.requiredKey(outputs.fields.Arn),
  }),
);
const project = (api: GraphqlApi) =>
  Schema.decodeUnknownEffect(identity)(
    Record.filter(
      {
        ApiId: api.apiId,
        Arn: api.arn,
        GraphQLEndpointArn: api.arn && `${api.arn}/graphql`,
        GraphQLUrl: api.uris?.GRAPHQL,
        GraphQLDns: api.dns?.GRAPHQL,
        RealtimeDns: api.dns?.REALTIME,
        RealtimeUrl: api.uris?.REALTIME,
      },
      Predicate.isNotUndefined,
    ),
  );

/**
 * AppSync updates environment variables separately from authorization.
 * An empty variable map clears the values previously managed by the stack.
 *
 * @see ../../../../refs/aws-api-models/models/appsync/service/2017-07-25/appsync-2017-07-25.json (GetGraphqlApi, PutGraphqlApiEnvironmentVariables, UpdateGraphqlApi)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (direct)
 */
export class AppSyncGraphQLApiPolicy extends Context.Service<AppSyncGraphQLApiPolicy>()(
  "@nomoss/aws-provider/management/appsync/graphQLApi/AppSyncGraphQLApiPolicy",
  {
    make: Effect.gen(function* () {
      const client = yield* makeAppSyncClient;
      const tags = yield* appSyncTags;
      const read = Effect.fnUntraced(function* ({
        ApiId: apiId,
      }: typeof identity.Type) {
        const { graphqlApi } = yield* client.getGraphqlApi({ apiId });
        const api = yield* Effect.fromNullishOr(graphqlApi);
        const { environmentVariables } =
          yield* client.getGraphqlApiEnvironmentVariables({ apiId });
        const saved = yield* project(api);

        return {
          outputs: saved,
          reply: { api, environmentVariables: environmentVariables ?? {} },
        };
      });
      const { settings, lifecycle } = yield* appSyncResource(
        props,
        identity,
        read,
        (a, b) => a.ApiId === b.ApiId && a.Arn === b.Arn,
      );

      const prepare = Effect.fnUntraced(function* (
        node: ResourceNode,
        change: Option.Option<ResourceUpdate>,
      ) {
        const { Tags, EnvironmentVariables, ...configuration } =
          yield* settings(node, change, {
            QueryDepthLimit: 0,
            ResolverCountLimit: 0,
            AdditionalAuthenticationProviders: [],
            XrayEnabled: false,
            IntrospectionConfig: "ENABLED",
            EnvironmentVariables: {},
          });
        const owned = yield* tags(Tags, change);
        const request =
          yield* Schema.decodeUnknownEffect(graphql)(configuration);

        const variables = EnvironmentVariables ?? {};
        const managesVariables = EnvironmentVariables !== undefined;
        const configure = (apiId: string) =>
          client
            .putGraphqlApiEnvironmentVariables({
              apiId,
              environmentVariables: variables,
            })
            .pipe(Effect.when(Effect.succeed(managesVariables)));

        return {
          owned,
          request,
          configure,
          matchesVariables: (actual: Readonly<Record<string, string>>) =>
            !managesVariables || Equal.equals(variables, actual),
        };
      });
      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: ({ request, owned }) =>
          client.createGraphqlApi({ ...request, ...owned.create }).pipe(
            Effect.flatMap(({ graphqlApi }) =>
              Effect.fromNullishOr(graphqlApi),
            ),
            Effect.flatMap(project),
          ),
        configureAfterCreate: ({ configure }, { ApiId }) => configure(ApiId),
        update: Effect.fnUntraced(function* (
          { request, configure, owned },
          seen,
        ) {
          const update = yield* Schema.decodeEffect(UpdateGraphqlApiRequest)({
            ...request,
            apiId: seen.ApiId,
          });
          yield* client.updateGraphqlApi(update);
          yield* configure(seen.ApiId);
          yield* owned.apply(seen.Arn, seen.reply?.api.tags);
        }),
        matches: ({ request, owned, matchesVariables }, { reply }) =>
          reply !== undefined &&
          containsSettings(request, reply.api) &&
          owned.matches(reply.api.tags) &&
          matchesVariables(reply.environmentVariables),
        destroy: ({ ApiId: apiId }) => client.deleteGraphqlApi({ apiId }),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    AppSyncGraphQLApiPolicy,
    AppSyncGraphQLApiPolicy.make,
  );
}
