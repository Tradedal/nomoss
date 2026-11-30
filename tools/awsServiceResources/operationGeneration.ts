import {
  Array as Arr,
  Context,
  Data,
  Effect,
  FileSystem,
  Option,
  Path,
  Record,
  Schema,
} from "effect";
import { awsClientDirectory, awsServiceClients } from "../awsClientPackages.js";
import { AwsClientGenerator } from "../awsCloudControl/clientGenerator.js";
import { makeGenerationWorkspace } from "../codegen/generationWorkspace.js";
import { TypeScriptModulePublisher } from "../typeScriptModulePublisher.js";
import type { AwsServiceResourceManifest } from "./model.js";

interface AwsServiceOperationSource {
  readonly smithy: Schema.JsonObject;
  readonly source: {
    readonly smithy: Pick<
      AwsServiceResourceManifest["smithy"],
      "serviceId" | "operations"
    >;
  };
}

/** An UnregisteredAwsClient error identifies a Smithy service that has no SDK publication directory in the package registry. */
export class UnregisteredAwsClient extends Data.TaggedError(
  "UnregisteredAwsClient",
)<{
  readonly serviceId: string;
}> {
  override get message() {
    return `No registered AWS client directory for ${this.serviceId}`;
  }
}

/**
 * The OperationAuthentication schema lets the client emitter distinguish an
 * operation that disables signing from one that inherits service authentication.
 *
 * @see ../../refs/smithy/docs/source-2.0/spec/authentication-traits.rst (auth trait)
 */
const OperationAuthentication = Schema.Struct({
  type: Schema.Literal("operation"),
  traits: Schema.optionalKey(
    Schema.Struct({
      "smithy.api#auth": Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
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

      /**
       * The renderClient service method returns the TypeScript client for
       * the selected operations. An operation with an empty Smithy auth list
       * can execute without a signing identity, including during sign-in.
       *
       * @see ../../refs/smithy/docs/source-2.0/spec/authentication-traits.rst (auth trait)
       */
      const renderClient = Effect.fn(
        "AwsServiceOperationGeneration.renderClient",
      )(function* (prepared: AwsServiceOperationSource, serviceName: string) {
        const documents = yield* operationDocuments(prepared);

        const shapes = yield* Schema.decodeUnknownEffect(Schema.JsonObject)(
          prepared.smithy.shapes,
        );
        const namespace = prepared.source.smithy.serviceId.split("#")[0];

        const unsignedOperations = Arr.flatMap(
          Record.toEntries(shapes),
          ([id, shape]) =>
            Schema.decodeUnknownOption(OperationAuthentication)(shape).pipe(
              Option.filter(
                (operation) =>
                  id.startsWith(`${namespace}#`) &&
                  operation.traits?.["smithy.api#auth"]?.length === 0,
              ),
              Option.map(() => id.substring(namespace.length + 1)),
              Option.toArray,
            ),
        );

        const source = yield* converter
          .emitClientModule(documents, serviceName, unsignedOperations)
          .pipe(Effect.withSpan("codegen.typescript.emitClient"));

        return source;
      });

      const writeClient = Effect.fn(
        "AwsServiceOperationGeneration.writeClient",
      )(function* (
        prepared: AwsServiceOperationSource,
        serviceName: string,
        directory: string,
      ) {
        const client = yield* renderClient(prepared, serviceName);

        const outputPath = path.join(directory, "index.ts");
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
          outputPath,
          source: client.source,
        });

        yield* publisher.checkModuleTypes(modules);

        return yield* publisher.publishModules(directory, modules);
      });

      /**
       * The publishClient service method returns the entry file for a
       * registered AWS service. A failed type check or lint check on any
       * generated file leaves the existing client available.
       *
       * @see TypeScriptModulePublisher.checkModuleTypes and publishModules.
       */
      const publishClient = Effect.fn(
        "AwsServiceOperationGeneration.publishClient",
      )(function* (prepared: AwsServiceOperationSource, serviceName: string) {
        const { serviceId } = prepared.source.smithy;
        const registration = yield* Effect.fromOption(
          Arr.findFirst(
            awsServiceClients,
            (entry) => entry.serviceId === serviceId,
          ),
          () => new UnregisteredAwsClient({ serviceId }),
        );

        const directory = path.join(awsClientDirectory, registration.service);

        yield* writeClient(prepared, serviceName, directory);

        return path.join(directory, "index.ts");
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
            serviceId: source.smithy.serviceId,
            operations: Arr.of(operation),
          },
        };

        const files = yield* writeClient(
          { smithy, source: selection },
          serviceName,
          directory,
        );

        return { entry: path.join(directory, "index.ts"), files };
      });

      return { operationDocuments, renderClient, publishClient, inspectClient };
    }),
  },
) {}
