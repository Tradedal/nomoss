import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Equal,
  Iterable,
  Match,
  MutableHashMap,
  Option,
  Predicate,
  pipe,
  Record,
  type Schema,
  String as Str,
} from "effect";
import { ts } from "ts-morph";
import { awsClientEntryModule } from "../awsServiceResources/awsClientPackages.js";
import {
  type SchemaEmissionStats,
  SchemaEmitter,
} from "../codegen/schemaEmitter.js";
import { jsonExpression } from "../codegen/typeScriptJson.js";
import {
  access,
  call,
  constant,
  expressionArrow,
  identifier,
  literal,
  namedImport,
  property,
  yieldAll,
} from "../codegen/typeScriptNodes.js";
import type { AwsClientModel } from "./clientModelReader.js";
import { AwsHttpRequestDefinition } from "./httpRequestDefinition.js";
import { AwsOperationDefinition } from "./operationDefinition.js";
import { AwsRestXmlResponseDefinition } from "./restXmlResponseDefinition.js";
import { awsSchemaConstructors } from "./schemaDeclarations.js";

const factory = ts.factory;

export interface TypeScriptFileDefinition {
  readonly name: string;
  readonly imports: ReadonlyArray<ts.ImportDeclaration>;
  readonly declarations: ReadonlyArray<ts.Statement>;
}

export interface ClientModuleDefinition {
  readonly stats: SchemaEmissionStats;
  readonly entry: TypeScriptFileDefinition;
  readonly dependencies: ReadonlyArray<TypeScriptFileDefinition>;
  readonly schemaOwners: Readonly<Record<string, string>> | undefined;
}

class AwsClientModuleDefinitionError extends Data.TaggedError(
  "AwsClientModuleDefinitionError",
)<{ readonly message: string }> {}

/**
 * The descriptionTagPattern expression strips markup from AWS descriptions
 * before they appear in TypeScript comments. In `<code>RoleId</code>` both
 * tags match, leaving the field name `RoleId` for the reader.
 */
const descriptionTagPattern = /<[^>]+>/g;

/**
 * The descriptionWhitespacePattern expression keeps a source line break or
 * indentation from interrupting the generated sentence. It turns the newline
 * and spaces between “Lists” and “roles” into one space and preserves both words.
 */
const descriptionWhitespacePattern = /\s+/g;

/**
 * The AwsClientModuleDefinition service uses one schema declaration when
 * several operations refer to the same Smithy component. For example, S3
 * can use the same schema for a tag that it accepts and a tag it returns.
 */
