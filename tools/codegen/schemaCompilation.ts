import {
  Array as Arr,
  Codegen,
  Context,
  Effect,
  Function as Fn,
  HashSet,
  JsonSchema,
  Layer,
  Match,
  Option,
  Record,
  type Schema,
  SchemaRepresentation,
  String as Str,
} from "effect";
import { Node, Project } from "ts-morph";

/**
 * The SchemaDeclarationGenerator type uses Effect's annotation contract so
 * custom declarations receive the source fragments that Effect later resolves.
 *
 * @see ../../node_modules/effect/src/Schema.ts (DeclarationCodeGenerationAnnotations)
 */
export type SchemaDeclarationGenerator = NonNullable<
  Schema.Annotations.Declaration<unknown>["toCode"]
>;

type CompiledSchema = Pick<
  ReturnType<SchemaDeclarationGenerator>,
  "runtime" | "Type"
>;

/** Provider emitters name the ordered roots and share referenced schemas in Effect's initialization order. */
export interface CompiledSchemas {
  readonly codes: ReadonlyArray<CompiledSchema>;
  readonly references: Readonly<Record<string, CompiledSchema>>;
  readonly support: ReadonlyArray<string>;
}

/**
 * Provider generators use the same Effect normalization, import, and code
 * compilation APIs. Native compiler results retain their reference and
 * artifact contracts for emission. Conversion failures retain their native
 * cause through Effect.try.
 */
