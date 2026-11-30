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

class MissingAwsOperationSelection extends Data.TaggedError(
  "MissingAwsOperationSelection",
)<{ readonly message: string }> {}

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

      /**
       * The generate method returns the published file path. A source verification or module validation
       * failure leaves the previous client file available to applications.
       */
      const generate = Effect.fn("codegen.aws.client")(function* (
        manifest: string,
        selection: {
          readonly operation?: string | undefined;
          readonly manifestOperations?: boolean;
        } = {},
      ) {
        const source = yield* fs
          .readFileString(manifest)
          .pipe(Effect.flatMap(Schema.decodeEffect(ClientManifest)));

        const { serviceId } = source.smithy;
        const selected = yield* Match.value({
          useManifest: selection.manifestOperations,
          operations: source.smithy.operations,
        }).pipe(
          Match.when(
            { useManifest: true, operations: Match.defined },
            ({ operations }) => Effect.succeed({ serviceId, operations }),
          ),
          Match.when({ useManifest: true }, () =>
            Effect.fail(
              new MissingAwsOperationSelection({
                message: `No Smithy operations are declared in ${manifest}.`,
              }),
            ),
          ),
          Match.orElse(() => Effect.succeed({ serviceId })),
        );

        const smithy = yield* sources.readJson(".", source.smithy).pipe(
          Effect.flatMap((model) =>
            corrections.applyCorrections(
              model,
              source.smithy.corrections ?? [],
            ),
          ),
          Effect.withSpan("codegen.sources.prepare"),
        );

        yield* Effect.annotateCurrentSpan({ "codegen.aws.service": serviceId });

        const shapes = yield* Schema.decodeUnknownEffect(Schema.JsonObject)(
          smithy.shapes,
        );
        const service = yield* Schema.decodeUnknownEffect(SmithyService)(
          shapes[serviceId],
        );

        const serviceName =
          source.serviceName ?? service.traits["aws.api#service"].sdkId;

        return yield* operations.publishClient(
          { source: { smithy: selected }, smithy },
          serviceName,
          selection.operation,
        );
      });

      /**
       * The generateBatch method attempts each distinct manifest and returns
       * the published entry files. If any manifest fails, callers can inspect
       * AwsClientBatchFailed for both the published paths and individual errors.
       *
       * @see ../../refs/effect/packages/effect/src/Effect.ts (partition)
       */
      const generateBatch = Effect.fn("codegen.aws.batch")(function* (
        manifests: ReadonlyArray<string>,
      ) {
        const [published, failures] = yield* Effect.partition(
          Arr.dedupe(manifests),
          (manifest) =>
            generate(manifest).pipe(
              Effect.mapError((error) => ({
                manifest,
                cause: error.name,
                message: String(error),
              })),
            ),
        );

        yield* Effect.fail(
          new AwsClientBatchFailed({ published, failures }),
        ).pipe(Effect.when(Effect.succeed(failures.length > 0)));

        return published;
      });

      return { generate, generateBatch };
    }),
  },
) {}
