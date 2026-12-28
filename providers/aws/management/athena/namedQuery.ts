import { makeAthenaClient } from "@nomoss/aws-sdk/athena";
import {
  CreateNamedQueryInput,
  GetNamedQueryInput,
  NamedQuery,
} from "@nomoss/aws-sdk/athena/schemas";
import { Context, Data, Effect, Layer, Schema, Stream } from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSNamedQueryRequestSchema } from "../../generated/resources/athena/namedquery.js";
import { makeAwsCreateAttempt } from "../createAttempt.js";

const identity = Schema.Struct({
  NamedQueryId: GetNamedQueryInput.fields.NamedQueryId.pipe(
    Schema.brand("AwsAthenaNamedQueryId"),
  ),
});

const observation = identity.pipe(
  Schema.fieldsAssign({ query: Schema.optionalKey(Schema.toType(NamedQuery)) }),
);

class NamedQueryReplayUnavailable extends Data.TaggedError(
  "NamedQueryReplayUnavailable",
)<{
  readonly logicalId: string;
}> {
  override get message() {
    return `Athena cannot replay creation of "${this.logicalId}" with this request and AWS target.`;
  }
}

/**
 * The AthenaNamedQueryPolicy service uses the query ID to distinguish saved
 * queries with identical names. GetNamedQuery reports InvalidRequestException
 * for several conditions. Only the workgroup's full query list can confirm
 * that an ID is absent.
 *
 * @see ../../../../refs/aws-api-models/models/athena/service/2017-05-18/athena-2017-05-18.json (CreateNamedQueryInput, GetNamedQuery, ListNamedQueries)
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (filter, runHead)
 */
export class AthenaNamedQueryPolicy extends Context.Service<AthenaNamedQueryPolicy>()(
  "@nomoss/aws-provider/management/athena/namedQuery/AthenaNamedQueryPolicy",
  {
    make: Effect.gen(function* () {
      const athena = yield* makeAthenaClient;
      const resources = yield* ResourceLifecycle;
      const model = yield* ResourceModel;
      const attempt = yield* makeAwsCreateAttempt(
        (logicalId) => new NamedQueryReplayUnavailable({ logicalId }),
      );

      const declared = (node: ResourceNode) =>
        model.decodeProps(node, AWSNamedQueryRequestSchema);

      const lookup = Effect.fnUntraced(function* (
        { NamedQueryId }: typeof identity.Type,
        node: ResourceNode,
      ) {
        const { WorkGroup } = yield* declared(node);

        return yield* athena
          .listNamedQueriesPages({ WorkGroup: WorkGroup ?? "primary" })
          .pipe(
            Stream.flatMap(({ NamedQueryIds }) =>
              Stream.fromIterable(NamedQueryIds ?? []),
            ),
            Stream.filter((id) => id === NamedQueryId),
            Stream.mapEffect(() =>
              athena.getNamedQuery({ NamedQueryId }).pipe(
                Effect.flatMap(({ NamedQuery: query }) =>
                  Schema.decodeUnknownEffect(observation)({
                    NamedQueryId: query?.NamedQueryId,
                    query,
                  }),
                ),
              ),
            ),
            Stream.runHead,
          );
      });

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: ({ NamedQueryId }) => ({ NamedQueryId }),
        },
        "2 minutes",
      );

      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const props = yield* declared(node);
        const request = yield* Schema.decodeEffect(CreateNamedQueryInput)({
          ...props,
          Name: props.Name ?? node.key.logicalId,
          WorkGroup: props.WorkGroup ?? "primary",
        });

        return { node, request };
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: Effect.fnUntraced(function* ({ node, request }) {
          const creation = yield* attempt(node, request);
          yield* creation.record;

          return yield* athena
            .createNamedQuery({
              ...request,
              ClientRequestToken: creation.token,
            })
            .pipe(Effect.flatMap(Schema.decodeUnknownEffect(identity)));
        }),
        matches: ({ request }, { query }) =>
          query?.Name === request.Name &&
          query.Database === request.Database &&
          query.Description === request.Description &&
          query.QueryString === request.QueryString &&
          (query.WorkGroup ?? "primary") === request.WorkGroup,
        destroy: ({ NamedQueryId }) =>
          athena.deleteNamedQuery({ NamedQueryId }),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    AthenaNamedQueryPolicy,
    AthenaNamedQueryPolicy.make,
  );
}
