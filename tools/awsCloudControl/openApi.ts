import { AwsResourceDelete } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Effect,
  Match,
  Option,
  Record,
  Schema,
  String as Str,
  Tuple,
} from "effect";
import type { OperationCatalog } from "../codegen/catalogSchemas.js";
import { OperationCatalogError } from "../codegen/operationCatalogs.js";
import {
  type AwsOpenApiDocument,
  AwsOpenApiError,
  type AwsOpenApiInvocation,
  AwsOpenApiMethod,
  AwsOpenApiOperation,
  type AwsOpenApiReference,
  AwsQueryRequest,
  AwsRestRequest,
  AwsRestXmlRequest,
  AwsRpcErrorReferences,
  AwsRpcRequest,
  OpenApiComponentReference,
} from "./model.js";

/**
 * The AwsOpenApi service requires components with the same name to agree
 * across the operation documents. All methods in one client refer to the
 * same declaration for a given component name.
 */
export class AwsOpenApi extends Context.Service<AwsOpenApi>()(
  "nomoss/tools/awsCloudControl/openApi/AwsOpenApi",
  {
    make: Effect.sync(() => {
      const collectDefinitions = <A extends Schema.Json>(
        entries: ReadonlyArray<readonly [string, A]>,
      ) => {
        const components = Arr.groupBy(entries, ([name]) => name);

        const equivalent = Schema.toEquivalence(Schema.Json);

        return Effect.forEach(
          Record.toEntries(components),
          ([name, definitions]) => {
            const first = definitions[0][1];
            const consistent = Arr.every(definitions, ([, definition]) =>
              equivalent(first, definition),
            );
            const entry = Tuple.make(name, first);

            return Effect.succeed(entry).pipe(
              Effect.filterOrFail(
                () => consistent,
                () =>
                  new OperationCatalogError({
                    source: name,
                    message: `Conflicting definitions for ${name} cannot share a generated binding`,
                  }),
              ),
            );
          },
        ).pipe(Effect.map(Record.fromEntries));
      };

      /**
       * A component name identifies one schema across all operations in a
       * generated client. Conflicting definitions fail before compilation.
       */
      const collectSchemaDefinitions = Effect.fn(
        "AwsOpenApi.collectSchemaDefinitions",
      )((documents: ReadonlyArray<AwsOpenApiDocument>) =>
        collectDefinitions(
          Arr.flatMap(documents, (document) =>
            Record.toEntries(document.components.schemas),
          ),
        ),
      );

      /**
       * The readRpcErrorReferences operation reads modeled errors from the
       * same media type as the RPC request. A missing error schema prevents
       * generation from publishing an incomplete error contract.
       */
      const readRpcErrorReferences = Effect.fn(
        "AwsOpenApi.readRpcErrorReferences",
      )(
        (
          operation: typeof AwsOpenApiOperation.Type,
          contentType: string,
          source: string,
        ) =>
          Effect.forEach(
            Record.toEntries(
              Record.filter(
                operation.responses,
                (_, status) => Number(status) >= 300,
              ),
            ),
            ([status, response]) =>
              Option.fromUndefinedOr(response.content).pipe(
                Option.flatMap((content) => Record.get(content, contentType)),
                Effect.fromOption(
                  () =>
                    new OperationCatalogError({
                      source,
                      message: `Operation ${operation.operationId} response ${status} must declare modeled errors for ${contentType}`,
                    }),
                ),
                Effect.flatMap(({ schema }) =>
                  Schema.decodeUnknownEffect(AwsRpcErrorReferences)(schema),
                ),
              ),
          ).pipe(
            Effect.map(
              Arr.flatMap(
                (schema): ReadonlyArray<AwsOpenApiReference> =>
                  Match.value(schema).pipe(
                    Match.when({ $ref: Match.string }, (reference) => [
                      reference,
                    ]),
                    Match.orElse((union) => union.anyOf),
                  ),
              ),
            ),
          ),
      );

      /**
       * The bindClientOperation method prepares the contract for one SDK
       * call. A successful reply can have no body; the contract still
       * supplies the HTTP status the client must accept.
       *
       * @see Smithy OpenAPI mapper (OpenApiMapper.updateOperation)
       */
      const bindClientOperation = Effect.fn("AwsOpenApi.bindClientOperation")(
        function* (
          catalog: OperationCatalog,
          declaration: OperationCatalog["operations"][number],
        ) {
          const document = catalog.document;

          const path = yield* Schema.decodeUnknownEffect(
            Schema.TemplateLiteral(["/", Schema.String]),
          )(declaration.path);

          const method = yield* Schema.decodeUnknownEffect(AwsOpenApiMethod)(
            Str.toUpperCase(declaration.method),
          );

          const requestMediaTypes = Record.keys(
            declaration.requestBody?.content ?? {},
          );

          // Each generated method has one request encoder. The operation
          // cannot offer several formats for the same argument.
          yield* Effect.fail(
            new OperationCatalogError({
              message: `Operation ${declaration.operationId} declares multiple request media types: ${requestMediaTypes.join(", ")}`,
            }),
          ).pipe(Effect.when(Effect.succeed(requestMediaTypes.length > 1)));

          // The Query request contract uses the modeled input that the
          // converter preserves in x-aws-input. OpenAPI form properties
          // cannot express EC2's numbered keys for nested filters. See
          // refs/smithy/docs/source-2.0/aws/protocols/aws-ec2-query-protocol.rst
          // (Lists).
          const contract = Match.value(document["x-aws-service"]).pipe(
            Match.when({ protocol: "restXml" }, () => ({
              _tag: "RestXml",
              ...declaration.extensions,
            })),
            Match.when({ protocol: Match.is("awsQuery", "ec2Query") }, () => ({
              _tag: "Query",
              ...declaration.extensions,
            })),
            Match.when({ protocol: "restJson1" }, () => ({
              _tag: "Rest",
              ...declaration.extensions,
            })),
            Match.orElse(() => ({
              _tag: "Rpc",
              parameters: declaration.parameters,
              requestBody: declaration.requestBody,
            })),
          );

          const operationContract = yield* Schema.decodeUnknownEffect(
            AwsOpenApiOperation,
          )({
            ...declaration.extensions,
            operationId: declaration.operationId,
            responses: declaration.responses,
          });

          const decoded = yield* Schema.decodeUnknownEffect(
            Schema.Union([
              AwsRestRequest,
              AwsRpcRequest,
              AwsQueryRequest,
              AwsRestXmlRequest,
            ]),
          )(contract);

          const mediaTypes = {
            Rest: "application/json",
            RestXml: "application/xml",
            Query: "text/xml",
          };

          // OpenAPI puts the RPC input under its media type. The other
          // protocols require the complete Smithy input because HTTP
          // fields and Query form values can be separate from the body schema.
          // See Smithy IDL, HTTP bindings (HTTP message bindings).
          const request = yield* Match.value(decoded).pipe(
            Match.tag("Rest", "RestXml", "Query", (request) =>
              Option.some({
                input: request["x-aws-input"],
                headers: {},
                contentType: mediaTypes[request._tag],
                errors: Option.some(request["x-aws-errors"]),
              }),
            ),
            Match.tag("Rpc", (request) =>
              Arr.head(Record.toEntries(request.requestBody.content)).pipe(
                Option.map(([contentType, body]) => ({
                  input: body.schema,
                  headers: Record.set(
                    Record.fromEntries(
                      Arr.map(request.parameters, (parameter) => [
                        Str.toLowerCase(parameter.name),
                        parameter.schema.enum[0],
                      ]),
                    ),
                    "content-type",
                    contentType,
                  ),
                  contentType,
                  errors: Option.none(),
                })),
              ),
            ),
            Match.exhaustive,
            Effect.fromOption,
          );

          const [status, success] = yield* Effect.fromOption(
            Arr.findFirst(
              Record.toEntries(operationContract.responses),
              ([status]) => Number(status) >= 200 && Number(status) < 300,
            ),
          );

          // The REST XML output can contain modeled headers even when the
          // HTTP reply has no body. The output reference lets the generated
          // method validate the value it returns to the caller in both cases.
          // See Smithy IDL, HTTP bindings (httpHeader).
          const eventStream = operationContract["x-aws-event-stream"];
          const logicalOutput = yield* Match.value(decoded).pipe(
            Match.tag("RestXml", (xml) =>
              Effect.succeed(Option.fromUndefinedOr(xml["x-aws-output"])),
            ),
            Match.when(
              { _tag: "Rest", "x-aws-rest-response": Match.defined },
              (reply) =>
                Effect.succeedSome(reply["x-aws-rest-response"].output),
            ),
            Match.when(
              () => eventStream !== undefined,
              () => Effect.succeedNone,
            ),
            Match.orElse(() =>
              Option.fromUndefinedOr(success.content).pipe(
                Option.map((content) =>
                  Record.get(content, request.contentType).pipe(
                    Effect.fromOption(
                      () =>
                        new OperationCatalogError({
                          source: catalog.source.name,
                          message: `Operation ${operationContract.operationId} must declare response content for ${request.contentType}`,
                        }),
                    ),
                    Effect.flatMap((response) =>
                      Schema.decodeUnknownEffect(OpenApiComponentReference)(
                        response.schema,
                      ),
                    ),
                  ),
                ),
                Effect.transposeOption,
              ),
            ),
          );

          // A null output name marks an operation without a modeled return
          // value. The generator still has the status to check a bodyless
          // REST response.
          const outputName = Option.match(logicalOutput, {
            onNone: () => null,
            onSome: (reference) =>
              Str.replace("#/components/schemas/", "")(reference.$ref),
          });

          const errorReferences = yield* Option.match(request.errors, {
            onSome: Effect.succeed,
            onNone: () =>
              readRpcErrorReferences(
                operationContract,
                request.contentType,
                catalog.source.name,
              ),
          });

          const errors = yield* Effect.forEach(errorReferences, (reference) =>
            Effect.fromOption(
              Record.get(
                document.components.schemas,
                Str.replace("#/components/schemas/", "")(reference.$ref),
              ),
            ).pipe(
              Effect.flatMap(Schema.decodeUnknownEffect(Schema.JsonObject)),
              Effect.flatMap((component) =>
                Schema.decodeUnknownEffect(AwsOpenApiError)(
                  component["x-aws-error"],
                ),
              ),
            ),
          );

          // The client needs the Smithy bindings for request serialization
          // and response decoding even when its input and output schemas
          // have the same logical shape across different protocols.
          const rest = Match.value(decoded).pipe(
            Match.tag("Rest", (request) => ({
              bindings: request["x-aws-http-bindings"],
              status: Number(status),
              body: declaration.requestBody !== undefined,
              requestChecksum: request["x-aws-request-checksum"],
              requestBlob: request["x-aws-binary-request"],
              response: request["x-aws-rest-response"],
            })),
            Match.orElse(() => undefined),
          );

          const restXml = Match.value(decoded).pipe(
            Match.tag("RestXml", (xml) => xml["x-aws-rest-xml"]),
            Match.orElse(() => undefined),
          );

          // An operation with @auth([]) can run before the caller has credentials.
          // Smithy writes an empty security list for that operation. An omitted
          // list lets the operation inherit the service's requirements.
          // See refs/smithy/smithy-openapi (OpenApiConverter.addOperationSecurity).
          const unsigned = Option.liftPredicate(
            true as const,
            () => declaration.security?.length === 0,
          ).pipe(Option.getOrUndefined);

          const operation: AwsOpenApiInvocation = {
            resourceDelete: yield* Schema.decodeUnknownEffect(
              Schema.UndefinedOr(AwsResourceDelete),
            )(document["x-aws-resource-delete"]),
            hostPrefix: yield* Schema.decodeUnknownEffect(
              Schema.UndefinedOr(Schema.NonEmptyString),
            )(document["x-aws-host-prefix"]),
            description: declaration.description,
            name: operationContract.operationId,
            unsigned,
            unsignedPayload: operationContract["x-aws-unsigned-payload"],

            method,
            path,
            headers: request.headers,

            input: Str.replace("#/components/schemas/", "")(request.input.$ref),
            output: outputName,

            rest,
            restXml,

            successStatus: Number(status),
            successMediaTypes: Record.keys(success.content ?? {}),
            requestMediaType: Option.getOrUndefined(
              Arr.head(requestMediaTypes),
            ),
            hasRequestBody: declaration.requestBody !== undefined,

            idempotencyTokens: operationContract["x-aws-idempotency-tokens"],
            pagination: operationContract["x-aws-pagination"],
            eventStream,
            errors: Arr.dedupeWith(
              errors,
              (left, right) => left.name === right.name,
            ),
          };

          return operation;
        },
      );

      /**
       * The bindClientOperations service method assembles the operation
       * contracts that the TypeScript emitter publishes for a service.
       */
      const bindClientOperations = Effect.fn("AwsOpenApi.bindClientOperations")(
        (catalogs: ReadonlyArray<OperationCatalog>) =>
          Effect.forEach(catalogs, (catalog) =>
            Effect.forEach(catalog.operations, (declaration) =>
              bindClientOperation(catalog, declaration),
            ),
          ).pipe(Effect.map(Arr.flatten)),
      );

      return { collectSchemaDefinitions, bindClientOperations };
    }),
  },
) {}
