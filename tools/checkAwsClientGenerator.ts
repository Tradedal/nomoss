import { NodePath, NodeRuntime } from "@effect/platform-node";
import { Array as Arr, Data, Effect, Option, Path } from "effect";
import { Node, Project } from "ts-morph";

// The codec source pattern flags member access such as `Schema.Struct` and
// `AwsXml.element` inside literals. An import name such as `Schema` is allowed.
const codecSource = /\b(?:Schema|AwsXml)\s*\./;

class AwsClientGeneratorCheckError extends Data.TaggedError(
  "AwsClientGeneratorCheckError",
)<{ readonly message: string }> {}

Effect.gen(function* () {
  const path = yield* Path.Path;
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

    return Option.fromUndefinedOr(sourceText).pipe(
      Option.map(
        (node) =>
          `${filePath}:${node.getStartLineNumber()} writes a codec expression as source text`,
      ),
      Option.toArray,
    );
  });

  yield* Effect.fail(
    new AwsClientGeneratorCheckError({ message: violations.join("\n") }),
  ).pipe(Effect.when(Effect.succeed(Arr.isArrayNonEmpty(violations))));
}).pipe(Effect.provide(NodePath.layer), NodeRuntime.runMain);
