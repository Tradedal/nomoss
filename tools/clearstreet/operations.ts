import * as Utils from "@effect/openapi-generator/Utils";
import {
  Array as Arr,
  Effect,
  Match,
  Option,
  Schema,
  String as Str,
} from "effect";
import { Yaml } from "effect/encoding";
import {
  Project,
  type SourceFile,
  ts,
  VariableDeclarationKind,
} from "ts-morph";
import { OpenApiSpecification } from "../codegen/catalogSchemas.js";
import { OperationCatalogs } from "../codegen/operationCatalogs.js";
import type { ClientOperation } from "../codegen/operationSchemas.js";
import {
  access,
  call,
  expressionArrow,
  identifier,
  print,
  printer,
} from "../codegen/typeScriptNodes.js";

const factory = ts.factory;

/**
 * The encodeArray function attaches the wire format to the array inside
 * the generated query field. The original schema still owns item validation
 * and the outer optional key still controls whether the field is required.
 *
 * @see ../../refs/effect/packages/tools/openapi-generator/src/OpenApiGenerator.ts (commaUrlParams)
 * @see ../../node_modules/ts-morph/lib/ts-morph.d.ts (getPropertyOrThrow and replaceWithText)
 */
const encodeArray = (
  api: SourceFile,
  query: string,
  field: string,
  required: boolean,
) => {
  const fields = api
    .getVariableDeclarationOrThrow(query)
    .getInitializerIfKindOrThrow(ts.SyntaxKind.CallExpression)
    .getArguments()[0]
    .asKindOrThrow(ts.SyntaxKind.ObjectLiteralExpression);

  const initializer = fields
    .getPropertyOrThrow(
      ({ compilerNode: node }) =>
        ts.isPropertyAssignment(node) &&
        (ts.isStringLiteral(node.name) || ts.isIdentifier(node.name)) &&
        node.name.text === field,
    )
    .asKindOrThrow(ts.SyntaxKind.PropertyAssignment)
    .getInitializerIfKindOrThrow(ts.SyntaxKind.CallExpression);

  const array = Match.value(required).pipe(
    Match.when(true, () => initializer),
    Match.orElse(() =>
      initializer.getArguments()[0].asKindOrThrow(ts.SyntaxKind.CallExpression),
    ),
  );

  const encoded = call(identifier("commaSeparated"), [array.compilerNode]);
  array.replaceWithText(
    printer.printNode(ts.EmitHint.Expression, encoded, api.compilerNode),
  );
};

const typedArrow = (name: string, type: ts.TypeNode, body: ts.Expression) =>
  factory.createArrowFunction(
    undefined,
    undefined,
    [
      factory.createParameterDeclaration(
        undefined,
        undefined,
        name,
        undefined,
        type,
      ),
    ],
    undefined,
    undefined,
    body,
  );

const apiType = (name: string) =>
  factory.createTypeReferenceNode(
    factory.createQualifiedName(identifier("Api"), name),
  );

/**
 * The addStream function binds pagination to the generated operation at
 * compile time. The public request retains its path and filter types while
 * the stream supplies the token in the location Clear Street declares.
 *
 * @see ../../refs/effect/packages/tools/openapi-generator/src/Utils.ts (identifier and camelize)
 * @see ../../refs/effect/packages/effect/src/Stream.ts (paginate)
 * @see ../../node_modules/ts-morph/lib/ts-morph.d.ts (addVariableStatement)
 */
const addStream = (
  streams: SourceFile,
  operation: ClientOperation,
  group: string,
  location: "query" | "payload",
) => {
  const id = Utils.identifier(operation.operationId);
  const method = Utils.camelize(operation.operationId);
  const name = Utils.camelize(
    `stream_${Str.replace(/^get_/, "")(operation.operationId)}`,
  );

  const suffix = { query: "Query", payload: "RequestJson" }[location];
  const schema = apiType(`${id}${suffix}`);

  const params = Arr.findFirst(
    operation.parameters,
    (p) => p.location === "path",
  ).pipe(
    Option.map(() =>
      factory.createPropertySignature(
        undefined,
        "params",
        undefined,
        apiType(`${id}PathParams`),
      ),
    ),
    Option.toArray,
  );

  const token = factory.createPropertySignature(
    [factory.createModifier(ts.SyntaxKind.ReadonlyKeyword)],
    "page_token",
    factory.createToken(ts.SyntaxKind.QuestionToken),
    factory.createKeywordTypeNode(ts.SyntaxKind.NeverKeyword),
  );

  const request = factory.createTypeLiteralNode([
    ...params,
    factory.createPropertySignature(
      undefined,
      location,
      undefined,
      factory.createIntersectionTypeNode([
        schema,
        factory.createTypeLiteralNode([token]),
      ]),
    ),
  ]);

  const invoke = call(access(access("api", group), method), [
    factory.createObjectLiteralExpression([
      factory.createSpreadAssignment(identifier("request")),
      factory.createShorthandPropertyAssignment(location),
    ]),
  ]);

  const step = call(access("ClearStreetClient", "pipe"), [
    call(access("Effect", "flatMap"), [expressionArrow("api", invoke)]),
    call(access("Effect", "flatMap"), [
      expressionArrow(
        "page",
        call(identifier("pageItems"), [
          identifier(location),
          identifier("page"),
        ]),
      ),
    ]),
  ]);

  const stream = call(access("Stream", "paginate"), [
    access("request", location),
    typedArrow(location, schema, step),
  ]);

  streams.addVariableStatement({
    leadingTrivia: (writer) => writer.blankLine(),
    isExported: true,
    declarationKind: VariableDeclarationKind.Const,
    docs: [
      {
        description: `Read results from ${method} in server order. The stream requests pages on demand.\n`,
        tags: [
          {
            tagName: "see",
            text: "../../../../refs/effect/packages/effect/src/Stream.ts (paginate)",
          },
          {
            tagName: "see",
            text: `https://docs.clearstreet.com/openapi.yaml (${operation.operationId})`,
          },
        ],
      },
    ],
    declarations: [
      { name, initializer: print(typedArrow("request", request, stream)) },
    ],
  });
};

