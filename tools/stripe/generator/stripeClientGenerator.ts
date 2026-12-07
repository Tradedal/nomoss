import {
  Array as Arr,
  Context,
  Effect,
  FileSystem,
  Match,
  Record,
  Schema,
} from "effect";
import type { SourceFile } from "ts-morph";
import { OpenApiResourceBindings } from "../../codegen/openApiResourceBindings.js";
import { OpenApiResourceSchemas } from "../../codegen/openApiResourceSchemas.js";
import { OperationCatalogs } from "../../codegen/operationCatalogs.js";
import { ResourceCatalogs } from "../../codegen/resourceCatalogs.js";
import {
  JsonSchemaResourceSource,
  type OpenApiResourceHints,
} from "../../codegen/resourceSchemas.js";
import { StripeOpenApiDocument, StripeOpenApiSource } from "../model.js";
import { StripeModuleEmitter } from "./stripeModuleEmitter.js";
import { StripeModulePublisher } from "./stripeModulePublisher.js";
import { StripeOperationBindings } from "./stripeOperationBindings.js";
import { StripeSchemaCompiler } from "./stripeSchemaCompiler.js";
import { StripeSourceLoader } from "./stripeSourceLoader.js";

/**
 * Published clients and resource contracts need to agree on operation IDs and
 * output names. Inspect them together from one pinned Stripe source and the
 * local resource manifest before replacing the published files.
 */
