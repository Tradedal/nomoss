import {
  Array as Arr,
  Data,
  Option,
  Result,
  Schema,
  type SchemaRepresentation,
} from "effect";
import { ts } from "ts-morph";
import { jsonExpression } from "./typeScriptJson.js";
import { access, call, identifier, literal } from "./typeScriptNodes.js";

const factory = ts.factory;

/**
 * The generated module must bind `effect/Schema` to `Schema` for these
 * expressions to resolve.
 *
 * @see ./schemaCompilation.ts (Schema import for emitted declarations)
 */
export const schema = identifier("Schema");

export const schemaCall = (
  member: string,
  args: readonly ts.Expression[] = [],
) => call(access(schema, member), args);

/**
 * A source path starts with the root or reference name. For example,
 * `["ProjectName", "checks", 2]` locates the third check on `ProjectName`.
 *
 * @see ../../refs/effect/packages/effect/src/SchemaRepresentation.ts (Representation)
 */
export type SchemaPath = readonly (string | number)[];

/**
 * A compilation failure identifies the input location in `path`. An eager
 * reference cycle records the generated validator names in cycle order.
 */
export class SchemaEmissionError extends Data.TaggedError(
  "SchemaEmissionError",
)<{
  readonly path: SchemaPath;
  readonly reason: string;
}> {
  override get message() {
    return `${this.path.join(".")}: ${this.reason}`;
  }
}

/**
 * A schema argument to a check uses the enclosing validator's reference
 * resolver. For `isPropertyNames`, append `"key"` to the check path so an
 * unresolved reference points to the key schema.
 *
 * @see ../../refs/effect/packages/effect/src/Schema.ts (isPropertyNames)
 */
export type CompileCheckSchema = (
  schema: SchemaRepresentation.Representation,
  path: SchemaPath,
) => Result.Result<ts.Expression, SchemaEmissionError>;

const json = Schema.decodeUnknownOption(Schema.Json);

const annotations = [
  "identifier",
  "title",
  "description",
  "expected",
  "format",
  "examples",
  "default",
  "deprecated",
  "readOnly",
  "writeOnly",
];

export const emissionError = (path: SchemaPath, reason: string) =>
  new SchemaEmissionError({ path, reason });

/**
 * Use this when an absent value prevents generation. For a missing named
 * schema, pass the path of the reference so the error identifies the field
 * or check that needs the definition.
 *
 * @see ../../refs/effect/packages/effect/src/Result.ts (fromOption)
 */
export const requireValue =
  (path: SchemaPath, reason: string) =>
  <A>(value: Option.Option<A>) =>
    Result.fromOption(value, () => emissionError(path, reason));

/**
 * Use `annotateKey` for metadata about a struct field or tuple position.
 * The default `annotate` attaches metadata to the validator or check itself.
 * The generated module preserves JSON values for the annotation names
 * listed above. Custom error message functions are omitted.
 *
 * @see ../../refs/effect/packages/effect/src/Schema.ts (annotate, annotateKey and decodeUnknownOption)
 */
export const annotateSchema = (
  expression: ts.Expression,
  values: Schema.Annotations.Annotations | undefined,
  method: "annotate" | "annotateKey" = "annotate",
) => {
  const properties = Arr.filterMap(annotations, (name) =>
    json(values?.[name]).pipe(
      Option.map((value) =>
        factory.createPropertyAssignment(literal(name), jsonExpression(value)),
      ),
      Result.fromOption(() => undefined),
    ),
  );

  return Arr.match(properties, {
    onEmpty: () => expression,
    onNonEmpty: (fields) =>
      call(access(expression, method), [
        factory.createObjectLiteralExpression(fields),
      ]),
  });
};
