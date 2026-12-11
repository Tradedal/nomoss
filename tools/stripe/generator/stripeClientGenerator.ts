import {
  Array as Arr,
  Context,
  Data,
  Effect,
  FileSystem,
  Match,
  Record,
  Schema,
  String as Str,
} from "effect";
import { Project, type SourceFile } from "ts-morph";
import { OpenApiResourceBindings } from "../../codegen/openApiResourceBindings.js";
import { OpenApiResourceSchemas } from "../../codegen/openApiResourceSchemas.js";
import { OperationCatalogs } from "../../codegen/operationCatalogs.js";
import { ResourceCatalogs } from "../../codegen/resourceCatalogs.js";
import {
  JsonSchemaResourceSource,
  type OpenApiResourceHints,
} from "../../codegen/resourceSchemas.js";
import { constant, literal, print } from "../../codegen/typeScriptNodes.js";
import { StripeOpenApiDocument, StripeOpenApiSource } from "../model.js";
import { StripeClientEmitter } from "./modules/stripeClientEmitter.js";
import {
  renderSchemaModules,
  StripeModuleEmitter,
} from "./modules/stripeModuleEmitter.js";
import { StripeModulePublisher } from "./modules/stripeModulePublisher.js";
import { StripeSchemaCompiler } from "./schemas/stripeSchemaCompiler.js";
import { StripeOperationBindings } from "./source/stripeOperationBindings.js";
import { StripeSourceLoader } from "./source/stripeSourceLoader.js";

class StripeOperationMissing extends Data.TaggedError(
  "StripeOperationMissing",
)<{ readonly operation: string }> {}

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
      const clientEmitter = yield* StripeClientEmitter;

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
            resourceBindings
              .discoverResources(sourceCatalog, graph, source.resourceHints)
              .pipe(
                Effect.map(
                  ({ resources }): OpenApiResourceHints =>
                    Record.filter(source.resourceHints, (_, name) =>
                      Arr.some(resources, (resource) => resource.name === name),
                    ),
                ),
              ),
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

          const schemas = yield* compiler.compileSchemas(
            source,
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
            schemas,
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
       * The method leaves existing output intact if rendering or Biome
       * validation fails. A filesystem failure after publication begins can leave an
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

      /**
       * Write one checked client into a review directory. The request and
       * response schemas use the same source selection as normal generation.
       * The caller can import the resulting client with the public Stripe
       * runtime and compare its behavior before publishing a provider module.
       *
       * @see ../../../refs/effect/packages/effect/src/Effect.ts (forEach)
       */
      const inspectOperation = Effect.fn(
        "StripeClientGenerator.inspectOperation",
      )(function* (
        referenceDirectory: string,
        operationId: string,
        directory: string,
      ) {
        const { source, document, operations } =
          yield* prepare(referenceDirectory);

        const operation = yield* Arr.findFirst(
          operations,
          (operation) => operation.name === operationId,
        ).pipe(
          Effect.fromOption,
          Effect.mapError(
            () => new StripeOperationMissing({ operation: operationId }),
          ),
        );
        const schemas = yield* compiler.inspectOperationSchemas(
          source,
          document,
          operation,
        );

        const project = new Project({ useInMemoryFileSystem: true });
        const client = project.createSourceFile("inspection.ts");
        yield* clientEmitter.emitClientModule(
          project,
          "inspection",
          [operation],
          "@nomoss/stripe/client",
        );

        const schemaModules = renderSchemaModules(project, schemas);

        const configuration = [
          `export ${print(constant("stripeApiVersion", literal(document.info.version)))}`,
          `export ${print(constant("stripeApiBaseUrl", literal(document.servers[0].url)))}`,
        ].join("\n");

        const config = project.createSourceFile(
          "configuration.ts",
          configuration,
        );
        const modules = yield* emitter.resolveImports(
          [...schemaModules, config, client],
          schemas.owners,
        );
        const files = yield* publisher.publishOperationInspection(
          directory,
          Arr.map(modules, (module) => ({
            name: Str.substring(1)(module.getFilePath()),
            source: module.getFullText(),
          })),
        );

        const inspection = { files, stats: schemas.stats };

        return inspection;
      });

      return { prepare, renderModules, generate, inspectOperation };
    }),
  },
) {}
