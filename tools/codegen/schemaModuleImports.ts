import {
  Array as Arr,
  Effect,
  HashSet,
  Match,
  Option,
  type Path,
  Record,
  String as Str,
} from "effect";
import { Node, Project, type SourceFile, ts } from "ts-morph";

/**
 * Both Effect generators emit a namespace import for Schema. The repository
 * requires generated clients to import Schema by name from effect.
 *
 * @see ../../refs/effect/packages/tools/openapi-generator/src/HttpApiTransformer.ts (imports)
 * @see ../../node_modules/effect/src/Codegen.ts (Module.addSchemas)
 * @see ../../node_modules/ts-morph/lib/ts-morph.d.ts (ImportDeclaration)
 */
export const useEffectBarrel = Effect.fn("SchemaModuleImports.useEffectBarrel")(
  (source: string) =>
    Effect.try(() => {
      const project = new Project({ useInMemoryFileSystem: true });
      const module = project.createSourceFile("generated.ts", source);
      const importDeclaration =
        module.getImportDeclarationOrThrow("effect/Schema");

      importDeclaration
        .setModuleSpecifier("effect")
        .removeNamespaceImport()
        .addNamedImport("Schema");

      return module.getFullText();
    }),
);

/**
 * Imports use the schema emitter's allocation of names to files. A reference
 * used only in a type needs no runtime dependency on its validator.
 *
 * @see ../../node_modules/ts-morph/lib/ts-morph.d.ts (SourceFile.addImportDeclarations and Node.isTypeNode)
 */
export const addSchemaModuleImports = (
  path: Path.Path,
  module: SourceFile,
  owners: Readonly<Record<string, string>>,
) => {
  const current = path.relative("/", module.getFilePath());
  const importedNames = HashSet.fromIterable(
    Arr.flatMap(module.getImportDeclarations(), (declaration) =>
      Arr.map(declaration.getNamedImports(), (binding) => binding.getName()),
    ),
  );
  const references = Arr.flatMap(
    module.getDescendantsOfKind(ts.SyntaxKind.Identifier),
    (node) => {
      const name = node.getText();

      return Record.get(owners, name).pipe(
        Option.filter(
          (owner) => owner !== current && !HashSet.has(importedNames, name),
        ),
        Option.map((owner) => ({
          owner,
          name,
          typeOnly: Arr.some(node.getAncestors(), Node.isTypeNode),
        })),
        Option.toArray,
      );
    },
  );

  module.addImportDeclarations(
    Arr.map(
      Record.toEntries(Arr.groupBy(references, ({ owner }) => owner)),
      ([owner, bindings]) => {
        const relative = path.relative(path.dirname(current), owner);
        const specifier = Match.value(Str.startsWith(".")(relative)).pipe(
          Match.when(true, () => relative),
          Match.orElse(() => `./${relative}`),
        );

        return {
          moduleSpecifier: Str.replace(
            /\.ts$/,
            ".js",
          )(Str.replaceAll(path.sep, "/")(specifier)),
          namedImports: Arr.map(
            Record.toEntries(Arr.groupBy(bindings, ({ name }) => name)),
            ([name, uses]) => ({
              name,
              isTypeOnly: Arr.every(uses, ({ typeOnly }) => typeOnly),
            }),
          ),
        };
      },
    ),
  );
};
