import {
  Array as Arr,
  Data,
  Iterable,
  Match,
  MutableHashMap,
  Option,
  pipe,
  Record,
  Result,
  Schema,
  SchemaRepresentation as SR,
  String as Str,
  Struct,
} from "effect";
import { ts } from "ts-morph";
import {
  annotateSchema,
  type CompileCheckSchema,
  emissionError,
  requireValue,
  type SchemaEmissionError,
  type SchemaPath,
  schemaCall,
} from "./schemaEmission.js";
import { jsonExpression } from "./typeScriptJson.js";
import {
  access,
  call,
  constant,
  identifier,
  regularExpression,
} from "./typeScriptNodes.js";

const numeric: Readonly<Record<string, readonly string[]>> = {
  isGreaterThan: ["exclusiveMinimum"],
  isGreaterThanOrEqualTo: ["minimum"],
  isLessThan: ["exclusiveMaximum"],
  isLessThanOrEqualTo: ["maximum"],
  isMultipleOf: ["divisor"],
  isMinLength: ["minLength"],
  isMaxLength: ["maxLength"],
  isMinCodePoints: ["minCodePoints"],
  isMaxCodePoints: ["maxCodePoints"],
  isMinProperties: ["minProperties"],
  isMaxProperties: ["maxProperties"],
  isMinSize: ["minSize"],
  isMaxSize: ["maxSize"],
  isBetweenLength: ["minimum", "maximum"],
  isBetweenCodePoints: ["minimum", "maximum"],
  isBetweenProperties: ["minimum", "maximum"],
  isBetweenSize: ["minimum", "maximum"],
  isInt: [],
  isFinite: [],
  isUnique: [],
  isTrimmed: [],
  isAscii: [],
  isBase64: [],
  isBase64Url: [],
  isULID: [],
  isGUID: [],
};

const range = Schema.Struct({
  minimum: Schema.Finite,
  maximum: Schema.Finite,
  exclusiveMinimum: Schema.optionalKey(Schema.Literal(true)),
  exclusiveMaximum: Schema.optionalKey(Schema.Literal(true)),
});
const readNumber = Schema.decodeUnknownOption(Schema.Finite);
const readObject = Schema.decodeUnknownOption(Schema.JsonObject);
const readPattern = Schema.decodeUnknownOption(
  SR.isPatternReviver.payloadSchema,
);
const encodeJson = Schema.encodeResult(Schema.fromJsonString(Schema.Json));
const builtinPrefix = "effect/schema/";

// A reviver reconstructs the built-in check from its recorded arguments.
// Read its default diagnostic before deciding whether a field needs an
// explicit expected annotation in the generated module.
// See refs/effect/packages/effect/src/SchemaRepresentation.ts (FilterReviver).
const expectedFrom = <Payload>(reviver: SR.FilterReviver<Payload>) => {
  const decode = Schema.decodeUnknownOption(reviver.payloadSchema);

  return [
    reviver.id,
    (input: Schema.Json) =>
      decode(input).pipe(
        Option.flatMap((payload) =>
          Option.fromUndefinedOr(
            reviver.revive({
              payload,
              schemas: [],
              annotations: undefined,
            }).annotations?.expected,
          ),
        ),
      ),
  ] as const;
};

const defaultExpected = Record.fromEntries([
  expectedFrom(SR.isPatternReviver),
  expectedFrom(SR.isFiniteReviver),
  expectedFrom(SR.isIntReviver),
  expectedFrom(SR.isMinLengthReviver),
  expectedFrom(SR.isMaxLengthReviver),
  expectedFrom(SR.isMinCodePointsReviver),
  expectedFrom(SR.isMaxCodePointsReviver),
]);

class Pattern extends Data.Class<
  typeof SR.isPatternReviver.payloadSchema.Type
> {}
class Check extends Data.Class<{
  readonly id: string;
  readonly payload: string;
}> {}

type Filter = Data.TaggedEnum<{
  SharedPattern: { readonly pattern: Pattern };
  Call: { readonly name: string; readonly args: readonly ts.Expression[] };
}>;
const Filter = Data.taggedEnum<Filter>();

