import { NodeCrypto, NodeRuntime, NodeServices } from "@effect/platform-node";
import {
  Array as Arr,
  Data,
  Effect,
  FileSystem,
  Layer,
  Path,
  Schema,
  Stream,
} from "effect";
import { ChildProcess, ChildProcessSpawner } from "effect/process";
import { Project, ts, VariableDeclarationKind } from "ts-morph";
import { SourceCorrectionRegistry } from "./codegen/catalogSchemas.js";
import { makeGenerationWorkspace } from "./codegen/generationWorkspace.js";
import {
  SourceCorrections,
  sourceCorrectionsLayer,
} from "./codegen/sourceCorrections.js";
import { SpecificationFile } from "./codegen/sourceSchemas.js";
import {
  SpecificationSources,
  specificationSourcesLayer,
} from "./codegen/specificationSources.js";
import {
  TypeScriptModulePublisher,
  typeScriptModulePublisherLayer,
} from "./codegen/typeScriptModulePublisher.js";
import {
  access,
  call,
  constant,
  identifier,
  print,
  property,
  yieldAll,
} from "./codegen/typeScriptNodes.js";

const sourcesDirectory = "tools/tastytrade/specs";
const outputDirectory = "src/providers/tastytrade/generated";

const TastytradeSources = Schema.NonEmptyArray(
  SpecificationFile.mapFields((fields) => ({
    ...fields,
    name: Schema.NonEmptyString,
    module: Schema.NonEmptyString,
  })),
);

class TastytradeGenerationFailed extends Data.TaggedError(
  "TastytradeGenerationFailed",
)<{ readonly specification: string; readonly exitCode: number }> {}

/**
 * Passing each manifest entry to HttpApiClient.makeWith retains the request,
 * response, and error types for the corresponding API.
 *
 * @see ../node_modules/ts-morph/lib/ts-morph.d.ts (SourceFile.addVariableStatement)
 * @see ../node_modules/effect/src/http-api/HttpApiClient.ts (makeWith)
 */
const buildClientIndex = Effect.fn("TastytradeClient.buildClientIndex")(
  (inputs: typeof TastytradeSources.Type) =>
    Effect.try(() => {
      const project = new Project({ useInMemoryFileSystem: true });
      const module = project.createSourceFile("index.ts", "");

      module.addImportDeclarations([
        { moduleSpecifier: "effect", namedImports: ["Effect"] },
        {
          moduleSpecifier: "../tastytradeSession.js",
          namedImports: ["TastytradeSession"],
        },
        ...Arr.map(inputs, ({ name, module }) => ({
          moduleSpecifier: `./${module}.js`,
          namedImports: [name],
        })),
      ]);

      const factory = ts.factory;
      const clientRecord = factory.createObjectLiteralExpression(
        Arr.map(inputs, ({ name, module }) =>
          property(
            module,
            call(access("session", "makeClient"), [identifier(name)]),
          ),
        ),
        true,
      );
      const makeClients = factory.createFunctionExpression(
        undefined,
        factory.createToken(ts.SyntaxKind.AsteriskToken),
        undefined,
        undefined,
        [],
        undefined,
        factory.createBlock(
          [
            constant("session", yieldAll(identifier("TastytradeSession"))),
            factory.createReturnStatement(
              yieldAll(call(access("Effect", "all"), [clientRecord])),
            ),
          ],
          true,
        ),
      );

      module.addVariableStatement({
        declarationKind: VariableDeclarationKind.Const,
        isExported: true,
        declarations: [
          {
            name: "makeTastytradeApiClients",
            initializer: print(call(access("Effect", "gen"), [makeClients])),
          },
        ],
      });

      return module.getFullText();
    }),
);

/**
 * The repository requires the top level Effect import for Schema. The OpenAPI
 * generator emits a namespace import and offers no option for its path.
 *
 * @see ../refs/effect/packages/tools/openapi-generator/src/HttpApiTransformer.ts (imports)
 * @see ../node_modules/ts-morph/lib/ts-morph.d.ts (ImportDeclaration)
 */
const useEffectBarrel = Effect.fn("TastytradeClient.useEffectBarrel")(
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

Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;
  const sources = yield* SpecificationSources;
  const corrections = yield* SourceCorrections;
  const publisher = yield* TypeScriptModulePublisher;
  const workspace = yield* makeGenerationWorkspace(fs, path, "tastytrade-");

  const inputs = yield* fs
    .readFileString("tools/tastytrade/openapi-source.json")
    .pipe(
      Effect.flatMap(
        Schema.decodeEffect(Schema.fromJsonString(TastytradeSources)),
      ),
    );

  const registry = yield* fs
    .readFileString("tools/tastytrade/corrections.json")
    .pipe(
      Effect.flatMap(
        Schema.decodeEffect(Schema.fromJsonString(SourceCorrectionRegistry)),
      ),
    );

  /**
   * The pin verifies the original document. A reviewed correction must still
   * match the expected upstream value before it reaches the compiler.
   *
   * @see ../refs/effect/packages/tools/openapi-generator/src/main.ts (spec, format and name flags)
   */
  const compile = Effect.fn("TastytradeClient.compile")(function* (
    input: (typeof TastytradeSources.Type)[number],
  ) {
    const specification = path.join(workspace, input.specification);

    yield* sources.readJson(sourcesDirectory, input).pipe(
      Effect.flatMap((snapshot) =>
        corrections.applyCorrections(
          snapshot,
          registry[input.specification] ?? [],
        ),
      ),
      Effect.flatMap(
        Schema.encodeEffect(Schema.fromJsonString(Schema.JsonObject)),
      ),
      Effect.flatMap((contents) => fs.writeFileString(specification, contents)),
    );

    const child = yield* spawner.spawn(
      ChildProcess.make(
        path.resolve("node_modules/.bin/openapigen"),
        ["--spec", specification, "--format", "httpapi", "--name", input.name],
        { stderr: "inherit" },
      ),
    );

    const source = yield* Stream.mkString(Stream.decodeText(child.stdout));

    yield* child.exitCode.pipe(
      Effect.filterOrFail(
        (exitCode) => exitCode === 0,
        (exitCode) =>
          new TastytradeGenerationFailed({
            specification: input.specification,
            exitCode,
          }),
      ),
    );

    const normalizedSource = yield* useEffectBarrel(source);

    return {
      outputPath: path.join(outputDirectory, `${input.module}.ts`),
      source: normalizedSource,
    };
  }, Effect.scoped);

  const modules = yield* Effect.forEach(inputs, compile, { concurrency: 3 });

  const index = yield* buildClientIndex(inputs);
  const candidates = Arr.append(modules, {
    outputPath: path.join(outputDirectory, "index.ts"),
    source: index,
  });

  yield* publisher.checkModuleTypes(candidates);
  yield* publisher.publishModules(outputDirectory, candidates);
}).pipe(
  Effect.scoped,
  Effect.provide(
    Layer.mergeAll(
      specificationSourcesLayer,
      sourceCorrectionsLayer,
      typeScriptModulePublisherLayer,
    ).pipe(
      Layer.provide(NodeCrypto.layerDigest),
      Layer.provideMerge(NodeServices.layer),
    ),
  ),
  NodeRuntime.runMain,
);
