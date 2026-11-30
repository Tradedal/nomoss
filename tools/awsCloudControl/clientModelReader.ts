import {
  Array as Arr,
  Context,
  Data,
  Effect,
  type JsonSchema,
  Match,
  MutableHashMap,
  Option,
  Record,
  Result,
  Schema,
  SchemaAST,
  SchemaRepresentation,
  Struct,
} from "effect";
import type { OpenApiSpecification } from "../codegen/catalogSchemas.js";
import { OperationCatalogs } from "../codegen/operationCatalogs.js";
import { SchemaCompilation } from "../codegen/schemaCompilation.js";
import {
  AwsOpenApiDocument,
  type AwsOpenApiInvocation,
  AwsOpenApiService,
} from "./model.js";
import { AwsOpenApi } from "./openApi.js";
import { AwsRestXmlModelReader } from "./restXmlModelReader.js";

class AwsClientModelReaderError extends Data.TaggedError(
  "AwsClientModelReaderError",
)<{
  readonly message: string;
}> {}

/**
 * The AwsClientModelReader service requires operation documents to agree
 * on addressing and signing rules. The generated methods share one AWS
 * service definition when they execute their calls.
 */
export class AwsClientModelReader extends Context.Service<AwsClientModelReader>()(
  "nomoss/tools/awsCloudControl/clientModelReader/AwsClientModelReader",
  {
    make: Effect.gen(function* () {
      const compilation = yield* SchemaCompilation;
      const openApi = yield* AwsOpenApi;
      const catalogs = yield* OperationCatalogs;
      const xml = yield* AwsRestXmlModelReader;

      /**
       * REST JSON structures accept null as an omitted optional member.
       * Effect keeps the member's decoded type and registers the codec's import
       * from its declaration callback.
       *
       * @see Smithy AWS REST JSON protocol tests (RestJsonDoesntDeserializeNullStructureValues)
       * @see Effect Schema guide (Schema representations, code generation)
       */
      const restJsonMember = <
        Member extends Pick<
          SchemaRepresentation.Element,
          "type" | "isOptional"
        >,
      >(
        member: Member,
      ) => {
        const value = restJsonRepresentation(member.type);
        const type = Match.value(member.isOptional).pipe(
          Match.when(
            true,
            (): SchemaRepresentation.Declaration => ({
              _tag: "Declaration",
              checks: [],
              typeParameters: [value],
              annotations: {
                toCode: ({
                  typeParameters: [child],
                }: SchemaRepresentation.Generation.DeclarationInput) => ({
                  runtime: `optionalRestJsonMember(${child.runtime})`,
                  Type: child.Type,
                  importDeclarations: [
                    'import { optionalRestJsonMember } from "@nomoss/aws/http-operation"',
                  ],
                }),
              },
            }),
          ),
          Match.orElse(() => value),
        );

        return Struct.assign(member, { type });
      };

      const restJsonRepresentation = (
        schema: SchemaRepresentation.Representation,
      ): SchemaRepresentation.Representation =>
        Match.value(schema).pipe(
          Match.tag("Objects", (object) =>
            Struct.assign(object, {
              propertySignatures: Arr.map(
                object.propertySignatures,
                restJsonMember,
              ),
              indexSignatures: Arr.map(object.indexSignatures, (index) =>
                Struct.assign(index, {
                  parameter: restJsonRepresentation(index.parameter),
                  type: restJsonRepresentation(index.type),
                }),
              ),
            }),
          ),
          Match.tag("Arrays", (array) =>
            Struct.assign(array, {
              elements: Arr.map(array.elements, restJsonMember),
              rest: Arr.map(array.rest, restJsonRepresentation),
            }),
          ),
          Match.tag("Suspend", (suspension) =>
            Struct.assign(suspension, {
              thunk: restJsonRepresentation(suspension.thunk),
            }),
          ),
          Match.tag("Declaration", (declaration) =>
            Struct.assign(declaration, {
              typeParameters: Arr.map(
                declaration.typeParameters,
                restJsonRepresentation,
              ),
            }),
          ),
          Match.tag("Union", (union) => {
            const types = Match.value(
              union.options === undefined &&
                union.types.length > 1 &&
                Arr.every(
                  union.types,
                  (member) =>
                    member._tag === "Literal" &&
                    typeof member.literal === "string" &&
                    member.annotations === undefined &&
                    Arr.isReadonlyArrayEmpty(member.checks),
                ),
            ).pipe(
              Match.when(true, () =>
                Arr.append(union.types, {
                  _tag: "String",
                  checks: [],
                } satisfies SchemaRepresentation.String),
              ),
              Match.orElse(() => Arr.map(union.types, restJsonRepresentation)),
            );

            return Struct.assign(union, { types });
          }),
          Match.orElse((schema) => schema),
        );

      const binaryPayloads = (
        operations: ReadonlyArray<AwsOpenApiInvocation>,
      ) =>
        Record.fromEntries(
          Arr.flatMap(operations, ({ input, output, restXml }) =>
            Arr.getSomes(
              Arr.map(
                [
                  [input, restXml?.request, false],
                  [output, restXml?.response, true],
                ] as const,
                ([name, bindings, download]) =>
                  Option.fromNullOr(name).pipe(
                    Option.flatMap((name) =>
                      Arr.findFirst(
                        Record.toEntries(bindings ?? {}),
                        ([, field]) =>
                          field.location === "PAYLOAD" && field.type === "blob",
                      ).pipe(
                        Option.map(([key, field]) => {
                          const encoding = Match.value({
                            download,
                            streaming: field.streaming,
                          }).pipe(
                            Match.when(
                              { download: true, streaming: true },
                              () => "AwsDownloadBody" as const,
                            ),
                            Match.when(
                              { streaming: true },
                              () => "AwsUploadBody" as const,
                            ),
                            Match.orElse(() => undefined),
                          );

                          return [
                            name,
                            {
                              key,
                              encoding,
                              required: field.required === true,
                            },
                          ] as const;
                        }),
                      ),
                    ),
                  ),
              ),
            ),
          ),
        );

      /**
       * The binarySchema helper gives a caller a stream for a download.
       * For an upload, a modeled streaming blob accepts a byte array or a
       * stream. An ordinary blob accepts bytes.
       *
       * @see Smithy IDL, Streaming (streaming trait)
       * @see Effect Schema guide (Schema representations, code generation)
       */
      const binarySchema = (
        schema: SchemaRepresentation.Representation,
        {
          key,
          required,
          encoding,
        }: {
          readonly key: string;
          readonly required?: boolean;
          readonly encoding?: "AwsDownloadBody" | "AwsUploadBody" | undefined;
        },
      ): SchemaRepresentation.Representation => {
        const bytes = SchemaRepresentation.toRepresentation(
          Schema.Uint8Array.ast,
        ).representation;

        const type = Match.value(encoding).pipe(
          Match.when(
            Match.string,
            (name): SchemaRepresentation.Declaration => ({
              _tag: "Declaration",
              checks: [],
              typeParameters: [],
              annotations: {
                toCode: () => ({
                  runtime: name,
                  Type: `typeof ${name}.Type`,
                  importDeclarations: [
                    `import { ${name} } from "@nomoss/aws/http-operation"`,
                  ],
                }),
              },
            }),
          ),
          Match.orElse(() => bytes),
        );

        return Match.value(schema).pipe(
          Match.tag("Objects", (object) =>
            Struct.assign(object, {
              propertySignatures: Arr.map(object.propertySignatures, (field) =>
                Match.value(field.name === key).pipe(
                  Match.when(true, () =>
                    Struct.assign(field, {
                      type,
                      isOptional: !Option.getOrElse(
                        Option.fromUndefinedOr(required),
                        () => !field.isOptional,
                      ),
                    }),
                  ),
                  Match.orElse(() => field),
                ),
              ),
            }),
          ),
          Match.orElse((schema) => schema),
        );
      };

      const readSchemas = Effect.fn("AwsClientModelReader.readSchemas")(
        function* (
          protocol: AwsOpenApiDocument["x-aws-service"]["protocol"],
          definitions: JsonSchema.Definitions,
          operations: ReadonlyArray<AwsOpenApiInvocation>,
          memberTraits: ReturnType<typeof xml.memberTraitsReader>,
        ) {
          const names = Arr.dedupe(
            Arr.flatMap(operations, (operation) => [
              operation.input,
              ...Option.toArray(Option.fromNullOr(operation.output)),
              ...Arr.map(operation.errors, (error) => error.name),
            ]),
          );

          const schemas = yield* Effect.forEach(names, (name) =>
            Effect.fromOption(
              Record.get(definitions, name),
              () =>
                new AwsClientModelReaderError({
                  message: `Missing OpenAPI component ${name}`,
                }),
            ),
          );

          const roots = yield* Effect.fromOption(
            Option.liftPredicate(schemas, Arr.isArrayNonEmpty),
          );

          const normalized = yield* compilation.normalizeSchemas(
            "3.1.0",
            roots,
            definitions,
          );

          // Smithy describes structure members with properties and maps with
          // additionalProperties. Effect omits undeclared structure keys
          // while decoding new AWS responses and keeps the modeled map entries.
          // See Smithy JsonSchemaShapeVisitor (structureShape and mapShape)
          // and Effect SchemaRepresentation (FromJsonSchemaOptions.closeObjects).
          const imported = yield* compilation.importSchemas(normalized, {
            closeObjects: true,
            patterns: "apply",
            onEnter: ({ description: _description, ...schema }) =>
              Match.value(schema.default).pipe(
                Match.when(null, () => Record.remove(schema, "default")),
                Match.orElse(() => schema),
              ),
          });

          // Effect's code generator places named fields on StructWithRest.schema
          // when the object also has an index signature. The request codecs
          // select those named fields, including each member's checks.
          // See Effect schemaCodegen (Objects).
          const importedRoots = Record.fromEntries(
            Arr.map(Arr.zip(names, imported), ([name, { ast }]) => [name, ast]),
          );
          const structsWithRest = Record.map(
            importedRoots,
            (ast) => SchemaAST.isObjects(ast) && ast.indexSignatures.length > 0,
          );

          const document = yield* Effect.try(() => {
            const representations = SchemaRepresentation.toRepresentations(
              Arr.map(imported, ({ ast }) => ast),
            );

            const payloads = binaryPayloads(operations);

            const prepare = (
              schema: SchemaRepresentation.Representation,
              name: string,
            ) =>
              Match.value(protocol === "restJson1").pipe(
                Match.when(true, () => restJsonRepresentation(schema)),
                Match.when(false, () =>
                  Record.get(payloads, name).pipe(
                    Option.orElse(() =>
                      Arr.findFirst(
                        Record.toEntries(memberTraits(name) ?? {}),
                        ([, field]) => field.eventPayload?.type === "blob",
                      ).pipe(Option.map(([key]) => ({ key }))),
                    ),
                    Option.map((payload) => binarySchema(schema, payload)),
                    Option.getOrElse(() => schema),
                  ),
                ),
                Match.exhaustive,
              );

            return {
              roots: Record.map(
                Record.fromEntries(
                  Arr.zip(names, representations.representations),
                ),
                prepare,
              ),
              references: Record.map(representations.references, prepare),
            };
          });

          return { document, structsWithRest, importedRoots };
        },
      );

      /**
       * The readClientModel service method prepares the codecs for the
       * selected operations. Conflicting component definitions fail because
       * the same name must resolve to one schema across the client.
       */
      const readClientModel = Effect.fn("AwsClientModelReader.readClientModel")(
        function* (documents: ReadonlyArray<OpenApiSpecification>) {
          const providerDocuments = yield* Effect.forEach(
            documents,
            (document) =>
              Schema.decodeUnknownEffect(AwsOpenApiDocument)(document),
          );

          const first = yield* Effect.fromOption(Arr.head(providerDocuments));
          const serviceDefinition = first["x-aws-service"];

          const equivalentService = Schema.toEquivalence(AwsOpenApiService);

          yield* Effect.forEach(providerDocuments, (document) => {
            const selectedService = document["x-aws-service"];

            return Effect.succeed(selectedService).pipe(
              Effect.filterOrFail(
                (selected) => equivalentService(serviceDefinition, selected),
                () =>
                  new AwsClientModelReaderError({
                    message: `Operation documents must describe the same AWS service and execution rules: ${selectedService.service}`,
                  }),
              ),
            );
          });

          const { definitions, queryShapes } =
            yield* openApi.collectSchemaDefinitions(providerDocuments);

          const discovered = yield* Effect.forEach(
            documents,
            (document, index) => {
              const name = `${serviceDefinition.service} operation document ${index + 1}`;

              return catalogs
                .buildOperationCatalog(
                  {
                    provider: "AWS",
                    service: serviceDefinition.service,
                    name,
                    format: "Smithy",
                  },
                  document,
                )
                .pipe(
                  Effect.filterOrFail(
                    ({ operations }) => Arr.isReadonlyArrayNonEmpty(operations),
                    () =>
                      new AwsClientModelReaderError({
                        message: `${name} contains no operations`,
                      }),
                  ),
                );
            },
          );

          const operations = yield* openApi.bindClientOperations(discovered);

          const memberTraits = xml.memberTraitsReader(definitions);
          const { importedRoots, ...schemas } = yield* readSchemas(
            serviceDefinition.protocol,
            definitions,
            operations,
            memberTraits,
          );
          const readDocument = xml.documentReader(memberTraits, importedRoots);

          const errors = MutableHashMap.empty<
            string,
            AwsOpenApiInvocation["errors"][number]
          >();

          const query = yield* Match.value(serviceDefinition).pipe(
            Match.when({ protocol: "awsQuery" }, () =>
              Effect.gen(function* () {
                yield* Effect.forEach(operations, ({ input, output }) =>
                  Effect.forEach(
                    [input, ...Option.toArray(Option.fromNullOr(output))],
                    (name) =>
                      Effect.fromOption(
                        Record.get(queryShapes, name),
                        () =>
                          new AwsClientModelReaderError({
                            message: `Missing AWS Query binding for ${name}`,
                          }),
                      ),
                  ),
                );

                return Option.some(queryShapes);
              }),
            ),
            Match.orElse(() => Effect.succeed(Option.none())),
          );

          const prepared = yield* Effect.forEach(operations, (operation) =>
            Effect.try(() =>
              Result.transposeMapOption(
                Option.fromUndefinedOr(operation.restXml),
                (bindings) =>
                  xml.readOperation(operation, bindings, readDocument),
              ),
            ).pipe(
              Effect.flatMap(Effect.fromResult),
              Effect.map((restXml) => {
                Arr.forEach(operation.errors, (error) =>
                  MutableHashMap.modifyAt(
                    errors,
                    error.name,
                    Option.orElse(() => Option.some(error)),
                  ),
                );

                return Struct.assign(operation, {
                  xml: Option.getOrUndefined(restXml),
                });
              }),
            ),
          );

          return {
            service: serviceDefinition,
            operations: prepared,
            schemas,
            query,
            errors: Arr.fromIterable(MutableHashMap.values(errors)),
          };
        },
      );

      return { readClientModel };
    }),
  },
) {}

export type AwsClientModel = Effect.Success<
  ReturnType<AwsClientModelReader["Service"]["readClientModel"]>
>;
