import { Context, Effect, Match, Option, Record } from "effect";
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
import type { RestXmlOperation, XmlResponse } from "./restXmlModelReader.js";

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
      const effectSchema = identifier("FxSchema");

      const emptyResponse = (status: number) =>
        call(access("HttpApiSchema", "Empty"), [
          factory.createNumericLiteral(status),
        ]);

      /**
       * The responseWithHeaders helper returns modeled header members
       * alongside the body members. CloudFront returns the function version
       * in ETag even when the body contains only the code bytes.
       *
       * @see Effect HttpApiSchema (encodeToWithHeaders), Schema (toCodecStringTree).
       */
      const responseWithHeaders = (
        output: ts.Expression,
        names: Readonly<Record<string, string>>,
        body: {
          readonly schema: ts.Expression;
          readonly members: ReadonlyArray<string>;
          readonly payload?: string;
        },
      ) => {
        const headers = Record.collect(names, (member, wire) =>
          factory.createPropertyAssignment(
            literal(wire),
            call(access(effectSchema, "toCodecStringTree"), [
              access(access(output, "fields"), member),
            ]),
          ),
        );

        const options = factory.createObjectLiteralExpression([
          property("body", body.schema),
          property("headers", factory.createObjectLiteralExpression(headers)),
        ]);

        const struct = identifier("FxStruct");
        const renameKeys = access(struct, "renameKeys");
        const members = Record.mapEntries(names, (wire, member) => [
          wire,
          member,
        ]);

        const decodedHeaders = call(renameKeys, [
          access("response", "headers"),
          jsonExpression(members),
        ]);
        // A document bound to httpPayload occupies the entire body. The
        // output structure names that value alongside the decoded headers.
        // See refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpPayload)
        // and refs/effect/packages/effect/src/http-api/HttpApiSchema.ts (encodeToWithHeaders).
        const content = Match.value(body.payload).pipe(
          Match.when(Match.string, (payload) => ({
            decode: factory.createObjectLiteralExpression([
              property(payload, access("response", "body")),
            ]),
            encode: access("value", payload),
          })),
          Match.when(
            () => body.members.length === 0,
            () => ({
              decode: factory.createObjectLiteralExpression(),
              encode: identifier("undefined"),
            }),
          ),
          Match.orElse(() => ({
            decode: access("response", "body"),
            encode: call(access(struct, "pick"), [
              identifier("value"),
              strings(body.members),
            ]),
          })),
        );
        const decode = expressionArrow(
          "response",
          call(access(struct, "assign"), [content.decode, decodedHeaders]),
        );

        const encode = expressionArrow(
          "value",
          factory.createObjectLiteralExpression([
            property("body", content.encode),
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
          call(access(effectSchema, "decodeTo"), [
            target,
            call(access("FxSchemaTransformation", "transform"), [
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
       * The responseHeaders helper reads HTTP header names and returns the
       * corresponding Smithy member names. For GetObject and HeadObject,
       * it collects the `x-amz-meta-*` headers under `Metadata`.
       *
       * @see Smithy IDL, HTTP bindings (Disambiguation of httpPrefixHeaders)
       * @see Effect Schema guide (Mapping individual fields and Renaming Encoded Keys)
       */
      const responseHeaders = (
        output: ts.Expression,
        names: Readonly<Record<string, string>>,
        prefix: Option.Option<readonly [string, { readonly name: string }]>,
      ) =>
        Option.match(prefix, {
          onNone: () => {
            const pick = call(access(identifier("FxStruct"), "pick"), [
              strings(Record.keys(names)),
            ]);
            const selected = call(access(output, "mapFields"), [pick]);
            const ordinary = call(access(selected, "pipe"), [
              call(access(effectSchema, "encodeKeys"), [jsonExpression(names)]),
            ]);

            return call(access(effectSchema, "toCodecStringTree"), [ordinary]);
          },
          onSome: (binding) => operations.prefixHeaders(output, names, binding),
        });

      /**
       * The bodylessResponse helper reads only the headers of a response such
       * as HeadObject. The shared client passes them directly to this codec
       * through Effect's `response-only` mode.
       *
       * @see Effect HttpApiClient.endpoint (response-only) and Schema.decodeTo
       */
      const bodylessResponse = (
        output: ts.Expression,
        status: number,
        {
          names,
          prefixHeaders,
        }: Extract<XmlResponse, { readonly _tag: "Headers" }>,
      ) => {
        const response = call(access(effectSchema, "Struct"), [
          factory.createObjectLiteralExpression([
            property("body", emptyResponse(status)),
            property("headers", responseHeaders(output, names, prefixHeaders)),
          ]),
        ]);

        return decodeToExpression(
          response,
          call(access(effectSchema, "toType"), [output]),
          [identifier("response"), access("response", "headers")],
          [
            identifier("headers"),
            factory.createObjectLiteralExpression([
              property("body", identifier("undefined")),
              factory.createShorthandPropertyAssignment("headers"),
            ]),
          ],
        );
      };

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

        return Match.value(
          Record.isEmptyRecord(names) && Option.isNone(prefixHeaders),
        ).pipe(
          Match.when(true, () => body),
          Match.orElse(() =>
            call(access("HttpApiSchema", "WithHeaders"), [
              body,
              responseHeaders(output, names, prefixHeaders),
            ]),
          ),
        );
      };

      /**
       * The payloadResponse helper returns the raw string or bytes under
       * the Smithy member name. A caller can read the accompanying headers
       * from the same result.
       *
       * @see ../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpPayload serialization rules)
       * @see ../../refs/effect/packages/effect/src/http-api/HttpApiSchema.ts (asText, asUint8Array, encodeToWithHeaders)
       */
      const payloadResponse = (
        output: ts.Expression,
        {
          member,
          headers,
          type,
          contentType,
        }: Extract<XmlResponse, { readonly _tag: "Payload" }>,
      ) => {
        const members = [member];
        const pick = call(access(identifier("FxStruct"), "pick"), [
          strings(members),
        ]);
        const field = call(access(output, "mapFields"), [pick]);

        const decoded = factory.createObjectLiteralExpression([
          factory.createPropertyAssignment(literal(member), identifier("body")),
        ]);
        const getters = identifier("FxSchemaGetter");
        const transform = factory.createObjectLiteralExpression([
          property(
            "decode",
            call(access(getters, "transform"), [
              expressionArrow("body", decoded),
            ]),
          ),
          property("encode", access(getters, "forbiddenEncoding")),
        ]);
        const [source, encoding] = Match.value(type).pipe(
          Match.when("string", () => ["String", "asText"] as const),
          Match.when("blob", () => ["Uint8Array", "asUint8Array"] as const),
          Match.exhaustive,
        );
        const schema = call(access(access(effectSchema, source), "pipe"), [
          call(access(effectSchema, "decodeTo"), [field, transform]),
          call(access("HttpApiSchema", encoding), [
            jsonExpression({ contentType }),
          ]),
        ]);

        return Match.value(Record.isEmptyRecord(headers)).pipe(
          Match.when(true, () => schema),
          Match.orElse(() =>
            responseWithHeaders(output, headers, { schema, members }),
          ),
        );
      };

      /**
       * Header values are decoded beside the document. The XML root only
       * contains members that Smithy assigns to the response body.
       *
       * @see ../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpPayload and httpHeader)
       * @see ../../node_modules/effect/src/http-api/HttpApiSchema.ts (encodeToWithHeaders)
       */
      const documentResponse = (
        output: ts.Expression,
        {
          layout,
          members,
          headers,
        }: Extract<XmlResponse, { readonly _tag: "Document" }>,
      ) => {
        const hasHeaders = !Record.isEmptyRecord(headers);

        const schema = Match.value(layout).pipe(
          Match.tag("Wrapped", ({ root }) => {
            const body = Match.value(hasHeaders).pipe(
              Match.when(true, () =>
                call(access(output, "xmlFields"), [strings(members)]),
              ),
              Match.orElse(() => output),
            );

            return call(access("AwsXml", "awsRestXmlDocument"), [
              literal(root),
              body,
            ]);
          }),
          Match.tag("Payload", ({ member, allowEmpty }) => {
            const selected = call(access(output, "mapFields"), [
              call(access(identifier("FxStruct"), "pick"), [strings(members)]),
            ]);

            return call(access("AwsXml", "awsRestXmlPayload"), [
              literal(member.name),
              literal(member.key),
              selected,
              jsonExpression(allowEmpty),
            ]);
          }),
          Match.exhaustive,
        );

        return Match.value(hasHeaders).pipe(
          Match.when(true, () =>
            responseWithHeaders(output, headers, { schema, members }),
          ),
          Match.orElse(() => schema),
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
        { response }: RestXmlOperation,
        output: ts.Expression,
        status: number,
      ) =>
        Match.value(response).pipe(
          Match.tag("Empty", () => emptyResponse(status)),
          Match.tag("Headers", (response) =>
            bodylessResponse(output, status, response),
          ),
          Match.tag("Stream", (response) =>
            streamingResponse(output, response),
          ),
          Match.tag("EventStream", ({ contentType }) =>
            call(access("HttpApiSchema", "StreamUint8Array"), [
              jsonExpression({ contentType }),
            ]),
          ),
          Match.tag("Payload", (response) => payloadResponse(output, response)),
          Match.tag("Document", (response) =>
            documentResponse(output, response),
          ),
          Match.exhaustive,
        );

      /**
       * The eventUnionExpression method lets SDK callers use `eventType` to
       * narrow the payload they receive from a REST XML stream. In S3
       * `SelectObjectContent`, a `Records` event contains the original query
       * result bytes. A `Progress` event contains counts such as `BytesScanned`,
       * which the client reads from XML and returns as numbers.
       *
       * @see ../../refs/smithy/docs/source-2.0/spec/streaming.rst (eventPayload trait and Client behavior)
       * @see ../../refs/effect/packages/effect/src/Schema.ts (toTaggedUnion)
       */
      const eventUnionExpression = (
        events: Extract<
          XmlResponse,
          { readonly _tag: "EventStream" }
        >["events"],
        schemaNames: Readonly<Record<string, string>>,
      ) => {
        const payloads = Record.map(events, (event) =>
          Match.value(event).pipe(
            Match.tag("Empty", () => access(effectSchema, "Uint8Array")),
            Match.orElse(({ _tag, component, member, root }) => {
              const field = access(
                access(access("Schemas", schemaNames[component]), "fields"),
                member.key,
              );
              const target = Match.value(member.optional).pipe(
                Match.when(true, () => access(field, "schema")),
                Match.orElse(() => field),
              );

              return Match.value(_tag).pipe(
                Match.when("blob", () => target),
                Match.when("string", () =>
                  call(
                    access(access("AwsXml", "AwsEventPayloadText"), "pipe"),
                    [call(access(effectSchema, "decodeTo"), [target])],
                  ),
                ),
                Match.when("structure", () =>
                  call(access("AwsXml", "awsRestXmlStructuredEvent"), [
                    literal(root),
                    target,
                  ]),
                ),
                Match.exhaustive,
              );
            }),
          ),
        );

        return {
          expression: operations.eventUnionExpression(payloads),
          usesXml: Record.some(
            events,
            ({ _tag }) => _tag === "string" || _tag === "structure",
          ),
        };
      };

      return {
        responseWithHeaders,
        responseHeaders,
        responseExpression,
        eventUnionExpression,
      };
    }),
  },
) {}