const numericArguments = (
  name: string,
  filter: SR.CheckRepresentationAnnotation<SR.Representation>,
  path: SchemaPath,
) =>
  Result.gen(function* () {
    const fields = yield* Record.get(numeric, name).pipe(
      requireValue(path, `Unsupported check ${filter.id}`),
    );
    const payload = readObject(filter.payload);

    return yield* Result.all(
      Iterable.map(fields, (key) =>
        payload.pipe(
          Option.flatMap((payload) => readNumber(payload[key])),
          requireValue(path, `Invalid ${name}.${key}`),
          Result.map(jsonExpression),
        ),
      ),
    );
  });

const propertyNameArgument = (
  schemas: readonly SR.Representation[] | undefined,
  path: SchemaPath,
  emitSchema: CompileCheckSchema,
) =>
  Result.gen(function* () {
    const key = yield* Option.fromUndefinedOr(schemas?.[0]).pipe(
      Option.filter(() => schemas?.length === 1),
      requireValue(path, "Property names require one key schema"),
    );

    const expression = yield* emitSchema(key, [...path, "key"]);

    return [expression];
  });

const compilePattern = (payload: Schema.Json, path: SchemaPath) =>
  Result.gen(function* () {
    const value = yield* readPattern(payload).pipe(
      requireValue(path, "Invalid regular expression payload"),
    );

    return Filter.SharedPattern({ pattern: new Pattern(value) });
  });

const rangeArguments = (payload: Schema.Json, path: SchemaPath) =>
  Result.gen(function* () {
    const options = yield* Schema.decodeUnknownOption(range)(payload).pipe(
      requireValue(path, "Invalid number range"),
    );

    return [jsonExpression(options)];
  });

const compileCall = (
  name: string,
  filter: SR.CheckRepresentationAnnotation<SR.Representation>,
  path: SchemaPath,
  emitSchema: CompileCheckSchema,
) =>
  Result.gen(function* () {
    const args = yield* Match.value(name).pipe(
      Match.when("isPropertyNames", () =>
        propertyNameArgument(filter.schemas, path, emitSchema),
      ),
      Match.when("isBetween", () => rangeArguments(filter.payload, path)),
      Match.orElse(() => numericArguments(name, filter, path)),
    );

    return Filter.Call({ name, args });
  });

const readFilter = (
  filter: SR.CheckRepresentationAnnotation<SR.Representation>,
  path: SchemaPath,
  emitSchema: CompileCheckSchema,
) =>
  Result.gen(function* () {
    const name = yield* Option.liftPredicate(
      filter.id,
      Str.startsWith(builtinPrefix),
    ).pipe(
      Option.map(Str.substring(builtinPrefix.length)),
      requireValue(path, `Unsupported check ${filter.id}`),
    );

    return yield* Match.value(name).pipe(
      Match.when("isPattern", () => compilePattern(filter.payload, path)),
      Match.orElse(() => compileCall(name, filter, path, emitSchema)),
    );
  });

/**
 * A compilation shares patterns across all its roots. Field annotations and
 * abort behavior still apply to each use. Locations identify the originating
 * check, including uses that disappear when the bundler drops a schema.
 *
 * @see ../../refs/effect/packages/effect/src/SchemaRepresentation.ts (isPatternReviver and Check)
 */
