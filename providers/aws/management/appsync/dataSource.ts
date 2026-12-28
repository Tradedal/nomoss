import { makeAppSyncClient } from "@nomoss/aws-sdk/appsync";
import type { DataSource } from "@nomoss/aws-sdk/appsync/schemas";
import { Context, Effect, Equal, Layer, Schema } from "effect";
import {
  AWSDataSourceOutputsSchema as outputs,
  AWSDataSourceRequestSchema as props,
} from "../../generated/resources/appsync/datasource.js";
import { containsSettings } from "../resourceRequest.js";
import { dataSource } from "./requests.js";
import { appSyncResource } from "./resource.js";

const identity = outputs.pipe(
  Schema.fieldsAssign({
    DataSourceArn: Schema.requiredKey(outputs.fields.DataSourceArn).pipe(
      Schema.brand("AppSyncDataSourceArn"),
    ),
    Name: Schema.NonEmptyString,
  }),
);
const project = (source: DataSource) =>
  Schema.decodeUnknownEffect(identity)({
    Name: source.name,
    DataSourceArn: source.dataSourceArn,
  });

/**
 * Resolvers and functions bind to a data source by name. The ARN
 * distinguishes sources with the same name under different APIs.
 *
 * @see ../../../../refs/aws-api-models/models/appsync/service/2017-07-25/appsync-2017-07-25.json (GetDataSource, UpdateDataSource, DeleteDataSource)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (direct)
 */
export class AppSyncDataSourcePolicy extends Context.Service<AppSyncDataSourcePolicy>()(
  "@nomoss/aws-provider/management/appsync/dataSource/AppSyncDataSourcePolicy",
  {
    make: Effect.gen(function* () {
      const client = yield* makeAppSyncClient;
      const read = Effect.fnUntraced(function* (
        _: typeof identity.Type,
        { ApiId: apiId, Name: name }: typeof props.Type,
      ) {
        const { dataSource } = yield* client.getDataSource({ apiId, name });
        const reply = yield* Effect.fromNullishOr(dataSource);
        const saved = yield* project(reply);

        return { outputs: saved, reply: { ...reply, apiId } };
      });
      const { declared, lifecycle } = yield* appSyncResource(
        props,
        identity,
        read,
        (a, b) => a.DataSourceArn === b.DataSourceArn,
      );
      return lifecycle.direct({
        checkpoint: identity,
        prepare: (node) =>
          declared(node).pipe(
            Effect.flatMap(Schema.decodeUnknownEffect(dataSource)),
          ),
        create: (request) =>
          client.createDataSource(request).pipe(
            Effect.flatMap(({ dataSource }) =>
              Effect.fromNullishOr(dataSource),
            ),
            Effect.flatMap(project),
          ),
        update: (request) => client.updateDataSource(request),
        // AppSync removes the delta table configuration when the stack
        // disables versioning. A read that still reports the old table
        // cannot confirm that update.
        // See refs/effect/packages/effect/src/Equal.ts (equals) and
        // tests/integration/aws/appsync/graphql.integration.test.ts.
        matches: (request, { reply }) =>
          containsSettings(request, reply) &&
          Equal.equals(
            request.dynamodbConfig?.deltaSyncConfig,
            reply?.dynamodbConfig?.deltaSyncConfig,
          ),
        destroy: (_, seen) =>
          Effect.fromNullishOr(seen.reply).pipe(
            Effect.flatMap(({ apiId }) =>
              client.deleteDataSource({ apiId, name: seen.Name }),
            ),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    AppSyncDataSourcePolicy,
    AppSyncDataSourcePolicy.make,
  );
}
