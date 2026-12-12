import {
  Array as Arr,
  Context,
  Effect,
  Equal,
  Iterable,
  Match,
  Option,
  Predicate,
  pipe,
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
  namedImport,
  property,
} from "../codegen/typeScriptNodes.js";
import type { AwsOpenApiDocument, AwsOpenApiInvocation } from "./model.js";
import { AwsOperationDefinition } from "./operationDefinition.js";
import type { RestXmlOperation, XmlRequest } from "./restXmlModelReader.js";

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
      const effectSchema = identifier("FxSchema");
      const struct = identifier("FxStruct");
      const getter = identifier("FxSchemaGetter");

      const inputStruct = (input: ts.Expression, withRest: boolean) =>
        Match.value(withRest).pipe(
          Match.when(true, () => access(input, "schema")),
          Match.orElse(() => input),
        );

      /**
       * A streaming blob has a separate HTTP encoding for each input form.
       * The buffered encoder checks the same fields, with the body restricted
       * to bytes. The stream encoder keeps the original input schema.
       *
       * @see ../../refs/smithy/docs/source-2.0/spec/streaming.rst (Streaming blobs)
       * @see ../../refs/effect/packages/effect/src/http-api/HttpApiSchema.ts (StreamUint8Array)
       */
      const bufferedBlobInput = (
        input: ts.Expression,
        member: string,
        required: boolean,
      ) => {
        const bytes = access(effectSchema, "Uint8Array");
        const field = Match.value(required).pipe(
          Match.when(true, () => bytes),
          Match.orElse(() =>
            call(access(effectSchema, "optionalKey"), [bytes]),
          ),
        );

        return call(access(input, "mapFields"), [
          call(access(struct, "assign"), [
            factory.createObjectLiteralExpression([property(member, field)]),
          ]),
        ]);
      };
      /**
       * The streamPayload helper gives event uploads their modeled union.
       * The client uses it to frame individual events while the request is open.
       *
       * @see ../../refs/smithy/docs/source-2.0/spec/streaming.rst (Event streams)
       * @see ../../refs/effect/packages/effect/src/http-api/HttpApiSchema.ts (StreamUint8Array)
       */
      const streamPayload = (
        member: string,
        input: ts.Expression,
        contentType: string,
        events?: ts.Expression,
      ) =>
        factory.createObjectLiteralExpression([
          property("member", literal(member)),
          property("input", input),
          ...Option.toArray(
            Option.map(Option.fromUndefinedOr(events), (events) =>
              property("events", events),
            ),
          ),
          property(
            "schema",
            call(access("HttpApiSchema", "StreamUint8Array"), [
              jsonExpression({ contentType }),
            ]),
          ),
        ]);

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
       * The requestFieldSchemas helper retains each member's validation when
       * one input object supplies several parts of an HTTP request. For API
       * Gateway ImportRestApi, Struct.pick selects `failOnWarnings` for the query
       * codec, and Schema.encodeKeys encodes it as `failonwarnings`. The helper
       * returns the `parameters` map separately so the query codec can use a key
       * such as `endpointConfigurationTypes` as an HTTP parameter name.
       *
       * @see ../../refs/effect/packages/effect/src/Schema.ts (Struct.mapFields, StructWithRest and encodeKeys)
       * @see ../../refs/effect/packages/effect/src/Array.ts (groupBy and getSomes)
       * @see ../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpLabel, httpQuery, httpQueryParams and httpHeader)
       */
      const requestFieldSchemas = (
        input: ts.Expression,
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
                  call(access(effectSchema, "Struct"), [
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
                        call(access(effectSchema, "encodeKeys"), [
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

        const queryMap = Arr.head(grouped.QUERY_PARAMS ?? []).pipe(
          Option.map(([member]) => ({
            member,
            schema: call(access(schema, "mapFields"), [
              call(access(struct, "pick"), [jsonExpression([member])]),
            ]),
          })),
        );

        const ordinary = Record.fromEntries(Arr.getSomes(fields));
        const prefix = Arr.head(grouped.PREFIX_HEADERS ?? []);
        const headers = Option.map(prefix, (binding) =>
          operations.prefixHeaders(
            schema,
            Record.fromEntries(
              Arr.map(grouped.HEADER ?? [], ([member, header]) =>
                Tuple.make(member, header.name),
              ),
            ),
            binding,
          ),
        );

        const boundFields = Option.match(headers, {
          onNone: () => ordinary,
          onSome: (codec) => Record.set(ordinary, "headers", codec),
        });

        return {
          fields: boundFields,
          queryMap,
          usesPrefixHeaders: Option.isSome(prefix),
        };
      };

      const requestFieldsExpression = (
        fields: Readonly<Record<string, ts.Expression>>,
      ) =>
        factory.createObjectLiteralExpression(
          Record.collect(fields, property),
          true,
        );

      const restXmlFieldSchemas = (
        input: ts.Expression,
        { bindings }: RestXmlOperation,
        withRest: boolean,
      ) => {
        const { fields } = requestFieldSchemas(
          input,
          bindings.request,
          false,
          withRest,
        );

        return fields;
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
        format: "asJson" | "asText" | "asUint8Array",
        contentType: string,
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
          call(access(effectSchema, "encodeTo"), [target, transform]),
          call(access("HttpApiSchema", format), [
            jsonExpression({ contentType }),
          ]),
        ]);
      };

      // DO NOT INSERT MANUAL WALKTHOUGH BACK
      // The compiled Effect schema supplies XML member encodings. Smithy supplies
      // the root and namespace through HttpBindingIndex and xmlNamespace.
      // See refs/smithy/docs/source-2.0/spec/protocol-traits.rst (XML bindings)
      // and node_modules/effect/src/Schema.ts (toCodecStringTree).
      const restXmlRequestFields = (
        input: ts.Expression,
        xml: RestXmlOperation,
        request: Exclude<XmlRequest, { readonly _tag: "Bindings" }>,
        withRest: boolean,
      ) => {
        const members = jsonExpression(
          Match.value(request).pipe(
            Match.tag("Document", ({ members }) => members),
            Match.tag("Payload", ({ member }) => [member]),
            Match.exhaustive,
          ),
        );
        const supportedLocations = Match.value(request._tag).pipe(
          Match.when("Document", () => [
            "LABEL",
            "QUERY",
            "HEADER",
            "PREFIX_HEADERS",
            "DOCUMENT",
          ]),
          Match.orElse(() => [
            "LABEL",
            "QUERY",
            "HEADER",
            "PREFIX_HEADERS",
            "PAYLOAD",
          ]),
        );

        // A caller can omit a field with an unsupported binding. Supplying
        // one fails validation before the client sends an incomplete
        // request. See Smithy IDL, HTTP bindings (httpPayload).
        const unsupportedBindings = Arr.filter(
          Record.toEntries(xml.bindings.request),
          ([, field]) => !Arr.contains(supportedLocations, field.location),
        );

        const pick = access(struct, "pick");
        const selectPayload = call(pick, [members]);

        const payloadFields = Arr.match(unsupportedBindings, {
          onEmpty: () => selectPayload,
          onNonEmpty: (unsupportedBindings) => {
            const selected = call(pick, [identifier("fields"), members]);
            const rejections = Arr.map(unsupportedBindings, ([name, field]) => {
              const expected = `an omitted ${name} because the ${field.location} binding is unsupported`;
              const reject = call(
                access(access(effectSchema, "Never"), "annotate"),
                [jsonExpression({ expected })],
              );

              return factory.createPropertyAssignment(
                literal(name),
                call(access(effectSchema, "optionalKey"), [reject]),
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
          access(inputStruct(input, withRest), "mapFields"),
          [payloadFields],
        );
        const stream = Match.value(request).pipe(
          Match.when(
            { _tag: "Payload", encoding: { _tag: "Bytes", streaming: true } },
            ({ member, required }) => Option.some({ member, required }),
          ),
          Match.orElse(() => Option.none()),
        );
        // Effect declares one payload encoding per media type. For a
        // streaming Smithy blob, the client picks the declaration based
        // on whether the caller supplied bytes or a stream.
        // See Effect HttpApiEndpoint (PayloadMap) and Smithy IDL, Streaming.
        const buffered = Option.match(stream, {
          onNone: () => selected,
          onSome: ({ member, required }) =>
            bufferedBlobInput(selected, member, required),
        });

        const value = identifier("value");
        const payload = Match.value(request).pipe(
          Match.tag("Document", ({ root, members, contentType }) =>
            call(access("AwsXml", "awsRestXmlRequest"), [
              buffered,
              call(access(input, "xmlFields"), [jsonExpression(members)]),
              jsonExpression(root),
              literal(contentType),
            ]),
          ),
          Match.tag("Payload", ({ member, contentType, encoding }) => {
            const field = access(value, member);

            return Match.value(encoding).pipe(
              Match.tag("Document", ({ root }) =>
                call(access("AwsXml", "awsRestXmlRequest"), [
                  buffered,
                  access(
                    access(inputStruct(input, withRest), "fields"),
                    member,
                  ),
                  jsonExpression(root),
                  literal(contentType),
                  expressionArrow("value", field),
                ]),
              ),
              Match.tag("Text", () =>
                encodeOnly(
                  buffered,
                  access(effectSchema, "String"),
                  factory.createBinaryExpression(
                    field,
                    ts.SyntaxKind.QuestionQuestionToken,
                    literal(""),
                  ),
                  "asText",
                  contentType,
                ),
              ),
              Match.tag("Bytes", () =>
                encodeOnly(
                  buffered,
                  access(effectSchema, "Uint8Array"),
                  factory.createBinaryExpression(
                    field,
                    ts.SyntaxKind.QuestionQuestionToken,
                    factory.createNewExpression(
                      identifier("Uint8Array"),
                      undefined,
                      [],
                    ),
                  ),
                  "asUint8Array",
                  contentType,
                ),
              ),
              Match.exhaustive,
            );
          }),
          Match.exhaustive,
        );

        const fields = Record.set(
          restXmlFieldSchemas(input, xml, withRest),
          "payload",
          payload,
        );
        const expression = requestFieldsExpression(
          Option.match(stream, {
            onNone: () => fields,
            onSome: ({ member }) =>
              Record.set(
                fields,
                "streamPayload",
                streamPayload(member, selected, request.contentType),
              ),
          }),
        );

        return {
          expression,
          payload: true,
          usesXml:
            request._tag === "Document" || request.encoding._tag === "Document",
        };
      };

      /**
       * The restXmlFields method returns codecs for an explicitly modeled payload
       * or for ordinary HTTP parameters. A client can only be generated when
       * the selected operation has codecs for its modeled request.
       *
       * @see Smithy IDL, HTTP bindings (httpPayload and Greedy labels)
       */
      const restXmlFields = (
        input: ts.Expression,
        xml: RestXmlOperation,
        withRest: boolean,
      ) =>
        Option.map(Option.fromUndefinedOr(xml.request), (request) =>
          Match.value(request).pipe(
            Match.tag("Payload", "Document", (payload) =>
              restXmlRequestFields(input, xml, payload, withRest),
            ),
            Match.tag("Bindings", () => ({
              expression: requestFieldsExpression(
                restXmlFieldSchemas(input, xml, withRest),
              ),
              payload: false,
              usesXml: false,
            })),
            Match.exhaustive,
          ),
        );

      /**
       * The jsonCodec helper lets a client module import a codec once even
       * when several operations use it. Create one function per codec because
       * the module identifies duplicate imports by node identity.
       *
       * @see ./clientModuleDefinition.ts (operationPlans)
       * @see ../../refs/effect/packages/effect/src/Array.ts (dedupe)
       */
      const jsonCodec = (name: string) => {
        const importDeclaration = namedImport(
          "@nomoss/aws-sdk-core/json-codecs",
          [name],
        );

        return (
          field: "query" | "payload",
          args: ReadonlyArray<ts.Expression>,
        ) => ({
          field,
          expression: call(identifier(name), args),
          importDeclaration,
        });
      };

      const queryParams = jsonCodec("awsHttpQueryParams");
      const blobRequest = jsonCodec("awsHttpBlobRequest");

      /**
       * The restJsonFields method preserves header and query constraints when
       * Smithy assigns the entire body to a single member. A blob supplies
       * bytes directly. A structure is encoded as JSON under the modeled media
       * type, with no wrapper named after the member.
       *
       * @see ../../refs/effect/packages/effect/src/Schema.ts (Struct.mapFields)
       * @see ../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpQueryParams)
       * @see ../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpPayload)
       */
      const restJsonFields = (
        input: ts.Expression,
        {
          bindings,
          body,
          requestBlob,
        }: NonNullable<AwsOpenApiInvocation["rest"]>,
        withRest: boolean,
        requestMediaType: string | undefined,
      ) => {
        const payload = pipe(
          Record.toEntries(bindings),
          Arr.findFirst(([, binding]) => binding.location === "PAYLOAD"),
        );

        const usesDocumentBody = Predicate.Struct({
          body: Equal.equals(true),
          requestBlob: Predicate.isUndefined,
          payload: Option.isNone,
        });
        const { fields, queryMap, usesPrefixHeaders } = requestFieldSchemas(
          input,
          bindings,
          usesDocumentBody({ body, requestBlob, payload }),
          withRest,
        );

        const codecs = Arr.getSomes([
          Option.map(queryMap, ({ schema, member }) => {
            const namedQuery = Option.toArray(Record.get(fields, "query"));
            const args = Arr.appendAll([schema, literal(member)], namedQuery);

            return queryParams("query", args);
          }),
          Option.map(
            Option.fromUndefinedOr(requestBlob).pipe(
              Option.filter(({ eventStream }) => eventStream === undefined),
            ),
            ({ member, contentType, streaming, required }) =>
              blobRequest("payload", [
                Match.value(streaming).pipe(
                  Match.when(true, () =>
                    bufferedBlobInput(
                      inputStruct(input, withRest),
                      member,
                      required,
                    ),
                  ),
                  Match.orElse(() => input),
                ),
                expressionArrow("value", access("value", member)),
                literal(contentType),
              ]),
          ),
        ]);

        const structuredPayload = Option.filter(
          payload,
          ([, binding]) => !binding.text,
        );
        const bodySchema = Option.map(payload, ([member, binding]) => {
          const contentType = Option.fromUndefinedOr(requestMediaType).pipe(
            Option.getOrThrowWith(
              () =>
                new Error(
                  "A REST JSON payload requires a modeled request media type",
                ),
            ),
          );
          const payloadSchema = access(
            access(inputStruct(input, withRest), "fields"),
            member,
          );
          const field = access("value", member);
          return Match.value(binding.text).pipe(
            Match.when(true, () =>
              encodeOnly(
                input,
                access(effectSchema, "String"),
                factory.createBinaryExpression(
                  field,
                  ts.SyntaxKind.QuestionQuestionToken,
                  literal(""),
                ),
                "asText",
                contentType,
              ),
            ),
            Match.orElse(() =>
              encodeOnly(
                input,
                call(identifier("awsJsonPayloadText"), [payloadSchema]),
                field,
                "asText",
                contentType,
              ),
            ),
          );
        });

        const encodedFields = Arr.reduce(
          codecs,
          fields,
          (fields, { field, expression }) =>
            Record.set(fields, field, expression),
        );

        const requestFields = Option.match(bodySchema, {
          onNone: () => encodedFields,
          onSome: (schema) => Record.set(encodedFields, "payload", schema),
        });
        const stream = Option.fromUndefinedOr(requestBlob).pipe(
          Option.filter(({ streaming }) => streaming),
          Option.map(({ member, contentType, eventStream, required }) => {
            // Polly permits callers to omit ActionStream. The frame encoder
            // needs the inner event schema only when a stream is supplied.
            // See ../../refs/effect/packages/effect/src/Schema.ts (requiredKey).
            const events = Option.fromUndefinedOr(eventStream).pipe(
              Option.map(() => {
                const field = access(
                  access(inputStruct(input, withRest), "fields"),
                  member,
                );
                const stream = Match.value(required).pipe(
                  Match.when(true, () => field),
                  Match.orElse(() =>
                    call(access(effectSchema, "requiredKey"), [field]),
                  ),
                );
                return access(stream, "event");
              }),
              Option.getOrUndefined,
            );
            return streamPayload(member, input, contentType, events);
          }),
        );

        return {
          expression: requestFieldsExpression(
            Option.match(stream, {
              onNone: () => requestFields,
              onSome: (payload) =>
                Record.set(requestFields, "streamPayload", payload),
            }),
          ),
          imports: Arr.appendAll(
            Arr.map(codecs, ({ importDeclaration }) => importDeclaration),
            Option.toArray(
              Option.map(structuredPayload, () =>
                namedImport("@nomoss/aws-sdk-core/json-codecs", [
                  "awsJsonPayloadText",
                ]),
              ),
            ),
          ),
          usesPrefixHeaders,
          payload: Option.isSome(bodySchema) || Option.isSome(stream),
        };
      };

      /**
       * The jsonRpcPayload method uses the operation's media type to tell AWS
       * which JSON RPC version to use. Both versions send requests to the
       * same path.
       *
       * @see Effect HttpApiSchema (asJson)
       */
      const jsonRpcPayload = (
        { requestMediaType }: AwsOpenApiInvocation,
        input: ts.Expression,
        protocol: AwsOpenApiDocument["x-aws-service"]["protocol"],
      ) =>
        Option.liftPredicate(
          requestMediaType,
          (contentType): contentType is string =>
            contentType !== undefined &&
            (protocol === "awsJson1_0" || protocol === "awsJson1_1"),
        ).pipe(
          Option.map((contentType) =>
            payloadEncoding(input, "asJson", contentType),
          ),
        );

      return { jsonRpcPayload, restJsonFields, restXmlFields };
    }),
  },
) {}