export class AwsClientModuleDefinition extends Context.Service<AwsClientModuleDefinition>()(
  "nomoss/tools/awsCloudControl/clientModuleDefinition/AwsClientModuleDefinition",
  {
    make: Effect.gen(function* () {
      const operationDeclarations = yield* AwsOperationDefinition;
      const requests = yield* AwsHttpRequestDefinition;
      const xmlResponses = yield* AwsRestXmlResponseDefinition;
      const schemaEmitter = yield* SchemaEmitter;

      const exportConstant = (
        name: string,
        expression: ts.Expression,
        type?: ts.TypeNode,
      ) => {
        const statement = constant(name, expression, type);

        return factory.updateVariableStatement(
          statement,
          [factory.createModifier(ts.SyntaxKind.ExportKeyword)],
          statement.declarationList,
        );
      };

      const namespaceImport = (module: string, name: string) =>
        factory.createImportDeclaration(
          undefined,
          factory.createImportClause(
            false,
            undefined,
            factory.createNamespaceImport(identifier(name)),
          ),
          literal(module),
        );

      const httpApiSchemaImport = namespaceImport(
        "effect/http-api/HttpApiSchema",
        "HttpApiSchema",
      );
      const emptyRpcOutputImport = namedImport(
        "@nomoss/aws-sdk-core/json-codecs",
        ["awsJsonRpcEmptyOutput"],
      );
      const jsonEventPayloadImport = namedImport(
        "@nomoss/aws-sdk-core/json-codecs",
        ["awsJsonEventPayload"],
      );
      const blobBodyImport = namedImport("@nomoss/aws-sdk-core/json-codecs", [
        "awsHttpBlobBody",
        "awsHttpRequiredBlobBody",
      ]);
      const xmlOutputImport = namespaceImport(
        "@nomoss/aws-sdk/rest-xml-codecs",
        "AwsXml",
      );
      const documented = <Node extends ts.Node>(
        node: Node,
        description: string,
      ) =>
        ts.addSyntheticLeadingComment(
          node,
          ts.SyntaxKind.MultiLineCommentTrivia,
          `* ${description} `,
          true,
        );
      const pure = <Node extends ts.Expression>(expression: Node) =>
        ts.addSyntheticLeadingComment(
          expression,
          ts.SyntaxKind.MultiLineCommentTrivia,
          " @__PURE__ ",
          false,
        );

      const publicMethod = (
        operation: AwsClientModel["operations"][number],
        name: string,
        contract: string,
        events: Option.Option<ts.Expression>,
        isSessionExchange: boolean,
      ) => {
        const createContract = call(identifier(contract), []);
        const session = Option.liftPredicate(
          { name, contract, operation: operation.name },
          () => isSessionExchange,
        );
        const streaming = Option.orElse(
          Option.fromUndefinedOr(operation.xml).pipe(
            Option.map(({ response }) => response),
            Option.filter((response) => response._tag === "Stream"),
            Option.map(({ member, names, prefixHeaders }) => ({
              member,
              hasHeaders:
                !Record.isEmptyRecord(names) || Option.isSome(prefixHeaders),
            })),
          ),
          () =>
            Option.flatMap(
              Option.fromUndefinedOr(operation.rest?.response),
              ({ headers, payload }) =>
                Option.fromUndefinedOr(payload).pipe(
                  Option.filter(({ streaming }) => streaming === true),
                  Option.map(({ member }) => ({
                    member,
                    hasHeaders: !Record.isEmptyRecord(headers),
                  })),
                ),
            ),
        );
        const eventResponse = Option.liftPredicate(
          operation.rest?.response?.payload,
          (response): response is NonNullable<typeof response> =>
            response !== undefined && Option.isSome(events),
        );
        const pageBinder = Option.liftPredicate(
          "bindOperationPages" as const,
          () => operation.pagination !== undefined,
        );
        // A page call uses the same wire contract as a single call. Share
        // one definition in the full client so both use the modeled token
        // fields without building the Query codecs twice.
        // See ../../refs/smithy/docs/source-2.0/spec/behavior-traits.rst
        // (paginated trait).
        const pages = Option.map(pageBinder, (binder) => {
          const definitionName = `${contract}Definition`;
          const definition = identifier(definitionName);

          return {
            definition,
            declaration: constant(definitionName, createContract),
            method: documented(
              property(`${name}Pages`, call(identifier(binder), [definition])),
              "Each stream item contains one page. Stop consuming the stream to skip the remaining requests.",
            ),
          };
        });
        const specification = Option.match(pages, {
          onNone: () => createContract,
          onSome: ({ definition }) => definition,
        });

        const [paragraph] = Str.split(operation.description ?? "", "</p>");

        const description =
          pipe(
            paragraph,
            Str.replace(descriptionTagPattern, ""),
            Str.replace(descriptionWhitespacePattern, " "),
            Str.trim,
            Str.replaceAll("*/", "* /"),
          ) || `The ${name} function calls AWS ${operation.name}.`;

        const paginated = Option.isSome(pageBinder);

        const usage = Match.value({
          paginated,
          streaming: Option.isSome(streaming),
          events: Option.isSome(events),
          eventResponse: Option.isSome(eventResponse),
          emptyResponse: operation.output === null,
        }).pipe(
          Match.when(
            { eventResponse: true },
            () =>
              " The response includes metadata and an event stream. Keep the Effect scope open while reading the stream.",
          ),
          Match.when(
            { events: true },
            () =>
              " Reading the stream starts the request. Stop reading to release the response.",
          ),
          Match.when(
            { streaming: true },
            () =>
              " Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread.",
          ),
          Match.when(
            { paginated: true },
            () =>
              ` This call returns one page. Use ${name}Pages to read subsequent pages.`,
          ),
          Match.when(
            { emptyResponse: true },
            () => " Success means AWS accepted the request.",
          ),
          Match.orElse(() => ""),
        );

        const binder = Match.value({
          events: Option.isSome(events),
          streaming: Option.isSome(streaming),
          eventResponse: Option.isSome(eventResponse),
        }).pipe(
          Match.when(
            { eventResponse: true },
            () => "bindEventStreamResponseOperation",
          ),
          Match.when({ events: true }, () => "bindEventStreamOperation"),
          Match.when({ streaming: true }, () => "bindStreamingOperation"),
          Match.orElse(() => "bindOperation"),
        );

        const eventArguments = Arr.flatMap(Option.toArray(events), (schema) => [
          schema,
          identifier("readAwsEventStream"),
        ]);
        const streamBody = Option.orElse(
          Option.map(eventResponse, ({ member }) => ({
            member,
            hasHeaders: true,
            status: operation.rest?.response?.status,
          })),
          () =>
            Option.map(streaming, ({ member, hasHeaders }) => ({
              member,
              hasHeaders,
              status: operation.rest?.response?.status,
            })),
        );
        const mapBody = Option.map(
          streamBody,
          ({ member, hasHeaders, status }) => {
            const fields = Arr.prepend(
              Option.toArray(
                Option.map(Option.fromUndefinedOr(status), (name) =>
                  property(name, access("response", "status")),
                ),
              ),
              property(
                member,
                Match.value(hasHeaders).pipe(
                  Match.when(true, () => access("response", "body")),
                  Match.orElse(() => identifier("response")),
                ),
              ),
            );
            const body = factory.createObjectLiteralExpression(fields);
            const format = Match.value(hasHeaders).pipe(
              Match.when(true, () =>
                call(access("FxStruct", "assign"), [
                  access("response", "headers"),
                  body,
                ]),
              ),
              Match.orElse(() => body),
            );

            return call(access("FxEffect", "map"), [
              expressionArrow("response", format),
            ]);
          },
        );

        const bind = (
          bindOperation: ts.Expression,
          definition: ts.Expression = createContract,
        ) => {
          const bound = call(
            bindOperation,
            Arr.prepend(eventArguments, definition),
          );

          return Option.match(mapBody, {
            onNone: () => bound,
            onSome: (map) => call(access("FxFunction", "flow"), [bound, map]),
          });
        };

        const method = documented(
          Option.match(session, {
            onNone: () =>
              property(name, bind(identifier(binder), specification)),
            onSome: () => factory.createShorthandPropertyAssignment(name),
          }),
          description + usage,
        );

        return {
          binder,
          name,
          operation: operation.name,
          bind,
          description: description + usage,
          method,
          pages,
          session,
        };
      };

      const operationPlan = (
        operation: AwsClientModel["operations"][number],
        { protocol, service, restXml: xmlSettings }: AwsClientModel["service"],
        schemaNames: Readonly<Record<string, string>>,
        queryInputs: Readonly<Record<string, string>>,
        withRest: boolean,
        errors: ts.Expression,
      ) => {
        const { eventStream, output, rest, xml, successStatus } = operation;
        // The operationPlan helper uses the EC2 form input when present.
        // An XML definition of the same shape can have different names for
        // its members. See refs/smithy/docs/source-2.0/aws/protocols/aws-ec2-query-protocol.rst
        // (ec2QueryName trait).
        const input = access(
          "Schemas",
          queryInputs[operation.input] ?? schemaNames[operation.input],
        );

        const name = Str.uncapitalize(operation.name);
        const contract = `${name}Operation`;

        const outputSchema = Option.match(Option.fromNullOr(output), {
          onNone: () => access("FxSchema", "Void"),
          onSome: (name) => access("Schemas", schemaNames[name]),
        });

        // In operationPlan, a Smithy payload binding takes precedence over the
        // output structure. The structure can include fields that AWS sends
        // in headers alongside the body.
        // See ../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpPayload).
        const response = Match.value({
          output,
          eventStream,
          rest,
          xml,
          successStatus,
          protocol,
        }).pipe(
          // RPC v2 reserves a bodyless success for Smithy Unit. An empty
          // output structure still carries an encoded map.
          // See refs/smithy/docs/source-2.0/additional-specs/protocols/smithy-rpc-v2-cbor.rst (Response serialization).
          Match.when({ protocol: "rpcv2Cbor" }, () => {
            const expression = Option.match(Option.fromNullOr(output), {
              onNone: () =>
                call(access("HttpApiSchema", "Empty"), [
                  factory.createNumericLiteral(200),
                ]),
              onSome: () => call(identifier("awsCborPayload"), [outputSchema]),
            });

            return {
              expression,
              imports: [
                namedImport("@nomoss/aws-sdk-core/cbor-codecs", [
                  "awsCborPayload",
                ]),
                httpApiSchemaImport,
              ],
            };
          }),
          // REST JSON sends the initial event metadata in HTTP headers.
          // Callers can read it before consuming the first event frame.
          // See ../../refs/smithy/docs/source-2.0/aws/amazon-eventstream.rst (Initial Message Events).
          Match.when(
            {
              eventStream: Match.defined,
              rest: { response: { payload: Match.defined } },
            },
            ({
              rest: {
                response: {
                  payload: { contentType },
                  headers,
                },
              },
            }) => ({
              expression: call(access("HttpApiSchema", "WithHeaders"), [
                call(access("HttpApiSchema", "StreamUint8Array"), [
                  jsonExpression({ contentType }),
                ]),
                xmlResponses.responseHeaders(
                  outputSchema,
                  headers,
                  Option.none(),
                ),
              ]),
              imports: [
                httpApiSchemaImport,
                jsonEventPayloadImport,
                blobBodyImport,
              ],
            }),
          ),
          // A streaming blob is a download. CodeArtifact callers can read
          // the package revision from the headers while the file is in transit.
          // See ../../refs/effect/packages/effect/src/http-api/HttpApiSchema.ts (WithHeaders).
          Match.when(
            { rest: { response: { payload: { streaming: true } } } },
            ({
              rest: {
                response: {
                  payload: { contentType },
                  headers,
                },
              },
            }) => {
              const body = call(access("HttpApiSchema", "StreamUint8Array"), [
                jsonExpression({ contentType }),
              ]);

              const expression = Match.value(
                Record.isEmptyRecord(headers),
              ).pipe(
                Match.when(true, () => body),
                Match.orElse(() =>
                  call(access("HttpApiSchema", "WithHeaders"), [
                    body,
                    xmlResponses.responseHeaders(
                      outputSchema,
                      headers,
                      Option.none(),
                    ),
                  ]),
                ),
              );

              return { expression, imports: [httpApiSchemaImport] };
            },
          ),
          // SendApiAsset returns the API's original text, even when that
          // text contains JSON. Its empty header prefix collects every
          // response header under ResponseHeaders.
          // See ../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpPayload and httpPrefixHeaders).
          Match.when(
            { rest: { response: { payload: { text: true } } } },
            ({
              rest: {
                response: {
                  payload: { member },
                  headers,
                  prefixHeaders,
                },
              },
            }) => {
              const headerSchema = xmlResponses.responseHeaders(
                outputSchema,
                headers,
                Option.map(
                  Option.fromUndefinedOr(prefixHeaders),
                  (binding) => [binding.member, binding] as const,
                ),
              );
              const source = call(access("FxSchema", "Struct"), [
                factory.createObjectLiteralExpression([
                  property("body", access("FxSchema", "String")),
                  property("headers", headerSchema),
                ]),
              ]);
              const decoded = call(access("FxStruct", "assign"), [
                access("response", "headers"),
                factory.createObjectLiteralExpression([
                  property(member, access("response", "body")),
                ]),
              ]);
              const transform = factory.createObjectLiteralExpression([
                property(
                  "decode",
                  call(access("FxSchemaGetter", "transform"), [
                    expressionArrow("response", decoded),
                  ]),
                ),
                property(
                  "encode",
                  access("FxSchemaGetter", "forbiddenEncoding"),
                ),
              ]);
              return {
                expression: call(access(source, "pipe"), [
                  call(access("FxSchema", "decodeTo"), [
                    call(access("FxSchema", "toType"), [outputSchema]),
                    transform,
                  ]),
                ]),
                imports: [],
              };
            },
          ),
          // AgentCore returns the card itself as JSON. Its session ID comes
          // from a header, which StopRuntimeSession also sends without a body.
          // See refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpPayload and httpHeader).
          Match.when(
            { rest: { response: { payload: { document: true } } } },
            ({
              rest: {
                response: {
                  headers,
                  payload: { member },
                },
              },
            }) => ({
              expression: xmlResponses.responseWithHeaders(
                outputSchema,
                headers,
                {
                  schema: access(access(outputSchema, "fields"), member),
                  members: [member],
                  payload: member,
                },
              ),
              imports: [httpApiSchemaImport],
            }),
          ),
          Match.when(
            {
              rest: {
                response: {
                  statusOnly: true,
                  headers: (headers) => !Record.isEmptyRecord(headers),
                },
              },
            },
            ({
              rest: {
                response: { headers },
              },
            }) => ({
              expression: xmlResponses.responseWithHeaders(
                outputSchema,
                headers,
                {
                  schema: access("FxSchema", "Undefined"),
                  members: [],
                },
              ),
              imports: [httpApiSchemaImport],
            }),
          ),
          // A buffered blob keeps its bytes even when AWS labels the body
          // as JSON. A required member must also represent a zero-byte file.
          // See ../../refs/effect/packages/effect/src/http-api/HttpApiSchema.ts (asUint8Array).
          Match.when(
            { rest: { response: { payload: Match.defined } } },
            ({
              rest: {
                response: {
                  payload: { member, contentType, required },
                  headers,
                },
              },
            }) => ({
              expression: xmlResponses.responseWithHeaders(
                outputSchema,
                headers,
                {
                  schema: call(
                    identifier(
                      Match.value(required).pipe(
                        Match.when(true, () => "awsHttpRequiredBlobBody"),
                        Match.orElse(() => "awsHttpBlobBody"),
                      ),
                    ),
                    [literal(member), literal(contentType)],
                  ),
                  members: [member],
                },
              ),
              imports: [httpApiSchemaImport, blobBodyImport],
            }),
          ),
          // REST XML bindings distinguish an XML document from a raw body
          // or a reply such as HeadObject that carries metadata in headers.
          // See ../../refs/smithy/docs/source-2.0/aws/protocols/aws-restxml-protocol.rst (HTTP binding serialization).
          Match.when({ xml: Match.defined }, ({ xml, successStatus }) => {
            const expression = xmlResponses.responseExpression(
              xml,
              outputSchema,
              successStatus,
            );

            const imports = Match.value(xml.response).pipe(
              Match.tag("Document", ({ headers }) =>
                Arr.prepend(
                  Option.toArray(
                    Option.liftPredicate(
                      httpApiSchemaImport,
                      () => !Record.isEmptyRecord(headers),
                    ),
                  ),
                  xmlOutputImport,
                ),
              ),
              Match.orElse(() => [httpApiSchemaImport]),
            );

            return { expression, imports };
          }),
          // AWS JSON sends the initial response inside the event stream.
          // The frame reader needs the original bytes to verify each checksum.
          // See ../../refs/smithy/docs/source-2.0/aws/amazon-eventstream.rst (Initial Message Events).
          Match.when({ eventStream: Match.defined }, () => ({
            expression: call(access("HttpApiSchema", "StreamUint8Array"), [
              jsonExpression({ contentType: operation.successMediaTypes[0] }),
            ]),
            imports: [httpApiSchemaImport, jsonEventPayloadImport],
          })),
          // The Query client reads the XML envelope before the output
          // schema validates the operation result.
          // See ../../refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst (Response serialization).
          Match.when({ protocol: Match.is("awsQuery", "ec2Query") }, () => ({
            expression: outputSchema,
            imports: [],
          })),
          // For an ordinary JSON document the output schema describes
          // the entire body, including the modeled names of its fields.
          // See ../../refs/smithy/docs/source-2.0/aws/protocols/aws-restjson1-protocol.rst (JSON shape serialization).
          Match.when({ output: Match.string }, () => ({
            expression: outputSchema,
            imports: [],
          })),
          // A REST operation with no output can signal success with a
          // status such as 204. Reading JSON from that empty body would fail.
          // See ../../refs/effect/packages/effect/src/http-api/HttpApiSchema.ts (Empty).
          Match.when({ rest: Match.defined }, ({ rest }) => ({
            expression: call(access("HttpApiSchema", "Empty"), [
              factory.createNumericLiteral(rest.status),
            ]),
            imports: [httpApiSchemaImport],
          })),
          // AWS JSON operations without an output accept both an empty
          // body and an empty JSON object. Both replies yield void.
          // See ../../refs/smithy/docs/source-2.0/aws/protocols/aws-json.rst.template (Empty body serialization).
          Match.orElse(() => ({
            expression: call(identifier("awsJsonRpcEmptyOutput"), [
              literal(operation.headers["content-type"]),
            ]),
            imports: [emptyRpcOutputImport],
          })),
        );

        const rpcPayload = requests.jsonRpcPayload(operation, input, protocol);
        const xmlRequest = Option.flatMap(
          Option.fromUndefinedOr(operation.xml),
          (xml) => requests.restXmlFields(input, xml, withRest),
        );
        const jsonRequest = Option.map(
          Option.fromUndefinedOr(rest),
          (request) =>
            requests.restJsonFields(
              input,
              request,
              withRest,
              operation.requestMediaType,
            ),
        );

        // Query operations encode Action, Version and the input together
        // as form data. REST bindings and JSON RPC payloads supply their
        // own request codecs to the HTTP client.
        // See ../../refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst (Request serialization).
        const requestFields = Match.value(protocol).pipe(
          Match.when("rpcv2Cbor", () =>
            Option.some(
              factory.createObjectLiteralExpression([
                factory.createPropertyAssignment(
                  "payload",
                  call(identifier("awsCborPayload"), [input]),
                ),
              ]),
            ),
          ),
          Match.when(Match.is("awsQuery", "ec2Query"), () => Option.none()),
          Match.orElse(() =>
            Option.map(jsonRequest, ({ expression }) => expression).pipe(
              Option.orElse(() =>
                Option.map(xmlRequest, ({ expression }) => expression),
              ),
              Option.orElse(() =>
                Option.map(rpcPayload, (payload) =>
                  factory.createObjectLiteralExpression([
                    factory.createPropertyAssignment("payload", payload),
                  ]),
                ),
              ),
              Option.getOrThrowWith(
                () =>
                  new Error(`Missing AWS request codecs for ${operation.name}`),
              ),
              Option.some,
            ),
          ),
        );

        // The service's noErrorWrapping trait selects the reader even for an
        // operation whose successful response has no XML body.
        // See ../../refs/smithy/docs/source-2.0/aws/protocols/aws-restxml-protocol.rst
        // (Error response serialization).
        const readErrorDocument = Match.value(protocol).pipe(
          Match.when("restXml", () =>
            Match.value(xmlSettings?.noErrorWrapping).pipe(
              Match.when(true, () => "readRestXmlErrorDocument"),
              Match.orElse(() => "readWrappedRestXmlErrorDocument"),
              (name) => Option.some(access("AwsXml", name)),
            ),
          ),
          Match.orElse(() => Option.none()),
        );
        const initializer = operationDeclarations.declaration(
          operation,
          service,
          { input, response: response.expression, errors, readErrorDocument },
          requestFields,
        );

        const declaration = constant(
          contract,
          expressionArrow(
            undefined,
            Option.match(requestFields, {
              onNone: () => call(identifier("queryOperation"), [initializer]),
              onSome: () => initializer,
            }),
          ),
        );

        const usesPrefixHeaders =
          Option.exists(jsonRequest, (request) => request.usesPrefixHeaders) ||
          rest?.response?.prefixHeaders !== undefined ||
          Option.exists(
            Option.fromUndefinedOr(operation.xml),
            ({ requestPrefixHeaders, response }) =>
              (Option.isSome(xmlRequest) &&
                Option.isSome(requestPrefixHeaders)) ||
              ((response._tag === "Headers" || response._tag === "Stream") &&
                Option.isSome(response.prefixHeaders)),
          );

        // The event type selects the schema for each frame. REST JSON can
        // bind a blob directly to the frame body, so parsing every frame
        // as a JSON document would corrupt binary events.
        // See ../../refs/smithy/docs/source-2.0/aws/amazon-eventstream.rst (Message Events).
        const events = Match.value({ eventStream, protocol, xml }).pipe(
          Match.when(
            { protocol: "restJson1", eventStream: Match.defined },
            () =>
              Option.some({
                expression: operationDeclarations.eventUnionExpression(
                  Record.map(
                    operation.restJsonEvents,
                    ({ component, blobMember }) =>
                      Option.match(Option.fromUndefinedOr(blobMember), {
                        onNone: () =>
                          call(identifier("awsJsonEventPayload"), [
                            access("Schemas", schemaNames[component]),
                          ]),
                        onSome: (blobMember) =>
                          call(identifier("awsHttpBlobBody"), [
                            literal(blobMember),
                          ]),
                      }),
                  ),
                ),
                usesXml: false,
              }),
          ),
          // S3 Select sends record bytes and XML progress reports over
          // the same stream. Each event has its own payload binding.
          // See ../../refs/smithy/docs/source-2.0/spec/streaming.rst (eventPayload).
          Match.when(
            { protocol: "restXml", xml: { response: { _tag: "EventStream" } } },
            ({ xml }) =>
              Option.some(
                xmlResponses.eventUnionExpression(
                  xml.response.events,
                  schemaNames,
                ),
              ),
          ),
          // AWS JSON encodes blobs as base64 fields inside the event
          // document. The event schema decodes those fields for the caller.
          // See ../../refs/smithy/docs/source-2.0/aws/protocols/aws-json.rst.template (Shape serialization).
          Match.when(
            {
              protocol: Match.is("awsJson1_0", "awsJson1_1"),
              eventStream: Match.defined,
            },
            ({ eventStream: { events } }) =>
              Option.some({
                expression: operationDeclarations.eventUnionExpression(
                  Record.map(events, (component) =>
                    call(identifier("awsJsonEventPayload"), [
                      access("Schemas", schemaNames[component]),
                    ]),
                  ),
                ),
                usesXml: false,
              }),
          ),
          Match.orElse(() => Option.none()),
        );

        const bindsPayload = Predicate.Struct({ payload: Equal.equals(true) });
        const needsRequestHttpApiSchema = Arr.some(
          [
            Option.isSome(rpcPayload),
            Option.exists(jsonRequest, bindsPayload),
            Option.exists(xmlRequest, bindsPayload),
          ],
          Equal.equals(true),
        );

        const imports = Arr.flatten([
          response.imports,
          Option.match(jsonRequest, {
            onNone: () => [],
            onSome: ({ imports }) => imports,
          }),
          Arr.getSomes([
            Option.liftPredicate(
              xmlOutputImport,
              () =>
                Option.isSome(readErrorDocument) ||
                Option.exists(xmlRequest, ({ usesXml }) => usesXml) ||
                Option.exists(events, ({ usesXml }) => usesXml),
            ),
            Option.liftPredicate(
              httpApiSchemaImport,
              () => needsRequestHttpApiSchema,
            ),
            Option.map(events, () =>
              namedImport("@nomoss/aws-sdk-core/event-stream", [
                "readAwsEventStream",
              ]),
            ),
          ]),
        ]);

        const method = publicMethod(
          operation,
          name,
          contract,
          Option.map(events, ({ expression }) => expression),
          service === "com.amazonaws.s3#AmazonS3" &&
            operation.name === "CreateSession",
        );

        return {
          declaration,
          usesPrefixHeaders,
          imports,
          method,
        };
      };

      const operationPlans = (
        serviceName: string,
        { service, operations, errors }: AwsClientModel,
        schemas: {
          readonly names: Readonly<Record<string, string>>;
          readonly queryInputs: Readonly<Record<string, string>>;
          readonly structsWithRest: Readonly<Record<string, boolean>>;
        },
      ) => {
        const prefix = Str.camelCase(serviceName);
        const errorBinding = (name: string) => `${prefix}Error${name}`;

        // A modeled error can appear in several operations. Each method
        // lists the errors it can return and refers to one shared decoder
        // declaration for each error name.
        const errorEntries = Arr.map(errors, (error) => {
          const fields = Arr.getSomes(
            Iterable.map(
              Record.toEntries<string, Schema.Json | undefined>(error),
              ([field, value]) =>
                Option.map(Option.fromUndefinedOr(value), (present) =>
                  property(field, jsonExpression(present)),
                ),
            ),
          );

          const schema = property(
            "schema",
            access("Schemas", schemas.names[error.name]),
          );

          const value = factory.createObjectLiteralExpression(
            Arr.append(fields, schema),
            true,
          );

          return constant(errorBinding(error.name), value);
        });

        const plans = Arr.map(operations, (operation) =>
          operationPlan(
            operation,
            service,
            schemas.names,
            schemas.queryInputs,
            schemas.structsWithRest[operation.input],
            factory.createArrayLiteralExpression(
              Arr.map(operation.errors, ({ name }) =>
                identifier(errorBinding(name)),
              ),
            ),
          ),
        );

        const declarations = Arr.appendAll(
          errorEntries,
          Arr.map(plans, ({ declaration }) => declaration),
        );

        const imports = pipe(
          plans,
          Arr.flatMap(({ imports }) => imports),
          Arr.dedupe,
        );

        return {
          declarations,
          imports,
          usesPrefixHeaders: Arr.some(
            plans,
            ({ usesPrefixHeaders }) => usesPrefixHeaders,
          ),
          methods: Arr.map(plans, ({ method }) => method),
        };
      };

      const clientDeclarations = (
        serviceName: string,
        serviceIdentifier: string,
        protocol: AwsClientModel["service"]["protocol"],
        bindings: ReadonlyArray<ReturnType<typeof publicMethod>>,
        operationService: (operation: string) => ts.Identifier,
      ) => {
        const session = Arr.findFirst(bindings, ({ session }) =>
          Option.isSome(session),
        ).pipe(Option.flatMap(({ session }) => session));
        const pages = Arr.getSomes(Arr.map(bindings, ({ pages }) => pages));
        const binders = Arr.appendAll(
          Arr.dedupe(Arr.map(bindings, ({ binder }) => binder)),
          Option.toArray(
            Option.liftPredicate("bindOperationPages", () =>
              Arr.isReadonlyArrayNonEmpty(pages),
            ),
          ),
        );

        // Pagination adds a dedicated binder even when fetching one page uses
        // the same binder as a buffered call. The client import must support
        // both methods when Smithy's PaginatedIndex supplies the token fields.
        // See ../../refs/smithy/docs/source-2.0/guides/building-codegen/using-the-semantic-model.rst
        // (Get pagination information about an operation).
        const importsSessionClient = Option.isSome(session);
        const buffered =
          !importsSessionClient &&
          Arr.every(binders, (binder) => binder === "bindOperation");
        const importsOperationClient =
          !buffered && Arr.contains(binders, "bindOperation");

        const service = identifier(serviceIdentifier);
        const sessionProvider = identifier("sessions");
        const binderArguments = Arr.prepend(
          Option.toArray(Option.map(session, () => sessionProvider)),
          service,
        );
        const bindOperations = Arr.map(binders, (binder) =>
          constant(binder, call(access("aws", binder), binderArguments)),
        );

        // The standalone and full client bindings use the service's Smithy
        // version for the form's Version field. EC2 selects its own XML result
        // format. Each operation constructs its codecs when it is bound.
        // See ../../refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst
        // (Identification for claiming) and aws-ec2-query-protocol.rst
        // (Response serialization).
        const query = Option.liftPredicate(
          serviceIdentifier,
          () => protocol === "awsQuery" || protocol === "ec2Query",
        ).pipe(
          Option.map((service) =>
            constant(
              "queryOperation",
              pure(
                call(
                  identifier("awsQueryOperation"),
                  Arr.appendAll(
                    [access(service, "version")],
                    Option.toArray(
                      Option.liftPredicate(
                        literal("ec2Query"),
                        () => protocol === "ec2Query",
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
          Option.toArray,
        );

        // The generated S3 client shares the public CreateSession binding with
        // its credential cache. The AWS client uses that operation to acquire
        // bucket credentials with the configured principal.
        // See ../../refs/aws-sdk-js-v3/clients/client-s3/src/S3Client.ts (resolveS3Config).
        const fx = identifier("FxEffect");
        const client = identifier("AwsClient");
        const operationClient = Match.value(buffered).pipe(
          Match.when(true, () => client),
          Match.orElse(() => identifier("AwsOperationClient")),
        );
        const sessionContext = Option.map(
          session,
          ({ name, contract, operation }) =>
            constant(
              "sessionContext",
              pure(
                call(access(fx, "gen"), [
                  factory.createFunctionExpression(
                    undefined,
                    factory.createToken(ts.SyntaxKind.AsteriskToken),
                    undefined,
                    undefined,
                    [],
                    undefined,
                    factory.createBlock(
                      [
                        constant(
                          "aws",
                          yieldAll(identifier("AwsSessionClient")),
                        ),
                        constant(
                          name,
                          call(
                            call(access("aws", "bindOperation"), [
                              operationService(operation),
                            ]),
                            [call(identifier(contract), [])],
                          ),
                        ),
                        constant(
                          "sessions",
                          yieldAll(
                            call(access("aws", "makeS3ExpressSessions"), [
                              identifier(name),
                            ]),
                          ),
                        ),
                        factory.createReturnStatement(
                          factory.createObjectLiteralExpression(
                            Arr.map(["sessions", name], (key) =>
                              factory.createShorthandPropertyAssignment(key),
                            ),
                          ),
                        ),
                      ],
                      true,
                    ),
                  ),
                ]),
              ),
            ),
        );
        const acquire = (
          body: ts.ConciseBody,
          sessionExchange: typeof session,
          includeExchange = false,
          selectedClient = client,
          outputType?: ts.TypeNode,
        ) => {
          const fields = Option.match(sessionExchange, {
            onNone: () => identifier("aws"),
            onSome: ({ name }) =>
              factory.createObjectBindingPattern([
                factory.createBindingElement(
                  undefined,
                  undefined,
                  "aws",
                  undefined,
                ),
                factory.createBindingElement(
                  undefined,
                  "session",
                  factory.createObjectBindingPattern(
                    Arr.map(
                      Arr.prepend(
                        Option.toArray(
                          Option.liftPredicate(name, () => includeExchange),
                        ),
                        "sessions",
                      ),
                      (field) =>
                        factory.createBindingElement(
                          undefined,
                          undefined,
                          field,
                          undefined,
                        ),
                    ),
                  ),
                  undefined,
                ),
              ]),
          });

          return call(access(fx, "map"), [
            Option.match(sessionExchange, {
              onNone: () => selectedClient,
              onSome: () =>
                pure(
                  call(access(fx, "all"), [
                    factory.createObjectLiteralExpression([
                      property("aws", selectedClient),
                      property("session", identifier("sessionContext")),
                    ]),
                  ]),
                ),
            }),
            factory.createArrowFunction(
              undefined,
              undefined,
              [
                factory.createParameterDeclaration(
                  undefined,
                  undefined,
                  fields,
                ),
              ],
              outputType,
              undefined,
              body,
            ),
          ]);
        };
        const named = Arr.map(
          bindings,
          ({
            binder,
            name,
            operation: operationName,
            bind,
            description,
            method,
            pages,
            session: exchange,
          }) => {
            const suffix = Str.capitalize(name);
            const operationSession = Option.filter(session, () =>
              Option.isNone(exchange),
            );
            const acquireOperation = acquire(
              bind(
                call(
                  access("aws", binder),
                  Arr.prepend(
                    Option.toArray(
                      Option.map(operationSession, () => sessionProvider),
                    ),
                    operationService(operationName),
                  ),
                ),
              ),
              operationSession,
              false,
              Match.value(binder).pipe(
                Match.when("bindOperation", () => operationClient),
                Match.orElse(() => client),
              ),
            );
            const operation = documented(
              exportConstant(
                `make${suffix}`,
                expressionArrow(undefined, acquireOperation),
              ),
              description,
            );

            return { binder, operation, method, pages };
          },
        );

        const methods = Arr.appendAll(
          Arr.map(named, ({ method }) => method),
          Arr.map(pages, ({ method }) => method),
        );
        const result = factory.createReturnStatement(
          factory.createObjectLiteralExpression(methods, true),
        );
        const statements = Arr.flatten([
          bindOperations,
          Arr.map(pages, ({ declaration }) => declaration),
          [result],
        ]);
        const factoryName = `make${serviceName}Client`;
        const fullClient = Match.value(protocol).pipe(
          Match.when("ec2Query", () => {
            // EC2's methods exceed the declaration printer's size limit as
            // one inferred type. Infer smaller groups and give callers the
            // named intersection, including the generated types of page methods.
            // See node_modules/@ts-morph/common/lib/typescript.d.ts (NodeFactory).
            const typeName = `${serviceName}Client`;
            const bindersName = `bind${serviceName}Operations`;
            const boundOperations = constant(
              bindersName,
              factory.createArrowFunction(
                undefined,
                undefined,
                [
                  factory.createParameterDeclaration(
                    undefined,
                    undefined,
                    "aws",
                    undefined,
                    factory.createTypeReferenceNode(
                      factory.createQualifiedName(fx, "Success"),
                      [factory.createTypeQueryNode(client)],
                    ),
                  ),
                ],
                undefined,
                undefined,
                factory.createBlock(
                  Arr.append(
                    bindOperations,
                    factory.createReturnStatement(
                      factory.createObjectLiteralExpression(
                        Arr.map(binders, (name) =>
                          factory.createShorthandPropertyAssignment(name),
                        ),
                      ),
                    ),
                  ),
                  true,
                ),
              ),
            );
            const returnType = (name: string) =>
              factory.createTypeReferenceNode("ReturnType", [
                factory.createTypeQueryNode(identifier(name)),
              ]);
            const groups = Arr.map(Arr.chunksOf(named, 64), (group, index) => {
              const name = `bind${serviceName}ClientGroup${index + 1}`;
              const groupPages = Arr.getSomes(
                Arr.map(group, ({ pages }) => pages),
              );
              const groupBinders = Arr.dedupe(
                Arr.appendAll(
                  Arr.map(group, ({ binder }) => binder),
                  Option.toArray(
                    Option.liftPredicate("bindOperationPages", () =>
                      Arr.isReadonlyArrayNonEmpty(groupPages),
                    ),
                  ),
                ),
              );
              const result = factory.createObjectLiteralExpression(
                Arr.appendAll(
                  Arr.map(group, ({ method }) => method),
                  Arr.map(groupPages, ({ method }) => method),
                ),
                true,
              );
              const declaration = constant(
                name,
                factory.createArrowFunction(
                  undefined,
                  undefined,
                  [
                    factory.createParameterDeclaration(
                      undefined,
                      undefined,
                      factory.createObjectBindingPattern(
                        Arr.map(groupBinders, (binder) =>
                          factory.createBindingElement(
                            undefined,
                            undefined,
                            binder,
                          ),
                        ),
                      ),
                      undefined,
                      returnType(bindersName),
                    ),
                  ],
                  undefined,
                  undefined,
                  factory.createBlock(
                    Arr.append(
                      Arr.map(groupPages, ({ declaration }) => declaration),
                      factory.createReturnStatement(result),
                    ),
                    true,
                  ),
                ),
              );

              return { name, declaration };
            });
            const clientType = factory.createTypeAliasDeclaration(
              [factory.createModifier(ts.SyntaxKind.ExportKeyword)],
              typeName,
              undefined,
              factory.createIntersectionTypeNode(
                Arr.map(groups, ({ name }) => returnType(name)),
              ),
            );
            const bound = "binders";
            const bindGroup = (name: string) =>
              call(identifier(name), [identifier(bound)]);
            const result = Arr.match(groups, {
              onEmpty: (): ts.Expression =>
                factory.createObjectLiteralExpression(),
              onNonEmpty: ([first, ...rest]) =>
                Arr.reduce(rest, bindGroup(first.name), (built, { name }) =>
                  call(access("FxStruct", "assign"), [built, bindGroup(name)]),
                ),
            });
            const body = factory.createBlock(
              [
                constant(
                  bound,
                  call(identifier(bindersName), [identifier("aws")]),
                ),
                factory.createReturnStatement(result),
              ],
              true,
            );

            return {
              declarations: Arr.flatten([
                [boundOperations],
                Arr.map(groups, ({ declaration }) => declaration),
                [clientType],
              ]),
              expression: acquire(
                body,
                Option.none(),
                false,
                client,
                factory.createTypeReferenceNode(typeName),
              ),
            };
          }),
          Match.orElse(() => ({
            declarations: [],
            expression: acquire(
              factory.createBlock(statements, true),
              session,
              true,
            ),
          })),
        );

        const declarations = Arr.append(
          Arr.appendAll(
            Arr.prependAll(
              Arr.map(named, ({ operation }) => operation),
              Arr.appendAll(query, Option.toArray(sessionContext)),
            ),
            fullClient.declarations,
          ),
          documented(
            exportConstant(factoryName, pure(fullClient.expression)),
            `The ${factoryName} Effect binds calls to the AWS region and credentials configured in the caller's runtime.`,
          ),
        );

        return {
          declarations,
          buffered,
          importsOperationClient,
          importsSessionClient,
        };
      };

      /**
       * Named operations import the compiled rules for their Smithy context.
       * They share those declarations with the full service table so an app
       * using a few methods can discard groups for its unused operations.
       *
       * @see AwsJsonOpenApiExtension.java (compileAddresses)
       * @see ../../refs/smithy/docs/source-2.0/additional-specs/rules-engine/parameters.rst (Binding parameter values)
       */
      const restXmlServiceModule = (
        name: string,
        service: AwsClientModel["service"],
      ) => {
        const { routes, ...metadata } = service;
        const serviceType = factory.createTypeReferenceNode(
          "AwsServiceDefinition",
        );
        const routesType = factory.createIndexedAccessTypeNode(
          serviceType,
          factory.createLiteralTypeNode(literal("routes")),
        );

        return Match.value(routes).pipe(
          Match.when(Arr.isArray<typeof routes>, (groups) => {
            const metadataName = `${name}Metadata`;
            const withRoutes = `${name}WithRoutes`;
            const tables = MutableHashMap.empty<
              readonly [string, Schema.Json],
              string
            >();
            const bindTable = (field: string, table: Schema.Json) => {
              const key = [field, table] as const;
              const binding = MutableHashMap.get(tables, key).pipe(
                Option.getOrElse(() => {
                  const binding = `${name}${Str.capitalize(field)}${MutableHashMap.size(tables) + 1}`;
                  MutableHashMap.set(tables, key, binding);

                  return binding;
                }),
              );

              return property(field, identifier(binding));
            };

            // Smithy can vary the directory rules while leaving the general
            // and access point cases identical. Share equal compiled tables.
            // See ../../refs/effect/packages/effect/src/MutableHashMap.ts (structural equality).
            const bindings = Arr.map(
              groups,
              ({ operations, routes }, index) => {
                const expression = Match.value(routes).pipe(
                  Match.when(
                    { _tag: "Bucket" },
                    ({ _tag, member, general, directory, arns }) =>
                      factory.createObjectLiteralExpression(
                        [
                          property("_tag", literal(_tag)),
                          property("member", literal(member)),
                          bindTable("general", general),
                          bindTable("directory", directory),
                          ...Option.toArray(
                            Option.map(Option.fromUndefinedOr(arns), (table) =>
                              bindTable("arns", table),
                            ),
                          ),
                        ],
                        true,
                      ),
                  ),
                  Match.orElse(jsonExpression),
                );

                return {
                  operations,
                  routes: expression,
                  routesName: `${name}Routes${index + 1}`,
                  serviceName: `${name}Route${index + 1}`,
                };
              },
            );
            const definition = (routes: ts.Expression) =>
              pure(call(identifier(withRoutes), [routes]));
            const makeDefinition = factory.createArrowFunction(
              undefined,
              undefined,
              [
                factory.createParameterDeclaration(
                  undefined,
                  undefined,
                  "routes",
                  undefined,
                  factory.createTypeReferenceNode("NonNullable", [routesType]),
                ),
              ],
              serviceType,
              undefined,
              factory.createParenthesizedExpression(
                factory.createObjectLiteralExpression(
                  [
                    factory.createSpreadAssignment(identifier(metadataName)),
                    factory.createShorthandPropertyAssignment("routes"),
                  ],
                  true,
                ),
              ),
            );

            return {
              declarations: [
                constant(metadataName, jsonExpression(metadata), serviceType),
                constant(withRoutes, makeDefinition),
                ...Arr.fromIterable(tables).map(([[, table], binding]) =>
                  constant(
                    binding,
                    factory.createAsExpression(
                      jsonExpression(table),
                      factory.createTypeReferenceNode("const"),
                    ),
                  ),
                ),
                ...Arr.flatMap(
                  bindings,
                  ({ routes, routesName, serviceName }) => [
                    constant(
                      routesName,
                      factory.createSatisfiesExpression(routes, routesType),
                    ),
                    exportConstant(
                      serviceName,
                      definition(identifier(routesName)),
                      serviceType,
                    ),
                  ],
                ),
                exportConstant(
                  name,
                  definition(
                    factory.createArrayLiteralExpression(
                      Arr.map(bindings, ({ operations, routesName }) =>
                        factory.createObjectLiteralExpression(
                          [
                            property("operations", jsonExpression(operations)),
                            property("routes", identifier(routesName)),
                          ],
                          true,
                        ),
                      ),
                      true,
                    ),
                  ),
                  serviceType,
                ),
              ],
              names: [
                name,
                ...Arr.map(bindings, ({ serviceName }) => serviceName),
              ],
              operationService: (operation: string) =>
                Arr.findFirst(bindings, ({ operations }) =>
                  operations.includes(operation),
                ).pipe(
                  Option.map(({ serviceName }) => identifier(serviceName)),
                  Option.getOrThrowWith(
                    () =>
                      new AwsClientModuleDefinitionError({
                        message: `No compiled address rules for ${service.service} ${operation}`,
                      }),
                  ),
                ),
            };
          }),
          Match.orElse(() => ({
            declarations: [
              exportConstant(name, jsonExpression(service), serviceType),
            ],
            names: [name],
            operationService: (_: string) => identifier(name),
          })),
        );
      };

      const schemaImport = () => {
        const declaration = namespaceImport("effect/Schema", "Schema");

        ts.addSyntheticLeadingComment(
          declaration,
          ts.SyntaxKind.SingleLineCommentTrivia,
          " Generated from Smithy's official OpenAPI transformation. Do not edit.",
          true,
        );

        return ts.addSyntheticLeadingComment(
          declaration,
          ts.SyntaxKind.SingleLineCommentTrivia,
          " biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.",
          true,
        );
      };

      /**
       * EC2 Query requests use the exports from the form projection. The
       * XML projection can give the same Smithy shape a different codec, so
       * both sets of names come from the emitter's allocations.
       *
       * @see ../../refs/effect/packages/effect/src/SchemaRepresentation.ts (toRepresentations)
       */
      const defineClientModule = Effect.fn(
        "AwsClientModuleDefinition.defineClientModule",
      )(function* (serviceName: string, model: AwsClientModel) {
        const { service, schemas } = model;
        const { document, structsWithRest } = schemas;
        // The schema layout gives Security Hub findings named codec types.
        // TypeScript can emit a finding's declaration without expanding every
        // resource type that AWS can include in it.
        // EC2's separate projections can infer their codecs in each module.
        // See refs/effect/packages/effect/src/SchemaRepresentation.ts (toRepresentations)
        // and refs/effect/packages/effect/src/Schema.ts (Codec and suspend).
        const layout = Match.value({
          query: Option.isSome(document.query),
          partitionModels:
            service.service === "com.amazonaws.quicksight#QuickSight_20180401",
          large: Record.size(document.primary.references) > 750,
        }).pipe(
          Match.when({ query: true }, () => ({
            referenceModule: (_: string, projection: string) =>
              `schemas-${projection}-models.ts`,
            rootModule: (_: string, projection: string) =>
              `schemas-${projection}-operations.ts`,
            referencesShareModule: true,
          })),
          Match.when({ partitionModels: true }, () => ({
            referenceModule: (name: string) =>
              Match.value(name < "M").pipe(
                Match.when(true, () => "schemas-models-a-l.ts"),
                Match.orElse(() => "schemas-models-m-z.ts"),
              ),
            rootModule: () => "schemas-operations.ts",
          })),
          Match.when({ large: true }, () => ({
            referenceModule: () => "schemas-models.ts",
            rootModule: () => "schemas-operations.ts",
          })),
          Match.orElse(() => undefined),
        );

        const compiled = yield* schemaEmitter.emitSchemaModule(
          Option.match(document.query, {
            onNone: () => ({ primary: document.primary }),
            onSome: (query) => ({ primary: document.primary, query }),
          }),
          awsSchemaConstructors,
          [],
          layout,
        );

        const plan = yield* Effect.try(() =>
          operationPlans(serviceName, model, {
            names: compiled.roots.primary,
            queryInputs: compiled.roots.query ?? {},
            structsWithRest,
          }),
        );

        const serviceIdentifier = `${Str.camelCase(serviceName)}Service`;
        const serviceImport = namedImport(
          "@nomoss/aws-sdk-core/model",
          ["AwsServiceDefinition"],
          true,
        );

        const serviceDefinition = exportConstant(
          serviceIdentifier,
          jsonExpression(service),
          factory.createTypeReferenceNode("AwsServiceDefinition"),
        );

        const files = Match.value(service.protocol).pipe(
          Match.when("restXml", () => {
            const { declarations, names, operationService } =
              restXmlServiceModule(serviceIdentifier, service);

            return {
              dependencies: [
                { name: "service.ts", imports: [serviceImport], declarations },
              ],
              declarations: [],
              imports: [namedImport("./service.js", names)],
              operationService,
            };
          }),
          Match.orElse(() => ({
            dependencies: [],
            declarations: [serviceDefinition],
            imports: [serviceImport],
            operationService: (_: string) => identifier(serviceIdentifier),
          })),
        );

        const queryProtocol =
          service.protocol === "awsQuery" || service.protocol === "ec2Query";
        const {
          declarations: client,
          buffered,
          importsOperationClient,
          importsSessionClient,
        } = yield* Effect.try(() =>
          clientDeclarations(
            serviceName,
            serviceIdentifier,
            service.protocol,
            plan.methods,
            files.operationService,
          ),
        );
        const declarations = Arr.flatten([
          files.declarations,
          plan.declarations,
          client,
        ]);
        const clientName = Match.value({ queryProtocol, buffered }).pipe(
          Match.when(
            { queryProtocol: true, buffered: true },
            () => "awsQueryOperationClient",
          ),
          Match.when({ queryProtocol: true }, () => "awsQueryClient"),
          Match.when({ buffered: true }, () => "awsHttpOperationClient"),
          Match.orElse(() => "awsHttpApiClient"),
        );
        const imports = Arr.flatten([
          [
            namespaceImport("effect/Effect", "FxEffect"),
            namespaceImport("effect/Function", "FxFunction"),
            namespaceImport("effect/Schema", "FxSchema"),
            namespaceImport("effect/SchemaGetter", "FxSchemaGetter"),
            namespaceImport(
              "effect/SchemaTransformation",
              "FxSchemaTransformation",
            ),
            namespaceImport("effect/Struct", "FxStruct"),
            namespaceImport("./schemas.js", "Schemas"),
          ],
          plan.imports,
          files.imports,
          Match.value(queryProtocol).pipe(
            Match.when(true, () => [
              namedImport("@nomoss/aws-sdk/rest-xml-codecs", [
                { name: clientName, alias: "AwsClient" },
                ...Option.toArray(
                  Option.liftPredicate(
                    {
                      name: "awsQueryOperationClient",
                      alias: "AwsOperationClient",
                    },
                    () => importsOperationClient,
                  ),
                ),
                "awsQueryOperation",
              ]),
            ]),
            Match.orElse(() => [
              namedImport(
                "@nomoss/aws-sdk-core/http-client",
                Arr.appendAll(
                  [
                    { name: clientName, alias: "AwsClient" },
                    ...Option.toArray(
                      Option.liftPredicate(
                        {
                          name: "awsHttpOperationClient",
                          alias: "AwsOperationClient",
                        },
                        () => importsOperationClient,
                      ),
                    ),
                    ...Option.toArray(
                      Option.liftPredicate(
                        {
                          name: "awsSessionOperationClient",
                          alias: "AwsSessionClient",
                        },
                        () => importsSessionClient,
                      ),
                    ),
                  ],
                  Option.toArray(
                    Option.liftPredicate(
                      "awsPrefixHeaders",
                      () => plan.usesPrefixHeaders,
                    ),
                  ),
                ),
              ),
            ]),
          ),
        ]);

        const schemaModules = Arr.map(
          compiled.modules,
          ({ name, statements }) => ({
            name,
            imports: [schemaImport()],
            declarations: statements,
          }),
        );
        const schemaEntry = Option.map(Option.fromUndefinedOr(layout), () => ({
          name: "schemas.ts",
          imports: [],
          declarations: Arr.map(
            Arr.filter(schemaModules, ({ name }) =>
              name.startsWith("schemas-"),
            ),
            ({ name }) =>
              factory.createExportDeclaration(
                undefined,
                false,
                undefined,
                literal(`./${Str.replace(/\.ts$/, ".js")(name)}`),
              ),
          ),
        }));

        const definition: ClientModuleDefinition = {
          stats: compiled.stats,
          entry: { name: `${awsClientEntryModule}.ts`, imports, declarations },
          dependencies: [
            ...schemaModules,
            ...Option.toArray(schemaEntry),
            ...files.dependencies,
          ],
          schemaOwners: Option.liftPredicate(
            compiled.owners,
            () => layout !== undefined,
          ).pipe(Option.getOrUndefined),
        };

        return definition;
      });

      return { defineClientModule };
    }),
  },
) {}
