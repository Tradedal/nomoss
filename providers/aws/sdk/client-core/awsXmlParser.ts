import { Context, Effect, Layer, type SchemaAST, SchemaIssue } from "effect";
import { XMLParser } from "fast-xml-parser";

/**
 * The AwsXmlParser service retains the document root and the original text of
 * element values. An operation can check the root it expects and distinguish
 * a string such as "001" from a field whose schema reads it as a number.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst (Response serialization)
 * @see fast-xml-parser XMLParser.parse and X2jOptions in node_modules/fast-xml-parser/src/fxp.d.ts
 */
export class AwsXmlParser extends Context.Service<AwsXmlParser>()(
  "@nomoss/aws/client-core/awsXmlParser",
  {
    make: Effect.sync(() => {
      const parser = new XMLParser({
        attributeNamePrefix: "@_",
        ignoreAttributes: false,
        parseTagValue: false,
        removeNSPrefix: true,
        trimValues: false,
      });

      /**
       * The parse service method accepts the text of a complete AWS response.
       * A malformed document fails with a schema issue before the caller
       * selects the result element or interprets its fields.
       *
       * @see fast-xml-parser XMLParser.parse(xmlData, validationOptions)
       */
      const parse = (text: string, options: SchemaAST.ParseOptions = {}) =>
        Effect.try({
          try: (): unknown => parser.parse(text, true),
          catch: () =>
            new SchemaIssue.InvalidValue(
              { message: "Invalid AWS XML document" },
              text,
              options,
            ),
        });

      return { parse };
    }),
  },
) {
  static readonly layer = Layer.effect(AwsXmlParser, AwsXmlParser.make);
}
