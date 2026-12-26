import {
  Array as Arr,
  Context,
  Effect,
  FileSystem,
  Path,
  Schema,
  String as Str,
} from "effect";
import { AwsClientGenerator } from "../awsCloudControl/clientGenerator.js";
import { makeGenerationWorkspace } from "../codegen/generationWorkspace.js";
import { TypeScriptModulePublisher } from "../codegen/typeScriptModulePublisher.js";
import { awsClientDirectory } from "./awsClientPackages.js";
import type { AwsServiceResourceManifest } from "./model.js";

interface AwsServiceOperationSource {
  readonly smithy: Schema.JsonObject;
  readonly source: {
    readonly smithy: Pick<
      AwsServiceResourceManifest["smithy"],
      "serviceId" | "operations" | "emptyXmlAsAbsent"
    >;
  };
}

const SmithyService = Schema.Struct({
  traits: Schema.Struct({
    "aws.api#service": Schema.Struct({
      sdkId: Schema.String.check(
        Schema.isPattern(/^[A-Za-z][A-Za-z0-9]*(?: [A-Za-z0-9]+)*$/),
      ),
    }),
  }),
});

/**
 * The AwsServiceOperationGeneration service uses a verified Smithy document
 * to produce operation contracts for lifecycle mapping and client generation.
 * Both callers can complete their work before publishing a client module.
 */
