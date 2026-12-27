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
 * The SourceCorrection schema requires the pinned value for a removal,
 * replacement or copy. An addition supplies a missing member. Both additions
 * and copies fail if a later provider revision supplies the destination.
 */
export const SourceCorrection = Schema.Union([
  Schema.Struct({ op: Schema.Literal("add"), value: Schema.Json }),
  Schema.Struct({
    op: Schema.Literal("replace"),
    expected: Schema.Json,
    value: Schema.Json,
  }),
  Schema.Struct({ op: Schema.Literal("remove"), expected: Schema.Json }),
  Schema.Struct({
    op: Schema.Literal("copy"),
    from: SourceCorrectionPath,
    expected: Schema.Json,
  }),
]).mapMembers(
  Tuple.map(
    Schema.fieldsAssign({
      id: Schema.NonEmptyString,
      reason: Schema.NonEmptyString,
      path: SourceCorrectionPath,
    }),
  ),
);

export type SourceCorrection = typeof SourceCorrection.Type;
