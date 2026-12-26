import { Context, Effect, FileSystem, Layer, Path, Schema } from "effect";
import { Digest } from "effect/crypto";
import {
  type SpecificationFile,
  SpecificationSourceMismatch,
} from "./sourceSchemas.js";

/**
 * Provider generators share source verification so every document is checked
 * before corrections or schema compilation. Filesystem and digest services
 * come from the generation command's Layer graph.
 */
export class SpecificationSources extends Context.Service<SpecificationSources>()(
  "nomoss/tools/codegen/specificationSources",
  {
    make: Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const path = yield* Path.Path;
      const digest = yield* Digest.Digest;

      /**
       * A parser receives the original UTF-8 text only after the file's bytes
       * match the digest recorded for the selected revision.
       *
       * @see ../../refs/effect/packages/effect/src/crypto/Digest.ts (digestHex)
       */
      const readText = Effect.fn("SpecificationSources.readText")(function* (
        referenceDirectory: string,
        source: SpecificationFile,
      ) {
        const bytes = yield* fs.readFile(
          path.join(referenceDirectory, source.specification),
        );

        yield* digest.digestHex(Digest.sha256, bytes).pipe(
          Effect.filterOrFail(
            (actual) => actual === source.sha256,
            (actual) =>
              new SpecificationSourceMismatch({
                specification: source.specification,
                expected: source.sha256,
                actual,
              }),
          ),
        );

        return new TextDecoder().decode(bytes);
      });

      /**
       * JSON generators require a verified document with an object at its root.
       *
       * @see ../../refs/effect/packages/effect/src/Schema.ts (fromJsonString)
       */
      const readJson = Effect.fn("SpecificationSources.readJson")(function* (
        referenceDirectory: string,
        source: SpecificationFile,
      ) {
        const text = yield* readText(referenceDirectory, source);

        return yield* Schema.decodeEffect(
          Schema.fromJsonString(Schema.JsonObject),
        )(text);
      });

      return { readJson, readText };
    }),
  },
) {}

export const specificationSourcesLayer = Layer.effect(
  SpecificationSources,
  SpecificationSources.make,
);
