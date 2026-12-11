import * as Effect from "effect/Effect";
import * as Headers from "effect/http/Headers";
import * as Record from "effect/Record";
import * as Schema from "effect/Schema";
import * as SchemaTransformation from "effect/SchemaTransformation";
import * as Struct from "effect/Struct";

const wireHeaders = /* @__PURE__ */ Schema.Record(Schema.String, Schema.String);
const decodedHeaders = /* @__PURE__ */ Schema.Record(
  Schema.String,
  Schema.Unknown,
);
const headerInput = /* @__PURE__ */ Schema.Record(
  Schema.String,
  /* @__PURE__ */ Schema.Union([
    Schema.String,
    /* @__PURE__ */ Schema.Array(Schema.String),
    Schema.Undefined,
  ]),
);

/**
 * The awsPrefixHeaders codec keeps a Smithy header map under its modeled
 * member name. A map with an empty prefix can supply any header. When it
 * supplies a name also bound to an explicit member, that member wins.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (Disambiguation of httpPrefixHeaders)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (encodeKeys keeps modeled member names on the decoded side)
 * @see ../../../../refs/effect/packages/effect/src/http/Headers.ts (setAll gives explicit headers precedence)
 */
export const awsPrefixHeaders = <
  Fields extends Schema.Struct.Fields,
  Header extends keyof Fields & string,
  Member extends keyof Fields & string,
>(
  schema: { readonly fields: Fields },
  names: Readonly<Record<Header, string>>,
  member: Member,
  prefix: string,
) => {
  const ordinary = Schema.Struct(
    Struct.pick(schema.fields, Record.keys(names)),
  );
  const logical = ordinary.mapFields(
    Struct.assign(Record.singleton(member, schema.fields[member])),
  );
  const ordinaryCodec = ordinary.pipe(
    Schema.encodeKeys(names),
    Schema.toCodecStringTree,
  );

  const key = Schema.TemplateLiteral([prefix, Schema.String]).pipe(
    Schema.decodeTo(
      Schema.String,
      SchemaTransformation.transform({
        decode: (name) => name.substring(prefix.length),
        encode: (name) => `${prefix}${name}`,
      }),
    ),
  );
  const prefixedCodec = Schema.Record(key, Schema.String);

  return wireHeaders.pipe(
    Schema.decodeTo(
      decodedHeaders,
      SchemaTransformation.transformEffect({
        decode: (wire: typeof wireHeaders.Type) =>
          Effect.all({
            ordinary: Schema.decodeEffect(ordinaryCodec)(wire),
            prefixed: Schema.decodeEffect(prefixedCodec)(wire),
          }).pipe(
            Effect.map(({ ordinary, prefixed }) =>
              Struct.assign(ordinary, Record.singleton(member, prefixed)),
            ),
            Effect.mapError(({ issue }) => issue),
          ),
        encode: (value: Readonly<Record<string, unknown>>) =>
          Effect.all({
            ordinary: Schema.encodeUnknownEffect(ordinaryCodec)(
              Struct.omit(value, [member]),
            ).pipe(Effect.flatMap(Schema.decodeUnknownEffect(headerInput))),
            prefixed: Schema.encodeUnknownEffect(prefixedCodec)(
              value[member] ?? {},
            ),
          }).pipe(
            Effect.map(({ ordinary, prefixed }) =>
              Headers.setAll(Headers.fromInput(prefixed), ordinary),
            ),
            Effect.mapError(({ issue }) => issue),
          ),
      }),
    ),
    Schema.decodeTo(Schema.toType(logical)),
  );
};
