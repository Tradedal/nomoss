import {
  Array as Arr,
  Codegen,
  Context,
  Data,
  Effect,
  Iterable,
  Match,
  Option,
  pipe,
  Record,
  Result,
  type Schema,
  String as Str,
  Struct,
  Tuple,
} from "effect";
import { ts } from "ts-morph";
import { jsonExpression } from "../codegen/typeScriptJson.js";
import {
  access,
  call,
  constant,
  identifier,
  literal,
  property,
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
 * The AwsClientModuleDefinition service gives each operation the schema
 * names assigned by Effect for the whole client. Multiple methods can
 * share a component without redeclaring its validation rules.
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

      const namedImport = (
        module: string,
        names: ReadonlyArray<string>,
        typeOnly = false,
      ) => {
        const bindings = factory.createNamedImports(
          Arr.map(names, (name) =>
            factory.createImportSpecifier(false, undefined, identifier(name)),
          ),
        );

        return factory.createImportDeclaration(
          undefined,
          factory.createImportClause(typeOnly, undefined, bindings),
          literal(module),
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
      const emptyRpcOutputImport = namedImport("@nomoss/aws/http-operation", [
        "awsJsonRpcEmptyOutput",
      ]);
      const xmlOutputImport = namedImport("@nomoss/aws/http-operation", [
        "awsRestXmlOutput",
      ]);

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
      ) => {
        const pageBinder = Option.liftPredicate(
          "bindOperationPages" as const,
          () => operation.pageable,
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
          emptyResponse: operation.output === null,
        }).pipe(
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

        const method = boundMethod(name, "bindOperation", description + usage);
        const pages = Option.map(pageBinder, (pageBinder) =>
          boundMethod(
            `${name}Pages`,
            pageBinder,
            "Each stream item contains one page. Stop consuming the stream to skip the remaining requests.",
          ),
        );

        return {
          method,
          pages,
        };
      };

      const operationPlan = (
        modeled: AwsClientModel["operations"][number],
        schemaNames: Readonly<Record<string, string>>,
        withRest: boolean,
        errors: ts.Expression,
        queryShapes: string,
      ) => {
        const operation = Struct.assign(modeled, {
          input: schemaNames[modeled.input],
        });
        const { input, output, rest } = operation;

        const name = Str.uncapitalize(operation.name);
        const contract = `${name}Operation`;

        const outputSchema = Option.match(Option.fromNullOr(output), {
          onNone: () => access("Schema", "Void"),
          onSome: (name) => identifier(schemaNames[name]),
        });

        // A bodyless REST reply needs a codec for its status. An XML
        // document needs a codec for the modeled root element before the
        // method can return its contents. See Effect HttpApiSchema (Empty)
        // and Smithy IDL, Protocol traits (xmlName).
        const response = Match.value(operation).pipe(
          Match.when({ xml: Match.defined }, ({ xml, successStatus }) => {
            const expression = xmlResponses.responseExpression(
              xml,
              outputSchema,
              successStatus,
            );

            const responseImport = Match.value(xml.response._tag).pipe(
              Match.when("Document", () => xmlOutputImport),
              Match.orElse(() => httpApiSchemaImport),
            );

            return { expression, import: responseImport };
          }),
          Match.when({ output: Match.string }, () => ({
            expression: outputSchema,
            import: undefined,
          })),
          Match.when({ rest: Match.defined }, ({ rest }) => ({
            expression: call(access("HttpApiSchema", "Empty"), [
              factory.createNumericLiteral(rest.status),
            ]),
            import: httpApiSchemaImport,
          })),
          Match.when({ query: Match.defined }, () => ({
            expression: outputSchema,
            import: undefined,
          })),
          Match.orElse(() => ({
            expression: call(identifier("awsJsonRpcEmptyOutput"), [
              literal(operation.headers["content-type"]),
            ]),
            import: emptyRpcOutputImport,
          })),
        );

        const rpcPayload = requests.jsonRpcPayload(operation);
        const xmlRequest = Option.flatMap(
          Option.fromUndefinedOr(operation.xml),
          (xml) => requests.restXmlFields(operation, xml, withRest),
        );

        const requestFields = Option.map(
          Option.fromUndefinedOr(rest),
          (request) => requests.restJsonFields(input, request, withRest),
        ).pipe(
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
        );

        const initializer = operationDeclarations.declaration(
          operation,
          { response: response.expression, errors, queryShapes },
          requestFields,
          Option.isSome(xmlRequest),
        );

        const declaration = constant(contract, initializer);

        // A prefixed header codec is available from the acquired AwsClient.
        // Keep its operation in the factory that binds the resulting method.
        const requiresClient = Option.exists(
          Option.fromUndefinedOr(operation.xml),
          ({ requestPrefixHeaders, response }) =>
            (Option.isSome(xmlRequest) &&
              Option.isSome(requestPrefixHeaders)) ||
            (response._tag === "Headers" &&
              Option.isSome(response.prefixHeaders)),
        );

        const imports = Arr.getSomes([
          Option.fromUndefinedOr(response.import),
          Option.liftPredicate(
            httpApiSchemaImport,
            () =>
              Option.isSome(rpcPayload) ||
              Option.exists(xmlRequest, ({ payload }) => payload),
          ),
        ]);

        const method = publicMethod(operation, name, contract);

        return {
          declaration,
          requiresClient,
          imports,
          xmlWriter: Option.exists(xmlRequest, ({ xmlWriter }) => xmlWriter),
          method,
        };
      };

      const xmlWriterDeclaration = () => {
        const options = jsonExpression({
          ignoreAttributes: false,
          attributeNamePrefix: "@_",
        });

        const writer = factory.createNewExpression(
          identifier("XMLBuilder"),
          undefined,
          [options],
        );

        return {
          declaration: constant("xmlRequestWriter", writer),
          imports: namedImport("fast-xml-parser", ["XMLBuilder"]),
        };
      };

      const operationPlans = (
        serviceName: string,
        { operations, errors, queryShapes }: AwsClientModel,
        schemas: {
          readonly names: Readonly<Record<string, string>>;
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
            identifier(schemas.names[error.name]),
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
            schemas.names,
            schemas.structsWithRest[operation.input],
            factory.createArrayLiteralExpression(
              Arr.map(operation.errors, ({ name }) => access(catalog, name)),
            ),
            `${prefix}QueryShapes`,
          ),
        );

        const queryDeclaration = Option.liftPredicate(
          queryShapes,
          (shapes) => !Record.isEmptyRecord(shapes),
        ).pipe(
          Option.map((shapes) =>
            constant(
              `${prefix}QueryShapes`,
              factory.createAsExpression(
                jsonExpression(shapes),
                factory.createTypeReferenceNode("const"),
              ),
            ),
          ),
        );

        const xmlWriter = Option.liftPredicate(
          plans,
          Arr.some(({ xmlWriter }) => xmlWriter),
        ).pipe(Option.map(xmlWriterDeclaration), Option.toArray);

        const [clientOperations, moduleOperations] = Arr.partition(
          plans,
          ({ declaration, requiresClient }) =>
            Match.value(requiresClient).pipe(
              Match.when(true, () => Result.succeed(declaration)),
              Match.orElse(() => Result.fail(declaration)),
            ),
        );

        const declarations = Arr.flatten([
          Option.toArray(queryDeclaration),
          errorCatalog,
          Arr.map(xmlWriter, ({ declaration }) => declaration),
          moduleOperations,
        ]);

        const imports = pipe(
          plans,
          Arr.flatMap(({ imports }) => imports),
          Arr.appendAll(Arr.map(xmlWriter, ({ imports }) => imports)),
          Arr.dedupe,
        );

        return {
          declarations,
          clientOperations,
          imports,
          methods: Arr.map(plans, ({ method }) => method),
        };
      };

      const clientDeclaration = (
        serviceName: string,
        serviceIdentifier: string,
        operations: ReadonlyArray<ts.Statement>,
        bindings: ReadonlyArray<ReturnType<typeof publicMethod>>,
      ) => {
        const pages = Arr.getSomes(Arr.map(bindings, ({ pages }) => pages));
        const binders = Arr.prepend(
          Option.toArray(
            Option.liftPredicate("bindOperationPages", () =>
              Arr.isReadonlyArrayNonEmpty(pages),
            ),
          ),
          "bindOperation",
        );

        const bindOperations = Arr.map(binders, (binder) =>
          constant(
            binder,
            call(access("aws", binder), [identifier(serviceIdentifier)]),
          ),
        );

        const methods = Arr.appendAll(
          Arr.map(bindings, ({ method }) => method),
          pages,
        );
        const result = factory.createReturnStatement(
          factory.createObjectLiteralExpression(methods, true),
        );

        const body = factory.createBlock(
          Arr.flatten([bindOperations, operations, [result]]),
          true,
        );
        const aws = factory.createParameterDeclaration(
          undefined,
          undefined,
          "aws",
        );
        const buildClient = factory.createArrowFunction(
          undefined,
          undefined,
          [aws],
          undefined,
          undefined,
          body,
        );

        const acquire = call(access(access("Fx", "Effect"), "map"), [
          identifier("AwsClient"),
          buildClient,
        ]);
        const factoryName = `make${serviceName}Client`;

        return documented(
          exportConstant(factoryName, acquire),
          `The ${factoryName} Effect binds calls to the AWS region and credentials configured in the caller's runtime.`,
        );
      };

      const effectImport = () => {
        const declaration = namespaceImport("effect", "Fx");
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
       * The defineClientModule method supplies the declarations the renderer
       * needs for the entry and companion files without consulting the AWS
       * model. The call fails if Effect cannot register a required schema.
       *
       * @see Effect Codegen (Module.addSchemas)
       */
      const defineClientModule = Effect.fn(
        "AwsClientModuleDefinition.defineClientModule",
      )(function* (serviceName: string, model: AwsClientModel) {
        const { service, schemas } = model;
        const module = new Codegen.Module(["Fx", "AwsClient"]);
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
          module.addSchemas(document.roots, {
            references: document.references,
          }),
        );

        // Effect may rename a root to avoid a collision. Each reference
        // in an operation must use the name from Module.addSchemas.
        const roots = yield* Effect.forEach(
          Record.keys(document.roots),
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

        const plan = operationPlans(serviceName, model, {
          names: Record.fromEntries(roots),
          structsWithRest,
        });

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
            declarations: [
              factory.createExportDeclaration(
                undefined,
                false,
                factory.createNamedExports([
                  factory.createExportSpecifier(
                    false,
                    undefined,
                    serviceIdentifier,
                  ),
                ]),
                literal("./service.js"),
              ),
            ],
            imports: [namedImport("./service.js", [serviceIdentifier])],
          })),
          Match.orElse(() => ({
            declarations: [serviceDefinition],
            dependencies: [],
            imports: [serviceImport],
          })),
        );

        const declarations = Arr.flatten([
          files.declarations,
          plan.declarations,
          [
            clientDeclaration(
              serviceName,
              serviceIdentifier,
              plan.clientOperations,
              plan.methods,
            ),
          ],
        ]);
        const imports = Arr.flatten([
          [
            effectImport(),
            namespaceImport("effect/Schema", "Schema"),
            namedImport("@nomoss/aws", ["AwsClient"]),
          ],
          plan.imports,
          files.imports,
        ]);

        const definition: ClientModuleDefinition = {
          entry: { name: "index.ts", imports, schemas: module, declarations },
          dependencies: files.dependencies,
        };

        return definition;
      });

      return { defineClientModule };
    }),
  },
) {}