export class SchemaCompilation extends Context.Service<SchemaCompilation>()(
  "nomoss/tools/codegen/schemaCompilation",
  {
    make: Effect.sync(() => {
      /**
       * Root order stays matched to the names assigned by the provider generator.
       * Shared components normalize when the importer reads them, so a focused
       * generation run does not convert unrelated provider models. A component's
       * normalized value is reused throughout that import.
       */
      const normalizeSchemas = Effect.fn("SchemaCompilation.normalizeSchemas")(
        function* (
          version: string,
          schemas: readonly [JsonSchema.JsonSchema, ...JsonSchema.JsonSchema[]],
          definitions: JsonSchema.Definitions,
        ) {
          const normalize = Match.value(Str.startsWith("3.0.")(version)).pipe(
            Match.when(true, () => JsonSchema.fromSchemaOpenApi3_0),
            Match.orElse(() => JsonSchema.fromSchemaOpenApi3_1),
          );

          const roots = yield* Effect.try(() =>
            Arr.map(schemas, (schema) => normalize(schema).schema),
          );

          const normalizeComponent = Fn.memoize(
            (schema: JsonSchema.JsonSchema) => normalize(schema).schema,
          );
          const components: JsonSchema.Definitions = Object.defineProperties(
            {},
            Record.map(definitions, (schema) => ({
              enumerable: true,
              get: () => normalizeComponent(schema),
            })),
          );

          const document: JsonSchema.MultiDocument<"draft-2020-12"> = {
            dialect: "draft-2020-12",
            schemas: roots,
            definitions: components,
          };

          return document;
        },
      );

      /**
       * Imports the normalized document through Effect, including recursive
       * references. Callers supply native import options when their emitted
       * schemas require a particular annotation or pattern policy.
       */
      const importSchemas = Effect.fn("SchemaCompilation.importSchemas")(
        function* (
          document: JsonSchema.MultiDocument<"draft-2020-12">,
          options: SchemaRepresentation.FromJsonSchemaOptions,
        ) {
          const schemas: ReturnType<
            typeof SchemaRepresentation.fromJsonSchemaMultiDocument
          > = yield* Effect.try(() =>
            SchemaRepresentation.fromJsonSchemaMultiDocument(document, options),
          );

          return schemas;
        },
      );

      /**
       * The compileSchemas service method returns validators in input order so a
       * provider can name its public schemas. Effect emits shared definitions in
       * dependency order and assigns names when declarations conflict.
       *
       * @see ../../node_modules/effect/src/Codegen.ts (Module.addSchemas and Module.print)
       */
      const compileSchemas = Effect.fn("SchemaCompilation.compileSchemas")(
        function* (
          schemas: readonly [Schema.Constraint, ...Schema.Constraint[]],
          options: SchemaRepresentation.ToRepresentationOptions = {},
        ) {
          const representations = yield* Effect.try(() =>
            SchemaRepresentation.toRepresentations(
              Arr.map(schemas, (schema) => schema.ast),
              options,
            ),
          ).pipe(Effect.withSpan("SchemaCompilation.toRepresentations"));

          // CLEANUP_Q [aws-emitter-traversals] Printing and reparsing ties schema compilation to Effect's output syntax.
          // Register the final export names with Codegen.Module.addSchemas and keep the returned bindings through emission.
          return yield* Effect.try((): CompiledSchemas => {
            const roots = representations.representations;
            const candidates = Arr.makeBy(
              roots.length + Record.size(representations.references),
              (i) => `__NomossSchemaRoot${i}`,
            );
            const rootNames = Arr.take(
              Arr.filter(
                candidates,
                (name) =>
                  !Record.has<string, SchemaRepresentation.Representation>(
                    representations.references,
                    name,
                  ),
              ),
              roots.length,
            );

            const module = new Codegen.Module();
            module.provideImport({
              module: "effect/Schema",
              kind: "Namespace",
              imported: "*",
              local: "Schema",
              typeOnly: false,
              attributes: "",
            });
            const bindings = module.addSchemas(
              Record.fromEntries(Arr.zip(rootNames, roots)),
              { references: representations.references },
            );
            const project = new Project({
              useInMemoryFileSystem: true,
              skipLoadingLibFiles: true,
            });
            const source = project.createSourceFile(
              "schemas.ts",
              module.print(),
            );
            const emittedRoots = Arr.map(
              Arr.fromIterable(bindings.values()),
              (binding) => binding.name,
            );
            const rootSet = HashSet.fromIterable(emittedRoots);

            const types = Record.fromEntries(
              Arr.map(
                source.getTypeAliases(),
                (alias) =>
                  [
                    alias.getName(),
                    alias.getTypeNodeOrThrow().getText(),
                  ] as const,
              ),
            );
            const declarations = Record.fromEntries(
              Arr.flatMap(source.getVariableDeclarations(), (declaration) =>
                Record.get(types, declaration.getName()).pipe(
                  Option.map(
                    (Type) =>
                      [
                        declaration.getName(),
                        {
                          runtime: declaration
                            .getInitializerOrThrow()
                            .getText(),
                          Type,
                        },
                      ] as const,
                  ),
                  Option.toArray,
                ),
              ),
            );

            const support = Arr.filter(source.getStatements(), (statement) =>
              Match.value(statement).pipe(
                Match.when(Node.isImportDeclaration, () => true),
                Match.when(Node.isVariableStatement, (entry) =>
                  Arr.every(
                    entry.getDeclarations(),
                    (declaration) => !Record.has(types, declaration.getName()),
                  ),
                ),
                Match.orElse(() => false),
              ),
            );

            return {
              codes: Arr.map(emittedRoots, (name) =>
                Option.getOrThrowWith(
                  Record.get(declarations, name),
                  () => new Error(`Missing compiled schema ${name}`),
                ),
              ),
              references: Record.filter(
                declarations,
                (_, name) => !HashSet.has(rootSet, name),
              ),
              support: Arr.map(support, (statement) => statement.getText()),
            };
          });
        },
      );

      return { normalizeSchemas, importSchemas, compileSchemas };
    }),
  },
) {}

/**
 * Supplies native schema compilation to provider generators without external
 * services or a separate runtime.
 */
export const schemaCompilationLayer = Layer.effect(
  SchemaCompilation,
  SchemaCompilation.make,
);
