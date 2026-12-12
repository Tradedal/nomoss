import {
  Array as Arr,
  Context,
  Data,
  Effect,
  FileSystem,
  Schema,
} from "effect";
import { SourceCorrections } from "../codegen/sourceCorrections.js";
import { SpecificationSources } from "../codegen/specificationSources.js";
import { AwsServiceResourceManifest } from "./model.js";
import { AwsServiceOperationGeneration } from "./operationGeneration.js";

/** The AwsClientBatchFailed error identifies the clients already published and the manifest and cause of each failure. */
export class AwsClientBatchFailed extends Data.TaggedError(
  "AwsClientBatchFailed",
)<{
  readonly published: ReadonlyArray<string>;
  readonly failures: ReadonlyArray<{
    readonly manifest: string;
    readonly cause: string;
    readonly message: string;
  }>;
}> {
  override get message() {
    const groups = Arr.groupBy(this.failures, (failure) => failure.cause);
    const details = Object.entries(groups).map(([cause, failures]) =>
      [
        cause,
        ...failures.map(({ manifest, message }) => `${manifest}: ${message}`),
      ].join("\n"),
    );

    return [`Published: ${this.published.join(", ")}`, ...details].join("\n");
  }
}

const ClientManifest = Schema.fromJsonString(
  Schema.Struct({
    smithy: AwsServiceResourceManifest.fields.smithy,
    serviceName: Schema.optionalKey(Schema.NonEmptyString),
  }),
);

const SmithyService = Schema.Struct({
  traits: Schema.Struct({
    "aws.api#service": Schema.Struct({ sdkId: Schema.NonEmptyString }),
  }),
});

/**
 * The AwsServiceClientGeneration service publishes a TypeScript client from a pinned AWS manifest.
 * The SDK registry determines where applications import the published service.
 */
export class AwsServiceClientGeneration extends Context.Service<AwsServiceClientGeneration>()(
  "nomoss/tools/awsServiceResources/clientGeneration/AwsServiceClientGeneration",
  {
    make: Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const sources = yield* SpecificationSources;
      const corrections = yield* SourceCorrections;
      const operations = yield* AwsServiceOperationGeneration;

      const readManifest = Effect.fn("AwsServiceClientGeneration.readManifest")(
        function* (manifest: string) {
          const source = yield* fs
            .readFileString(manifest)
            .pipe(Effect.flatMap(Schema.decodeEffect(ClientManifest)));

          const { serviceId } = source.smithy;
          const smithy = yield* sources.readJson(".", source.smithy).pipe(
            Effect.flatMap((model) =>
              corrections.applyCorrections(
                model,
                source.smithy.corrections ?? [],
              ),
            ),
            Effect.withSpan("codegen.sources.prepare"),
          );

          yield* Effect.annotateCurrentSpan({
            "codegen.aws.service": serviceId,
          });

          const shapes = yield* Schema.decodeUnknownEffect(Schema.JsonObject)(
            smithy.shapes,
          );
          const service = yield* Schema.decodeUnknownEffect(SmithyService)(
            shapes[serviceId],
          );

          const serviceName =
            source.serviceName ?? service.traits["aws.api#service"].sdkId;

          return { source, smithy, serviceName };
        },
      );

      /**
       * The generate method returns the published entry file. A failed pin
       * check or module validation leaves the previous client available.
       */
      const generate = Effect.fn("codegen.aws.client")(function* (
        manifest: string,
      ) {
        const { source, smithy, serviceName } = yield* readManifest(manifest);

        return yield* operations.publishClient(
          smithy,
          source.smithy.serviceId,
          serviceName,
        );
      });

      /**
       * The inspect method returns the validated files for one operation.
       * The caller can load them while its scope is open without changing
       * the client that applications import.
       *
       * @see AwsServiceOperationGeneration.inspectClient.
       */
      const inspect = Effect.fn("codegen.aws.client.inspect")(function* (
        manifest: string,
        operation: string,
      ) {
        const { source, smithy, serviceName } = yield* readManifest(manifest);

        return yield* operations.inspectClient(
          { source, smithy },
          serviceName,
          operation,
        );
      });

      const prepare = Effect.fn("codegen.aws.client.prepare")(function* (
        manifest: string,
      ) {
        const { source, smithy, serviceName } = yield* readManifest(manifest);
        const client = yield* operations.prepareClient(
          smithy,
          source.smithy.serviceId,
          serviceName,
        );
        return { manifest, client };
      });

      const failure = (manifest: string) => (error: Error) => ({
        manifest,
        cause: error.name,
        message: String(error),
      });

      /**
       * The generateBatch method reports manifest errors separately so other
       * services can still publish. A shared validation failure keeps every
       * previous client in place and reports the compiler or Biome error once.
       *
       * @see ../../refs/effect/packages/effect/src/Effect.ts (partition)
       * @see ../../refs/effect/packages/effect/src/Array.ts (dedupeWith)
       */
      const generateBatch = Effect.fn("codegen.aws.batch")(function* (
        manifests: ReadonlyArray<string>,
      ) {
        const [ready, rejected] = yield* Effect.partition(
          Arr.dedupe(manifests),
          (manifest) =>
            prepare(manifest).pipe(Effect.mapError(failure(manifest))),
          { concurrency: 1 },
        );

        const distinct = Arr.dedupeWith(
          ready,
          (left, right) => left.client.entry === right.client.entry,
        );
        const clients = Arr.map(distinct, ({ client }) => client);
        const entries = Arr.map(clients, ({ entry }) => entry);

        const { published, failures } = yield* operations
          .publishClients(clients)
          .pipe(
            Effect.when(Effect.succeed(entries.length > 0)),
            Effect.match({
              onSuccess: () => ({ published: entries, failures: rejected }),
              onFailure: (error) => ({
                published: [],
                failures: Arr.append(rejected, failure("batch")(error)),
              }),
            }),
          );

        yield* Effect.fail(
          new AwsClientBatchFailed({ published, failures }),
        ).pipe(Effect.when(Effect.succeed(failures.length > 0)));

        return published;
      });

      return { generate, generateBatch, inspect };
    }),
  },
) {}