export class StripeClientGenerator extends Context.Service<StripeClientGenerator>()(
  "nomoss/tools/stripe/generator/stripeClientGenerator",
  {
    make: Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const catalogs = yield* OperationCatalogs;
      const resourceCatalogs = yield* ResourceCatalogs;
      const resourceSchemas = yield* OpenApiResourceSchemas;
      const resourceBindings = yield* OpenApiResourceBindings;

      const loader = yield* StripeSourceLoader;
      const bindings = yield* StripeOperationBindings;
      const compiler = yield* StripeSchemaCompiler;
      const emitter = yield* StripeModuleEmitter;
      const publisher = yield* StripeModulePublisher;

      /**
       * Use the prepared definitions for both command previews and complete
       * generation so they select the same resources from the pinned source.
       * When operation IDs limit the input, discovery and hint validation
       * apply to that selection.
       *
       * @see ../README.md (Compose resource generation)
       */
      const prepare = Effect.fn("StripeClientGenerator.prepare")(function* (
        referenceDirectory: string,
        operationIds: ReadonlyArray<string> = [],
      ) {
        const source = yield* fs
          .readFileString("tools/stripe/openapi-source.json")
          .pipe(
            Effect.flatMap(
              Schema.decodeEffect(Schema.fromJsonString(StripeOpenApiSource)),
            ),
          );

        const specification = yield* loader.loadOpenApiDocument(
          referenceDirectory,
          source,
        );

        // Discover relationships from Stripe's corrected definitions before
        // normalizing nullability for Effect's schema importer.
        const sourceCatalog = yield* catalogs.buildOperationCatalog(
          {
            provider: "Stripe",
            service: "Stripe",
            name: source.specification,
            format: "OpenApi",
          },
          specification,
          operationIds,
        );

        const graph = yield* resourceSchemas.buildGraph(sourceCatalog);

        const hints = yield* Match.value(operationIds.length).pipe(
          Match.when(0, () => Effect.succeed(source.resourceHints)),
          Match.orElse(() =>
            Effect.gen(function* () {
              const candidates = yield* resourceBindings.discoverResources(
                sourceCatalog,
                graph,
                source.resourceHints,
              );

              const selected: OpenApiResourceHints = Record.filter(
                source.resourceHints,
                (_, name) =>
                  Arr.some(
                    candidates.resources,
                    (resource) => resource.name === name,
                  ),
              );

              return selected;
            }),
          ),
        );

        const discovered = yield* resourceCatalogs.buildDiscoveredCatalog(
          sourceCatalog,
          hints,
          source.resourceNamespace,
          graph,
        );

        const normalized = yield* resourceSchemas.normalizeNullability(
          sourceCatalog,
          graph,
        );

        const catalog = yield* catalogs.buildOperationCatalog(
          sourceCatalog.source,
          normalized,
          operationIds,
        );

        const document = yield* Schema.decodeUnknownEffect(
          StripeOpenApiDocument,
        )(normalized);

        // Keep resources whose create encoding cannot run in the catalog so
        // the published issues explain why applications cannot execute them.
        const preparation = yield* bindings.prepareResourceClients(
          catalog,
          discovered,
        );

        const discoveredResources = preparation.resources;

        const operations = yield* bindings.bindClientOperations(
          catalog,
          source,
          discoveredResources,
        );

        const apiResources = Arr.filter(
          Record.values(discoveredResources),
          (resource) => resource.operations !== undefined,
        );

        const localSource = yield* fs
          .readFileString("tools/stripe/local-resource-source.json")
          .pipe(
            Effect.flatMap(
              Schema.decodeEffect(
                Schema.fromJsonString(JsonSchemaResourceSource),
              ),
            ),
          );

        const localResources =
          yield* resourceCatalogs.prepareJsonSchemaResources(localSource);

        const resources = Arr.appendAll(
          apiResources,
          Arr.map(localResources, (resource) => resource.catalog),
        );

        return {
          source,
          catalog,
          document,
          operations,
          resources,
          localResources,
          discoveredResources,
          unresolved: preparation.unresolved,
        };
      });

      /**
       * Use the returned modules to review changes before replacing the
       * published client. A failed compilation leaves those files available
       * to applications.
       */
      const renderModules = Effect.fn("StripeClientGenerator.renderModules")(
        function* (
          referenceDirectory: string,
          operationIds: ReadonlyArray<string> = [],
        ) {
          const {
            source,
            catalog,
            document,
            operations,
            resources,
            localResources,
            discoveredResources,
            unresolved,
          } = yield* prepare(referenceDirectory, operationIds);

          /**
           * The root schemas receive their public names by position during
           * emission. Compilation and emission must therefore receive the same
           * order of operations and resources so each saved output receives
           * the validator selected for its source field.
           */
          const code = yield* compiler.compileSchemas(
            document,
            operations,
            resources,
          );

          const metadata = Arr.filter(catalog.metadata, (metadata) =>
            Arr.some(
              operations,
              (operation) => operation.name === metadata.operationId,
            ),
          );

          const modules = yield* emitter.emitModules(
            source,
            catalog,
            operations,
            code,
            metadata,
            resources,
            localResources,
            discoveredResources,
            unresolved,
          );

          const rendered: ReadonlyArray<SourceFile> = modules;

          return rendered;
        },
      );

      /**
       * The generate service method makes the selected client available in
       * outputDirectory and returns its TypeScript paths. The caller must
       * dedicate that directory to replaceable artifacts and supply the pinned
       * specification with its upstream LICENSE in referenceDirectory. The
       * returned paths exclude LICENSE, which publication still includes.
       * Operation IDs use the same selection as renderModules, including its
       * full-generation behavior when the selection is empty.
       *
       * The method leaves existing output intact if rendering or formatting
       * fails. A filesystem failure after publication begins can leave an
       * incomplete client and does not restore the previous files. Such failures
       * propagate to the caller.
       */
      const generate = Effect.fn("StripeClientGenerator.generate")(function* (
        referenceDirectory: string,
        outputDirectory: string,
        operationIds: ReadonlyArray<string> = [],
      ) {
        const modules = yield* renderModules(referenceDirectory, operationIds);

        const published: ReadonlyArray<string> =
          yield* publisher.publishModules(
            referenceDirectory,
            outputDirectory,
            modules,
          );

        return published;
      });

      return { prepare, renderModules, generate };
    }),
  },
) {}
