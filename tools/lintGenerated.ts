import { NodeRuntime, NodeServices } from "@effect/platform-node";
import { Array as Arr, Console, Effect, FileSystem, Layer } from "effect";
import { ChildProcess, ChildProcessSpawner } from "effect/process";
import {
  sampleGeneratedFiles,
  TypeScriptModulePublisher,
  typeScriptModulePublisherLayer,
} from "./codegen/typeScriptModulePublisher.js";

Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const processes = yield* ChildProcessSpawner.ChildProcessSpawner;
  const publisher = yield* TypeScriptModulePublisher;

  const files = yield* processes.lines(
    ChildProcess.make("git", [
      "ls-files",
      "--cached",
      "--others",
      "--exclude-standard",
      ":(glob)providers/**/generated/**/*.ts",
      ":(glob)src/**/generated/**/*.ts",
    ]),
  );
  const sample = yield* sampleGeneratedFiles(files);
  const modules = yield* Effect.forEach(sample, (outputPath) =>
    fs
      .readFileString(outputPath)
      .pipe(Effect.map((source) => ({ outputPath, source }))),
  );

  yield* Console.log(Arr.join(sample, "\n"));
  yield* publisher.validateModules(".", modules);
}).pipe(
  Effect.provide(
    typeScriptModulePublisherLayer.pipe(Layer.provideMerge(NodeServices.layer)),
  ),
  NodeRuntime.runMain,
);
