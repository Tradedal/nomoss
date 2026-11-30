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
  SchemaParser,
  Tuple,
} from "effect";
import { HttpApiSchema } from "effect/http-api";
import type { AwsQueryShapes } from "./awsClientModel.js";

/**
 * The AwsQueryCodec service uses the Smithy name for each form field. A
 * generated operation supplies its own model and input schema, including the
 * constraints AWS applies before accepting the request.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst (Query key resolution)
 */
export class AwsQueryCodec extends Context.Service<AwsQueryCodec>()(
  "@nomoss/aws/client-core/awsQueryCodec",
  {
    make: Effect.sync(() => {
      const fields = Schema.Array(Schema.Tuple([Schema.String, Schema.String]));
      type Fields = typeof fields.Type;
      type Member = AwsQueryShapes[string]["members"][number];

      const prefix = (name: string, entries: Fields): Fields =>
        Arr.map(entries, ([key, value]) =>
          Tuple.make(
            Arr.join(
              Arr.filter([name, key], (part) => part !== ""),
              ".",
            ),
            value,
          ),
        );

      /**
       * The form service method prepares a request codec for one Smithy
       * operation. It sends Action and Version for a Unit request. A supplied
       * empty list sends an empty value, and an omitted field sends no key.
       *
       * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst (Identification for claiming and Collections)
       * @see ../../../../refs/effect/packages/effect/src/Schema.ts (suspend and toCodecStringTree)
       * @see ../../../../refs/effect/packages/effect/src/http-api/HttpApiSchema.ts (asFormUrlEncoded)
       */
      const form = <S extends Schema.Top>(
        input: S,
        action: string,
        version: string,
        shapes: AwsQueryShapes,
        target: string,
      ) => {
        const member = ({ target, xmlFlattened }: Member) =>
          Schema.suspend(() => binding(target, xmlFlattened));

        const binding = (
          name: string | undefined,
          flattened = false,
        ): Schema.Decoder<Fields> => {
          const shape = Option.getOrUndefined(Record.get(shapes, name ?? ""));

          return Match.value({ name, shape }).pipe(
            Match.when({ name: undefined }, () =>
              Schema.String.pipe(
                Schema.decodeTo(fields, {
                  decode: SchemaGetter.transform((text) => [
                    Tuple.make("", text),
                  ]),
                  encode: SchemaGetter.forbiddenEncoding,
                }),
              ),
            ),
            Match.when(
              { shape: { type: "list" } },
              ({
                shape: {
                  members: [item],
                },
              }) => {
                const name = Option.liftPredicate(
                  item.xmlName ?? item.name,
                  () => !flattened,
                );

                return Schema.Array(member(item)).pipe(
                  Schema.decodeTo(fields, {
                    decode: SchemaGetter.transform((entries) =>
                      Arr.match(entries, {
                        onEmpty: () => [Tuple.make("", "")],
                        onNonEmpty: (entries) =>
                          Arr.flatMap(entries, (entry, index) =>
                            prefix(
                              Arr.join(
                                Arr.append(
                                  Option.toArray(name),
                                  String(index + 1),
                                ),
                                ".",
                              ),
                              entry,
                            ),
                          ),
                      }),
                    ),
                    encode: SchemaGetter.forbiddenEncoding,
                  }),
                );
              },
            ),
            Match.when(
              { shape: { type: "map" } },
              ({
                shape: {
                  members: [key, item],
                },
              }) => {
                const name = Option.liftPredicate("entry", () => !flattened);

                return Schema.Record(Schema.String, member(item)).pipe(
                  Schema.decodeTo(fields, {
                    decode: SchemaGetter.transform((entries) =>
                      Arr.flatMap(
                        Record.toEntries(entries),
                        ([keyText, entry], index) => {
                          const row = Arr.join(
                            Arr.append(Option.toArray(name), String(index + 1)),
                            ".",
                          );
                          const keyField = Tuple.make(
                            key.xmlName ?? key.name,
                            keyText,
                          );

                          return prefix(
                            row,
                            Arr.prepend(
                              prefix(item.xmlName ?? item.name, entry),
                              keyField,
                            ),
                          );
                        },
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
                const structure = Schema.Struct(
                  Record.fromEntries(
                    Arr.map(members, (field) =>
                      Tuple.make(field.name, Schema.optionalKey(member(field))),
                    ),
                  ),
                );

                return structure.pipe(
                  Schema.decodeTo(fields, {
                    decode: SchemaGetter.transform((values) =>
                      Arr.flatMap(members, (field) => {
                        const entries = Record.get(values, field.name).pipe(
                          Option.flatMap(Option.fromUndefinedOr),
                          Option.getOrElse(Arr.empty),
                        );

                        return prefix(field.xmlName ?? field.name, entries);
                      }),
                    ),
                    encode: SchemaGetter.forbiddenEncoding,
                  }),
                );
              },
            ),
            Match.orElse(() => Schema.Never),
          );
        };

        const encode = SchemaParser.decodeUnknownEffect(binding(target));
        const required = [
          Tuple.make("Action", action),
          Tuple.make("Version", version),
        ];

        return Schema.toCodecStringTree(input).pipe(
          Schema.encodeTo(Schema.Record(Schema.String, Schema.String), {
            encode: SchemaGetter.transformEffect((value, options) =>
              encode(value, options).pipe(
                Effect.map(Arr.prependAll(required)),
                Effect.map(Record.fromEntries),
              ),
            ),
            decode: SchemaGetter.forbidden(() => "Query request encoder only"),
          }),
          HttpApiSchema.asFormUrlEncoded(),
        );
      };

      return { form };
    }),
  },
) {
  static readonly layer = Layer.effect(AwsQueryCodec, AwsQueryCodec.make);
}
