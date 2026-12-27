import { NodeHttpServer, NodeRuntime } from "@effect/platform-node";
import {
  Console,
  Effect,
  FileSystem,
  Layer,
  MutableHashMap,
  Option,
  Schema,
} from "effect";
import { GraphQLClient, GraphQLProtocol } from "effect/graphql";
import { HttpServer, HttpServerRequest, HttpServerResponse } from "effect/http";
import { buildSchema, graphqlSync } from "graphql";
import {
  OperationsGraphQLGroup,
  type SaveTask,
} from "./generated/operations.graphql.js";

const request = HttpServerRequest.schemaBodyJson(
  Schema.Struct({
    query: Schema.String,
    variables: Schema.JsonObject,
  }),
);

// NodeHttpServer.layerTest opens a loopback port and supplies its HTTP client.
// The generated operations go through GraphQL's executor on every request.
// See refs/effect/ai-docs/src/52_graphql/10_basics.ts (GraphQLClient.make)
// and refs/effect/packages/effect/src/http/HttpServer.ts (serveEffect).
Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const schema = buildSchema(
    yield* fs.readFileString("examples/graphql/schema.graphql"),
  );
  const tasks = MutableHashMap.empty<string, SaveTask.Variables>();
  const rootValue = {
    saveTask(task: SaveTask.Variables) {
      MutableHashMap.set(tasks, task.id, task);
      return task;
    },
    getTask: ({ id }: { readonly id: string }) =>
      Option.getOrNull(MutableHashMap.get(tasks, id)),
  };

  yield* HttpServer.serveEffect(
    request.pipe(
      Effect.flatMap(({ query, variables }) =>
        HttpServerResponse.json(
          graphqlSync({
            schema,
            source: query,
            variableValues: variables,
            rootValue,
          }),
        ),
      ),
    ),
  );

  // See refs/effect/ai-docs/src/52_graphql/10_basics.ts (GraphQLClient.make).
  // @effect-diagnostics-next-line experimentalApiUsage:off
  const client = yield* GraphQLClient.make(OperationsGraphQLGroup);
  const { saveTask } = yield* client.SaveTask({ id: "1", title: "Pack lunch" });
  const { getTask } = yield* client.GetTask({ id: saveTask.id });

  yield* Console.log(getTask);
}).pipe(
  Effect.scoped,
  Effect.provide(
    // The loopback client supplies the origin for the relative URL.
    // See refs/effect/packages/effect/src/http/HttpServer.ts (makeTestClient).
    // @effect-diagnostics-next-line experimentalApiUsage:off
    GraphQLProtocol.layerHttp({ url: "/graphql" }).pipe(
      Layer.provideMerge(NodeHttpServer.layerTest),
    ),
  ),
  NodeRuntime.runMain,
);
