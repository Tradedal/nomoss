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
import { encodeUri } from "./awsRequestSigner.js";
import { AwsXmlDocument, awsXmlElement } from "./awsRestXmlCodecs.js";

type FormField = readonly [string, string];
type QueryProtocol = "awsQuery" | "ec2Query";

/**
 * The AwsQueryCodec service accepts the schemas a generated operation
 * supplies for its protocol. AWS Query can share XML member names and
 * collection wrappers with its form encoder. EC2 Query uses separate
 * input schemas so a form key override leaves XML output names intact.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst (Query key resolution)
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-ec2-query-protocol.rst (Query key resolution)
 */
export class AwsQueryCodec extends Context.Service<AwsQueryCodec>()(
  "@nomoss/aws/sdk/client-core/awsQueryCodec",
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

      /**
       * The formFields helper gives each collection entry its position in
       * the form, starting at one. EC2 omits empty lists. AWS Query uses an
       * empty form value, which distinguishes an empty list from an omitted
       * input member.
       *
       * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-ec2-query-protocol.rst (Lists)
       * @see ../../../../refs/smithy/smithy-aws-protocol-tests/model/ec2Query/input-lists.smithy (Ec2EmptyQueryLists)
       * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst (Collections)
       */
      const formFields = (
        protocol: QueryProtocol,
        tree: Schema.StringTree,
        path: ReadonlyArray<string> = [],
      ): ReadonlyArray<FormField> =>
        Match.value(tree).pipe(
          Match.when(Match.string, (text) => [
            Tuple.make(Arr.join(path, "."), text),
          ]),
          Match.when(Arr.isArray<Schema.StringTree>, (rows) =>
            Arr.match(rows, {
              onEmpty: () =>
                Match.value(protocol).pipe(
                  Match.when("ec2Query", () => Arr.empty<FormField>()),
                  Match.orElse(() => [Tuple.make(Arr.join(path, "."), "")]),
                ),
              onNonEmpty: (rows) =>
                Arr.flatMap(rows, (row, index) =>
                  formFields(
                    protocol,
                    row,
                    Arr.append(path, String(index + 1)),
                  ),
                ),
            }),
          ),
          Match.when(isFormRecord, (fields) =>
            Arr.flatMap(Record.toEntries(fields), ([name, value]) => {
              const segment = Match.value(protocol).pipe(
                Match.when("awsQuery", () => fieldSegment(name)),
                Match.orElse(() => name),
              );

              return formFields(protocol, value, Arr.append(path, segment));
            }),
          ),
          Match.orElse(() => Arr.empty<FormField>()),
        );

      /**
       * The form helper supplies the AWS action and service version even
       * for requests with no input members. Without them, AWS cannot select
       * the operation and version from the shared POST path.
       *
       * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-query-serialization.rst.template (Request serialization)
       * @see ../../../../refs/effect/packages/effect/src/Schema.ts (toCodecStringTree)
       */
      const form = <S extends Schema.Top>(
        input: S,
        action: string,
        version: string,
        protocol: QueryProtocol,
      ) => {
        const fields = Schema.toCodecStringTree(input).pipe(
          Schema.encodeTo(Schema.Record(Schema.String, Schema.String), {
            encode: SchemaGetter.transform((value) =>
              Record.fromEntries([
                Tuple.make("Action", action),
                Tuple.make("Version", version),
                ...formFields(protocol, value),
              ]),
            ),
            decode: SchemaGetter.forbidden(() => "Query request encoder only"),
          }),
        );

        // The EC2 Query form codec needs RFC 3986 escapes in the signed body.
        // Effect's text payload encoding preserves those escapes in transit.
        // See refs/smithy/docs/source-2.0/aws/protocols/aws-query-serialization.rst.template (Request serialization)
        // and refs/effect/packages/effect/src/http-api/HttpApiSchema.ts (asText).
        return Match.value(protocol).pipe(
          Match.when("ec2Query", () =>
            fields.pipe(
              Schema.encodeTo(Schema.String, {
                encode: SchemaGetter.transform((entries) =>
                  Arr.join(
                    Record.collect(
                      entries,
                      (key, value) => `${encodeUri(key)}=${encodeUri(value)}`,
                    ),
                    "&",
                  ),
                ),
                decode: SchemaGetter.forbiddenEncoding,
              }),
              HttpApiSchema.asText({
                contentType: "application/x-www-form-urlencoded",
              }),
            ),
          ),
          Match.orElse(() => fields.pipe(HttpApiSchema.asFormUrlEncoded())),
        );
      };

      /**
       * The response helper reads modeled XML fields directly from the EC2
       * response element. AWS Query puts those fields in a nested result
       * element. An operation with a void output still requires its response
       * element before the caller can treat the request as successful.
       *
       * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-ec2-query-protocol.rst (Response serialization)
       * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst (Response serialization)
       * @see ../../../../refs/effect/packages/effect/src/Schema.ts (decodeTo)
       */
      const response = <S extends Schema.Top>(
        output: S,
        name: string,
        protocol: QueryProtocol,
      ) => {
        const body = Match.value(SchemaAST.isVoid(output.ast)).pipe(
          Match.when(true, () =>
            Schema.Unknown.pipe(
              Schema.decodeTo(Schema.Unknown, {
                decode: SchemaGetter.transform(() => undefined),
                encode: SchemaGetter.forbiddenEncoding,
              }),
            ),
          ),
          Match.when(false, () =>
            Match.value(protocol).pipe(
              Match.when("ec2Query", () => Schema.Unknown),
              Match.orElse(() =>
                awsXmlElement(`${name}Result`, Schema.Unknown, Schema.Unknown),
              ),
            ),
          ),
          Match.exhaustive,
        );
        const envelope = awsXmlElement(`${name}Response`, body, Schema.Unknown);

        return AwsXmlDocument.pipe(
          Schema.decodeTo(envelope),
          Schema.decodeTo(Schema.toCodecStringTree(output)),
          HttpApiSchema.asText({ contentType: "text/xml" }),
        );
      };

      /**
       * The operation method lets generated clients prepare calls against
       * a specific service version. EC2 clients pass ec2Query explicitly
       * so the call uses EC2's form and XML rules. Existing clients that
       * pass only a version use AWS Query.
       *
       * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst (Identification for claiming and Response serialization)
       * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-ec2-query-protocol.rst (Lists and Response serialization)
       * @see ../../../../refs/effect/packages/effect/src/Schema.ts (toCodecStringTree)
       */
      const operation =
        (version: string, protocol: QueryProtocol = "awsQuery") =>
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
            payload: form(contract.input, contract.name, version, protocol),
          },
          output: response(contract.output, contract.name, protocol),
        });

      return { operation };
    }),
  },
) {
  static readonly layer = Layer.effect(AwsQueryCodec, AwsQueryCodec.make);
}
