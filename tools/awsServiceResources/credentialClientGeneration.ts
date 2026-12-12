import { Context, Effect, FileSystem, Schema } from "effect";
import { SourceCorrection } from "../codegen/correctionSchemas.js";
import { SourceCorrections } from "../codegen/sourceCorrections.js";
import { SpecificationFile } from "../codegen/sourceSchemas.js";
import { SpecificationSources } from "../codegen/specificationSources.js";
import { AwsClientPackageName } from "./model.js";
import { AwsServiceOperationGeneration } from "./operationGeneration.js";
import { AwsPartitionGeneration } from "./partitionGeneration.js";

const CredentialClient = SpecificationFile.pipe(
  Schema.fieldsAssign({
    serviceId: Schema.NonEmptyString,
    serviceName: Schema.NonEmptyString,
    packageName: Schema.optionalKey(AwsClientPackageName),
    corrections: Schema.optionalKey(Schema.Array(SourceCorrection)),
  }),
);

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
       * The public client and credential exchange use the same pinned model.
       * The path identifies the checked client entry within the SDK catalog.
       *
       * @see ./operationGeneration.ts (publishClient)
       */
      const generateClient = Effect.fn(
        "AwsCredentialClientGeneration.generateClient",
      )(function* (client: typeof CredentialClient.Type) {
        const smithy = yield* sources
          .readJson(".", client)
          .pipe(
            Effect.flatMap((model) =>
              corrections.applyCorrections(model, client.corrections ?? []),
            ),
          );

        const { sdkId } = yield* operations.readClientIdentity(
          smithy,
          client.serviceId,
        );
        return yield* operations.publishClient(
          smithy,
          client.serviceId,
          client.serviceName,
          client.packageName ?? operations.packageName(sdkId),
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
