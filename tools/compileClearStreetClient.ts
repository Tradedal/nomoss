import { NodeCrypto, NodeRuntime, NodeServices } from "@effect/platform-node";
import { Data, Effect, FileSystem, Layer, Path, Schema, Stream } from "effect";
import { ChildProcess, ChildProcessSpawner } from "effect/process";
import { compileOperations } from "./clearstreet/operations.js";
import { makeGenerationWorkspace } from "./codegen/generationWorkspace.js";
import { operationCatalogsLayer } from "./codegen/operationCatalogs.js";
import { useEffectBarrel } from "./codegen/schemaModuleImports.js";
import { SpecificationFile } from "./codegen/sourceSchemas.js";
import {
  SpecificationSources,
  specificationSourcesLayer,
} from "./codegen/specificationSources.js";
import {
  TypeScriptModulePublisher,
  typeScriptModulePublisherLayer,
} from "./codegen/typeScriptModulePublisher.js";

const outputDirectory = "src/providers/clearstreet/generated";

class ClearStreetGenerationFailed extends Data.TaggedError(
  "ClearStreetGenerationFailed",
)<{ readonly exitCode: number; readonly message: string }> {}

Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const sources = yield* SpecificationSources;
  const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;
  const publisher = yield* TypeScriptModulePublisher;

  const input = yield* fs
    .readFileString("tools/clearstreet/openapi-source.json")
    .pipe(
      Effect.flatMap(
        Schema.decodeEffect(Schema.fromJsonString(SpecificationFile)),
      ),
    );
  const text = yield* sources.readText(".nomoss/codegen", input);

  const workspace = yield* makeGenerationWorkspace(fs, path, "clearstreet-");
  const specification = path.join(workspace, input.specification);

  yield* fs.writeFileString(specification, text);

  /**
   * The Clear Street API needs both forms of the documented HTTP errors.
   * The patch also distributes the optional order ID over the two preview
   * outcomes because the generator cannot intersect an object with a union.
   *
   * @see ../refs/effect/packages/tools/openapi-generator/src/main.ts (patch and httpapi)
   * @see ./clearstreet/patch.json
   */
  const child = yield* spawner.spawn(
    ChildProcess.make(
      path.resolve("node_modules/.bin/openapigen"),
      [
        "--spec",
        specification,
        "--format",
        "httpapi",
        "--name",
        "ClearStreetApi",
        "--patch",
        "tools/clearstreet/patch.json",
      ],
      { stderr: "inherit" },
    ),
  );

  const source = yield* Stream.mkString(Stream.decodeText(child.stdout));
  yield* child.exitCode.pipe(
    Effect.filterOrFail(
      (exitCode) => exitCode === 0,
      (exitCode) =>
        new ClearStreetGenerationFailed({ exitCode, message: source }),
    ),
  );

  const { api, streams } = yield* compileOperations(
    yield* useEffectBarrel(source),
    text,
  );

  const modules = [
    {
      outputPath: path.join(outputDirectory, "api.ts"),
      source: api,
    },
    {
      outputPath: path.join(outputDirectory, "streams.ts"),
      source: streams,
    },
  ];

  yield* publisher.checkModuleTypes(modules);

  yield* publisher.publishModules(outputDirectory, modules);
}).pipe(
  Effect.scoped,
  Effect.provide(
    Layer.mergeAll(
      operationCatalogsLayer,
      specificationSourcesLayer,
      typeScriptModulePublisherLayer,
    ).pipe(
      Layer.provide(NodeCrypto.layerDigest),
      Layer.provideMerge(NodeServices.layer),
    ),
  ),
  NodeRuntime.runMain,
);
