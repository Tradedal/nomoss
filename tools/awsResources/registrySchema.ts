import {
  Array as Arr,
  type JsonSchema,
  Match,
  Option,
  Predicate,
  Record,
  Schema,
  String as Str,
  Struct,
} from "effect";
import patterns from "../awsServiceResources/sources/registryPatterns.json" with {
  type: "json",
};

export const indexRule = "x-aws-additional-values";
export const dependencyRule = "x-aws-dependencies";

const requiredKeys = Schema.Array(Schema.String);
const alternatives = Schema.NonEmptyArray(
  Schema.Struct({ required: requiredKeys }).check(
    Schema.makeFilter((branch) => Object.keys(branch).length === 1),
  ),
);
const pair = Schema.Tuple([
  Schema.Struct({ oneOf: alternatives }),
  Schema.Struct({ oneOf: alternatives }),
]);
const nestedChoice = Schema.Tuple([
  Schema.Struct({ required: requiredKeys }),
  Schema.Struct({ oneOf: alternatives }),
]);
const dependencies = Schema.Record(Schema.String, requiredKeys);
const properties = Schema.declare(Predicate.isObject);
const nestedBranches = Schema.is(
  Schema.Struct({ properties, anyOf: nestedChoice }),
);
const combinedBranches = Schema.is(Schema.Struct({ properties, allOf: pair }));
const exclusiveBranches = Schema.is(
  Schema.Struct({ properties, oneOf: alternatives }),
);
const inclusiveBranches = Schema.is(
  Schema.Struct({ properties, anyOf: alternatives }),
);
const twoPatterns = Schema.is(
  Schema.Struct({
    size: Schema.Literal(2),
    second: Schema.Tuple([
      Schema.String,
      Schema.Struct({
        type: Schema.Literal("string"),
        minLength: Schema.optionalKey(Schema.Int),
        maxLength: Schema.Int,
      }),
    ]),
  }),
);
const exclusions = Schema.Record(
  Schema.String,
  Schema.Struct({
    oneOf: Schema.Tuple([
      Schema.Struct({ required: Schema.Tuple([Schema.String]) }),
      Schema.Struct({}).check(
        Schema.makeFilter((branch) => Object.keys(branch).length === 0),
      ),
    ]),
  }),
);

const requiredDependencies = Schema.is(
  Schema.Struct({ dependentRequired: dependencies }),
);
const excludedDependencies = Schema.is(
  Schema.Struct({ dependentSchemas: exclusions }),
);

// Effect applies patterns with the Unicode flag. Match the whole pinned
// expression before translating Java anchors, flags or literal escapes.
// See refs/effect/packages/effect/src/SchemaRepresentation.ts (patterns).
const registryPattern = (pattern: string) =>
  Option.getOrElse(
    Record.get<string, string>(patterns, pattern),
    () => pattern,
  );

// Effect imports one closed pattern per record. Preserve an open dictionary
// or a second catch-all pattern for Schema.StructWithRest during emission.
// See refs/effect/packages/effect/src/SchemaRepresentation.ts (includeAnnotationKey).
const indexed = (schema: JsonSchema.JsonSchema) =>
  Match.value(schema.patternProperties).pipe(
    Match.when(Predicate.isObject, (patterns) => {
      const rules = Record.mapKeys(patterns, registryPattern);
      const second = Arr.get(Record.toEntries(rules), 1).pipe(
        Option.getOrUndefined,
      );

      return Match.value({
        size: Record.size(rules),
        additional: schema.additionalProperties,
        second,
      }).pipe(
        Match.when({ size: 1, additional: undefined }, () => ({
          ...schema,
          patternProperties: rules,
          additionalProperties: false,
          [indexRule]: "json",
        })),
        Match.when(twoPatterns, ({ second: [pattern, fallback] }) => ({
          ...schema,
          patternProperties: Record.remove(rules, pattern),
          additionalProperties: false,
          [indexRule]: [pattern, fallback.minLength ?? 0, fallback.maxLength],
        })),
        Match.orElse(() => ({ ...schema, patternProperties: rules })),
      );
    }),
    Match.orElse(() => schema),
  );

