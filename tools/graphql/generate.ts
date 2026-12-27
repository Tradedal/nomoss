import * as Generator from "@effect/graphql-generator/Generator";
import {
  Array as Arr,
  Console,
  Data,
  Effect,
  FileSystem,
  Match,
  Path,
  Schema,
} from "effect";
import {
  assertValidSchema,
  buildClientSchema,
  buildSchema,
  type IntrospectionQuery,
} from "graphql";
import { makeGenerationWorkspace } from "../codegen/generationWorkspace.js";
import { TypeScriptModulePublisher } from "../codegen/typeScriptModulePublisher.js";
import { generateStatements } from "./statements.js";

class GenerationFailed extends Data.TaggedError("GenerationFailed")<{
  readonly message: string;
}> {}

/**
 * GraphQL introspection responses may wrap the schema in `data`.
 * Keep the entire type graph for buildClientSchema to resolve. Selecting
 * just the fields used to identify the response would drop type references.
 *
 * @see ../../node_modules/graphql/utilities/buildClientSchema.d.ts (complete introspection results)
 * @see ../../refs/effect/packages/tools/graphql-generator/README.md (Configuration)
 */
const hasSchema = Schema.is(
  Schema.Struct({
    __schema: Schema.Struct({
      queryType: Schema.Struct({ name: Schema.String }),
      types: Schema.Array(Schema.JsonObject),
    }),
  }),
);
const response = Schema.declare<IntrospectionQuery>(
  (value): value is IntrospectionQuery => hasSchema(value),
);
const introspection = Schema.fromJsonString(
  Schema.Union([
    response,
    Schema.Struct({
      data: response,
      errors: Schema.optionalKey(
        Schema.Array(Schema.Json).check(Schema.isMaxLength(0)),
      ),
    }),
  ]),
);

const readSchema = Effect.fnUntraced(function* (
  source: string,
  extension: string,
) {
  const input = yield* Match.value(extension).pipe(
    Match.when(".json", () => Schema.decodeEffect(introspection)(source)),
    Match.orElse(() => Effect.succeed(source)),
  );
  return yield* Effect.try({
    try: () =>
      Match.value(input).pipe(
        Match.when(Match.string, buildSchema),
        Match.orElse((payload) => {
          const data = Match.value(payload).pipe(
            Match.when({ data: Match.defined }, ({ data }) => data),
            Match.orElse((schema) => schema),
          );
          return buildClientSchema(data);
        }),
      ),
    catch: (error) => new GenerationFailed({ message: String(error) }),
  });
});

/**
 * Effect reads operation documents from disk. Publish its TypeScript only
 * when all operations pass validation against the original schema.
 *
 * @see ../../refs/effect/packages/tools/graphql-generator/src/Generator.ts (generate and GenerateResult)
 */
export const generateGraphQL = Effect.fn("generateGraphQL")(function* ({
  schema,
  depth,
}: {
  readonly schema: string;
  readonly depth: number;
}) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const publisher = yield* TypeScriptModulePublisher;
  const file = path.resolve(schema);
  const directory = path.join(path.dirname(file), "generated");
  const source = yield* fs.readFileString(file);
  const api = yield* readSchema(source, path.extname(file));
  const statements = yield* Effect.try({
    try: () => {
      assertValidSchema(api);
      return generateStatements(api, depth);
    },
    catch: (error) => new GenerationFailed({ message: String(error) }),
  });
  const documents = "operations.graphql";
  const workspace = yield* makeGenerationWorkspace(fs, path, "graphql-");
  yield* fs.writeFileString(path.join(workspace, documents), statements);

  // @effect-diagnostics-next-line experimentalApiUsage:off
  const result = yield* Generator.generate(
    {
      schema: file,
      documents: [documents],
      shared: "schema.graphql.ts",
      importExtension: ".js",
    },
    { cwd: workspace },
  );

  const errors = Arr.filter(result.diagnostics, (d) => d.severity === "error");

  yield* Effect.forEach(result.diagnostics, (diagnostic) =>
    Console.error(
      `${diagnostic.path}:${diagnostic.line ?? 1} ${diagnostic.message}`,
    ),
  );
  yield* Effect.fail(
    new GenerationFailed({ message: "GraphQL operation validation failed." }),
  ).pipe(Effect.when(Effect.succeed(Arr.isReadonlyArrayNonEmpty(errors))));

  // Effect emits its own Schema imports and experimental GraphQL calls.
  // Keep both diagnostics local to these generated files.
  // See ../../refs/effect/packages/tools/graphql-generator/README.md (Generated files).
  const modules = Arr.map(result.files, (file) => ({
    outputPath: path.join(directory, path.basename(file.path)),
    source: `// @effect-diagnostics preferBarrelImport:off
// @effect-diagnostics experimentalApiUsage:off
${file.contents}`,
  }));
  yield* publisher.publishProject(directory, modules);
  yield* fs.writeFileString(path.join(directory, documents), statements);
  return path.relative(".", path.join(directory, documents));
}, Effect.scoped);
