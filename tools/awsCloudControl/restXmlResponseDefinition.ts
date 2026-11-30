import {
  Array as Arr,
  Context,
  Effect,
  Iterable,
  Match,
  Option,
  pipe,
  Record,
  Result,
  String as Str,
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
import {
  matchXmlSchema,
  type RestXmlOperation,
  type XmlMember,
  type XmlResponse,
  type XmlSchema,
} from "./restXmlModelReader.js";

/**
 * The AwsRestXmlResponseDefinition service uses the modeled status to
 * recognize a successful response with no body. The generated client can
 * still return the fields that AWS sends in the headers.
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
        body?: {
          readonly schema: ts.Expression;
          readonly members: ReadonlyArray<string>;
        },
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
          property("body", body?.schema ?? emptyResponse(status)),
          property("headers", factory.createObjectLiteralExpression(headers)),
        ]);

        const struct = access("Fx", "Struct");
        const renameKeys = access(struct, "renameKeys");
        const members = Record.mapEntries(names, (wire, member) => [
          wire,
          member,
        ]);

        const decodedHeaders = call(renameKeys, [
          access("response", "headers"),
          jsonExpression(members),
        ]);
        const wireBody = Option.fromUndefinedOr(body);
        const decode = expressionArrow(
          "response",
          Option.match(wireBody, {
            onNone: () => decodedHeaders,
            onSome: () =>
              call(access(struct, "assign"), [
                access("response", "body"),
                decodedHeaders,
              ]),
          }),
        );
        const encodedBody = Option.match(wireBody, {
          onNone: () => identifier("undefined"),
          onSome: ({ members }) =>
            call(access(struct, "pick"), [
              identifier("value"),
              strings(members),
            ]),
        });

        const encode = expressionArrow(
          "value",
          factory.createObjectLiteralExpression([
            property("body", encodedBody),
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

      const ordinaryHeaders = (
        output: ts.Expression,
        names: Readonly<Record<string, string>>,
      ) => {
        const pick = call(access(access("Fx", "Struct"), "pick"), [
          strings(Record.keys(names)),
        ]);
        const selected = call(access(output, "mapFields"), [pick]);

        return call(access(selected, "pipe"), [
          call(access("Schema", "encodeKeys"), [jsonExpression(names)]),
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
            const ordinary = ordinaryHeaders(output, names);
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
       * The streamingResponse helper keeps the headers available while
       * the download is still unread. A caller can check the content type
       * before it opens the stream.
       *
       * @see Effect HttpApiSchema.WithHeaders and StreamUint8Array.
       */
      const streamingResponse = (
        output: ts.Expression,
        {
          names,
          prefixHeaders,
        }: Extract<XmlResponse, { readonly _tag: "Stream" }>,
      ) => {
        const body = call(access("HttpApiSchema", "StreamUint8Array"), []);
        const hasHeaders =
          !Record.isEmptyRecord(names) || Option.isSome(prefixHeaders);

        return Match.value(hasHeaders).pipe(
          Match.when(true, () => {
            const ordinary = ordinaryHeaders(output, names);
            const headers = Option.match(prefixHeaders, {
              onNone: () =>
                call(access("Schema", "toCodecStringTree"), [ordinary]),
              onSome: (binding) =>
                operations.prefixHeaders(
                  output,
                  ordinary,
                  Record.keys(names),
                  binding,
                ),
            });

            return call(access("HttpApiSchema", "WithHeaders"), [
              body,
              headers,
            ]);
          }),
          Match.orElse(() => body),
        );
      };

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
       * The xmlListExpression helper uses one array type for every list.
       * If AWS sends one item, the parser returns that item by itself.
       * The codec puts it in an array and validates it as a list item.
       *
       * @see Smithy IDL, Protocol traits (Wrapped list serialization)
       * @see Effect Schema (ArrayEnsure and toType)
       */
      const xmlListExpression = (
        name: string,
        shape: XmlSchema,
        logical: ts.Expression,
        flattened: boolean,
      ) => {
        const value = factory.createPropertyAccessExpression(logical, "value");
        const item = xmlDocumentExpression(shape, value);

        const children = call(access("Schema", "ArrayEnsure"), [
          Option.getOrElse(item, () => value),
        ]);

        return Option.some(
          Match.value(flattened).pipe(
            Match.when(true, () => children),
            Match.orElse(() => {
              const populated = xmlElementCodecExpression(
                name,
                children,
                call(access("Schema", "toType"), [logical]),
              );
              const empty = emptyXmlListExpression();

              return call(access("Schema", "Union"), [
                factory.createArrayLiteralExpression([populated, empty], true),
              ]);
            }),
          ),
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
        attribute,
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

        const wireName = Match.value(attribute).pipe(
          Match.when(
            true,
            () =>
              `@_${Arr.last(Str.split(name, ":")).pipe(Option.getOrElse(() => name))}`,
          ),
          Match.orElse(() => name),
        );

        return { key, name: wireName, replacement };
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
       * The xmlDocumentExpression helper leaves an existing string codec
       * in place when the parser already returns the expected text. For a
       * number, the codec must read the text before applying the modeled
       * numeric constraints.
       *
       * @see Effect Schema guide (toCodecStringTree)
       */
      const xmlDocumentExpression = (
        shape: XmlSchema,
        logical: ts.Expression,
      ): Option.Option<ts.Expression> =>
        matchXmlSchema<Option.Option<ts.Expression>>(shape, {
          scalar: (text) =>
            Option.liftPredicate(
              call(access("Schema", "toCodecStringTree"), [logical]),
              () => !text,
            ),
          list: (name, item, flattened) =>
            xmlListExpression(name, item, logical, flattened),
          map: (key, name, value, flattened) => {
            const field = access(logical, "value");
            const item = Option.getOrElse(
              xmlDocumentExpression(value, field),
              () => field,
            );
            const entry = call(access("Schema", "Struct"), [
              factory.createObjectLiteralExpression([
                factory.createPropertyAssignment(
                  literal(key),
                  access(logical, "key"),
                ),
                factory.createPropertyAssignment(literal(name), item),
              ]),
            ]);
            const rows = call(access("Schema", "ArrayEnsure"), [entry]);
            const record = access("Fx", "Record");
            const array = access("Fx", "Array");
            const row = identifier("row");
            const tuple = call(access(access("Fx", "Tuple"), "make"), [
              access(row, key),
              access(row, name),
            ]);
            const pair = identifier("pair");
            const result = call(access("Schema", "toType"), [logical]);
            const decoded = decodeToExpression(
              rows,
              result,
              [
                identifier("rows"),
                call(access(record, "fromEntries"), [
                  call(access(array, "map"), [
                    identifier("rows"),
                    expressionArrow(row, tuple),
                  ]),
                ]),
              ],
              [
                identifier("value"),
                call(access(array, "map"), [
                  call(access(record, "toEntries"), [identifier("value")]),
                  expressionArrow(
                    pair,
                    factory.createObjectLiteralExpression([
                      factory.createPropertyAssignment(
                        literal(key),
                        factory.createElementAccessExpression(pair, 0),
                      ),
                      factory.createPropertyAssignment(
                        literal(name),
                        factory.createElementAccessExpression(pair, 1),
                      ),
                    ]),
                  ),
                ]),
              ],
            );

            return Option.some(
              Match.value(flattened).pipe(
                Match.when(true, () => decoded),
                Match.orElse(() =>
                  xmlElementCodecExpression("entry", decoded, result),
                ),
              ),
            );
          },
          union: (variants) =>
            Option.some(
              call(access(logical, "mapMembers"), [
                expressionArrow(
                  "members",
                  factory.createArrayLiteralExpression(
                    Arr.map(variants, ({ value }, index) => {
                      const member = factory.createElementAccessExpression(
                        identifier("members"),
                        index,
                      );

                      return Option.getOrElse(
                        xmlDocumentExpression(value, member),
                        () => member,
                      );
                    }),
                    true,
                  ),
                ),
              ]),
            ),
          structure: (members) => {
            const adapted = xmlStructExpression(members, logical);

            // The XML parser returns an empty string for an empty element.
            // The codec accepts it as an empty object when every member is
            // optional. See Effect Schema.Union and Schema.decodeTo.
            return Match.value(
              Arr.every(members, ({ optional }) => optional),
            ).pipe(
              Match.when(true, () => {
                const empty = factory.createObjectLiteralExpression();
                const schema = decodeToExpression(
                  call(access("Schema", "Literal"), [literal("")]),
                  call(access("Schema", "toType"), [logical]),
                  [undefined, empty],
                  [undefined, literal("")],
                );

                return Option.some(
                  call(access("Schema", "Union"), [
                    factory.createArrayLiteralExpression([
                      schema,
                      Option.getOrElse(adapted, () => logical),
                    ]),
                  ]),
                );
              }),
              Match.orElse(() => adapted),
            );
          },
        }).pipe(Result.getOrThrow);

      /**
       * The textResponse method lets callers read a string bound to the whole
       * response body under its Smithy member name. For a bucket policy, the
       * caller receives the JSON text and can decide whether to parse it.
       *
       * @see AWS REST XML protocol, Content-Type.
       * @see Effect HttpApiSchema.asText and Schema.decodeTo.
       */
      const textResponse = (
        output: ts.Expression,
        status: number,
        { member, headers }: Extract<XmlResponse, { readonly _tag: "Text" }>,
      ) => {
        const members = [member];
        const pick = call(access(access("Fx", "Struct"), "pick"), [
          strings(members),
        ]);
        const field = call(access(output, "mapFields"), [pick]);

        const decoded = factory.createObjectLiteralExpression([
          factory.createPropertyAssignment(literal(member), identifier("text")),
        ]);
        const getters = access("Fx", "SchemaGetter");
        const transform = factory.createObjectLiteralExpression([
          property(
            "decode",
            call(access(getters, "transform"), [
              expressionArrow("text", decoded),
            ]),
          ),
          property("encode", access(getters, "forbiddenEncoding")),
        ]);
        const schema = call(access(access("Schema", "String"), "pipe"), [
          call(access("Schema", "decodeTo"), [field, transform]),
          call(access("HttpApiSchema", "asText"), []),
        ]);

        return Match.value(Record.isEmptyRecord(headers)).pipe(
          Match.when(true, () => schema),
          Match.orElse(() =>
            responseWithHeaders(output, status, headers, { schema, members }),
          ),
        );
      };

      /**
       * The responseExpression method lets generated calls return the members
       * Smithy assigns to the body and headers. A response with no body still
       * needs the modeled status to distinguish success from a modeled error.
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
          Match.tag("Stream", (response) =>
            streamingResponse(output, response),
          ),
          Match.tag("Text", (response) =>
            textResponse(output, status, response),
          ),
          Match.tag("Document", ({ layout, headers, members }) => {
            const hasHeaders = !Record.isEmptyRecord(headers);
            const body = Match.value(hasHeaders).pipe(
              Match.when(true, () =>
                call(access(output, "mapFields"), [
                  call(access(access("Fx", "Struct"), "pick"), [
                    strings(members),
                  ]),
                ]),
              ),
              Match.orElse(() => output),
            );

            const codec = Match.value(layout).pipe(
              Match.tag("Payload", ({ member, allowEmpty }) => {
                const populated = Option.getOrElse(
                  xmlStructExpression([member], body),
                  () => body,
                );

                return Match.value(allowEmpty).pipe(
                  Match.when(true, () => {
                    const root = factory.createObjectLiteralExpression([
                      factory.createPropertyAssignment(
                        literal(member.name),
                        literal(""),
                      ),
                    ]);
                    const emptyRoot = call(access("Schema", "Struct"), [
                      factory.createObjectLiteralExpression([
                        factory.createPropertyAssignment(
                          literal(member.name),
                          call(access("Schema", "Literal"), [literal("")]),
                        ),
                      ]),
                    ]);
                    const empty = decodeToExpression(
                      emptyRoot,
                      call(access("Schema", "toType"), [body]),
                      [undefined, factory.createObjectLiteralExpression()],
                      [undefined, root],
                    );

                    return call(access("Schema", "Union"), [
                      factory.createArrayLiteralExpression([empty, populated]),
                    ]);
                  }),
                  Match.orElse(() => populated),
                );
              }),
              Match.tag("Wrapped", ({ value }) =>
                xmlElementCodecExpression(
                  bindings.outputXmlName,
                  Option.getOrElse(
                    xmlDocumentExpression(value, body),
                    () => body,
                  ),
                  body,
                ),
              ),
              Match.exhaustive,
            );
            const schema = call(identifier("awsRestXmlOutput"), [codec]);

            return Match.value(hasHeaders).pipe(
              Match.when(true, () =>
                responseWithHeaders(output, status, headers, {
                  schema,
                  members,
                }),
              ),
              Match.orElse(() => schema),
            );
          }),
          Match.exhaustive,
        );

      /**
       * The queryResponseExpression method reads the output under
       * `GetCallerIdentityResult` for a GetCallerIdentity response. AWS
       * sends `ResponseMetadata` beside that result, outside the modeled output.
       *
       * @see AWS Query protocol, "Response serialization".
       * @see Effect Schema.decodeTo.
       */
      const queryResponseExpression = (
        name: string,
        output: ts.Expression,
        layout: XmlSchema,
      ) => {
        const modeled = Option.getOrElse(
          xmlDocumentExpression(layout, output),
          () => output,
        );

        return call(identifier("awsQueryOutput"), [literal(name), modeled]);
      };

      return { responseExpression, queryResponseExpression };
    }),
  },
) {}
