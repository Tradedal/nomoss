import {
  Array as Arr,
  Context,
  Effect,
  Iterable,
  Match,
  Option,
  Record,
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
import type { AwsOpenApiInvocation } from "./model.js";
import { AwsOperationDefinition } from "./operationDefinition.js";
import type {
  RestXmlOperation,
  XmlRequest,
  XmlValue,
} from "./restXmlModelReader.js";

/**
 * The AwsHttpRequestDefinition service keeps each member's validation when
 * the generated operation assigns that member to an HTTP location.
 * REST JSON and REST XML use the same selection for ordinary HTTP fields.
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
        shape: XmlValue,
        value: ts.Expression,
      ): ts.Expression =>
        Match.value(shape).pipe(
          Match.tag("Scalar", () => value),
          Match.tag("List", ({ name, item }) =>
            factory.createObjectLiteralExpression([
              factory.createPropertyAssignment(
                factory.createStringLiteral(name),
                call(access(access("Fx", "Array"), "map"), [
                  value,
                  expressionArrow(
                    "item",
                    xmlRequestValue(item, factory.createIdentifier("item")),
                  ),
                ]),
              ),
            ]),
          ),
          Match.tag("Structure", ({ members }) =>
            factory.createObjectLiteralExpression(
              Arr.map(members, ({ key, name, optional, value: child }) => {
                const read = access(value, key);
                const contents = Match.value(optional).pipe(
                  Match.when(true, () => optionalXmlMember(child, read)),
                  Match.orElse(() => xmlRequestValue(child, read)),
                );

                return factory.createPropertyAssignment(
                  factory.createStringLiteral(name),
                  contents,
                );
              }),
              true,
            ),
          ),
          Match.exhaustive,
        );

      const optionalXmlMember = (shape: XmlValue, read: ts.Expression) => {
        const option = access("Fx", "Option");
        const supplied = call(access(option, "fromUndefinedOr"), [read]);

        const field = factory.createIdentifier("field");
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

        const content = Match.value(encoding).pipe(
          Match.tag("Text", () => value),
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
          Match.tag("Document", ({ root, value: shape }) => {
            const contents = xmlRequestValue(shape, value);

            const namespace = Option.fromUndefinedOr(root.namespace);
            const uriAttribute = Option.map(namespace, ({ uri, prefix }) =>
              factory.createPropertyAssignment(
                factory.createStringLiteral(
                  Option.match(Option.fromUndefinedOr(prefix), {
                    onNone: () => "@_xmlns",
                    onSome: (prefix) => `@_xmlns:${prefix}`,
                  }),
                ),
                factory.createStringLiteral(uri),
              ),
            );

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
                  ...Option.toArray(uriAttribute),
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
       * The jsonRpcPayload method returns a payload codec when the operation uses
       * JSON RPC and declares a media type. The media type identifies the protocol
       * version for services that share a request path.
       *
       * @see Effect HttpApiSchema (asJson)
       */
      const jsonRpcPayload = ({
        input,
        requestMediaType,
        rest,
        restXml,
        query,
      }: AwsOpenApiInvocation) =>
        Option.liftPredicate(
          requestMediaType,
          (contentType): contentType is string =>
            contentType !== undefined &&
            rest === undefined &&
            restXml === undefined &&
            query === undefined,
        ).pipe(
          Option.map((contentType) =>
            payloadEncoding(
              factory.createIdentifier(input),
              "asJson",
              contentType,
            ),
          ),
        );

      return { jsonRpcPayload, restJsonFields, restXmlFields };
    }),
  },
) {}
