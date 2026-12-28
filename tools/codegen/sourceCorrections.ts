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
 * The SourceCorrectionError class reports which part of the pinned model
 * conflicted with a correction. An undefined expected value means the
 * member had to be absent. A JSON null is an existing value.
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
  readonly expected: Schema.Json | undefined;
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
       * The applyCorrection method rejects an occupied destination for an
       * addition or copy. JSON Patch permits an add to overwrite an existing
       * object member, which would hide a change to the provider model.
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
          const actual = readAt(source, origin);
          const expected = Match.value(correction).pipe(
            Match.when({ op: "add" }, () => undefined),
            Match.orElse(({ expected }) => expected),
          );

          const reject = (
            reason: SourceCorrectionError["reason"],
            path: SourceCorrection["path"],
            found: Option.Option<Schema.Json>,
            cause?: unknown,
          ) =>
            new SourceCorrectionError({
              correctionId: correction.id,
              path,
              reason,
              expected,
              actual: found,
              cause,
            });

          const value = yield* Match.value(correction).pipe(
            Match.when({ op: "add" }, ({ value }) => Effect.succeed(value)),
            Match.orElse(({ expected }) =>
              Effect.fromOption(actual).pipe(
                Effect.mapError((cause) =>
                  reject("MissingTarget", origin, actual, cause),
                ),
                Effect.filterOrFail(
                  (value) => equivalentJson(value, expected),
                  () => reject("UnexpectedValue", origin, actual),
                ),
              ),
            ),
          );

          const destination = Match.value(correction).pipe(
            Match.when({ op: "add" }, () => actual),
            Match.when({ op: "copy" }, ({ path }) => readAt(source, path)),
            Match.orElse(() => Option.none()),
          );

          yield* Effect.failSync(() =>
            reject("OccupiedDestination", correction.path, destination),
          ).pipe(Effect.when(Effect.succeed(Option.isSome(destination))));

          const pointer = Arr.join(
            Arr.map(correction.path, (segment) =>
              JsonPointer.escapeToken(String(segment)),
            ),
            "/",
          );
          const path = `/${pointer}`;
          const patch: JsonPatch.JsonPatchOperation = Match.value(
            correction,
          ).pipe(
            Match.when({ op: "remove" }, ({ op }) => ({ op, path })),
            Match.when({ op: "copy" }, () => ({
              op: "add" as const,
              path,
              value,
            })),
            Match.orElse(({ op, value }) => ({ op, path, value })),
          );

          const patched = yield* Effect.try({
            try: () => JsonPatch.apply([patch], source),
            catch: (cause) =>
              reject("InvalidPatch", correction.path, actual, cause),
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
