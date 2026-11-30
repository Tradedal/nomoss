import {
  Array as Arr,
  Context,
  Effect,
  Iterable,
  Match,
  Option,
  Record,
  Result,
  Tuple,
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
} from "../codegen/typeScriptNodes.js";
import type { AwsOpenApiDocument, AwsOpenApiInvocation } from "./model.js";
import { AwsOperationDefinition } from "./operationDefinition.js";
import {
  matchXmlSchema,
  type RestXmlOperation,
  type XmlRequest,
  type XmlSchema,
} from "./restXmlModelReader.js";

/**
 * The AwsHttpRequestDefinition service keeps a member's constraints when
 * Smithy binds it to a header or path. The caller supplies the Smithy
 * member name. The request uses the name from the HTTP binding.
 *
 * @see Effect Context (Service)
 * @see Smithy IDL, HTTP bindings (HTTP message bindings)
 */
export class AwsHttpRequestDefinition extends Context.Service<AwsHttpRequestDefinition>()(
  "nomoss/tools/awsCloudControl/httpRequestDefinition/AwsHttpRequestDefinition",
  {
    make: Effect.gen(function* () {
      const operations = yield* AwsOperationDefinition;

      const factory = ts.factory;
      const struct = access("Fx", "Struct");
      const getter = access("Fx", "SchemaGetter");

      const inputStruct = (input: string, withRest: boolean) =>
        Match.value(withRest).pipe(
          Match.when(true, () => access(input, "schema")),
          Match.orElse(() => identifier(input)),
        );

      /**
       * The payloadEncoding helper applies the media type declared by Smithy.
       * AWS JSON RPC uses the version in that media type to interpret the request.
       *
       * @see Effect HttpApiSchema (asJson, asText and asUint8Array)
       */
      const payloadEncoding = (
        schema: ts.Expression,
        encoding: "asJson" | "asText" | "asUint8Array",
        contentType: string,
      ) =>
        call(factory.createPropertyAccessExpression(schema, "pipe"), [
          call(access("HttpApiSchema", encoding), [
            jsonExpression({ contentType }),
          ]),
        ]);

      /**
       * The requestFieldSchemas helper selects the original input codecs for
       * each HTTP location. When Smithy supplies a distinct name, the request uses
       * that name while the caller still supplies the field from the input schema.
       *
       * @see Effect Schema (Struct.mapFields, StructWithRest and encodeKeys)
       * @see Effect Array (groupBy and getSomes)
       * @see Smithy IDL, HTTP bindings (httpLabel, httpQuery and httpHeader)
       */
      const requestFieldSchemas = (
        input: string,
        bindings: Readonly<
          Record<string, { readonly location: string; readonly name: string }>
        >,
        body: boolean,
        withRest: boolean,
      ) => {
        const schema = inputStruct(input, withRest);

        const locations = {
          LABEL: "params",
          QUERY: "query",
          HEADER: "headers",
          DOCUMENT: "payload",
        } as const;

        const grouped = Arr.groupBy(
          Record.toEntries(bindings),
          ([, binding]) => binding.location,
        );

        const fields = Iterable.map(
          Record.toEntries(locations),
          ([location, slot]) => {
            const selected = grouped[location] ?? [];
            const members = Arr.map(selected, ([member]) => member);

            const codec = Match.value({
              slot,
              body,
              empty: Arr.isReadonlyArrayEmpty(members),
            }).pipe(
              Match.when({ slot: "payload", body: false }, () => Option.none()),
              Match.when({ slot: "payload", empty: true }, () =>
                Option.some(
                  call(access("Schema", "Struct"), [
                    factory.createObjectLiteralExpression(),
                  ]),
                ),
              ),
              Match.when({ empty: true }, () => Option.none()),
              Match.orElse(() => {
                const pick = call(access(struct, "pick"), [
                  jsonExpression(members),
                ]);
                const picked = call(access(schema, "mapFields"), [pick]);

                const wireNames = Record.fromEntries(
                  Arr.getSomes(
                    Iterable.map(selected, ([member, binding]) =>
                      Option.liftPredicate(
                        Tuple.make(member, binding.name),
                        () =>
                          location !== "DOCUMENT" && binding.name !== member,
                      ),
                    ),
                  ),
                );

                return Option.some(
                  Match.value(Record.isEmptyRecord(wireNames)).pipe(
                    Match.when(true, () => picked),
                    Match.orElse(() =>
                      call(access(picked, "pipe"), [
                        call(access("Schema", "encodeKeys"), [
                          jsonExpression(wireNames),
                        ]),
                      ]),
                    ),
                  ),
                );
              }),
            );

            return Option.map(codec, (schema) => Tuple.make(slot, schema));
          },
        );

        return Record.fromEntries(Arr.getSomes(fields));
      };

      const requestFieldsExpression = (
        fields: Readonly<Record<string, ts.Expression>>,
      ) =>
        factory.createObjectLiteralExpression(
          Record.collect(fields, property),
          true,
        );

      const restXmlFieldSchemas = (
        operation: AwsOpenApiInvocation,
        { bindings, requestPrefixHeaders }: RestXmlOperation,
        withRest: boolean,
      ) => {
        const fields = requestFieldSchemas(
          operation.input,
          bindings.request,
          false,
          withRest,
        );

        return Option.match(requestPrefixHeaders, {
          onNone: () => fields,
          onSome: (prefixHeaders) => {
            const ordinary =
              fields.headers ??
              call(access("Schema", "Struct"), [
                factory.createObjectLiteralExpression(),
              ]);
            const members = Record.keys(
              Record.filter(
                bindings.request,
                ({ location }) => location === "HEADER",
              ),
            );
            const headers = operations.prefixHeaders(
              inputStruct(operation.input, withRest),
              ordinary,
              members,
              prefixHeaders,
            );

            return Record.set(fields, "headers", headers);
          },
        });
      };

      /**
       * The encodeOnly helper lets the client validate the modeled input
       * before writing an HTTP payload. A payload alone cannot recover
       * input fields that the operation sends in another HTTP location.
       *
       * @see Effect Schema (encodeTo) and SchemaGetter (forbidden)
       */
      const encodeOnly = (
        source: ts.Expression,
        target: ts.Expression,
        encode: ts.Expression,
      ) => {
        const encoder = call(access(getter, "transform"), [
          expressionArrow("value", encode),
        ]);

        const message = factory.createArrowFunction(
          undefined,
          undefined,
          [],
          undefined,
          undefined,
          literal("Request encoder only"),
        );

        const transform = factory.createObjectLiteralExpression(
          [
            property("encode", encoder),
            property("decode", call(access(getter, "forbidden"), [message])),
          ],
          true,
        );

        return call(access(source, "pipe"), [
          call(access("Schema", "encodeTo"), [target, transform]),
        ]);
      };

      const xmlRequestValue = (
        shape: XmlSchema,
        value: ts.Expression,
      ): ts.Expression =>
        matchXmlSchema<ts.Expression>(shape, {
          scalar: () => value,
          union: (variants) => {
            const matcher = access("Fx", "Match");
            const branches = Arr.map(variants, ({ key, value }) =>
              call(access(matcher, "when"), [
                factory.createObjectLiteralExpression([
                  factory.createPropertyAssignment(
                    literal(key),
                    access(matcher, "any"),
                  ),
                ]),
                expressionArrow(
                  "variant",
                  xmlRequestValue(value, identifier("variant")),
                ),
              ]),
            );
            const match = call(access(matcher, "value"), [value]);

            return call(
              access(match, "pipe"),
              Arr.append(branches, access(matcher, "exhaustive")),
            );
          },
          list: (name, item, flattened) => {
            const entries = call(access(access("Fx", "Array"), "map"), [
              value,
              expressionArrow(
                "item",
                xmlRequestValue(item, identifier("item")),
              ),
            ]);

            // A flattened list repeats the containing member's element name.
            // For example, `<Tag>a</Tag><Tag>b</Tag>` has no list wrapper.
            // See Smithy IDL, XML bindings (Flattened list serialization).
            return Match.value(flattened).pipe(
              Match.when(true, () => entries),
              Match.orElse(() =>
                factory.createObjectLiteralExpression([
                  factory.createPropertyAssignment(literal(name), entries),
                ]),
              ),
            );
          },
          map: (key, name, child, flattened) => {
            const entry = identifier("entry");
            const member = (index: number) =>
              factory.createElementAccessExpression(entry, index);
            const entries = call(access(access("Fx", "Array"), "map"), [
              call(access(access("Fx", "Record"), "toEntries"), [value]),
              expressionArrow(
                entry,
                factory.createObjectLiteralExpression([
                  factory.createPropertyAssignment(literal(key), member(0)),
                  factory.createPropertyAssignment(
                    literal(name),
                    xmlRequestValue(child, member(1)),
                  ),
                ]),
              ),
            ]);

            return Match.value(flattened).pipe(
              Match.when(true, () => entries),
              Match.orElse(() =>
                factory.createObjectLiteralExpression([
                  property("entry", entries),
                ]),
              ),
            );
          },
          structure: (members, namespace) =>
            factory.createObjectLiteralExpression(
              Arr.prependAll(
                Arr.map(
                  members,
                  ({ key, name, optional, attribute, value: child }) => {
                    const read = access(value, key);
                    const contents = Match.value(optional).pipe(
                      Match.when(true, () => optionalXmlMember(child, read)),
                      Match.orElse(() => xmlRequestValue(child, read)),
                    );
                    const wireName = Match.value(attribute).pipe(
                      Match.when(true, () => `@_${name}`),
                      Match.orElse(() => name),
                    );

                    return factory.createPropertyAssignment(
                      literal(wireName),
                      contents,
                    );
                  },
                ),
                namespaceDeclarations(namespace),
              ),
              true,
            ),
        }).pipe(Result.getOrThrow);

      /**
       * The namespaceDeclarations helper gives XMLBuilder the namespace
       * declaration needed by a modeled attribute such as `xsi:type`.
       *
       * @see Smithy XML bindings (XML namespaces); XMLBuilder (attributeNamePrefix).
       */
      const namespaceDeclarations = (
        namespace: NonNullable<
          NonNullable<AwsOpenApiInvocation["restXml"]>["requestXmlRoot"]
        >["namespace"],
      ) =>
        Option.fromUndefinedOr(namespace).pipe(
          Option.map(({ uri, prefix }) => {
            const name = Option.fromUndefinedOr(prefix).pipe(
              Option.map((prefix) => `@_xmlns:${prefix}`),
              Option.getOrElse(() => "@_xmlns"),
            );

            return factory.createPropertyAssignment(
              literal(name),
              literal(uri),
            );
          }),
          Option.toArray,
        );

      const optionalXmlMember = (shape: XmlSchema, read: ts.Expression) => {
        const option = access("Fx", "Option");
        const supplied = call(access(option, "fromUndefinedOr"), [read]);

        const field = factory.createIdentifier("_field");
        const encode = expressionArrow(field, xmlRequestValue(shape, field));
        const encoded = call(access(option, "map"), [supplied, encode]);

        return call(access(option, "getOrUndefined"), [encoded]);
      };

      /**
       * The restXmlRequestFields helper uses the Smithy httpPayload member as the
       * whole body. Other members still use their declared HTTP locations.
       *
       * @see AWS REST XML protocol (Content-Type)
       * @see Effect Schema (encodeTo and toCodecStringTree)
       */
      const restXmlRequestFields = (
        operation: AwsOpenApiInvocation,
        xml: RestXmlOperation,
        {
          member,
          required,
          encoding,
          contentType,
        }: Extract<XmlRequest, { readonly _tag: "Payload" }>,
        withRest: boolean,
      ) => {
        // A caller can omit a field with an unsupported binding. Supplying
        // one fails validation before the client sends an incomplete
        // request. See Smithy IDL, HTTP bindings (httpPayload).
        const unsupportedBindings = Arr.filter(
          Record.toEntries(xml.bindings.request),
          ([, field]) =>
            !Arr.contains(
              ["LABEL", "QUERY", "HEADER", "PREFIX_HEADERS", "PAYLOAD"],
              field.location,
            ),
        );

        const pick = access(struct, "pick");
        const members = jsonExpression([member]);
        const selectPayload = call(pick, [members]);

        const payloadFields = Arr.match(unsupportedBindings, {
          onEmpty: () => selectPayload,
          onNonEmpty: (unsupportedBindings) => {
            const selected = call(pick, [identifier("fields"), members]);
            const rejections = Arr.map(unsupportedBindings, ([name, field]) => {
              const expected = `an omitted ${name} because the ${field.location} binding is unsupported`;
              const reject = call(
                access(access("Schema", "Never"), "annotate"),
                [jsonExpression({ expected })],
              );

              return factory.createPropertyAssignment(
                literal(name),
                call(access("Schema", "optionalKey"), [reject]),
              );
            });

            return expressionArrow(
              "fields",
              call(access(struct, "assign"), [
                selected,
                factory.createObjectLiteralExpression(rejections, true),
              ]),
            );
          },
        });

        const selected = call(
          access(inputStruct(operation.input, withRest), "mapFields"),
          [payloadFields],
        );

        const value = access("value", member);

        // An optional httpPayload member can omit the whole body. Effect's
        // asText codec accepts a string, so an absent member sends zero bytes.
        // See Smithy IDL, HTTP bindings (httpPayload), and Effect HttpApiSchema
        // (asText).
        const textPayload = (encode: (field: ts.Expression) => ts.Expression) =>
          Match.value(required).pipe(
            Match.when(true, () => encode(value)),
            Match.orElse(() => {
              const option = access("Fx", "Option");
              const supplied = call(access(option, "fromUndefinedOr"), [value]);
              const field = identifier("payload");
              const handlers = factory.createObjectLiteralExpression(
                [
                  property(
                    "onNone",
                    factory.createArrowFunction(
                      undefined,
                      undefined,
                      [],
                      undefined,
                      undefined,
                      literal(""),
                    ),
                  ),
                  property("onSome", expressionArrow(field, encode(field))),
                ],
                true,
              );

              return call(access(option, "match"), [supplied, handlers]);
            }),
          );

        const content = Match.value(encoding).pipe(
          Match.tag("Text", () => textPayload((value) => value)),
          Match.tag("Bytes", () =>
            factory.createBinaryExpression(
              value,
              ts.SyntaxKind.QuestionQuestionToken,
              factory.createNewExpression(
                identifier("Uint8Array"),
                undefined,
                [],
              ),
            ),
          ),
          Match.tag("Document", ({ root, value: shape }) =>
            textPayload((field) => {
              const contents = xmlRequestValue(shape, field);

              const name = Option.match(
                Option.fromUndefinedOr(root.namespace?.prefix),
                {
                  onNone: () => root.name,
                  onSome: (prefix) => `${prefix}:${root.name}`,
                },
              );

              const document = factory.createObjectLiteralExpression([
                factory.createPropertyAssignment(
                  factory.createStringLiteral(name),
                  factory.createObjectLiteralExpression([
                    ...namespaceDeclarations(root.namespace),
                    ...Match.value(contents).pipe(
                      Match.when(
                        ts.isObjectLiteralExpression,
                        ({ properties }) => properties,
                      ),
                      Match.orElse((expression) => [
                        factory.createSpreadAssignment(expression),
                      ]),
                    ),
                  ]),
                ),
              ]);

              return call(access("xmlRequestWriter", "build"), [document]);
            }),
          ),
          Match.exhaustive,
        );

        const [target, format] = Match.value(encoding._tag).pipe(
          Match.when("Bytes", () => ["Uint8Array", "asUint8Array"] as const),
          Match.orElse(() => ["String", "asText"] as const),
        );

        const payload = payloadEncoding(
          encodeOnly(selected, access("Schema", target), content),
          format,
          contentType,
        );

        const expression = requestFieldsExpression(
          Record.set(
            restXmlFieldSchemas(operation, xml, withRest),
            "payload",
            payload,
          ),
        );

        return {
          expression,
          payload: true,
          xmlWriter: encoding._tag === "Document",
        };
      };

      /**
       * The restXmlFields method returns codecs for an explicitly modeled payload
       * or for ordinary HTTP parameters. An absent result leaves the shared client
       * to use the operation's binding metadata.
       *
       * @see Smithy IDL, HTTP bindings (httpPayload and Greedy labels)
       */
      const restXmlFields = (
        operation: AwsOpenApiInvocation,
        xml: RestXmlOperation,
        withRest: boolean,
      ) =>
        Option.map(Option.fromUndefinedOr(xml.request), (request) =>
          Match.value(request).pipe(
            Match.tag("Payload", (payload) =>
              restXmlRequestFields(operation, xml, payload, withRest),
            ),
            Match.tag("Bindings", () => ({
              expression: requestFieldsExpression(
                restXmlFieldSchemas(operation, xml, withRest),
              ),
              payload: false,
              xmlWriter: false,
            })),
            Match.exhaustive,
          ),
        );

      /**
       * The restJsonFields method gives each HTTP location the original
       * field codecs, so a field still has the modeled constraints when
       * Effect serializes it outside the JSON body.
       *
       * @see Effect Schema (Struct.mapFields)
       * @see Smithy IDL, HTTP bindings (HTTP message bindings)
       */
      const restJsonFields = (
        input: string,
        { bindings, body }: NonNullable<AwsOpenApiInvocation["rest"]>,
        withRest: boolean,
      ) =>
        requestFieldsExpression(
          requestFieldSchemas(input, bindings, body, withRest),
        );

      /**
       * The queryFields method gives the client the form fields AWS expects
       * on a Query request. When a caller passes an empty input, the request
       * still carries `Action` and `Version`.
       *
       * @see AWS Query protocol, "Identification for claiming" and "Query key resolution".
       * @see Effect HttpApiSchema.asFormUrlEncoded.
       */
      const queryFields = (
        operation: string,
        version: string,
        input: string,
        layout: XmlSchema,
      ) => {
        const array = access("Fx", "Array");
        const record = access("Fx", "Record");
        const option = access("Fx", "Option");
        const matcher = access("Fx", "Match");
        const indexedArrow = (
          name: ts.Identifier,
          index: ts.Identifier,
          expression: ts.Expression,
        ) =>
          factory.createArrowFunction(
            undefined,
            undefined,
            Arr.map([name, index], (name) =>
              factory.createParameterDeclaration(undefined, undefined, name),
            ),
            undefined,
            undefined,
            expression,
          );
        const pair = (key: ts.Expression, value: ts.Expression) =>
          call(access(access("Fx", "Tuple"), "make"), [key, value]);
        const path = (
          prefix: ts.Expression | undefined,
          segment: ts.Expression,
        ) =>
          Option.fromUndefinedOr(prefix).pipe(
            Option.map((prefix) =>
              factory.createBinaryExpression(
                factory.createBinaryExpression(
                  prefix,
                  ts.SyntaxKind.PlusToken,
                  literal("."),
                ),
                ts.SyntaxKind.PlusToken,
                segment,
              ),
            ),
            Option.getOrElse(() => segment),
          );

        const queryEntries = (
          layout: XmlSchema,
          value: ts.Expression,
          prefix?: ts.Expression,
          depth = 0,
        ): ts.Expression =>
          matchXmlSchema<ts.Expression>(layout, {
            scalar: () =>
              factory.createArrayLiteralExpression([
                pair(
                  prefix ?? literal(""),
                  call(identifier("String"), [value]),
                ),
              ]),
            structure: (members) =>
              call(access(array, "flatten"), [
                factory.createArrayLiteralExpression(
                  Arr.map(members, ({ key, name, optional, value: layout }) => {
                    const member = access(value, key);
                    const namePath = path(prefix, literal(name));

                    return Match.value(optional).pipe(
                      Match.when(true, () => {
                        const field = identifier("_field");
                        const entries = call(access(option, "map"), [
                          call(access(option, "fromUndefinedOr"), [member]),
                          expressionArrow(
                            field,
                            queryEntries(layout, field, namePath, depth + 1),
                          ),
                        ]);

                        return call(access(option, "getOrElse"), [
                          entries,
                          access(array, "empty"),
                        ]);
                      }),
                      Match.orElse(() =>
                        queryEntries(layout, member, namePath, depth + 1),
                      ),
                    );
                  }),
                ),
              ]),
            list: (name, item, flattened) => {
              const collection = Match.value(flattened).pipe(
                Match.when(true, () => prefix),
                Match.orElse(() => path(prefix, literal(name))),
              );
              const offset = identifier(`index${depth}`);
              const entry = identifier(`_item${depth}`);
              const index = factory.createParenthesizedExpression(
                factory.createBinaryExpression(
                  offset,
                  ts.SyntaxKind.PlusToken,
                  factory.createNumericLiteral(1),
                ),
              );
              const entries = call(access(array, "flatMap"), [
                identifier("items"),
                indexedArrow(
                  entry,
                  offset,
                  queryEntries(item, entry, path(collection, index), depth + 1),
                ),
              ]);
              const onEmpty = factory.createArrowFunction(
                undefined,
                undefined,
                [],
                undefined,
                undefined,
                factory.createArrayLiteralExpression([
                  pair(prefix ?? literal(""), literal("")),
                ]),
              );

              return call(access(array, "match"), [
                value,
                factory.createObjectLiteralExpression([
                  property("onEmpty", onEmpty),
                  property("onNonEmpty", expressionArrow("items", entries)),
                ]),
              ]);
            },
            map: (key, name, layout, flattened) => {
              const collection = Match.value(flattened).pipe(
                Match.when(true, () => prefix),
                Match.orElse(() => path(prefix, literal("entry"))),
              );
              const offset = identifier(`index${depth}`);
              const item = identifier(`entry${depth}`);
              const index = factory.createParenthesizedExpression(
                factory.createBinaryExpression(
                  offset,
                  ts.SyntaxKind.PlusToken,
                  factory.createNumericLiteral(1),
                ),
              );
              const entry = path(collection, index);
              const lookup = (index: number) =>
                factory.createElementAccessExpression(item, index);
              const entries = call(access(array, "prepend"), [
                queryEntries(
                  layout,
                  lookup(1),
                  path(entry, literal(name)),
                  depth + 1,
                ),
                pair(path(entry, literal(key)), lookup(0)),
              ]);

              return call(access(array, "flatMap"), [
                call(access(record, "toEntries"), [value]),
                indexedArrow(item, offset, entries),
              ]);
            },
            union: (variants) => {
              const branches = Arr.map(variants, ({ key, value }) =>
                call(access(matcher, "when"), [
                  factory.createObjectLiteralExpression([
                    factory.createPropertyAssignment(
                      literal(key),
                      access(matcher, "any"),
                    ),
                  ]),
                  expressionArrow(
                    "variant",
                    queryEntries(
                      value,
                      identifier("variant"),
                      prefix,
                      depth + 1,
                    ),
                  ),
                ]),
              );

              return call(
                access(call(access(matcher, "value"), [value]), "pipe"),
                Arr.append(branches, access(matcher, "exhaustive")),
              );
            },
          }).pipe(Result.getOrThrow);

        const encoded = call(identifier("awsQueryForm"), [
          identifier(input),
          literal(operation),
          literal(version),
          expressionArrow("_value", queryEntries(layout, identifier("_value"))),
        ]);

        return requestFieldsExpression({ payload: encoded });
      };

      /**
       * The jsonRpcPayload method uses the operation's media type to tell AWS
       * which JSON RPC version to use. Both versions send requests to the
       * same path.
       *
       * @see Effect HttpApiSchema (asJson)
       */
      const jsonRpcPayload = (
        { input, requestMediaType }: AwsOpenApiInvocation,
        protocol: AwsOpenApiDocument["x-aws-service"]["protocol"],
      ) =>
        Option.liftPredicate(
          requestMediaType,
          (contentType): contentType is string =>
            contentType !== undefined &&
            (protocol === "awsJson1_0" || protocol === "awsJson1_1"),
        ).pipe(
          Option.map((contentType) =>
            payloadEncoding(
              factory.createIdentifier(input),
              "asJson",
              contentType,
            ),
          ),
        );

      return { jsonRpcPayload, queryFields, restJsonFields, restXmlFields };
    }),
  },
) {}
