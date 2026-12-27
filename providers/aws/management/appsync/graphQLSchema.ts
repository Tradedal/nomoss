import { makeAppSyncClient } from "@nomoss/aws-sdk/appsync";
import {
  Context,
  Effect,
  Function as Fn,
  Layer,
  Option,
  Schema,
  Stream,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import {
  AWSGraphQLSchemaOutputsSchema as outputs,
  AWSGraphQLSchemaRequestSchema as props,
} from "../../generated/resources/appsync/graphqlschema.js";
import { appSyncText } from "./requests.js";
import { AppSyncFailure, absent } from "./resource.js";

const identity = outputs.pipe(
  Schema.fieldsAssign({
    Id: Schema.requiredKey(outputs.fields.Id).pipe(
      Schema.brand("AppSyncSchemaApiId"),
    ),
  }),
);

/**
 * A schema installation belongs to its API. AppSync has no operation
 * to delete a schema independently. Withdrawal retires the installation
 * record and leaves the live schema available until API deletion.
 * Resolvers can use the installation ID to wait for compilation.
 *
 * @see ../../../../refs/aws-api-models/models/appsync/service/2017-07-25/appsync-2017-07-25.json (StartSchemaCreation, GetSchemaCreationStatus, DeleteGraphqlApi)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (create, remove and isRetired)
 */
export class AppSyncGraphQLSchemaPolicy extends Context.Service<AppSyncGraphQLSchemaPolicy>()(
  "@nomoss/aws-provider/management/appsync/graphQLSchema/AppSyncGraphQLSchemaPolicy",
  {
    make: Effect.gen(function* () {
      const client = yield* makeAppSyncClient;
      const resources = yield* ResourceLifecycle;
      const model = yield* ResourceModel;
      const text = yield* appSyncText;
      const lookup = ({ Id: apiId }: typeof identity.Type) =>
        client.getSchemaCreationStatus({ apiId }).pipe(
          Effect.map(({ status }) =>
            Option.liftPredicate(
              { Id: apiId, status: status ?? "NOT_APPLICABLE" },
              (seen) => seen.status !== "NOT_APPLICABLE",
            ),
          ),
          Effect.catchIf(absent, () => Effect.succeedNone),
        );
      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: ({ Id }) => ({ Id }),
          confirmationFailure: ({ status }) =>
            Option.liftPredicate(
              new AppSyncFailure({
                message: "AppSync rejected the GraphQL schema.",
              }),
              () => status === "FAILED",
            ),
        },
        "5 minutes",
      );
      const install = Effect.fnUntraced(function* (node: ResourceNode) {
        const { ApiId, Definition, DefinitionS3Location } =
          yield* model.decodeProps(node, props);
        const source = yield* text.source(Definition, DefinitionS3Location);
        const schema = yield* Schema.decodeUnknownEffect(Schema.NonEmptyString)(
          source,
        );
        const definition = yield* Schema.encodeEffect(Schema.StringFromBase64)(
          schema,
        );
        const saved = yield* Schema.decodeEffect(identity)({ Id: ApiId });

        const { status } = yield* client.startSchemaCreation({
          apiId: ApiId,
          definition,
        });

        return { ...saved, status: status ?? "PROCESSING" };
      });
      const ready = (status?: string) =>
        status === "SUCCESS" || status === "ACTIVE";
      const create = Effect.fnUntraced(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const { observed } = yield* lifecycle.create(node, install(node), {
          checkpoint: identity.pipe(
            Schema.fieldsAssign({
              status: Schema.String.pipe(
                Schema.withDecodingDefaultKey(Effect.succeed("PROCESSING")),
              ),
            }),
          ),
          matches: (_, seen) => ready(seen.status),
        });

        return lifecycle.created(observed);
      });
      const update = Effect.fnUntraced(function* ({
        node,
        current,
      }: ResourceUpdate) {
        yield* lifecycle.readForUpdate(current);
        yield* install(node);

        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filter(({ outputs }) => ready(outputs.status)),
          lifecycle.confirmUpdate,
        );
      });
      const release = lifecycle.remove(() => Effect.void, Fn.constTrue);
      const execute = Effect.fn("AppSyncGraphQLSchema.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: lifecycle.observe,
            Update: update,
            Destroy: release,
          }),
        ),
      );
      return { execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    AppSyncGraphQLSchemaPolicy,
    AppSyncGraphQLSchemaPolicy.make,
  );
}