export class AwsServiceOperationGeneration extends Context.Service<AwsServiceOperationGeneration>()(
  "nomoss/tools/awsServiceResources/operationGeneration/AwsServiceOperationGeneration",
  {
    make: Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const path = yield* Path.Path;
      const converter = yield* AwsClientGenerator;
      const publisher = yield* TypeScriptModulePublisher;

      const classpath = yield* converter
        .prepareSmithyConverter("tools/awsCloudControl")
        .pipe(Effect.withSpan("codegen.smithy.prepare"));

      /**
       * Read the ID on the service selected by the pinned manifest. Smithy's
       * syntax for the ID also constrains the resulting module path.
       *
       * @see ../../refs/aws-api-models/README.md (Directory Structure)
       * @see ../../refs/smithy/docs/source-2.0/aws/aws-core.rst (sdkId)
       */
      const readClientIdentity = Effect.fn(
        "AwsServiceOperationGeneration.readClientIdentity",
      )(function* (smithy: Schema.JsonObject, serviceId: string) {
        const shapes = yield* Schema.decodeUnknownEffect(Schema.JsonObject)(
          smithy.shapes,
        );
        const service = yield* Schema.decodeUnknownEffect(SmithyService)(
          shapes[serviceId],
        );
        return { sdkId: service.traits["aws.api#service"].sdkId };
      });

      /**
       * The canonical AWS model directory uses the lowercase SDK ID with
       * spaces replaced by hyphens. Use the same name for the published client.
       *
       * @see ../../refs/aws-api-models/README.md (Directory Structure)
       */
      const packageName = (sdkId: string) =>
        Str.replaceAll(" ", "-")(Str.toLowerCase(sdkId));

      /**
       * The operationDocuments service method returns the selected operation
       * contracts. The converter reads the document the caller verified, so a
       * later edit in the source checkout cannot change the result.
       */
      const operationDocuments = Effect.fn(
        "AwsServiceOperationGeneration.operationDocuments",
      )(function* (prepared: AwsServiceOperationSource) {
        const directory = yield* makeGenerationWorkspace(
          fs,
          path,
          "aws-operations-",
        );

        const modelPath = path.join(directory, "model.json");

        const model = yield* Schema.encodeEffect(
          Schema.fromJsonString(Schema.JsonObject),
        )(prepared.smithy);

        yield* fs.writeFileString(modelPath, model);

        const documents = yield* converter
          .convertSmithyModel({
            modelPath,
            serviceId: prepared.source.smithy.serviceId,
            documentsDirectory: path.join(directory, "openapi"),
            classpath,
            operations: prepared.source.smithy.operations,
          })
          .pipe(Effect.withSpan("codegen.smithy.convert"));

        return documents;
      }, Effect.scoped);

      const renderClient = Effect.fn(
        "AwsServiceOperationGeneration.renderClient",
      )(function* (prepared: AwsServiceOperationSource, serviceName: string) {
        const documents = yield* operationDocuments(prepared);

        const source = yield* converter
          .emitClientModule(
            documents,
            serviceName,
            prepared.source.smithy.emptyXmlAsAbsent,
          )
          .pipe(Effect.withSpan("codegen.typescript.emitClient"));

        return source;
      });

      const prepareModules = Effect.fn(
        "AwsServiceOperationGeneration.prepareModules",
      )(function* (
        prepared: AwsServiceOperationSource,
        serviceName: string,
        directory: string,
      ) {
        const client = yield* renderClient(prepared, serviceName);

        const entry = path.join(directory, client.entry.name);
        const dependencies = Arr.map(
          client.dependencies,
          ({ name, source }) => ({
            outputPath: path.join(directory, name),
            source,
          }),
        );

        // The publisher writes files in order. The entry file comes last so
        // its generated imports are already in place when it is written.
        // See Effect Array.append.
        const modules = Arr.append(dependencies, {
          outputPath: entry,
          source: client.entry.source,
        });

        return { directory, entry, modules, stats: client.stats };
      });

      type Candidate = Effect.Success<ReturnType<typeof prepareModules>>;

      const removeStalePatterns = Effect.fn(
        "AwsServiceOperationGeneration.removeStalePatterns",
      )(function* (
        clients: ReadonlyArray<Candidate>,
        files: ReadonlyArray<string>,
      ) {
        // The schema emitter can keep patterns in a separate module. Remove
        // an earlier copy when the published client declares patterns inline.
        // See tools/codegen/schemaEmitter.ts (emitSchemaModule layout).
        yield* Effect.forEach(clients, (client) => {
          const patterns = path.join(client.directory, "schemaPatterns.ts");
          return fs
            .remove(patterns, { force: true })
            .pipe(Effect.when(Effect.succeed(!Arr.contains(files, patterns))));
        });
      });

      /**
       * The publishClients method checks all rendered services in one temporary
       * project. A compiler or Biome error preserves the previous clients.
       *
       * @see ../../refs/effect/packages/effect/src/Array.ts (flatMap)
       */
      const publishClients = Effect.fn(
        "AwsServiceOperationGeneration.publishClients",
      )(function* (clients: ReadonlyArray<Candidate>) {
        const modules = Arr.flatMap(clients, (client) => client.modules);
        const files = yield* publisher.publishProject(
          awsClientDirectory,
          modules,
        );
        yield* removeStalePatterns(clients, files);
        return files;
      });

      const publishCandidate = Effect.fn(
        "AwsServiceOperationGeneration.publishCandidate",
      )(function* (client: Candidate) {
        yield* publisher.checkModuleTypes(client.modules);
        const files = yield* publisher.publishModules(
          client.directory,
          client.modules,
        );
        yield* removeStalePatterns([client], files);
        return files;
      });

      /**
       * The output path lets the caller publish a complete service client
       * under its public SDK import after checking the generated modules.
       *
       * @see ../../refs/smithy/docs/source-2.0/guides/building-codegen/using-the-semantic-model.rst (TopDownIndex.getContainedOperations)
       */
      const prepareClient = Effect.fn(
        "AwsServiceOperationGeneration.prepareClient",
      )(function* (
        smithy: Schema.JsonObject,
        serviceId: string,
        serviceName: string,
        packageName: string,
        emptyXmlAsAbsent: AwsServiceResourceManifest["smithy"]["emptyXmlAsAbsent"] = {},
      ) {
        return yield* prepareModules(
          { smithy, source: { smithy: { serviceId, emptyXmlAsAbsent } } },
          serviceName,
          path.join(awsClientDirectory, packageName),
        );
      });

      /**
       * The publishClient method returns the entry path after the individual
       * client passes type checking, formatting and lint validation.
       */
      const publishClient = Effect.fn(
        "AwsServiceOperationGeneration.publishClient",
      )(function* (...args: Parameters<typeof prepareClient>) {
        const client = yield* prepareClient(...args);
        yield* publishCandidate(client);
        return client.entry;
      });

      /**
       * The inspectClient service method lets a caller load the checked
       * module for one operation while its Effect scope is open. The scope
       * removes the entry and its companion files on exit.
       *
       * @see Effect FileSystem.makeTempDirectoryScoped.
       */
      const inspectClient = Effect.fn(
        "AwsServiceOperationGeneration.inspectClient",
      )(function* (
        { smithy, source }: AwsServiceOperationSource,
        serviceName: string,
        operation: string,
      ) {
        const directory = yield* makeGenerationWorkspace(
          fs,
          path,
          "aws-client-inspection-",
        );

        const selection = {
          smithy: {
            ...source.smithy,
            operations: Arr.of(operation),
          },
        };

        const client = yield* prepareModules(
          { smithy, source: selection },
          serviceName,
          directory,
        );
        const files = yield* publishCandidate(client);
        return { entry: client.entry, files, stats: client.stats };
      });

      return {
        readClientIdentity,
        packageName,
        operationDocuments,
        renderClient,
        prepareClient,
        publishClients,
        publishClient,
        inspectClient,
      };
    }),
  },
) {}
