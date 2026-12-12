import {
  Array as Arr,
  HashSet,
  Match,
  Option,
  type Path,
  Record,
  String as Str,
} from "effect";
import { Node, type SourceFile, ts } from "ts-morph";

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
