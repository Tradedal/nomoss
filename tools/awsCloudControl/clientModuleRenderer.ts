import {
  Array as Arr,
  Context,
  Effect,
  Iterable,
  Match,
  MutableHashMap,
  MutableHashSet,
  Option,
  Order,
  Path,
  pipe,
  Record,
} from "effect";
import { Node, Project, type SourceFile, SyntaxKind, ts } from "ts-morph";
import { addSchemaModuleImports } from "../codegen/schemaModuleImports.js";
import { print } from "../codegen/typeScriptNodes.js";
import type {
  ClientModuleDefinition,
  TypeScriptFileDefinition,
} from "./clientModuleDefinition.js";

/**
 * A global, a generated declaration or another import may already use the
 * export's name. In that case, type and value references must use the same
 * local alias.
 *
 * @see ../../node_modules/ts-morph/lib/ts-morph.d.ts (Node.getSymbolsInScope and ImportDeclaration.addNamedImports)
 * @see ../../refs/effect/packages/effect/src/Iterable.ts (range and findFirst)
 */
const nameModuleImports = (file: SourceFile) => {
  const namespaces = Record.fromEntries(
    Arr.getSomes(
      Arr.map(file.getImportDeclarations(), (declaration) =>
        Option.map(
          Option.fromUndefinedOr(declaration.getNamespaceImport()),
          (identifier) => [identifier.getText(), true] as const,
        ),
      ),
    ),
  );

  const occupied = MutableHashSet.fromIterable(
    file
      .getSymbolsInScope(
        ts.SymbolFlags.Value | ts.SymbolFlags.Type | ts.SymbolFlags.Alias,
      )
      .map((symbol) => symbol.getName())
      .filter((name) => !Record.has(namespaces, name)),
  );
  const bindings = MutableHashMap.empty<readonly [string, string], string>();

  const binding = (namespace: string, member: string) => {
    const key = [namespace, member] as const;

    return MutableHashMap.get(bindings, key).pipe(
      Option.getOrElse(() => {
        const prefix = `${namespace}_${member}`;
        const name = pipe(
          Iterable.range(2),
          Iterable.map((index) => `${prefix}_${index}`),
          Iterable.prepend(prefix),
          Iterable.prepend(member),
          Iterable.findFirst(
            (candidate) => !MutableHashSet.has(occupied, candidate),
          ),
          Option.getOrThrow,
        );

        MutableHashSet.add(occupied, name);
        MutableHashMap.set(bindings, key, name);

        return name;
      }),
    );
  };

  const uses = Arr.flatMap(
    file.getDescendantsOfKind(SyntaxKind.Identifier),
    (identifier) => {
      const namespace = identifier.getText();
      const parent = identifier.getParent();
      const reference = Match.value(parent).pipe(
        Match.when(Node.isPropertyAccessExpression, (access) =>
          Option.liftPredicate(
            { member: access.getName(), typeOnly: false, node: access },
            () => access.getExpression() === identifier,
          ),
        ),
        Match.when(Node.isQualifiedName, (qualified) =>
          Option.liftPredicate(
            {
              member: qualified.getRight().getText(),
              typeOnly: true,
              node: qualified,
            },
            () => qualified.getLeft() === identifier,
          ),
        ),
        Match.orElse(() => Option.none()),
      );

      return reference.pipe(
        Option.filter(() => Record.has(namespaces, namespace)),
        Option.map(({ member, node, typeOnly }) => ({
          namespace,
          member,
          alias: binding(namespace, member),
          typeOnly,
          start: node.getStart(),
          end: node.getEnd(),
        })),
        Option.toArray,
      );
    },
  );
  const source = file.getFullText();
  const ordered = Arr.sort(
    uses,
    Order.mapInput(Order.Number, (use: (typeof uses)[number]) => use.start),
  );
  const [end, parts] = Arr.mapAccum(
    ordered,
    0,
    (cursor, { start, end, alias }) =>
      [end, source.substring(cursor, start) + alias] as const,
  );
  file.replaceText([0, source.length], parts.join("") + source.substring(end));
  const importedMembers = Arr.groupBy(uses, ({ namespace }) => namespace);
  Arr.forEach(file.getImportDeclarations(), (declaration) => {
    Option.fromUndefinedOr(declaration.getNamespaceImport()).pipe(
      Option.map((namespace) => {
        const members = importedMembers[namespace.getText()] ?? [];
        const imports = Record.collect(
          Arr.groupBy(members, ({ alias }) => alias),
          (alias, references) => ({
            alias: Option.getOrUndefined(
              Option.liftPredicate(
                alias,
                (name) => name !== references[0].member,
              ),
            ),
            name: references[0].member,
            isTypeOnly: Arr.every(references, ({ typeOnly }) => typeOnly),
          }),
        );

        return Arr.match(imports, {
          onEmpty: () => declaration.remove(),
          onNonEmpty: (imports) => {
            declaration.removeNamespaceImport();
            return declaration.addNamedImports(imports);
          },
        });
      }),
    );
  });

  return file;
};

/**
 * The AwsClientModuleRenderer service can render a definition again with
 * the same schema names. Callers can inspect the source before submitting
 * the entry and companions for validation together.
 */
export class AwsClientModuleRenderer extends Context.Service<AwsClientModuleRenderer>()(
  "nomoss/tools/awsCloudControl/clientModuleRenderer/AwsClientModuleRenderer",
  {
    make: Effect.gen(function* () {
      const path = yield* Path.Path;
      const entryProject = new Project({ useInMemoryFileSystem: true });

      const renderFile = ({
        name,
        imports,
        declarations,
      }: TypeScriptFileDefinition) => {
        const sections = Arr.flatten([
          [Arr.join(Arr.map(imports, print), "\n")],
          Arr.map(declarations, print),
        ]);

        const source = `${Arr.join(
          Arr.filter(sections, (section) => section !== ""),
          "\n\n",
        )}\n`;

        return { name, source };
      };

      const renderClientModule = (definition: ClientModuleDefinition) => {
        const entry = renderFile(definition.entry);
        const source = nameModuleImports(
          entryProject.createSourceFile(entry.name, entry.source, {
            overwrite: true,
          }),
        )
          .organizeImports()
          .getFullText();
        const rendered = Arr.map(definition.dependencies, renderFile);
        const dependencies = Arr.map(rendered, ({ name, source }) => {
          const module = entryProject.createSourceFile(name, source, {
            overwrite: true,
          });

          Option.fromUndefinedOr(definition.schemaOwners).pipe(
            Option.map((owners) =>
              addSchemaModuleImports(path, module, owners),
            ),
          );

          return {
            name,
            source: nameModuleImports(module).organizeImports().getFullText(),
          };
        });

        return {
          entry: { ...entry, source },
          dependencies,
          stats: definition.stats,
        };
      };

      return { renderClientModule };
    }),
  },
) {}
