import {
  Array as Arr,
  Context,
  Effect,
  Layer,
  Match,
  Option,
  Record,
  Schema,
  SchemaGetter,
  Tuple,
} from "effect";
import { HttpApiSchema } from "effect/http-api";
import type { AwsQueryShapes } from "./awsClientModel.js";
import { AwsXmlParser } from "./awsXmlParser.js";

/**
 * The AwsXmlCodec service applies modeled XML names before Effect checks
 * the operation's output. A caller can reuse its output schema when AWS
 * places one list item directly under a wrapper or sends several items.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-xml-serialization.rst.template (List and Map serialization)
 */
export class AwsXmlCodec extends Context.Service<AwsXmlCodec>()(
  "@nomoss/aws/client-core/awsXmlCodec",
  {
    make: Effect.gen(function* () {
      const parser = yield* AwsXmlParser;
      const document = Schema.String.pipe(
        Schema.decodeTo(Schema.Unknown, {
          decode: SchemaGetter.transformEffect(parser.parse),
          encode: SchemaGetter.forbiddenEncoding,
        }),
      );

      const empty = Schema.Trim.check(Schema.isMaxLength(0));
      const text = Schema.Union([
        Schema.String,
        Schema.Struct({ "#text": Schema.String }).pipe(
          Schema.decodeTo(Schema.String, {
            decode: SchemaGetter.transform((node) => node["#text"]),
            encode: SchemaGetter.forbiddenEncoding,
          }),
        ),
      ]);
      type Member = AwsQueryShapes[string]["members"][number];

      /**
       * The response service method requires each element in the requested
       * path, even for a Unit response. An empty list wrapper still passes
       * through the modeled list checks. A reply with the wrong envelope
       * fails before the caller receives a result.
       *
       * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst (Response serialization)
       * @see ../../../../refs/effect/packages/effect/src/Schema.ts (ArrayEnsure, encodeKeys, and suspend)
       */
      const response = <S extends Schema.Top>(
        output: S,
        contentType: string,
        path: ReadonlyArray<string>,
        layout?: { readonly shapes: AwsQueryShapes; readonly target: string },
      ) => {
        const envelope = Arr.reduceRight<string, Schema.Decoder<unknown>>(
          path,
          Schema.Unknown,
          (inside, name) =>
            Schema.Struct(Record.singleton(name, inside)).pipe(
              Schema.decodeTo(Schema.Unknown, {
                decode: SchemaGetter.transform((node) => node[name]),
                encode: SchemaGetter.forbiddenEncoding,
              }),
            ),
        );

        const model = Option.match(Option.fromUndefinedOr(layout), {
          onNone: () =>
            Schema.Unknown.pipe(
              Schema.decodeTo(Schema.Void, {
                decode: SchemaGetter.transform(() => undefined),
                encode: SchemaGetter.forbiddenEncoding,
              }),
            ),
          onSome: ({ shapes, target }) => {
            const member = ({ target, xmlFlattened }: Member) =>
              Schema.suspend(() => binding(target, xmlFlattened));

            const collection = <Row extends Schema.Decoder<unknown>>(
              name: string,
              row: Row,
              flattened: boolean,
            ) => {
              const array = Schema.ArrayEnsure(row);
              const decoded = Schema.toType(array);

              return Match.value(flattened).pipe(
                Match.when(true, () => array),
                Match.orElse(() =>
                  Schema.Union([
                    Schema.Struct(Record.singleton(name, array)).pipe(
                      Schema.decodeTo(decoded, {
                        decode: SchemaGetter.transform((node) => node[name]),
                        encode: SchemaGetter.forbiddenEncoding,
                      }),
                    ),
                    empty.pipe(
                      Schema.decodeTo(decoded, {
                        decode: SchemaGetter.transform(() => []),
                        encode: SchemaGetter.forbiddenEncoding,
                      }),
                    ),
                  ]),
                ),
              );
            };

            const binding = (
              name: string | undefined,
              flattened = false,
            ): Schema.Decoder<unknown> => {
              const shape = Option.getOrUndefined(
                Record.get(shapes, name ?? ""),
              );

              return Match.value({ name, shape }).pipe(
                Match.when({ name: undefined }, () => text),
                Match.when(
                  { shape: { type: "list" } },
                  ({
                    shape: {
                      members: [item],
                    },
                  }) =>
                    collection(
                      item.xmlName ?? item.name,
                      member(item),
                      flattened,
                    ),
                ),
                Match.when(
                  { shape: { type: "map" } },
                  ({
                    shape: {
                      members: [key, item],
                    },
                  }) => {
                    const row = Schema.Struct({
                      key: text,
                      value: member(item),
                    }).pipe(
                      Schema.encodeKeys({
                        key: key.xmlName ?? key.name,
                        value: item.xmlName ?? item.name,
                      }),
                    );

                    return collection("entry", row, flattened).pipe(
                      Schema.decodeTo(Schema.Unknown, {
                        decode: SchemaGetter.transform((entries) =>
                          Record.fromEntries(
                            Arr.map(entries, ({ key, value }) =>
                              Tuple.make(key, value),
                            ),
                          ),
                        ),
                        encode: SchemaGetter.forbiddenEncoding,
                      }),
                    );
                  },
                ),
                Match.when(
                  { shape: { type: Match.is("structure", "union") } },
                  ({ shape: { members } }) => {
                    const fields = Schema.Struct(
                      Record.fromEntries(
                        Arr.map(members, (field) =>
                          Tuple.make(
                            field.name,
                            Schema.optionalKey(member(field)),
                          ),
                        ),
                      ),
                    );
                    const names = Record.fromEntries(
                      Arr.map(members, ({ name, xmlName, xmlAttribute }) => {
                        const wire = xmlName ?? name;
                        const key = Match.value(xmlAttribute).pipe(
                          Match.when(true, () => `@_${wire}`),
                          Match.orElse(() => wire),
                        );

                        return Tuple.make(name, key);
                      }),
                    );

                    return Schema.Union([
                      fields.pipe(Schema.encodeKeys(names)),
                      Schema.Literal("").pipe(
                        Schema.decodeTo(Schema.Unknown, {
                          decode: SchemaGetter.transform(() => Record.empty()),
                          encode: SchemaGetter.forbiddenEncoding,
                        }),
                      ),
                    ]);
                  },
                ),
                Match.orElse(() => Schema.Never),
              );
            };

            return binding(target);
          },
        });

        return document.pipe(
          Schema.decodeTo(envelope),
          Schema.decodeTo(model),
          Schema.decodeTo(Schema.toCodecStringTree(output)),
          HttpApiSchema.asText({ contentType }),
        );
      };

      return { response };
    }),
  },
) {
  static readonly layer = Layer.effect(AwsXmlCodec, AwsXmlCodec.make).pipe(
    Layer.provide(AwsXmlParser.layer),
  );
}
