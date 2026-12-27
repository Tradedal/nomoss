import { makeCloudWatchLogsClient } from "@nomoss/aws-sdk/cloudwatch-logs";
import * as Api from "@nomoss/aws-sdk/cloudwatch-logs/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Effect, Equal, Layer, Schema, Stream, Struct } from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSQueryDefinitionRequestSchema } from "../../generated/resources/logs/querydefinition.js";
import { resourceRequest } from "../resourceRequest.js";

const identity = Schema.Struct({
  QueryDefinitionId: Api.QueryId.pipe(Schema.brand("AwsQueryDefinitionId")),
});

const observation = identity.pipe(
  Schema.fieldsAssign({
    query: Schema.optionalKey(Api.QueryDefinition),
  }),
);
const decode = Schema.decodeUnknownEffect(observation);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");

const requestSchema = resourceRequest(
  Api.PutQueryDefinitionRequest.mapFields(
    Struct.assign({
      parameters: Schema.optionalKey(
        Schema.Array(resourceRequest(Api.QueryParameter)),
      ),
    }),
  ),
);

/**
 * The QueryDefinitionPolicy service preserves the ID of a saved query when
 * its name changes. CloudWatch Logs creates a new query if a write omits the ID.
 *
 * @see ../../../../refs/aws-api-models/models/cloudwatch-logs/service/2014-03-28/cloudwatch-logs-2014-03-28.json (PutQueryDefinition, DescribeQueryDefinitions and DeleteQueryDefinition)
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (flatMap and runHead)
 */
export class QueryDefinitionPolicy extends Context.Service<QueryDefinitionPolicy>()(
  "@nomoss/aws-provider/management/cloudwatchLogs/queryDefinition/QueryDefinitionPolicy",
  {
    make: Effect.gen(function* () {
      const logs = yield* makeCloudWatchLogsClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ QueryDefinitionId }) =>
            logs.describeQueryDefinitionsPages({}).pipe(
              Stream.flatMap(({ queryDefinitions }) =>
                Stream.fromIterable(queryDefinitions ?? []),
              ),
              Stream.filter(
                (query) => query.queryDefinitionId === QueryDefinitionId,
              ),
              Stream.mapEffect((query) => decode({ QueryDefinitionId, query })),
              Stream.runHead,
            ),
          projectOutputs: ({ QueryDefinitionId }) => ({ QueryDefinitionId }),
        },
        "2 minutes",
      );

      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const props = yield* model.decodeProps(
          node,
          AWSQueryDefinitionRequestSchema,
        );

        return yield* Schema.decodeEffect(requestSchema)({
          ...props,
          QueryLanguage: props.QueryLanguage ?? "CWLI",
        });
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: (request) =>
          logs
            .putQueryDefinition(request)
            .pipe(
              Effect.flatMap(({ queryDefinitionId }) =>
                decode({ QueryDefinitionId: queryDefinitionId }),
              ),
            ),
        update: (request, { QueryDefinitionId }) =>
          logs.putQueryDefinition({
            ...request,
            queryDefinitionId: QueryDefinitionId,
          }),
        matches: (request, { query }) =>
          query?.name === request.name &&
          query.queryString === request.queryString &&
          (query.queryLanguage ?? "CWLI") === request.queryLanguage &&
          Equal.equals(
            query.logGroupNames ?? [],
            request.logGroupNames ?? [],
          ) &&
          Equal.equals(query.parameters ?? [], request.parameters ?? []),
        destroy: ({ QueryDefinitionId }) =>
          logs
            .deleteQueryDefinition({ queryDefinitionId: QueryDefinitionId })
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    QueryDefinitionPolicy,
    QueryDefinitionPolicy.make,
  );
}
