import { NodeServices } from "@effect/platform-node";
import { expect, layer } from "@effect/vitest";
import { Effect, FileSystem, Layer, Path, Schema } from "effect";
import { buildSchema, graphqlSync, introspectionFromSchema } from "graphql";
import { makeGenerationWorkspace } from "../../../tools/codegen/generationWorkspace.js";
import { typeScriptModulePublisherLayer } from "../../../tools/codegen/typeScriptModulePublisher.js";
import { generateGraphQL } from "../../../tools/graphql/generate.js";

layer(
  typeScriptModulePublisherLayer.pipe(Layer.provideMerge(NodeServices.layer)),
)("GraphQL documents", (it) => {
  it.effect(
    "A catalog search from introspection returns each result's details and stops at the requested category depth",
    () =>
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const path = yield* Path.Path;
        const directory = yield* makeGenerationWorkspace(fs, path, "catalog-");
        const file = path.join(directory, "schema.json");
        const schema = buildSchema(`
          interface Entry { id: ID! }
          type Category implements Entry { id: ID!, parent: Entry }
          type Product implements Entry {
            id: ID!
            title: String!
            price(currency: String!): Int!
          }
          union SearchResult = Product | Category
          type Query { search(groups: [[ID!]!]! = [["book"]]): [SearchResult!]! }
        `);
        const response = yield* Schema.encodeEffect(
          Schema.fromJsonString(Schema.Unknown),
        )({ data: introspectionFromSchema(schema) });
        yield* fs.writeFileString(file, response);

        const output = yield* generateGraphQL({ schema: file, depth: 2 });
        const source = yield* fs.readFileString(output);
        const rootValue = {
          search: ({
            groups,
          }: {
            groups: ReadonlyArray<ReadonlyArray<string>>;
          }) => [
            { __typename: "Product", id: groups[0]?.[0], title: "Atlas" },
            {
              __typename: "Category",
              id: "maps",
              parent: {
                __typename: "Category",
                id: "books",
                parent: { id: "all" },
              },
            },
          ],
        };

        const result = graphqlSync({
          schema,
          source,
          rootValue,
          operationName: "Search",
        });

        expect(result).toEqual({
          data: {
            search: [
              { __typename: "Product", id: "book", title: "Atlas" },
              {
                __typename: "Category",
                id: "maps",
                parent: { __typename: "Category", id: "books" },
              },
            ],
          },
        });
      }),
    { timeout: 30000 },
  );
});
