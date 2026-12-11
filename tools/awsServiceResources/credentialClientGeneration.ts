import {
  Array as Arr,
  Context,
  Data,
  Effect,
  FileSystem,
  Schema,
} from "effect";
import { SourceCorrection } from "../codegen/correctionSchemas.js";
import { SourceCorrections } from "../codegen/sourceCorrections.js";
import { SpecificationFile } from "../codegen/sourceSchemas.js";
import { SpecificationSources } from "../codegen/specificationSources.js";
import { awsCredentialClients } from "./awsClientPackages.js";
import { AwsServiceOperationGeneration } from "./operationGeneration.js";
import { AwsPartitionGeneration } from "./partitionGeneration.js";

const CredentialClient = SpecificationFile.pipe(
  Schema.fieldsAssign({
    serviceId: Schema.NonEmptyString,
    serviceName: Schema.NonEmptyString,
    corrections: Schema.optionalKey(Schema.Array(SourceCorrection)),
  }),
);

class UnknownCredentialService extends Data.TaggedError(
  "UnknownCredentialService",
)<{
  readonly serviceId: string;
}> {
  override get message() {
    return `Unregistered AWS credential service: ${this.serviceId}`;
  }
}

/**
 * The SDK modules used for sign-in and credential renewal are also public
 * clients. The credential manifest identifies each pinned service so its
 * public exports and the operations used by the SDK share the same definitions.
 *
 * @see Effect Context (Service)
 */
export class AwsCredentialClientGeneration extends Context.Service<AwsCredentialClientGeneration>()(
  "nomoss/tools/awsServiceResources/credentialClientGeneration/AwsCredentialClientGeneration",
  {
    make: Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const sources = yield* SpecificationSources;
      const corrections = yield* SourceCorrections;
      const operations = yield* AwsServiceOperationGeneration;
      const partitions = yield* AwsPartitionGeneration;

      /**
       * The registered service ID determines the public import for the
       * generated client. The returned path identifies that module's entry file.
       *
       * @see ./operationGeneration.ts (publishClient)
       */
      const generateClient = Effect.fn(
        "AwsCredentialClientGeneration.generateClient",
      )(function* (client: typeof CredentialClient.Type) {
        yield* Effect.fromOption(
          Arr.findFirst(
            awsCredentialClients,
            (entry) => entry.serviceId === client.serviceId,
          ),
          () => new UnknownCredentialService({ serviceId: client.serviceId }),
        );

        const smithy = yield* sources
          .readJson(".", client)
          .pipe(
            Effect.flatMap((model) =>
              corrections.applyCorrections(model, client.corrections ?? []),
            ),
          );

        return yield* operations.publishClient(
          smithy,
          client.serviceId,
          client.serviceName,
        );
      });

      /**
       * The generate method reads the credential manifest and publishes the
       * partition table followed by each listed client. The returned paths
       * identify the table and the client entry files in manifest order.
       * A failure stops publication of the remaining clients.
       *
       * @see Effect (forEach)
       */
      const generate = Effect.fn("AwsCredentialClientGeneration.generate")(
        function* (manifest: string) {
          const clients = yield* fs
            .readFileString(manifest)
            .pipe(
              Effect.flatMap(
                Schema.decodeEffect(
                  Schema.fromJsonString(Schema.NonEmptyArray(CredentialClient)),
                ),
              ),
            );
          const partitionTable = yield* partitions.generate();

          const entryFiles = yield* Effect.forEach(clients, generateClient);

          return [partitionTable, ...entryFiles];
        },
      );

      return { generateClient, generate };
    }),
  },
) {}
