import {
  Array as Arr,
  Codegen,
  Context,
  Data,
  Effect,
  Equal,
  Iterable,
  Match,
  Option,
  Predicate,
  pipe,
  Record,
  Result,
  type Schema,
  String as Str,
  Tuple,
} from "effect";
import { ts } from "ts-morph";
import { awsClientEntryModule } from "../awsClientPackages.js";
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

const factory = ts.factory;

export interface TypeScriptFileDefinition {
  readonly name: string;
  readonly imports: ReadonlyArray<ts.ImportDeclaration>;
  readonly schemas?: Pick<Codegen.Module, "print">;
  readonly declarations: ReadonlyArray<ts.Statement>;
}

export interface ClientModuleDefinition {
  readonly entry: TypeScriptFileDefinition;
  readonly dependencies: ReadonlyArray<TypeScriptFileDefinition>;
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

      const httpApiSchemaImport = namedImport("effect/http-api", [
        "HttpApiSchema",
      ]);
      const emptyRpcOutputImport = namedImport("@nomoss/aws/json-codecs", [
        "awsJsonRpcEmptyOutput",
      ]);
      const jsonEventPayloadImport = namedImport("@nomoss/aws/json-codecs", [
        "awsJsonEventPayload",
      ]);
      const blobBodyImport = namedImport("@nomoss/aws/json-codecs", [
        "awsHttpBlobBody",
      ]);
      const xmlOutputImport = namespaceImport(
        "@nomoss/aws/rest-xml-codecs",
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

      const publicMethod = (
        operation: AwsClientModel["operations"][number],
        name: string,
        contract: string,
        events: Option.Option<ts.Expression>,
        isSessionExchange: boolean,
      ) => {
        const session = Option.liftPredicate(
          { name, contract },
          () => isSessionExchange,
        );
        const streaming = Option.fromUndefinedOr(operation.xml).pipe(
          Option.map(({ response }) => response),
          Option.filter((response) => response._tag === "Stream"),
        );
        const pageBinder = Option.liftPredicate(
          "bindOperationPages" as const,
          () => operation.pagination !== undefined,
        );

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
          emptyResponse: operation.output === null,
        }).pipe(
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

        const boundMethod = (method: string, binding: string, doc: string) =>
          documented(
            property(method, call(identifier(binding), [identifier(contract)])),
            doc,
          );

        const binder = Match.value({
          events: Option.isSome(events),
          streaming: Option.isSome(streaming),
        }).pipe(
          Match.when({ events: true }, () => "bindEventStreamOperation"),
          Match.when({ streaming: true }, () => "bindStreamingOperation"),
          Match.orElse(() => "bindOperation"),
        );
        const bound = call(
          identifier(binder),
          Arr.prepend(Option.toArray(events), identifier(contract)),
        );
        const implementation = Option.match(streaming, {
          onNone: () => bound,
          onSome: ({ member, names, prefixHeaders }) => {
            const hasHeaders =
              !Record.isEmptyRecord(names) || Option.isSome(prefixHeaders);
            const format = Match.value(hasHeaders).pipe(
              Match.when(true, () =>
                call(access(access("Fx", "Struct"), "assign"), [
                  access("response", "headers"),
                  factory.createObjectLiteralExpression([
                    property(member, access("response", "body")),
                  ]),
                ]),
              ),
              Match.orElse(() =>
                factory.createObjectLiteralExpression([
                  property(member, identifier("response")),
                ]),
              ),
            );
            const map = call(access(access("Fx", "Effect"), "map"), [
              expressionArrow("response", format),
            ]);

            return call(access(access("Fx", "Function"), "flow"), [bound, map]);
          },
        });
        const method = documented(
          Option.match(session, {
            onNone: () => property(name, implementation),
            onSome: () => factory.createShorthandPropertyAssignment(name),
          }),
          description + usage,
        );
        const pages = Option.map(pageBinder, (pageBinder) =>
          boundMethod(
            `${name}Pages`,
            pageBinder,
            "Each stream item contains one page. Stop consuming the stream to skip the remaining requests.",
          ),
        );

        return {
          binder,
          method,
          pages,
          session,
        };
      };

