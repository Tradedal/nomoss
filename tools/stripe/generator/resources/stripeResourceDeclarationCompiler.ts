import {
  Array as Arr,
  Context,
  Effect,
  FileSystem,
  Path,
  Record,
  Schema,
  String as Str,
} from "effect";
import { Project } from "ts-morph";
import { ResourceDeclarations } from "../../../codegen/resourceDeclarations.js";
import { ResourceCatalog } from "../../../codegen/resourceSchemas.js";
import type { TypeScriptModuleSource } from "../../../codegen/typeScriptModulePublisher.js";
import { StripeResourceBindingsEmitter } from "./stripeResourceBindingsEmitter.js";

/**
 * The StripeResourceDeclarationCompiler service refreshes published resource
 * declarations from the existing catalog. A change to the shared emitter can
 * update entity classes and factories without regenerating provider clients or
 * output projections.
 */
export class StripeResourceDeclarationCompiler extends Context.Service<StripeResourceDeclarationCompiler>()(
  "nomoss/tools/stripe/generator/resources/stripeResourceDeclarationCompiler",
  {
    make: Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const path = yield* Path.Path;
      const declarations = yield* ResourceDeclarations;
      const emitter = yield* StripeResourceBindingsEmitter;

      /**
       * The prepareModules service method requires a published binding for
       * every executable resource in the catalog. A missing file, entity
       * class, identity schema, or factory stops preparation. The returned
       * files include the factory module that registers declarations in the
       * shared graph. The publisher validates them before writing.
       */
      const prepareModules = Effect.fn(
        "StripeResourceDeclarationCompiler.prepareModules",
      )(function* (outputDirectory: string, catalog: unknown) {
        const resources =
          yield* Schema.decodeUnknownEffect(ResourceCatalog)(catalog);
        const executable = Arr.filter(
          Record.values(resources),
          (resource) =>
            resource.operations !== undefined ||
            resource.source.format === "JsonSchema",
        );

        const project = new Project({ useInMemoryFileSystem: true });
        const bindings = yield* Effect.forEach(
          executable,
          Effect.fnUntraced(function* (resource) {
            const [, , name] = Str.split(resource.typeName, "::");
            const outputPath = path.join(
              outputDirectory,
              "resourceBindings",
              `${name}.ts`,
            );
            const source = yield* fs.readFileString(outputPath);

            const module = project.createSourceFile(
              `resourceBindings/${name}.ts`,
              source,
            );
            const refreshed = yield* declarations.refreshResourceDeclaration(
              module,
              resource,
              "stripe",
              "nomoss/core/resource/resourceOutputBinding",
            );

            const artifact: TypeScriptModuleSource = {
              outputPath,
              source: refreshed.getFullText(),
            };

            return artifact;
          }),
        );

        const factory = yield* emitter.emitResourceDeclarations(
          project,
          executable,
        );
        const modules: ReadonlyArray<TypeScriptModuleSource> = Arr.append(
          bindings,
          {
            outputPath: path.join(outputDirectory, "resourceDeclarations.ts"),
            source: factory.getFullText(),
          },
        );

        return modules;
      });

      return { prepareModules };
    }),
  },
) {}