/**
 * The compileOperations function uses the catalog to recover serialization
 * and pagination rules absent from Effect's HttpApi output. Clear Street
 * declares the screener token through allOf. The TypeScript checker resolves
 * that inherited field on the generated JSON request type.
 *
 * @see ../../refs/effect/packages/tools/openapi-generator/src/HttpApiTransformer.ts (groupOperations)
 * @see ../../refs/effect/packages/effect/src/encoding/Yaml.ts (parse)
 * @see ../codegen/operationCatalogs.ts (buildOperationCatalog)
 * @see ../../node_modules/ts-morph/lib/ts-morph.d.ts (Type.getProperty)
 */
export const compileOperations = Effect.fn("ClearStreet.compileOperations")(
  function* (source: string, text: string) {
    const catalogs = yield* OperationCatalogs;

    const document = yield* Effect.fromResult(Yaml.parse(text)).pipe(
      Effect.flatMap(Schema.decodeUnknownEffect(OpenApiSpecification)),
    );

    const catalog = yield* catalogs.buildOperationCatalog(
      {
        provider: "clearstreet",
        service: document.info.version,
        name: "openapi.yaml",
        format: "OpenApi",
      },
      document,
    );

    const project = new Project({ useInMemoryFileSystem: true });
    const api = project.createSourceFile("api.ts", source);
    const streams = project.createSourceFile("streams.ts");

    api.addImportDeclaration({
      moduleSpecifier: "../query.js",
      namedImports: ["commaSeparated"],
    });

    streams.addImportDeclarations([
      { moduleSpecifier: "effect", namedImports: ["Effect", "Stream"] },
      { moduleSpecifier: "../client.js", namedImports: ["ClearStreetClient"] },
      { moduleSpecifier: "../pagination.js", namedImports: ["pageItems"] },
      { moduleSpecifier: "./api.js", namespaceImport: "Api", isTypeOnly: true },
    ]);

    yield* Effect.forEach(
      catalog.operations,
      Effect.fnUntraced(function* (operation) {
        const id = Utils.identifier(operation.operationId);
        const query = Arr.filter(
          operation.parameters,
          (p) => p.location === "query",
        );

        const commaArrays = Arr.filter(
          query,
          (p) =>
            (p.style ?? "form") === "form" &&
            p.explode === false &&
            Schema.is(Schema.JsonObject)(p.schema) &&
            p.schema.type === "array",
        );

        yield* Effect.forEach(commaArrays, (p) =>
          Effect.try(() => encodeArray(api, `${id}Query`, p.name, p.required)),
        );

        const json = operation.requestBody?.content["application/json"];

        const location = Arr.findFirst(
          query,
          (p) => p.name === "page_token",
        ).pipe(
          Option.map(() => "query" as const),
          Option.orElse(() =>
            Option.fromUndefinedOr(json).pipe(
              Option.flatMap(() =>
                Option.fromUndefinedOr(
                  api
                    .getTypeAliasOrThrow(`${id}RequestJson`)
                    .getType()
                    .getProperty("page_token"),
                ),
              ),
              Option.map(() => "payload" as const),
            ),
          ),
        );

        yield* Effect.forEach(
          Option.toArray(location),
          Effect.fnUntraced(function* (location) {
            const { tags } = yield* Schema.decodeUnknownEffect(
              Schema.Struct({
                tags: Schema.NonEmptyArray(Schema.String),
              }),
            )(
              document.paths[operation.path][Str.toLowerCase(operation.method)],
            );

            yield* Effect.try(() =>
              addStream(streams, operation, tags[0], location),
            );
          }),
        );
      }),
      { discard: true },
    );

    return { api: api.getFullText(), streams: streams.getFullText() };
  },
);