      const operationPlan = (
        operation: AwsClientModel["operations"][number],
        { protocol, service }: AwsClientModel["service"],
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
          onNone: () => access(access("Fx", "Schema"), "Void"),
          onSome: (name) => access("Schemas", schemaNames[name]),
        });

        // The operationPlan helper lets a client accept a successful REST
        // response with an empty body at the status declared by Smithy. For
        // a REST XML document, the modeled root element identifies the
        // document whose fields the operation returns.
        // See ../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (http)
        // and ../../refs/effect/packages/effect/src/http-api/HttpApiSchema.ts (Empty).
        // See ../../refs/smithy/docs/source-2.0/spec/protocol-traits.rst (xmlName).
        const response = Match.value({
          output,
          eventStream,
          rest,
          xml,
          successStatus,
          protocol,
        }).pipe(
          Match.when(
            { rest: { binaryResponse: Match.defined } },
            ({ rest: { binaryResponse } }) => {
              const { member, headers, contentType } = binaryResponse;

              return {
                expression: xmlResponses.responseWithHeaders(
                  outputSchema,
                  headers,
                  {
                    schema: call(identifier("awsHttpBlobBody"), [
                      literal(member),
                      literal(contentType),
                    ]),
                    members: [member],
                  },
                ),
                imports: [httpApiSchemaImport, blobBodyImport],
              };
            },
          ),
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
          Match.when({ eventStream: Match.defined }, () => ({
            expression: call(access("HttpApiSchema", "StreamUint8Array"), [
              jsonExpression({ contentType: operation.successMediaTypes[0] }),
            ]),
            imports: [httpApiSchemaImport, jsonEventPayloadImport],
          })),
          Match.when({ protocol: Match.is("awsQuery", "ec2Query") }, () => ({
            expression: outputSchema,
            imports: [],
          })),
          Match.when({ output: Match.string }, () => ({
            expression: outputSchema,
            imports: [],
          })),
          Match.when({ rest: Match.defined }, ({ rest }) => ({
            expression: call(access("HttpApiSchema", "Empty"), [
              factory.createNumericLiteral(rest.status),
            ]),
            imports: [httpApiSchemaImport],
          })),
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

        const requestFields = Match.value(protocol).pipe(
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

        const initializer = operationDeclarations.declaration(
          operation,
          { input, response: response.expression, errors },
          requestFields,
        );

        const declaration = constant(
          contract,
          Option.match(requestFields, {
            onNone: () => call(identifier("queryOperation"), [initializer]),
            onSome: () => initializer,
          }),
        );

        const usesPrefixHeaders = Option.exists(
          Option.fromUndefinedOr(operation.xml),
          ({ requestPrefixHeaders, response }) =>
            (Option.isSome(xmlRequest) &&
              Option.isSome(requestPrefixHeaders)) ||
            ((response._tag === "Headers" || response._tag === "Stream") &&
              Option.isSome(response.prefixHeaders)),
        );

        const events = Match.value({ eventStream, protocol, xml }).pipe(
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
                Option.exists(xmlRequest, ({ usesXml }) => usesXml) ||
                Option.exists(events, ({ usesXml }) => usesXml),
            ),
            Option.liftPredicate(
              httpApiSchemaImport,
              () => needsRequestHttpApiSchema,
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
          requiresClient: protocol === "awsQuery" || protocol === "ec2Query",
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
        const catalog = `${prefix}Errors`;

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

          return factory.createPropertyAssignment(literal(error.name), value);
        });

        const errorCatalog = Arr.match(errorEntries, {
          onEmpty: () => [],
          onNonEmpty: (entries) => [
            constant(
              catalog,
              factory.createObjectLiteralExpression(entries, true),
            ),
          ],
        });

        const plans = Arr.map(operations, (operation) =>
          operationPlan(
            operation,
            service,
            schemas.names,
            schemas.queryInputs,
            schemas.structsWithRest[operation.input],
            factory.createArrayLiteralExpression(
              Arr.map(operation.errors, ({ name }) => access(catalog, name)),
            ),
          ),
        );

        const [clientOperations, moduleOperations] = Arr.partition(
          plans,
          ({ declaration, requiresClient }) =>
            Match.value(requiresClient).pipe(
              Match.when(true, () => Result.succeed(declaration)),
              Match.orElse(() => Result.fail(declaration)),
            ),
        );

        const declarations = Arr.flatten([errorCatalog, moduleOperations]);

        const imports = pipe(
          plans,
          Arr.flatMap(({ imports }) => imports),
          Arr.dedupe,
        );

        return {
          declarations,
          clientOperations,
          imports,
          usesPrefixHeaders: Arr.some(
            plans,
            ({ usesPrefixHeaders }) => usesPrefixHeaders,
          ),
          methods: Arr.map(plans, ({ method }) => method),
        };
      };

      const clientDeclaration = (
        serviceName: string,
        serviceIdentifier: string,
        protocol: AwsClientModel["service"]["protocol"],
        operations: ReadonlyArray<ts.Statement>,
        bindings: ReadonlyArray<ReturnType<typeof publicMethod>>,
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

        const service = identifier(serviceIdentifier);
        const sessionProvider = identifier("sessions");
        const binderArguments = Arr.prepend(
          Option.toArray(Option.map(session, () => sessionProvider)),
          service,
        );
        const bindOperations = Arr.map(binders, (binder) =>
          constant(binder, call(access("aws", binder), binderArguments)),
        );

        // The generated client binds Query operations to the version that
        // AWS expects in the form. EC2 supplies its protocol explicitly so
        // the shared codec reads the result directly under the XML root.
        // See refs/smithy/docs/source-2.0/aws/protocols/aws-ec2-query-protocol.rst
        // (Identification for claiming and Response serialization).
        const query = Option.liftPredicate(
          serviceIdentifier,
          () => protocol === "awsQuery" || protocol === "ec2Query",
        ).pipe(
          Option.map((service) =>
            constant(
              "queryOperation",
              call(
                access(access("aws", "queryCodec"), "operation"),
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
          Option.toArray,
        );

        const methods = Arr.appendAll(
          Arr.map(bindings, ({ method }) => method),
          pages,
        );
        const result = factory.createReturnStatement(
          factory.createObjectLiteralExpression(methods, true),
        );

        const statements = Arr.flatten([
          bindOperations,
          query,
          operations,
          [result],
        ]);

        // The generated S3 client shares the public CreateSession binding with
        // its credential cache. The AWS client uses that operation to acquire
        // bucket credentials with the configured principal.
        // See ../../refs/aws-sdk-js-v3/clients/client-s3/src/S3Client.ts (resolveS3Config).
        const fx = access("Fx", "Effect");
        const client = identifier("AwsClient");
        const acquire = Option.match(session, {
          onNone: () =>
            call(access(fx, "map"), [
              client,
              factory.createArrowFunction(
                undefined,
                undefined,
                [
                  factory.createParameterDeclaration(
                    undefined,
                    undefined,
                    "aws",
                  ),
                ],
                undefined,
                undefined,
                factory.createBlock(statements, true),
              ),
            ]),
          onSome: ({ name, contract }) => {
            const aws = constant("aws", yieldAll(client));
            const exchange = constant(
              name,
              call(call(access("aws", "bindOperation"), [service]), [
                identifier(contract),
              ]),
            );
            const sessions = constant(
              "sessions",
              yieldAll(
                call(access("aws", "makeS3ExpressSessions"), [
                  identifier(name),
                ]),
              ),
            );
            return call(access(fx, "gen"), [
              factory.createFunctionExpression(
                undefined,
                factory.createToken(ts.SyntaxKind.AsteriskToken),
                undefined,
                undefined,
                [],
                undefined,
                factory.createBlock(
                  Arr.prependAll(statements, [aws, exchange, sessions]),
                  true,
                ),
              ),
            ]);
          },
        });
        const factoryName = `make${serviceName}Client`;

        return documented(
          exportConstant(factoryName, acquire),
          `The ${factoryName} Effect binds calls to the AWS region and credentials configured in the caller's runtime.`,
        );
      };

      const schemaImport = () => {
        const declaration = namedImport("effect", ["Schema"]);
        ts.addSyntheticLeadingComment(
          declaration,
          ts.SyntaxKind.SingleLineCommentTrivia,
          " Generated from Smithy's official OpenAPI transformation. Do not edit.",
          true,
        );

        return ts.addSyntheticLeadingComment(
          declaration,
          ts.SyntaxKind.SingleLineCommentTrivia,
          " biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.",
          true,
        );
      };

      /**
       * The defineClientModule method lets the generated client import all
       * operation schemas from one module. For EC2 Query, the request uses
       * the binding for the form projection so its field names can differ
       * from those in the XML response.
       *
       * WARNING: Use the bindings returned by Module.addSchemas. A new
       * binding fact belongs in the existing model reader. Stop before
       * adding another shape walk or reconstructing bindings from emitted
       * source. See ../../docs/development/effect-native-development.md
       * (Change a provider generator).
       *
       * @see Effect Codegen (Module.addSchemas)
       */
      const defineClientModule = Effect.fn(
        "AwsClientModuleDefinition.defineClientModule",
      )(function* (serviceName: string, model: AwsClientModel) {
        const { service, schemas } = model;
        const module = new Codegen.Module(["Fx", "AwsClient"]);

        // Codegen.Module.provideImport reserves Schema for the expressions
        // generated by addSchemas. The Effect index exports the same Schema
        // namespace for the generated entry file to import by name.
        module.provideImport({
          module: "effect/Schema",
          kind: "Namespace",
          imported: "*",
          local: "Schema",
          typeOnly: false,
          attributes: "",
        });

        const { document, structsWithRest } = schemas;
        const bindings = yield* Effect.try(() =>
          module.addSchemas(document.primary.roots, {
            references: document.primary.references,
          }),
        );

        // The EC2 input bindings use the names returned by Effect's
        // Module.addSchemas. If a component also has an XML response
        // definition, the input and response can receive different names in
        // the emitted module. See node_modules/effect/src/Codegen.ts (addSchemas).
        const queryInputs = yield* Effect.try(() =>
          Option.match(document.query, {
            onNone: () => Record.empty<string, string>(),
            onSome: ({ roots, references }) =>
              Record.fromEntries(
                Array.from(
                  module.addSchemas(roots, { references }),
                  ([root, { name }]) => [root, name] as const,
                ),
              ),
          }),
        );

        // Effect may rename a root to avoid a collision. Each reference
        // in an operation must use the name from Module.addSchemas.
        const roots = yield* Effect.forEach(
          Record.keys(document.primary.roots),
          (root) =>
            Option.fromUndefinedOr(bindings.get(root)).pipe(
              Effect.fromOption(
                () =>
                  new AwsClientModuleDefinitionError({
                    message: `Effect did not assign a schema binding for ${serviceName} component ${root}`,
                  }),
              ),
              Effect.map(({ name }) => Tuple.make(root, name)),
            ),
        );

        const plan = yield* Effect.try(() =>
          operationPlans(serviceName, model, {
            names: Record.fromEntries(roots),
            queryInputs,
            structsWithRest,
          }),
        );

        const serviceIdentifier = `${Str.camelCase(serviceName)}Service`;
        const serviceImport = namedImport(
          "@nomoss/aws/model",
          ["AwsServiceDefinition"],
          true,
        );

        const serviceDefinition = exportConstant(
          serviceIdentifier,
          jsonExpression(service),
          factory.createTypeReferenceNode("AwsServiceDefinition"),
        );

        const files = Match.value(service.protocol).pipe(
          Match.when("restXml", () => ({
            dependencies: [
              {
                name: "service.ts",
                imports: [serviceImport],
                declarations: [serviceDefinition],
              },
            ],
            declarations: [],
            imports: [namedImport("./service.js", [serviceIdentifier])],
          })),
          Match.orElse(() => ({
            dependencies: [],
            declarations: [serviceDefinition],
            imports: [serviceImport],
          })),
        );

        const declarations = Arr.append(
          Arr.flatten([files.declarations, plan.declarations]),
          clientDeclaration(
            serviceName,
            serviceIdentifier,
            service.protocol,
            plan.clientOperations,
            plan.methods,
          ),
        );
        const imports = Arr.flatten([
          [
            namespaceImport("effect", "Fx"),
            namedImport(
              "@nomoss/aws",
              Arr.appendAll(
                ["AwsClient"],
                Option.toArray(
                  Option.liftPredicate(
                    "awsPrefixHeaders",
                    () => plan.usesPrefixHeaders,
                  ),
                ),
              ),
            ),
            namespaceImport("./schemas.js", "Schemas"),
          ],
          plan.imports,
          files.imports,
        ]);

        const definition: ClientModuleDefinition = {
          entry: { name: `${awsClientEntryModule}.ts`, imports, declarations },
          dependencies: [
            {
              name: "schemas.ts",
              imports: [schemaImport()],
              schemas: module,
              declarations: [],
            },
            ...files.dependencies,
          ],
        };

        return definition;
      });

      return { defineClientModule };
    }),
  },
) {}
