import {
  Array as Arr,
  Context,
  Effect,
  FileSystem,
  Layer,
  Path,
  Result,
  String as Str,
} from "effect";
import type { SourceFile } from "ts-morph";
import { TypeScriptModulePublisher } from "../../../codegen/typeScriptModulePublisher.js";

/**
 * Each package owns its generated directory and includes the upstream license
 * for its operation or resource models. Both directories must be reserved
 * for generated files.
 */
export class StripeModulePublisher extends Context.Service<StripeModulePublisher>()(
  "nomoss/tools/stripe/generator/modules/stripeModulePublisher",
  {
    make: Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const path = yield* Path.Path;
      const publisher = yield* TypeScriptModulePublisher;

      /**
       * The SDK and stack provider receive their own copies of the upstream
       * license. The returned paths identify the TypeScript modules they publish.
       *
       * The method preserves existing output if Biome rejects a module,
       * including a file that exceeds the project's size limit.
       * Once replacement begins, a filesystem failure can leave partial output
       * and does not restore the previous contents.
       */
      const publishModules = Effect.fn("StripeModulePublisher.publishModules")(
        function* (
          referenceDirectory: string,
          destination: { readonly sdk: string; readonly provider: string },
          modules: ReadonlyArray<SourceFile>,
        ) {
          const [provider, sdk] = Arr.partition(
            modules,
            Result.liftPredicate(
              (module: SourceFile) =>
                Str.startsWith("/resource")(module.getFilePath()),
              (module) => module,
            ),
          );
          const packages = [
            { directory: destination.sdk, modules: sdk },
            { directory: destination.provider, modules: provider },
          ];

          const ready = yield* Effect.forEach(
            packages,
            ({ directory, modules }) =>
              publisher
                .formatModules(
                  directory,
                  Arr.map(modules, (module) => ({
                    outputPath: path.join(
                      directory,
                      path.relative("/", module.getFilePath()),
                    ),
                    source: module.getFullText(),
                  })),
                )
                .pipe(
                  Effect.flatMap((formatted) =>
                    publisher.validateModules(directory, formatted),
                  ),
                  Effect.map((formatted) => ({ directory, formatted })),
                ),
          );

          yield* Effect.forEach(
            ready,
            ({ directory, formatted }) =>
              Effect.gen(function* () {
                yield* fs
                  .remove(directory, { recursive: true })
                  .pipe(Effect.when(fs.exists(directory)));

                yield* fs.makeDirectory(directory, { recursive: true });

                yield* Effect.forEach(formatted, ({ outputPath, source }) =>
                  fs
                    .makeDirectory(path.dirname(outputPath), {
                      recursive: true,
                    })
                    .pipe(
                      Effect.andThen(fs.writeFileString(outputPath, source)),
                    ),
                );

                yield* fs.copyFile(
                  path.join(referenceDirectory, "LICENSE"),
                  path.join(directory, "LICENSE"),
                );
              }),
            { discard: true },
          );

          return Arr.flatMap(ready, ({ formatted }) =>
            Arr.map(formatted, ({ outputPath }) => outputPath),
          );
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
