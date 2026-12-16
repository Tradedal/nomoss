import {
  Array as Arr,
  Context,
  Data,
  Effect,
  JsonPatch,
  JsonPointer,
  Layer,
  Match,
  Option,
  Predicate,
  Schema,
} from "effect";
import { SourceCorrection } from "./correctionSchemas.js";

const decodeObject = Schema.decodeUnknownEffect(Schema.JsonObject);
const equivalentJson = Schema.toEquivalence(Schema.Json);
const isJsonObject = (value: Schema.Json): value is Schema.JsonObject =>
  Predicate.isObject(value);
const isJsonArray = (value: Schema.Json): value is Schema.JsonArray =>
  Arr.isArray(value);

const readAt = (source: Schema.JsonObject, path: SourceCorrection["path"]) =>
  Arr.reduce(path, Option.some<Schema.Json>(source), (parent, segment) =>
    Option.flatMap(parent, (value) =>
      Match.value(segment).pipe(
        Match.when(Match.number, (index) =>
          Option.liftPredicate(value, isJsonArray).pipe(
            Option.flatMap((array) => Arr.get(array, index)),
          ),
        ),
        Match.when(Match.string, (key) =>
          Option.liftPredicate(value, isJsonObject).pipe(
            Option.filter((object) => Object.hasOwn(object, key)),
            Option.flatMap((object) => Option.fromUndefinedOr(object[key])),
          ),
        ),
        Match.exhaustive,
      ),
    ),
  );

/**
 * The SourceCorrectionError class identifies the rejected correction and its
 * path and expected value when a target is missing, its value has changed, or
 * a JSON patch fails. It includes the actual value when the target was resolved.
 */
export class SourceCorrectionError extends Data.TaggedError(
  "SourceCorrectionError",
)<{
  readonly correctionId: string;
  readonly path: SourceCorrection["path"];
  readonly reason:
    | "MissingTarget"
    | "UnexpectedValue"
    | "OccupiedDestination"
    | "InvalidPatch";
  readonly expected: Schema.Json;
  readonly actual: Option.Option<Schema.Json>;
  readonly cause?: unknown;
}> {}

/**
 * The service checks the expected value against the pinned provider document
 * before it applies a correction. A copy can give selected operations their
 * own schema while preserving the upstream schema for other operations.
 *
 * @see ../../refs/effect/packages/effect/src/JsonPatch.ts (apply)
 */
export class SourceCorrections extends Context.Service<SourceCorrections>()(
  "nomoss/tools/codegen/sourceCorrections",
  {
    make: Effect.sync(() => {
      /**
       * A source mismatch or occupied copy destination rejects the correction
       * before model conversion. The same pinned document can then be used
       * for generation with a corrected manifest.
       *
       * @see ../../refs/effect/packages/effect/src/JsonPatch.ts (add and apply)
       */
      const applyCorrection = Effect.fn("SourceCorrections.applyCorrection")(
        function* (snapshot: unknown, input: SourceCorrection) {
          const source = yield* decodeObject(snapshot);

          const correction =
            yield* Schema.decodeEffect(SourceCorrection)(input);

          const origin = Match.value(correction).pipe(
            Match.when({ op: "copy" }, ({ from }) => from),
            Match.orElse(({ path }) => path),
          );
          const actual = yield* Effect.fromOption(readAt(source, origin)).pipe(
            Effect.mapError(
              (cause) =>
                new SourceCorrectionError({
                  correctionId: correction.id,
                  path: origin,
                  reason: "MissingTarget",
                  expected: correction.expected,
                  actual: Option.none(),
                  cause,
                }),
            ),
          );

          yield* Effect.succeed(actual).pipe(
            Effect.filterOrFail(
              (value) => equivalentJson(value, correction.expected),
              (value) =>
                new SourceCorrectionError({
                  correctionId: correction.id,
                  path: origin,
                  reason: "UnexpectedValue",
                  expected: correction.expected,
                  actual: Option.some(value),
                }),
            ),
          );

          yield* Effect.suspend(() =>
            Option.match(readAt(source, correction.path), {
              onNone: () => Effect.void,
              onSome: (value) =>
                Effect.fail(
                  new SourceCorrectionError({
                    correctionId: correction.id,
                    path: correction.path,
                    reason: "OccupiedDestination",
                    expected: correction.expected,
                    actual: Option.some(value),
                  }),
                ),
            }),
          ).pipe(Effect.when(Effect.succeed(correction.op === "copy")));

          const pointer = Arr.join(
            Arr.map(correction.path, (segment) =>
              JsonPointer.escapeToken(String(segment)),
            ),
            "/",
          );
          const patch: JsonPatch.JsonPatchOperation = Match.value(
            correction,
          ).pipe(
            Match.when({ op: "replace" }, ({ value }) => {
              const replacement: JsonPatch.JsonPatchOperation = {
                op: "replace",
                path: `/${pointer}`,
                value,
              };

              return replacement;
            }),
            Match.when({ op: "remove" }, () => {
              const removal: JsonPatch.JsonPatchOperation = {
                op: "remove",
                path: `/${pointer}`,
              };

              return removal;
            }),
            Match.when({ op: "copy" }, () => {
              const copied: JsonPatch.JsonPatchOperation = {
                op: "add",
                path: `/${pointer}`,
                value: actual,
              };

              return copied;
            }),
            Match.exhaustive,
          );

          const patched = yield* Effect.try({
            try: () => JsonPatch.apply([patch], source),
            catch: (cause) =>
              new SourceCorrectionError({
                correctionId: correction.id,
                path: correction.path,
                reason: "InvalidPatch",
                expected: correction.expected,
                actual: Option.some(actual),
                cause,
              }),
          });

          const correctedDocument: Schema.JsonObject =
            yield* Schema.decodeUnknownEffect(Schema.JsonObject)(patched);

          return correctedDocument;
        },
      );

      /**
       * Each correction sees the result of earlier entries. If any entry fails,
       * the caller receives the error and retains the original document.
       */
      const applyCorrections = Effect.fn("SourceCorrections.applyCorrections")(
        function* (snapshot: unknown, inputs: ReadonlyArray<SourceCorrection>) {
          const source = yield* Schema.decodeUnknownEffect(Schema.JsonObject)(
            snapshot,
          );

          const corrections = yield* Schema.decodeEffect(
            Schema.Array(SourceCorrection),
          )(inputs);

          const correctedDocument: Schema.JsonObject = yield* Effect.reduce(
            corrections,
            () => source,
            (document, correction) => applyCorrection(document, correction),
          );

          return correctedDocument;
        },
      );

      return { applyCorrection, applyCorrections };
    }),
  },
) {}

/**
 * The sourceCorrectionsLayer Layer requires no external service dependencies.
 */
export const sourceCorrectionsLayer = Layer.effect(
  SourceCorrections,
  SourceCorrections.make,
);
