import { Array as Arr, Context, Effect, FileSystem, Layer, Path } from "effect";
import type { SourceFile } from "ts-morph";
import { TypeScriptModulePublisher } from "../../../codegen/typeScriptModulePublisher.js";

/**
 * The StripeModulePublisher service requires a directory whose existing
 * contents may be replaced. Published clients include the upstream LICENSE.
 * A filesystem failure after replacement begins can leave an incomplete client.
 */
export class StripeModulePublisher extends Context.Service<StripeModulePublisher>()(
  "nomoss/tools/stripe/generator/modules/stripeModulePublisher",
  {
    make: Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const path = yield* Path.Path;
      const publisher = yield* TypeScriptModulePublisher;

      /**
       * The publishModules service method makes a client available in
       * outputDirectory and returns its TypeScript paths in module order.
       * The caller must reserve that directory for replaceable artifacts and
       * supply the upstream LICENSE in referenceDirectory. The returned paths
       * exclude LICENSE even though publication includes that file.
       *
       * The method preserves existing output if Biome rejects a module,
       * including a file that exceeds the project's size limit.
       * Once replacement begins, a filesystem failure can leave partial output
       * and does not restore the previous contents.
       */
      const publishModules = Effect.fn("StripeModulePublisher.publishModules")(
        function* (
          referenceDirectory: string,
          outputDirectory: string,
          modules: ReadonlyArray<SourceFile>,
        ) {
          const formatted = yield* publisher.formatModules(
            outputDirectory,
            Arr.map(modules, (module) => ({
              outputPath: path.join(
                outputDirectory,
                path.relative("/", module.getFilePath()),
              ),
              source: module.getFullText(),
            })),
          );

          yield* publisher.validateModules(outputDirectory, formatted);

          yield* Effect.when(
            fs.remove(outputDirectory, { recursive: true }),
            fs.exists(outputDirectory),
          );

          yield* Effect.forEach(formatted, ({ outputPath, source }) =>
            fs
              .makeDirectory(path.dirname(outputPath), { recursive: true })
              .pipe(Effect.andThen(fs.writeFileString(outputPath, source))),
          );

          yield* fs.copyFile(
            path.join(referenceDirectory, "LICENSE"),
            path.join(outputDirectory, "LICENSE"),
          );

          const published: ReadonlyArray<string> = Arr.map(
            formatted,
            ({ outputPath }) => outputPath,
          );

          return published;
        },
      );

      /**
       * Check an inspection's imports at their final paths before publishing
       * any files. Pass module names relative to the review directory. The
       * returned paths identify the checked modules, and unrelated files in
       * that directory stay in place.
       */
      const publishOperationInspection = Effect.fn(
        "StripeModulePublisher.publishOperationInspection",
      )(function* (
        directory: string,
        modules: ReadonlyArray<{
          readonly name: string;
          readonly source: string;
        }>,
      ) {
        const candidates = Arr.map(modules, ({ name, source }) => ({
          outputPath: path.join(directory, name),
          source,
        }));

        yield* publisher.checkModuleTypes(candidates);

        const published: ReadonlyArray<string> =
          yield* publisher.publishModules(directory, candidates);

        return published;
      });

      return { publishModules, publishOperationInspection };
    }),
  },
) {}

export const stripeModulePublisherLayer = Layer.effect(
  StripeModulePublisher,
  StripeModulePublisher.make,
);
