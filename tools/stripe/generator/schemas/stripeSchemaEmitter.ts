import {
  Array as Arr,
  Context,
  Effect,
  Layer,
  Match,
  Option,
  Record,
  String as Str,
} from "effect";
import {
  type OptionalKind,
  type Project,
  type SourceFile,
  VariableDeclarationKind,
  type VariableStatementStructure,
} from "ts-morph";
import type { CompiledSchemas } from "../../../codegen/schemaCompilation.js";

interface StripeSchemaDeclaration {
  readonly name: string;
  readonly typeName: string;
  readonly code: CompiledSchemas["codes"][number];
}

/**
 * Resource declaration inputs keep the TypeScript expressions supplied by
 * their Effect annotations, including values resolved from another resource
 * during stack execution.
 *
 * @see ../../../../node_modules/effect/src/Schema.ts (DeclarationCodeGenerationAnnotations)
 */
export class StripeSchemaEmitter extends Context.Service<StripeSchemaEmitter>()(
  "nomoss/tools/stripe/generator/schemas/stripeSchemaEmitter",
  {
    make: Effect.sync(() => {
      /**
       * The emitSchemaModule service method gives the supplied project a module
       * with the selected validators and their TypeScript types. Each
       * name must identify a shared reference or a root whose position matches
       * rootNames. Before publication, the caller must supply imports for any
       * references whose declarations belong to other modules. Roots ending
       * in Schema export their payload type without that suffix.
       */
      const emitSchemaModule = Effect.fn(
        "StripeSchemaEmitter.emitSchemaModule",
      )(function* (
        project: Project,
        modulePath: string,
        names: ReadonlyArray<string>,
        code: CompiledSchemas,
        rootNames: ReadonlyArray<string>,
      ) {
        const schemas = yield* Effect.forEach(
          names,
          Effect.fnUntraced(function* (name) {
            const schema = yield* Record.get(code.references, name).pipe(
              Option.orElse(() =>
                Arr.findFirstIndex(rootNames, (root) => root === name).pipe(
                  Option.flatMap((index) => Arr.get(code.codes, index)),
                ),
              ),
              Effect.fromOption,
            );

            const typeName = Match.value(
              Arr.contains(rootNames, name) && Str.endsWith("Schema")(name),
            ).pipe(
              Match.when(true, () => Str.substring(0, name.length - 6)(name)),
              Match.orElse(() => name),
            );

            const declaration: StripeSchemaDeclaration = {
              name,
              typeName,
              code: schema,
            };

            return declaration;
          }),
        );

        const schemaModule = project.createSourceFile(modulePath);

        /**
         * The schema module needs the escaping in Effect's compiled regular
         * expressions to remain intact. Biome can produce invalid syntax when
         * it converts those expressions to literals, so this module disables
         * that conversion.
         */
        schemaModule.addImportDeclaration({
          moduleSpecifier: "effect",
          namedImports: ["Schema"],
          leadingTrivia: (writer) =>
            writer
              .writeLine(
                "// This schema module comes from the selected resource contracts. Do not edit.",
              )
              .writeLine("")
              .writeLine(
                "// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.",
              ),
        });
        schemaModule.addStatements(code.support);

        schemaModule.addTypeAliases(
          Arr.map(schemas, (schema) => ({
            name: schema.typeName,
            isExported: true,
            type: schema.code.Type,
          })),
        );

        /**
         * The catalog schemas retain concrete constructors because resource
         * declarations use their Struct fields to create references to future
         * outputs. If these roots were deferred, callers would lose that public field API.
         */
        const runtimeDeclarations = Arr.map(schemas, (schema) => {
          const declaration: OptionalKind<VariableStatementStructure> = {
            isExported: true,
            declarationKind: VariableDeclarationKind.Const,
            declarations: [
              {
                name: schema.name,
                initializer: schema.code.runtime,
              },
            ],
          };

          return declaration;
        });

        schemaModule.addVariableStatements(runtimeDeclarations);

        const generated: SourceFile = schemaModule;

        return generated;
      });

      return { emitSchemaModule };
    }),
  },
) {}

export const stripeSchemaEmitterLayer = Layer.effect(
  StripeSchemaEmitter,
  StripeSchemaEmitter.make,
);
