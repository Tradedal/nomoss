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
  const model = project.addSourceFileAtPath(
    "providers/aws/sdk/client-core/awsClientModel.ts",
  );
  const schema = model.getVariableDeclarationOrThrow("AwsQueryShape");
  const shape = schema
    .getType()
    .getPropertyOrThrow("Type")
    .getTypeAtLocation(schema);

  yield* Effect.fail(
    new AwsClientGeneratorCheckError({
      message: "Unable to resolve the Smithy shape union",
    }),
  ).pipe(Effect.when(Effect.sync(() => !shape.isUnion())));

  const violations = Arr.flatMap(files, (file) => {
    const filePath = path.relative(".", file.getFilePath());
    const report = (reason: string) => (node: Node) =>
      `${filePath}:${node.getStartLineNumber()} ${reason}`;

    const interpreter = file.getFirstDescendant((node) =>
      Option.liftPredicate(
        node,
        (entry) =>
          Node.isParameterDeclaration(entry) ||
          Node.isVariableDeclaration(entry),
      ).pipe(
        Option.map((declaration) => declaration.getType()),
        Option.exists(
          (type) =>
            !type.isAny() && !type.isNever() && type.isAssignableTo(shape),
        ),
      ),
    );

    const sourceText = file.getFirstDescendant(
      (node) =>
        (Node.isStringLiteral(node) ||
          Node.isNoSubstitutionTemplateLiteral(node) ||
          Node.isTemplateHead(node) ||
          Node.isTemplateMiddle(node) ||
          Node.isTemplateTail(node)) &&
        codecSource.test(node.getLiteralText()),
    );

    return Arr.getSomes([
      Option.fromUndefinedOr(interpreter).pipe(
        Option.map(report("consumes a Smithy shape in the generator")),
      ),
      Option.fromUndefinedOr(sourceText).pipe(
        Option.map(report("writes a codec expression as source text")),
      ),
    ]);
  });

  yield* Effect.fail(
    new AwsClientGeneratorCheckError({ message: violations.join("\n") }),
  ).pipe(Effect.when(Effect.succeed(Arr.isArrayNonEmpty(violations))));
}).pipe(Effect.provide(NodePath.layer), NodeRuntime.runMain);
