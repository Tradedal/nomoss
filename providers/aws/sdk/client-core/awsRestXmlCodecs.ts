import { Effect, Schema, SchemaGetter, SchemaIssue } from "effect";
import { HttpApiSchema } from "effect/http-api";
import { XMLParser } from "fast-xml-parser";

/**
 * The AwsXmlDocument codec preserves element text for modeled success and
 * error schemas. A value such as "001" keeps its leading zeros, and malformed
 * XML fails before a caller interprets the document's shape.
 *
 * @see AWS REST XML, "XML shape serialization"; fast-xml-parser XMLParser.parse.
 */
export const AwsXmlDocument = Schema.String.pipe(
  Schema.decodeTo(Schema.Unknown, {
    decode: SchemaGetter.transformEffect((text, options) =>
      Effect.try({
        try: (): unknown => parseDocument(text),
        catch: () =>
          new SchemaIssue.InvalidValue(
            { message: "Invalid AWS XML response" },
            text,
            options,
          ),
      }),
    ),
    encode: SchemaGetter.forbiddenEncoding,
  }),
);

/**
 * The parseDocument function asks XMLParser.parse to validate the text and
 * remove namespace prefixes so Smithy element names match the generated schema.
 */
function parseDocument(text: string): unknown {
  const parser = new XMLParser({
    parseTagValue: false,
    ignoreAttributes: false,
    attributeNamePrefix: "@_",
    trimValues: false,
    removeNSPrefix: true,
  });

  return parser.parse(text, true);
}

/**
 * The awsRestXmlOutput codec factory lets HttpApiClient select an XML
 * response by media type and then validate it with the modeled output.
 *
 * @see Effect HttpApiSchema.asText.
 */
export const awsRestXmlOutput = <S extends Schema.Decoder<unknown>>(
  output: S,
) =>
  AwsXmlDocument.pipe(
    Schema.decodeTo(output),
    HttpApiSchema.asText({ contentType: "application/xml" }),
  );
