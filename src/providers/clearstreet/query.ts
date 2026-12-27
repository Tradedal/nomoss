import { Array as Arr, Option, Schema, SchemaGetter } from "effect";

/**
 * The commaSeparated function encodes nonempty arrays as a single Clear Street
 * form parameter. An empty array contributes no parameter, as in Effect's
 * HTTP client generator. The generated array schema still checks each item.
 *
 * @see ../../../refs/effect/packages/effect/src/Schema.ts (decodeTo)
 * @see ../../../refs/effect/packages/effect/src/SchemaGetter.ts (split and transformOptional)
 * @see ../../../refs/effect/packages/tools/openapi-generator/src/OpenApiTransformer.ts (commaUrlParamsSource)
 * @see https://docs.clearstreet.com/openapi.yaml (get_snapshots, instrument_ids)
 */
export const commaSeparated = <
  S extends Schema.Constraint & { readonly Encoded: ReadonlyArray<string> },
>(
  schema: S,
) =>
  Schema.optionalKey(Schema.String).pipe(
    Schema.decodeTo(schema, {
      decode: SchemaGetter.split(),
      encode: SchemaGetter.transformOptional((values) =>
        values.pipe(
          Option.filter(Arr.isReadonlyArrayNonEmpty),
          Option.map(Arr.join(",")),
        ),
      ),
    }),
  );
