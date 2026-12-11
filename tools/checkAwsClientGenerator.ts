import { NodePath, NodeRuntime } from "@effect/platform-node";
import {
  Array as Arr,
  Data,
  Effect,
  Match,
  Option,
  Path,
  Record,
} from "effect";
import { Node, Project } from "ts-morph";

// The codec source pattern flags member access such as `Schema.Struct` inside
// literals. The .ts suffix in a reference to Schema.ts does not name an export.
const codecSource = /\b(?:Schema|AwsXml)\s*\.(?!ts\b)/;

/**
 * Each allowance covers the existing accesses in one reviewed operation.
 * Extracting an access into another named function or adding another access
 * in that operation requires its own review.
 */
const approvedSchemaAccesses: Readonly<Record<string, number>> = {
  "tools/awsCloudControl/clientModelReader.ts:projectJsonSchema:propertySignatures": 1,
  "tools/awsCloudControl/clientModelReader.ts:projectStructure:propertySignatures": 1,
  "tools/awsCloudControl/clientModelReader.ts:prepare:types": 1,
  "tools/awsCloudControl/restXmlModelReader.ts:xmlSchemaMember:propertySignatures": 1,
  "tools/awsCloudControl/restXmlModelReader.ts:readEvent:propertySignatures": 1,
  "tools/codegen/resourceInputSchemas.ts:transformResourcePaths:propertySignatures": 1,
  "tools/codegen/resourceInputSchemas.ts:transformResourcePaths:types": 1,
  "tools/codegen/schemaExpressionEmitter.ts:emitShape:propertySignatures": 1,
  "tools/codegen/schemaExpressionEmitter.ts:emitShape:types": 1,
};

/**
 * A TypeScript property symbol identifies Effect's structural schema fields
 * even when the generator renames the receiver. Operation arrays and other
 * objects may have identically named fields with different declarations.
 *
 * @see ../refs/effect/packages/effect/src/SchemaRepresentation.ts (Objects and Union)
 * @see ../refs/effect/packages/effect/src/SchemaAST.ts (Objects and Union)
 * @see ../node_modules/ts-morph/lib/ts-morph.d.ts (Type.getProperty)
 */
const schemaAccess = (node: Node) => {
  const access = Option.firstSomeOf([
    Option.liftPredicate(node, Node.isPropertyAccessExpression).pipe(
      Option.map((access) => ({
        name: access.getName(),
        receiver: access.getExpression(),
      })),
    ),
    Option.liftPredicate(node, Node.isElementAccessExpression).pipe(
      Option.flatMap((access) =>
        Option.fromUndefinedOr(access.getArgumentExpression()).pipe(
          Option.filter(Node.isStringLiteral),
          Option.map((key) => ({
            name: key.getLiteralText(),
            receiver: access.getExpression(),
          })),
        ),
      ),
    ),
    Option.liftPredicate(node, Node.isBindingElement).pipe(
      Option.flatMap((binding) => {
        const key = binding.getPropertyNameNode() ?? binding.getNameNode();
        const receiver = binding.getParent();

        return Option.liftPredicate(key, Node.isIdentifier).pipe(
          Option.map((key) => ({ name: key.getText(), receiver })),
        );
      }),
    ),
  ]);

  return access.pipe(
    Option.filter(
      ({ name, receiver }) =>
        (name === "propertySignatures" || name === "types") &&
        (receiver
          .getType()
          .getProperty(name)
          ?.getDeclarations()
          .some((declaration) => {
            const file = declaration.getSourceFile().getFilePath();

            return (
              file.endsWith("/effect/dist/SchemaRepresentation.d.ts") ||
              file.endsWith("/effect/dist/SchemaAST.d.ts")
            );
          }) ??
          false),
    ),
    Option.map(({ name }) => {
      const owner = node.getFirstAncestor(
        (ancestor) =>
          Node.isFunctionDeclaration(ancestor) ||
          (Node.isVariableDeclaration(ancestor) &&
            (Node.isArrowFunction(ancestor.getInitializer()) ||
              Node.isFunctionExpression(ancestor.getInitializer()))),
      );
      const operation = Match.value(owner).pipe(
        Match.when(Node.isVariableDeclaration, (declaration) =>
          declaration.getName(),
        ),
        Match.when(Node.isFunctionDeclaration, (declaration) =>
          declaration.getName(),
        ),
        Match.orElse(() => undefined),
      );

      return {
        name,
        operation: operation ?? "<module>",
        line: node.getStartLineNumber(),
      };
    }),
  );
};

class AwsClientGeneratorCheckError extends Data.TaggedError(
  "AwsClientGeneratorCheckError",
)<{ readonly message: string }> {}

Path.Path.use((path) => {
  const project = new Project({
    tsConfigFilePath: "tsconfig.json",
    skipAddingFilesFromTsConfig: true,
  });
  const files = project.addSourceFilesAtPaths([
    "tools/awsCloudControl/**/*.ts",
    "tools/awsServiceResources/**/*.ts",
    "tools/codegen/**/*.ts",
  ]);

  const violations = Arr.flatMap(files, (file) => {
    const filePath = path.relative(".", file.getFilePath());
    const sourceText = file.getFirstDescendant(
      (node) =>
        (Node.isStringLiteral(node) ||
          Node.isNoSubstitutionTemplateLiteral(node) ||
          Node.isTemplateHead(node) ||
          Node.isTemplateMiddle(node) ||
          Node.isTemplateTail(node)) &&
        codecSource.test(node.getLiteralText()),
    );

    const rawCode = Option.fromUndefinedOr(sourceText).pipe(
      Option.map(
        (node) =>
          `${filePath}:${node.getStartLineNumber()} writes a codec expression as source text`,
      ),
      Option.toArray,
    );

    const accessGroups = Arr.groupBy(
      Arr.getSomes(Arr.map(file.getDescendants(), schemaAccess)),
      ({ name, operation }) => `${filePath}:${operation}:${name}`,
    );
    const structuralWalks = Record.collect(accessGroups, (key, accesses) =>
      Arr.map(
        Arr.drop(accesses, approvedSchemaAccesses[key] ?? 0),
        ({ line, name }) =>
          `${filePath}:${line} reads Effect schema ${name} outside its reviewed allowance. Extend the existing member metadata or projection hook; see docs/development/effect-native-development.md (Change a provider generator).`,
      ),
    );

    return Arr.appendAll(rawCode, Arr.flatten(structuralWalks));
  });

  return Effect.fail(
    new AwsClientGeneratorCheckError({ message: violations.join("\n") }),
  ).pipe(Effect.when(Effect.succeed(Arr.isArrayNonEmpty(violations))));
}).pipe(Effect.provide(NodePath.layer), NodeRuntime.runMain);