// A oneOf with an empty alternative succeeds only if its other branch
// fails. EVS placement and RTBFabric routing rules use that form to
// prohibit specifying both properties.
const dependentFields = (
  schema: JsonSchema.JsonSchema,
): JsonSchema.JsonSchema =>
  Match.value(schema).pipe(
    Match.when(requiredDependencies, ({ dependentRequired }) =>
      Struct.assign(Struct.omit(schema, ["dependentRequired"]), {
        [dependencyRule]: Arr.flatMap(
          Record.toEntries(dependentRequired),
          ([key, targets]) => Arr.map(targets, (target) => [key, target, true]),
        ),
      }),
    ),
    Match.when(excludedDependencies, ({ dependentSchemas }) =>
      Struct.assign(Struct.omit(schema, ["dependentSchemas"]), {
        [dependencyRule]: Arr.map(
          Record.toEntries(dependentSchemas),
          ([key, { oneOf }]) => [key, oneOf[0].required[0], false],
        ),
      }),
    ),
    Match.orElse(() => schema),
  );

/**
 * The registrySchema hook expands choices on closed objects that name only
 * required fields. Each branch must carry the parent properties to accept
 * those fields when Effect imports the union. The original keyword determines
 * whether one or several branches may match.
 *
 * @see ../../refs/effect/packages/effect/src/SchemaRepresentation.ts (FromJsonSchemaOptions.onEnter)
 * @see ../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-bedrock-knowledgebase.json (StorageConfiguration)
 */
export const registrySchema = (
  schema: JsonSchema.JsonSchema,
): JsonSchema.JsonSchema => {
  const base = Match.value(schema).pipe(
    Match.when({ minLength: 0 }, () =>
      Struct.omit(schema, ["default", "minLength"]),
    ),
    Match.orElse(() => Struct.omit(schema, ["default"])),
  );

  // AWS examples with interpolation appear as multiline TypeScript templates.
  // Trim line endings in descriptions only. Spaces in defaults and validation
  // patterns can change which provider values the declaration accepts.
  // See refs/effect/packages/effect/src/SchemaRepresentation.ts (onEnter)
  // and refs/effect/packages/effect/src/String.ts (replace).
  const documented = Match.value(schema.description).pipe(
    Match.when(Match.string, (description) => ({
      ...base,
      description: Str.replace(/[ \t]+(?=\r?\n)/g, "")(description),
    })),
    Match.orElse(() => base),
  );

  const normalized = Match.value(schema.pattern).pipe(
    Match.when(Match.string, (pattern) => ({
      ...documented,
      pattern: registryPattern(pattern),
    })),
    Match.orElse(() => documented),
  );
  const current = dependentFields(indexed(normalized));

  const required = Option.getOrElse(
    Option.liftPredicate(current.required, Schema.is(requiredKeys)),
    () => [],
  );
  const common = Struct.omit(current, ["oneOf", "anyOf", "allOf"]);
  const branch = (keys: readonly string[]) =>
    Struct.assign(common, {
      required: Arr.dedupe(Arr.appendAll(required, keys)),
    });

  return Match.value(current).pipe(
    Match.when(nestedBranches, ({ anyOf: [first, group] }) => ({
      anyOf: [
        branch(first.required),
        { oneOf: Arr.map(group.oneOf, (choice) => branch(choice.required)) },
      ],
    })),
    Match.when(combinedBranches, ({ allOf: [first, second] }) => ({
      oneOf: Arr.cartesianWith(first.oneOf, second.oneOf, (a, b) =>
        branch(Arr.appendAll(a.required, b.required)),
      ),
    })),
    Match.when(exclusiveBranches, ({ oneOf }) => ({
      oneOf: Arr.map(oneOf, (choice) => branch(choice.required)),
    })),
    Match.when(inclusiveBranches, ({ anyOf }) => ({
      anyOf: Arr.map(anyOf, (choice) => branch(choice.required)),
    })),
    Match.orElse(() => current),
  );
};
