import {
  Array as Arr,
  Context,
  Effect,
  Layer,
  Match,
  Predicate,
  Record,
  Schema,
  SchemaAST,
  SchemaGetter,
  String as Str,
  Tuple,
} from "effect";
import { HttpApiSchema } from "effect/http-api";
import type { AwsHttpOperation } from "./awsClientModel.js";
import { AwsXmlDocument, awsXmlElement } from "./awsRestXmlCodecs.js";

type FormField = readonly [string, string];

/**
 * Query form requests use the same member names and collection wrappers as
 * the XML wire schema. This service numbers the encoded rows and adds the
 * operation name and service version.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst (Query key resolution)
 */
export class AwsQueryCodec extends Context.Service<AwsQueryCodec>()(
  "@nomoss/aws/client-core/awsQueryCodec",
  {
    make: Effect.sync(() => {
      const fieldSegment = (name: string) =>
        Match.value(name).pipe(
          Match.when(Str.startsWith("@_"), Str.substring(2)),
          Match.orElse((name) => name),
        );

      const isFormRecord = (
        tree: Schema.StringTree,
      ): tree is Schema.TreeRecord<string | undefined> =>
        Predicate.isObject(tree);

      const formFields = (
        tree: Schema.StringTree,
        path: ReadonlyArray<string> = [],
      ): ReadonlyArray<FormField> =>
        Match.value(tree).pipe(
          Match.when(Match.string, (text) => [
            Tuple.make(Arr.join(path, "."), text),
          ]),
          Match.when(Arr.isArray<Schema.StringTree>, (rows) =>
            Arr.match(rows, {
              onEmpty: () => [Tuple.make(Arr.join(path, "."), "")],
              onNonEmpty: (rows) =>
                Arr.flatMap(rows, (row, index) =>
                  formFields(row, Arr.append(path, String(index + 1))),
                ),
            }),
          ),
          Match.when(isFormRecord, (fields) =>
            Arr.flatMap(Record.toEntries(fields), ([name, value]) =>
              formFields(value, Arr.append(path, fieldSegment(name))),
            ),
          ),
          Match.orElse(() => Arr.empty<FormField>()),
        );

      const form = <S extends Schema.Top>(
        input: S,
        action: string,
        version: string,
      ) =>
        Schema.toCodecStringTree(input).pipe(
          Schema.encodeTo(Schema.Record(Schema.String, Schema.String), {
            encode: SchemaGetter.transform((value) =>
              Record.fromEntries([
                Tuple.make("Action", action),
                Tuple.make("Version", version),
                ...formFields(value),
              ]),
            ),
            decode: SchemaGetter.forbidden(() => "Query request encoder only"),
          }),
          HttpApiSchema.asFormUrlEncoded(),
        );

      const response = <S extends Schema.Top>(output: S, name: string) => {
        const body = Match.value(SchemaAST.isVoid(output.ast)).pipe(
          Match.when(true, () =>
            Schema.Unknown.pipe(
              Schema.decodeTo(Schema.Unknown, {
                decode: SchemaGetter.transform(() => undefined),
                encode: SchemaGetter.forbiddenEncoding,
              }),
            ),
          ),
          Match.orElse(() =>
            awsXmlElement(`${name}Result`, Schema.Unknown, Schema.Unknown),
          ),
        );
        const envelope = awsXmlElement(`${name}Response`, body, Schema.Unknown);

        return AwsXmlDocument.pipe(
          Schema.decodeTo(envelope),
          Schema.decodeTo(Schema.toCodecStringTree(output)),
          HttpApiSchema.asText({ contentType: "text/xml" }),
        );
      };

      /**
       * The operation method accepts the modeled input and output for a
       * service version. The Smithy operation name supplies the form action
       * and the required XML response envelope, even when the operation
       * returns void.
       *
       * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst (Identification for claiming and Response serialization)
       * @see ../../../../refs/effect/packages/effect/src/Schema.ts (toCodecStringTree)
       */
      const operation =
        (version: string) =>
        <Input extends Schema.Top, Output extends Schema.Top>(
          contract: Omit<
            AwsHttpOperation,
            "method" | "path" | "requestFields"
          > & {
            readonly input: Input;
            readonly output: Output;
          },
        ) => ({
          ...contract,
          method: "POST" as const,
          path: "/" as const,
          requestFields: {
            payload: form(contract.input, contract.name, version),
          },
          output: response(contract.output, contract.name),
        });

      return { operation };
    }),
  },
) {
  static readonly layer = Layer.effect(AwsQueryCodec, AwsQueryCodec.make);
}
