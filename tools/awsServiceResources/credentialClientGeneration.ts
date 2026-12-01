import {
  Array as Arr,
  Context,
  Data,
  Effect,
  FileSystem,
  Schema,
} from "effect";
import { awsCredentialClients } from "../awsClientPackages.js";
import { SpecificationFile } from "../codegen/sourceSchemas.js";
import { SpecificationSources } from "../codegen/specificationSources.js";
import { AwsServiceOperationGeneration } from "./operationGeneration.js";
import { AwsPartitionGeneration } from "./partitionGeneration.js";

/** The CredentialClient schema requires at least one operation so an omitted selection cannot generate the whole service during credential setup. */
const CredentialClient = SpecificationFile.pipe(
  Schema.fieldsAssign({
    serviceId: Schema.NonEmptyString,
    serviceName: Schema.NonEmptyString,
    operations: Schema.NonEmptyArray(Schema.NonEmptyString),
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
 * The AwsCredentialClientGeneration service builds the SDK modules used during
 * sign-in and credential renewal. Each manifest entry selects the operations
 * those workflows need from its pinned Smithy model.
 *
 * @see Effect Context (Service)
 */
export class AwsCredentialClientGeneration extends Context.Service<AwsCredentialClientGeneration>()(
  "nomoss/tools/awsServiceResources/credentialClientGeneration/AwsCredentialClientGeneration",
  {
    make: Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const sources = yield* SpecificationSources;
      const operations = yield* AwsServiceOperationGeneration;
      const partitions = yield* AwsPartitionGeneration;

      /**
       * The generateClient method publishes one credential client's selected
       * operations and returns its entry file. The registered service ID
       * determines which SDK directory receives the generated modules.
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

        const smithy = yield* sources.readJson(".", client);

        return yield* operations.publishClient(
          { smithy, source: { smithy: client } },
          client.serviceName,
        );
      });

      /**
       * The generate method reads the credential manifest and publishes the
       * partition table followed by each selected client. The returned paths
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
