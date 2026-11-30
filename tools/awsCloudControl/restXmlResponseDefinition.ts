import {
  Array as Arr,
  Context,
  Effect,
  Iterable,
  Match,
  Option,
  pipe,
  Record,
} from "effect";
import { ts } from "ts-morph";
import { jsonExpression } from "../codegen/typeScriptJson.js";
import {
  access,
  call,
  expressionArrow,
  identifier,
  literal,
  property,
  strings,
} from "../codegen/typeScriptNodes.js";
import { AwsOperationDefinition } from "./operationDefinition.js";
import type {
  RestXmlOperation,
  XmlMember,
  XmlResponse,
  XmlValue,
} from "./restXmlModelReader.js";

/**
 * The AwsRestXmlResponseDefinition service lets the emitter preserve
 * the success status, modeled headers, and XML layout in an operation codec.
 *
 * @see Effect Context (Service)
 */
export class AwsRestXmlResponseDefinition extends Context.Service<AwsRestXmlResponseDefinition>()(
  "nomoss/tools/awsCloudControl/restXmlResponseDefinition/AwsRestXmlResponseDefinition",
  {
    make: Effect.gen(function* () {
      const operations = yield* AwsOperationDefinition;

      const factory = ts.factory;

      const emptyResponse = (status: number) =>
        call(access("HttpApiSchema", "Empty"), [
          factory.createNumericLiteral(status),
        ]);

      /**
       * A caller sees modeled response headers under their Smithy member names.
       * The string tree codec preserves each header's value validation.
       *
       * @see Effect HttpApiSchema (encodeToWithHeaders), Schema (toCodecStringTree).
       */
      const responseWithHeaders = (
        output: ts.Expression,
        status: number,
        names: Readonly<Record<string, string>>,
      ) => {
        const headers = Record.collect(names, (member, wire) =>
          factory.createPropertyAssignment(
            literal(wire),
            call(access("Schema", "toCodecStringTree"), [
              access(access(output, "fields"), member),
            ]),
          ),
        );

        const options = factory.createObjectLiteralExpression([
          property("body", emptyResponse(status)),
          property("headers", factory.createObjectLiteralExpression(headers)),
        ]);

        const renameKeys = access(access("Fx", "Struct"), "renameKeys");
        const members = Record.mapEntries(names, (wire, member) => [
          wire,
          member,
        ]);

        const decode = expressionArrow(
          "response",
          call(renameKeys, [
            access("response", "headers"),
            jsonExpression(members),
          ]),
        );

        const encode = expressionArrow(
          "value",
          factory.createObjectLiteralExpression([
            property("body", identifier("undefined")),
            property(
              "headers",
              call(renameKeys, [identifier("value"), jsonExpression(names)]),
            ),
          ]),
        );

        const transform = factory.createObjectLiteralExpression([
          property("decode", decode),
          property("encode", encode),
        ]);

        return call(access(output, "pipe"), [
          call(access("HttpApiSchema", "encodeToWithHeaders"), [
            options,
            transform,
          ]),
        ]);
      };

      const decodeToExpression = (
        source: ts.Expression,
        target: ts.Expression,
        decode: readonly [ts.BindingName | undefined, ts.Expression],
        encode: readonly [ts.BindingName | undefined, ts.Expression],
      ) => {
        const transform = ([parameter, expression]: typeof decode) =>
          factory.createArrowFunction(
            undefined,
            undefined,
            Option.toArray(Option.fromUndefinedOr(parameter)).map((name) =>
              factory.createParameterDeclaration(undefined, undefined, name),
            ),
            undefined,
            undefined,
            Match.value(expression).pipe(
              Match.when(
                ts.isObjectLiteralExpression,
                factory.createParenthesizedExpression,
              ),
              Match.orElse((value) => value),
            ),
          );

        return call(factory.createPropertyAccessExpression(source, "pipe"), [
          call(access("Schema", "decodeTo"), [
            target,
            call(access(access("Fx", "SchemaTransformation"), "transform"), [
              factory.createObjectLiteralExpression(
                [
                  factory.createPropertyAssignment("decode", transform(decode)),
                  factory.createPropertyAssignment("encode", transform(encode)),
                ],
                true,
              ),
            ]),
          ]),
        ]);
      };

      /**
       * The responseWithPrefixHeaders helper uses the same response pair as
       * the ordinary bodyless decoder. Effect's encodeToWithHeaders accepts
       * fixed fields; this pair uses a schema for the whole header record.
       *
       * @see Effect HttpApiSchema (encodeToWithHeaders); Schema (decodeTo and encodeKeys).
       */
      const responseWithPrefixHeaders = (
        output: ts.Expression,
        status: number,
        {
          names,
          prefixHeaders,
        }: Extract<XmlResponse, { readonly _tag: "Headers" }>,
      ) =>
        Option.match(prefixHeaders, {
          onNone: () => responseWithHeaders(output, status, names),
          onSome: (prefixHeaders) => {
            const members = Record.keys(names);
            const pick = call(access(access("Fx", "Struct"), "pick"), [
              strings(members),
            ]);
            const selected = call(access(output, "mapFields"), [pick]);
            const ordinary = call(access(selected, "pipe"), [
              call(access("Schema", "encodeKeys"), [jsonExpression(names)]),
            ]);
            const headers = operations.prefixHeaders(
              output,
              ordinary,
              members,
              prefixHeaders,
            );
            const response = call(access("Schema", "Struct"), [
              factory.createObjectLiteralExpression(
                [
                  property("body", emptyResponse(status)),
                  property("headers", headers),
                ],
                true,
              ),
            ]);

            return decodeToExpression(
              response,
              call(access("Schema", "toType"), [output]),
              [identifier("response"), access("response", "headers")],
              [
                identifier("headers"),
                factory.createObjectLiteralExpression([
                  property("body", identifier("undefined")),
                  factory.createShorthandPropertyAssignment("headers"),
                ]),
              ],
            );
          },
        });

      /**
       * The xmlElementCodecExpression helper preserves the modeled XML wrapper on
       * the wire and exposes only its content to callers.
       *
       * @see Smithy IDL, Protocol traits (xmlName)
       * @see Effect Schema (decodeTo)
       */
      const xmlElementCodecExpression = (
        name: string,
        field: ts.Expression,
        result: ts.Expression,
      ) => {
        const content = factory.createIdentifier("content");
        const key = factory.createStringLiteral(name);
        const element = factory.createObjectBindingPattern([
          factory.createBindingElement(undefined, key, content),
        ]);

        const wrap = (value: ts.Expression) =>
          factory.createObjectLiteralExpression(
            [factory.createPropertyAssignment(key, value)],
            true,
          );

        const source = call(access("Schema", "Struct"), [wrap(field)]);

        return decodeToExpression(
          source,
          result,
          [element, content],
          [content, wrap(content)],
        );
      };

      /**
       * The emptyXmlListExpression helper accepts the blank text an XML parser
       * returns for an empty wrapper. Other text fails the list codec.
       *
       * @see Effect Schema (Trim, isMaxLength and decodeTo)
       */
      const emptyXmlListExpression = () => {
        const blank = call(
          factory.createPropertyAccessExpression(
            access("Schema", "Trim"),
            "check",
          ),
          [
            call(access("Schema", "isMaxLength"), [
              factory.createNumericLiteral(0),
            ]),
          ],
        );
        const emptyTuple = call(access("Schema", "Tuple"), [
          factory.createArrayLiteralExpression(),
        ]);

        return decodeToExpression(
          blank,
          emptyTuple,
          [
            undefined,
            factory.createAsExpression(
              factory.createArrayLiteralExpression(),
              factory.createTypeReferenceNode("const"),
            ),
          ],
          [undefined, factory.createStringLiteral("")],
        );
      };

      /**
       * The xmlListExpression helper gives callers an array whether the parser
       * returns one named entry, several entries, or an empty wrapper. Each
       * entry still uses the original item schema.
       *
       * @see Smithy IDL, Protocol traits (Wrapped list serialization)
       * @see Effect Schema (ArrayEnsure and toType)
       */
      const xmlListExpression = (
        name: string,
        shape: XmlValue,
        logical: ts.Expression,
      ) => {
        const value = factory.createPropertyAccessExpression(logical, "value");
        const item = xmlDocumentExpression(shape, value);

        const children = call(access("Schema", "ArrayEnsure"), [
          Option.getOrElse(item, () => value),
        ]);

        const populated = xmlElementCodecExpression(
          name,
          children,
          call(access("Schema", "toType"), [logical]),
        );

        const empty = emptyXmlListExpression();

        return Option.some(
          call(access("Schema", "Union"), [
            factory.createArrayLiteralExpression([populated, empty], true),
          ]),
        );
      };

      /**
       * The xmlMemberExpression helper preserves optional members when their
       * codecs change. Callers keep the modeled field name when XML uses an alias.
       *
       * @see Smithy IDL, Protocol traits (xmlName)
       * @see Effect Schema (optionalKey)
       */
      const xmlMemberExpression = ({
        key,
        name,
        optional,
        value,
      }: XmlMember) => {
        const field = factory.createIdentifier("field");
        const logical = Match.value(optional).pipe(
          Match.when(true, () =>
            factory.createPropertyAccessExpression(field, "schema"),
          ),
          Match.orElse(() => field),
        );

        const codec = xmlDocumentExpression(value, logical);

        const replacement = Option.map(codec, (codec) => {
          const schema = Match.value(optional).pipe(
            Match.when(true, () =>
              call(access("Schema", "optionalKey"), [codec]),
            ),
            Match.orElse(() => codec),
          );

          return factory.createPropertyAssignment(
            factory.createStringLiteral(key),
            expressionArrow(field, schema),
          );
        });

        return { key, name, replacement };
      };

      /**
       * The xmlStructExpression helper keeps the caller's field names and
       * schema constraints when the XML uses aliases or wraps list entries.
       *
       * @see Effect Schema guide (Mapping individual fields and Renaming Encoded Keys)
       * @see Effect Iterable (map and filter)
       * @see Effect Result (all)
       */
      const xmlStructExpression = (
        members: ReadonlyArray<XmlMember>,
        logical: ts.Expression,
      ) => {
        const fields = Arr.map(members, xmlMemberExpression);

        const replacements = Arr.getSomes(
          Iterable.map(fields, ({ replacement }) => replacement),
        );

        const adapted = Arr.match(replacements, {
          onEmpty: () => Option.none(),
          onNonEmpty: (replacements) => {
            const replacementFields = factory.createObjectLiteralExpression(
              replacements,
              true,
            );

            const evolve = call(access(access("Fx", "Struct"), "evolve"), [
              replacementFields,
            ]);

            return Option.some(
              call(
                factory.createPropertyAccessExpression(logical, "mapFields"),
                [evolve],
              ),
            );
          },
        });

        const names = pipe(
          fields,
          Iterable.filter(({ key, name }) => key !== name),
          Iterable.map(({ key, name }) =>
            factory.createPropertyAssignment(
              factory.createStringLiteral(key),
              factory.createStringLiteral(name),
            ),
          ),
          Arr.fromIterable,
        );

        return Arr.match(names, {
          onEmpty: () => adapted,
          onNonEmpty: (names) => {
            const schema = Option.getOrElse(adapted, () => logical);
            const rename = call(access("Schema", "encodeKeys"), [
              factory.createObjectLiteralExpression(names, true),
            ]);

            return Option.some(
              call(factory.createPropertyAccessExpression(schema, "pipe"), [
                rename,
              ]),
            );
          },
        });
      };

      /**
       * The xmlDocumentExpression helper returns a codec only when the XML
       * layout changes how the logical schema reads the parsed document.
       */
      const xmlDocumentExpression = (
        shape: XmlValue,
        logical: ts.Expression,
      ): Option.Option<ts.Expression> =>
        Match.value(shape).pipe(
          Match.tag("Scalar", () => Option.none()),
          Match.tag("List", ({ name, item }) =>
            xmlListExpression(name, item, logical),
          ),
          Match.tag("Structure", ({ members }) =>
            xmlStructExpression(members, logical),
          ),
          Match.exhaustive,
        );

      /**
       * The responseExpression method returns an XML document codec or a codec
       * for a response with no body. The bodyless codec accepts the modeled status.
       *
       * @see AWS REST XML protocol (Supported traits and Content-Type)
       * @see Effect HttpApiSchema (Empty and encodeToWithHeaders)
       */
      const responseExpression = (
        { bindings, response }: RestXmlOperation,
        output: ts.Expression,
        status: number,
      ) =>
        Match.value(response).pipe(
          Match.tag("Empty", () => emptyResponse(status)),
          Match.tag("Headers", (response) =>
            responseWithPrefixHeaders(output, status, response),
          ),
          Match.tag("Document", ({ value }) =>
            call(factory.createIdentifier("awsRestXmlOutput"), [
              xmlElementCodecExpression(
                bindings.outputXmlName,
                Option.getOrElse(
                  xmlDocumentExpression(value, output),
                  () => output,
                ),
                output,
              ),
            ]),
          ),
          Match.exhaustive,
        );

      return { responseExpression };
    }),
  },
) {}
