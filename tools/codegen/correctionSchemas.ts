import { Schema, Tuple } from "effect";

/**
 * The SourceCorrectionPath schema excludes the document root from source
 * corrections. String segments select object properties, and nonnegative
 * integer segments select array elements.
 */
export const SourceCorrectionPath = Schema.NonEmptyArray(
  Schema.Union([
    Schema.String,
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
  ]),
);

/**
 * A correction applies only when the upstream value matches its expected
 * value. Copying a value also requires an unused destination so a new
 * upstream member cannot be overwritten by a correction.
 */
export const SourceCorrection = Schema.Union([
  Schema.Struct({ op: Schema.Literal("replace"), value: Schema.Json }),
  Schema.Struct({ op: Schema.Literal("remove") }),
  Schema.Struct({ op: Schema.Literal("copy"), from: SourceCorrectionPath }),
]).mapMembers(
  Tuple.map(
    Schema.fieldsAssign({
      id: Schema.NonEmptyString,
      reason: Schema.NonEmptyString,
      path: SourceCorrectionPath,
      expected: Schema.Json,
    }),
  ),
);

export type SourceCorrection = typeof SourceCorrection.Type;
