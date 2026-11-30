import { Array as Arr, Record, Schema, SchemaGetter, Tuple } from "effect";
import { HttpApiSchema } from "effect/http-api";
import { AwsXmlDocument } from "./awsRestXmlCodecs.js";

/**
 * The awsQueryForm codec factory supplies Action and Version even for an
 * operation with no modeled fields. The generated function supplies the
 * additional form keys after the input schema has validated the request.
 *
 * @see AWS Query protocol, "Identification for claiming".
 * @see Effect Schema.encodeTo and HttpApiSchema.asFormUrlEncoded.
 */
export const awsQueryForm = <S extends Schema.Top>(
  input: S,
  operation: string,
  version: string,
  fields: (input: S["Encoded"]) => ReadonlyArray<readonly [string, string]>,
) =>
  input.pipe(
    Schema.encodeTo(Schema.Record(Schema.String, Schema.String), {
      encode: SchemaGetter.transform((value) =>
        Record.fromEntries(
          Arr.prependAll(fields(value), [
            Tuple.make("Action", operation),
            Tuple.make("Version", version),
          ]),
        ),
      ),
      decode: SchemaGetter.forbidden(() => "Query request encoder only"),
    }),
    HttpApiSchema.asFormUrlEncoded(),
  );

const queryEnvelope = (operation: string) => {
  const envelope = Schema.Record(Schema.String, Schema.Unknown);

  return AwsXmlDocument.pipe(
    Schema.decodeTo(envelope),
    Schema.decodeTo(Schema.Unknown, {
      decode: SchemaGetter.transform(
        (document) => document[`${operation}Response`],
      ),
      encode: SchemaGetter.forbiddenEncoding,
    }),
    Schema.decodeTo(envelope),
  );
};

/**
 * The awsQueryOutput codec factory selects the operation's Result element
 * inside its Response element. The decoder receives that result without
 * response metadata. A missing wrapper fails validation.
 *
 * @see AWS Query protocol, "Response serialization".
 * @see Effect HttpApiSchema.asText.
 */
export const awsQueryOutput = <S extends Schema.Top>(
  operation: string,
  output: S,
) =>
  queryEnvelope(operation).pipe(
    Schema.decodeTo(output, {
      decode: SchemaGetter.transform(
        (response) => response[`${operation}Result`],
      ),
      encode: SchemaGetter.forbiddenEncoding,
    }),
    HttpApiSchema.asText({ contentType: "text/xml" }),
  );

/**
 * The awsQueryEmptyOutput codec factory accepts the XML response for an
 * operation whose Smithy output is Unit. The response acknowledges the
 * operation without providing a modeled result.
 *
 * @see AWS Query protocol, "Response serialization".
 * @see Effect HttpApiSchema.asText.
 */
export const awsQueryEmptyOutput = (operation: string) =>
  queryEnvelope(operation).pipe(
    Schema.decodeTo(Schema.Void, {
      decode: SchemaGetter.transform(() => undefined),
      encode: SchemaGetter.forbiddenEncoding,
    }),
    HttpApiSchema.asText({ contentType: "text/xml" }),
  );
