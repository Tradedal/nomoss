import { NodeCrypto, NodeRuntime, NodeServices } from "@effect/platform-node";
import { Console, Effect, FileSystem, Option, Path, Schema } from "effect";
import { Argument, Command, Flag } from "effect/cli";
import { FetchHttpClient } from "effect/http";
import pkg from "../package.json" with { type: "json" };
import { NomossTracingLive } from "../src/core/runtime/tracing.js";
import { AwsServiceClientGeneration } from "./awsServiceResources/clientGeneration.js";
import { awsServiceClientGenerationLayer } from "./awsServiceResources/generationLayer.js";

/**
 * The printInspection function labels each checked module with its file name
 * so readers can distinguish the operation from the modules it imports.
 */
const printInspection = Effect.fn("compileAwsServiceResources.printInspection")(
  function* (files: ReadonlyArray<string>) {
    const fs = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;

    yield* Effect.forEach(
      files,
      (file) =>
        fs
          .readFileString(file)
          .pipe(
            Effect.flatMap((source) =>
              Console.log(`// ${path.basename(file)}\n${source}`),
            ),
          ),
      { discard: true },
    );
  },
);

/**
 * The compileAwsServiceResources command generates the AWS client selected by its manifest.
 * Run `yarn exec tsx tools/compileAwsServiceResources.ts <manifest>` from the project root.
 * The package registry assigns the directory used by both single and batch runs.
 */
Command.make(
  "compileAwsServiceResources",
  {
    manifest: Argument.File("manifest", { mustExist: true }),
    operation: Flag.String("operation").pipe(
      Flag.withDescription(
        "Print the checked TypeScript files for one Smithy operation.",
      ),
      Flag.optional,
    ),
    manifestOperations: Flag.Boolean("manifest-operations").pipe(
      Flag.withDescription(
        "Publish the operation list declared in the manifest.",
      ),
      Flag.withDefault(false),
    ),
  },
  ({ manifest, operation, manifestOperations }) =>
    AwsServiceClientGeneration.use((generation) =>
      operation.pipe(
        Option.map((name) =>
          generation.inspect(manifest, name).pipe(
            Effect.tap(({ stats }) =>
              Schema.encodeEffect(Schema.fromJsonString(Schema.Json))(
                stats,
              ).pipe(
                Effect.flatMap((json) =>
                  Console.log(`// schema-emission: ${json}`),
                ),
              ),
            ),
            Effect.flatMap(({ files }) => printInspection(files)),
          ),
        ),
        Option.getOrElse(() =>
          generation.generate(manifest, { manifestOperations }).pipe(
            Effect.tap((published) =>
              Effect.logInfo("Generated native AWS operation contracts", {
                published,
              }),
            ),
          ),
        ),
        Effect.scoped,
      ),
    ),
).pipe(
  Command.withSubcommands([
    Command.make(
      "batch",
      {
        manifests: Argument.File("manifest", { mustExist: true }).pipe(
          Argument.atLeast(1),
        ),
      },
      ({ manifests }) =>
        AwsServiceClientGeneration.use((generation) =>
          generation.generateBatch(manifests).pipe(
            Effect.tap((published) =>
              Effect.logInfo("Generated native AWS operation contracts", {
                published,
              }),
            ),
          ),
        ),
    ),
  ]),
  Command.run({ version: pkg.version }),
  Effect.provide([awsServiceClientGenerationLayer, NomossTracingLive]),
  Effect.provide([NodeCrypto.layerDigest, FetchHttpClient.layer]),
  Effect.provide(NodeServices.layer),
  NodeRuntime.runMain,
);
