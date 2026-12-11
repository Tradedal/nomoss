import {
  Array as Arr,
  Context,
  Data,
  Effect,
  FileSystem,
  Match,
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
       * The generateBatch method attempts each distinct manifest and returns
       * the published entry files. If any manifest fails, callers can inspect
       * AwsClientBatchFailed for both the published paths and individual errors.
       *
       * @see ../../refs/effect/packages/effect/src/Effect.ts (partition and matchEffect)
       * @see ../../refs/effect/packages/effect/src/Array.ts (chunksOf)
       */
      const generateBatch = Effect.fn("codegen.aws.batch")(function* (
        manifests: ReadonlyArray<string>,
      ) {
        // Each group shares a TypeScript project. Limiting the group to eight
        // clients lets the compiler release their schemas between checks.
        // See ../../refs/effect/packages/effect/src/Array.ts (chunksOf).
        const groups = Arr.chunksOf(Arr.dedupe(manifests), 8);
        const results = yield* Effect.forEach(
          groups,
          Effect.fnUntraced(function* (group) {
            const [ready, rejected] = yield* Effect.partition(
              group,
              (manifest) =>
                prepare(manifest).pipe(Effect.mapError(failure(manifest))),
            );
            const clients = Arr.map(ready, ({ client }) => client);
            const entries = Arr.map(clients, ({ entry }) => entry);

            // A rejected group can still contain valid clients. Retry their
            // checks separately so each failure identifies its own manifest.
            // See ../../refs/effect/packages/effect/src/Effect.ts (partition).
            const individually = Effect.fnUntraced(function* () {
              return yield* Effect.partition(ready, ({ manifest, client }) =>
                operations.publishClients([client], client.directory).pipe(
                  Effect.map(() => client.entry),
                  Effect.mapError(failure(manifest)),
                ),
              );
            });
            const distinct =
              entries.length > 1 &&
              Arr.dedupe(entries).length === entries.length;
            const [published, failed] = yield* Match.value(distinct).pipe(
              Match.when(true, () =>
                operations.publishClients(clients).pipe(
                  Effect.matchEffect({
                    onSuccess: () => Effect.succeed([entries, []] as const),
                    onFailure: () => individually(),
                  }),
                ),
              ),
              Match.orElse(() => individually()),
            );
            return { published, failures: Arr.appendAll(rejected, failed) };
          }),
        );
        const published = Arr.flatMap(results, (result) => result.published);
        const failures = Arr.flatMap(results, (result) => result.failures);

        yield* Effect.fail(
          new AwsClientBatchFailed({ published, failures }),
        ).pipe(Effect.when(Effect.succeed(failures.length > 0)));

        return published;
      });

      return { generate, generateBatch, inspect };
    }),
  },
) {}