export const makeSchemaCheckEmitter = (allocate: (name: string) => string) => {
  const patterns = MutableHashMap.empty<
    Pattern,
    { readonly name: string; readonly locations: readonly SchemaPath[] }
  >();
  const uses = MutableHashMap.empty<
    Check,
    { readonly payload: Schema.Json; readonly locations: readonly SchemaPath[] }
  >();
  const counts = MutableHashMap.empty<string, number>();

  const sharePattern = (pattern: Pattern, path: SchemaPath) => {
    const binding = MutableHashMap.get(patterns, pattern).pipe(
      Option.getOrElse(() => ({
        name: allocate("schemaPattern"),
        locations: [],
      })),
    );
    MutableHashMap.set(patterns, pattern, {
      ...binding,
      locations: [...binding.locations, path],
    });

    return identifier(binding.name);
  };

  const emitCheck = (
    check: SR.Check,
    path: SchemaPath,
    emitSchema: CompileCheckSchema,
  ): Result.Result<ts.Expression, SchemaEmissionError> =>
    Result.gen(function* () {
      const expression = yield* Match.value(check).pipe(
        Match.tag("FilterGroup", ({ checks }) =>
          Result.all(
            Iterable.map(checks, (member, index) =>
              emitCheck(member, [...path, index], emitSchema),
            ),
          ).pipe(
            Result.map((members) =>
              schemaCall("makeFilterGroup", [
                ts.factory.createArrayLiteralExpression(members),
              ]),
            ),
          ),
        ),
        Match.tag("Filter", ({ representation }) =>
          Result.gen(function* () {
            const repr = yield* Option.fromUndefinedOr(representation).pipe(
              requireValue(path, "Check has no representation ID"),
            );
            const plan = yield* readFilter(repr, path, emitSchema);

            MutableHashMap.set(
              counts,
              repr.id,
              Option.getOrElse(MutableHashMap.get(counts, repr.id), () => 0) +
                1,
            );

            yield* Arr.match(repr.schemas ?? [], {
              onEmpty: () =>
                encodeJson(repr.payload).pipe(
                  Result.mapError(() =>
                    emissionError(path, `Invalid check payload for ${repr.id}`),
                  ),
                  Result.tap((payload) => {
                    const key = new Check({ id: repr.id, payload });
                    const previous = MutableHashMap.get(uses, key).pipe(
                      Option.map(({ locations }) => locations),
                      Option.getOrElse(() => []),
                    );

                    MutableHashMap.set(uses, key, {
                      payload: repr.payload,
                      locations: [...previous, path],
                    });
                  }),
                ),
              onNonEmpty: () => Result.succeed(undefined),
            });

            return Match.value(plan).pipe(
              Match.tag("SharedPattern", ({ pattern }) =>
                sharePattern(pattern, path),
              ),
              Match.tag("Call", ({ name, args }) => schemaCall(name, args)),
              Match.exhaustive,
            );
          }),
        ),
        Match.exhaustive,
      );

      const annotations = Option.fromUndefinedOr(check.representation).pipe(
        Option.flatMap(({ id, payload }) =>
          Record.get(defaultExpected, id).pipe(
            Option.flatMap((read) => read(payload)),
          ),
        ),
        Option.filter((expected) => check.annotations?.expected === expected),
        Option.match({
          onNone: () => check.annotations,
          onSome: () => Struct.omit(check.annotations ?? {}, ["expected"]),
        }),
      );
      const annotated = annotateSchema(expression, annotations);

      return Match.value(check).pipe(
        Match.when({ _tag: "Filter", aborted: true }, () =>
          call(access(annotated, "abort"), []),
        ),
        Match.orElse(() => annotated),
      );
    });

  const finish = (
    pure: (expression: ts.Expression) => ts.Expression,
    declare = constant,
  ) => {
    const entries = Arr.fromIterable(patterns);

    return {
      statements: Arr.map(entries, ([pattern, entry]) =>
        declare(
          entry.name,
          pure(schemaCall("isPattern", [regularExpression(pattern)])),
        ),
      ),
      names: Arr.map(entries, ([, entry]) => entry.name),
      stats: {
        distinctPatterns: entries.length,
        regexUses: Arr.reduce(
          entries,
          0,
          (total, [, entry]) => total + entry.locations.length,
        ),
        patterns: Arr.map(entries, ([{ source, flags }, entry]) => ({
          source,
          flags,
          ...entry,
        })),
        checkUses: Arr.reduce(
          Arr.fromIterable(MutableHashMap.values(counts)),
          0,
          (sum, count) => sum + count,
        ),
        checksByKind: Record.fromEntries(counts),
        repeatedChecks: pipe(
          Arr.fromIterable(uses),
          Arr.filter(([, { locations }]) => locations.length > 1),
          Arr.map(([{ id }, usage]) => ({ id, ...usage })),
        ),
      },
    };
  };

  return { emitCheck, finish };
};
