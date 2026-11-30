import type { AwsXmlMembers } from "@nomoss/aws/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  HashSet,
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
import { jsonExpression } from "../codegen/typeScriptJson.js";
import { print } from "../codegen/typeScriptNodes.js";
import {
  AwsOpenApiDocument,
  type AwsOpenApiInvocation,
  AwsOpenApiService,
  OpenApiComponentName,
} from "./model.js";
import { AwsOpenApi } from "./openApi.js";
import { AwsRestXmlModelReader } from "./restXmlModelReader.js";

class AwsClientModelReaderError extends Data.TaggedError(
  "AwsClientModelReaderError",
)<{
  readonly message: string;
}> {}

/**
 * The SmithyStringEnum schema recognizes the string enums that Smithy's
 * OpenAPI converter writes with its ENUM strategy. A REST JSON client
 * needs to accept strings AWS adds after generation, while leaving any
 * other constraints on the string in effect.
 *
 * @see ../../refs/smithy/docs/source-2.0/spec/simple-types.rst (enum is a specialization of string)
 * @see ../../refs/effect/packages/effect/src/SchemaRepresentation.ts (FromJsonSchemaOptions.onEnter)
 */
const SmithyStringEnum = Schema.Struct({
  type: Schema.Literal("string"),
  enum: Schema.NonEmptyArray(Schema.String),
  minLength: Schema.optionalKey(Schema.Natural),
  maxLength: Schema.optionalKey(Schema.Natural),
  pattern: Schema.optionalKey(Schema.String),
  default: Schema.optionalKey(Schema.String),
  format: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  deprecated: Schema.optionalKey(Schema.Boolean),
  contentEncoding: Schema.optionalKey(Schema.String),
  contentMediaType: Schema.optionalKey(Schema.String),
});

const decodeSmithyStringEnum = Schema.decodeUnknownOption(SmithyStringEnum, {
  onExcessProperty: "error",
});

const streamingBody = { upload: "AwsUploadBody", download: "AwsDownloadBody" };
type XmlMembers = typeof AwsXmlMembers.Type;

/**
 * The AwsClientModelReader service accepts a modeled shape name from multiple
 * operation documents when those documents give it the same definition.
 * CloudTrail's AddTags and DeleteTrail can share CloudTrailARNInvalidException
 * while each method retains the other rejections AWS models for that call.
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
       * The restJsonMember helper makes a REST JSON decoder omit an optional
       * field when AWS sends null. A field with a value still uses the modeled
       * member codec.
       *
       * @see ../../refs/smithy/smithy-aws-protocol-tests/model/restJson1/json-structs.smithy (RestJsonDoesntDeserializeNullStructureValues)
       * @see ../../node_modules/effect/src/Codegen.ts (Module.addSchemas and custom declaration callbacks)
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
                    'import { optionalRestJsonMember } from "@nomoss/aws/json-codecs"',
                  ],
                }),
              },
            }),
          ),
          Match.orElse(() => value),
        );

        return Struct.assign(member, { type });
      };

      /**
       * The restJsonRepresentation helper applies the optional member codec
       * inside nested REST JSON objects and collections. A named reference
       * gets that codec from its own definition, including in recursive models.
       *
       * @see ../../refs/effect/packages/effect/src/SchemaRepresentation.ts (toRepresentations)
       */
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
          Match.tag("Union", (union) =>
            Struct.assign(union, {
              types: Arr.map(union.types, restJsonRepresentation),
            }),
          ),
          Match.orElse((schema) => schema),
        );

      /**
       * The binarySchema helper gives callers a byte array for a raw blob.
       * A streaming upload accepts a byte array or a stream. A streaming
       * download returns a stream so callers can consume it as bytes arrive.
       *
       * @see ../../refs/smithy/docs/source-2.0/spec/streaming.rst (streaming and eventPayload traits)
       * @see ../../refs/effect/packages/effect/src/SchemaRepresentation.ts (toRepresentation)
       * @see ../../node_modules/effect/src/Codegen.ts (Module.addSchemas and custom declaration callbacks)
       */
      const binarySchema = (
        schema: SchemaRepresentation.Representation,
        {
          key,
          required,
          streaming,
        }: {
          readonly key: string;
          readonly required?: boolean;
          readonly streaming?: "upload" | "download" | undefined;
        },
      ): SchemaRepresentation.Representation => {
        const bytes = SchemaRepresentation.toRepresentation(
          Schema.Uint8Array.ast,
        ).representation;

        const type = Option.fromUndefinedOr(streaming).pipe(
          Option.map((direction): SchemaRepresentation.Declaration => {
            const name = streamingBody[direction];

            return {
              _tag: "Declaration",
              checks: [],
              typeParameters: [],
              annotations: {
                toCode: () => ({
                  runtime: name,
                  Type: `typeof ${name}.Type`,
                  importDeclarations: [
                    `import { ${name} } from "@nomoss/aws/model"`,
                  ],
                }),
              },
            };
          }),
          Option.getOrElse(() => bytes),
        );

        // A REST XML HTTP binding says whether its member is required. For
        // an event payload, the modeled structure supplies that requirement.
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

      // Effect's declaration callback receives the existing compiled schema.
      // Only the member traits absent from that schema enter the XML codec.
      // See node_modules/effect/src/SchemaRepresentation.ts (Generation.Declaration)
      // and refs/smithy/docs/source-2.0/spec/protocol-traits.rst (XML bindings).
      const xmlCodec = (
        schema: SchemaRepresentation.Representation,
        codec: string,
        parameters: ReadonlyArray<Schema.Json>,
      ): SchemaRepresentation.Declaration => ({
        _tag: "Declaration",
        checks: [],
        typeParameters: [schema],
        annotations: {
          toCode: ({
            typeParameters: [child],
          }: SchemaRepresentation.Generation.DeclarationInput) => ({
            runtime: `${codec}(${Arr.prepend(
              Arr.map(parameters, (parameter) =>
                print(jsonExpression(parameter)),
              ),
              child.runtime,
            ).join(", ")})`,
            Type: child.Type,
            importDeclarations: [
              `import { ${codec} } from "@nomoss/aws/rest-xml-codecs"`,
            ],
          }),
        },
      });

      const xmlStructure = (
        schema: SchemaRepresentation.Representation,
        members: XmlMembers,
        project: boolean,
      ): SchemaRepresentation.Representation =>
        Match.value(schema).pipe(
          Match.when(
            { _tag: "Objects", indexSignatures: Arr.isReadonlyArrayEmpty },
            (object) => {
              const names = Record.filter(
                Record.map(members, ({ name, attribute }, field) => {
                  const element = name ?? field;

                  return Match.value(attribute).pipe(
                    Match.when(true, () => `@_${element}`),
                    Match.orElse(() => element),
                  );
                }),
                (wire, field) => wire !== field,
              );
              const propertySignatures = Arr.map(
                object.propertySignatures,
                (field) => {
                  const member = members[String(field.name)];

                  const type = Match.value(member).pipe(
                    Match.when({ item: Match.string }, ({ item, flattened }) =>
                      xmlCodec(
                        field.type,
                        "awsXmlList",
                        Option.toArray(
                          Option.liftPredicate(item, () => flattened !== true),
                        ),
                      ),
                    ),
                    Match.when({ map: Match.defined }, ({ map, flattened }) =>
                      xmlCodec(field.type, "awsXmlMap", [
                        map.key,
                        map.value,
                        flattened === true,
                      ]),
                    ),
                    Match.orElse(() => field.type),
                  );

                  const namespaced = Option.fromUndefinedOr(
                    member?.namespace,
                  ).pipe(
                    Option.map(({ uri, prefix }) =>
                      xmlCodec(type, "awsXmlNamespace", [
                        Struct.assign(
                          { uri },
                          Option.match(Option.fromUndefinedOr(prefix), {
                            onNone: () => ({}),
                            onSome: (prefix) => ({ prefix }),
                          }),
                        ),
                      ]),
                    ),
                    Option.getOrElse(() => type),
                  );

                  return Struct.assign(field, { type: namespaced });
                },
              );

              const struct = Struct.assign(object, { propertySignatures });
              const renamed = !Record.isEmptyRecord(names);
              const acceptsEmptyElement = Arr.every(
                propertySignatures,
                ({ isOptional }) => isOptional,
              );

              return Match.value(
                project || renamed || acceptsEmptyElement,
              ).pipe(
                Match.when(true, () =>
                  xmlCodec(
                    struct,
                    "awsXmlStruct",
                    Option.toArray(Option.liftPredicate(names, () => renamed)),
                  ),
                ),
                Match.orElse(() => struct),
              );
            },
          ),
          Match.orElse(() => schema),
        );

      /**
       * The readSchemas method lets the emitter resolve an operation's input,
       * output, and rejections by their OpenAPI component names. The REST XML
       * reader also gets the imported schema for each root so it can match
       * its members to the XML traits in the Smithy model.
       */
      const readSchemas = Effect.fn("AwsClientModelReader.readSchemas")(
        function* (
          protocol: AwsOpenApiDocument["x-aws-service"]["protocol"],
          definitions: JsonSchema.Definitions,
          operations: ReadonlyArray<AwsOpenApiInvocation>,
          memberTraits: ReturnType<typeof xml.memberTraitsReader>,
        ) {
          const events = Arr.flatMap(operations, ({ restXml }) =>
            Record.values(restXml?.outputEvents ?? {}),
          );
          const eventNames = HashSet.fromIterable(events);
          const xmlProjections = HashSet.fromIterable(
            Arr.flatMap(
              operations,
              ({
                restXml,
                input,
                output,
                requestMediaType,
                successMediaTypes,
              }) =>
                Arr.getSomes([
                  Option.liftPredicate(
                    input,
                    () =>
                      requestMediaType === "application/xml" &&
                      Record.some(
                        restXml?.request ?? {},
                        ({ location }) => location === "DOCUMENT",
                      ),
                  ),
                  Option.fromNullOr(output).pipe(
                    Option.filter(
                      () =>
                        Arr.contains(successMediaTypes, "application/xml") &&
                        Record.some(
                          restXml?.response ?? {},
                          ({ location }) => location === "HEADER",
                        ),
                    ),
                  ),
                ]),
            ),
          );
          const componentReference = Schema.encodeSync(OpenApiComponentName);
          const names = Arr.dedupe(
            Arr.appendAll(
              Arr.flatMap(operations, ({ input, output, errors }) =>
                Arr.flatten([
                  [input],
                  Option.toArray(Option.fromNullOr(output)),
                  Arr.map(errors, (error) => error.name),
                ]),
              ),
              events,
            ),
          );

          // Effect Codegen.Module.addSchemas shares the event component with
          // the output union when the root uses a same-named reference. Both
          // callers then use the same payload validator.
          const schemas = yield* Effect.forEach(names, (name) =>
            Effect.fromOption(
              Record.get(definitions, name),
              () =>
                new AwsClientModelReaderError({
                  message: `Missing OpenAPI component ${name}`,
                }),
            ).pipe(
              Effect.map((schema) =>
                Match.value(HashSet.has(eventNames, name)).pipe(
                  Match.when(true, () => componentReference(name)),
                  Match.orElse(() => schema),
                ),
              ),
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

          const importNode = Match.value(protocol).pipe(
            Match.when(
              "restJson1",
              () => (node: JsonSchema.JsonSchema) =>
                decodeSmithyStringEnum(node).pipe(
                  Option.map(Struct.omit(["enum"])),
                  Option.getOrElse(() => node),
                ),
            ),
            Match.orElse(() => (node: JsonSchema.JsonSchema) => node),
          );

          // The OpenAPI importer can ignore fields that AWS adds to a
          // structure while still decoding entries in a modeled map. Smithy
          // describes map values with additionalProperties, which Effect keeps.
          // See Smithy JsonSchemaShapeVisitor (structureShape and mapShape) and
          // ../../refs/effect/packages/effect/src/SchemaRepresentation.ts (closeObjects).
          const imported = yield* compilation.importSchemas(normalized, {
            closeObjects: true,
            patterns: "apply",
            onEnter: (input) => {
              const model = Match.value(input.default).pipe(
                Match.when(null, () =>
                  Struct.omit(input, ["description", "default"]),
                ),
                Match.orElse(() => Struct.omit(input, ["description"])),
              );

              return importNode(model);
            },
          });

          // Request codecs select fields for headers, labels, and query
          // parameters. On a StructWithRest, Effect exposes those fields on
          // the inner struct, where their modeled checks are available.
          // See ../../refs/effect/packages/effect/src/Schema.ts (StructWithRest).
          const importedRoots = Record.fromEntries(
            Arr.map(Arr.zip(names, imported), ([name, { ast }]) => [name, ast]),
          );
          const structsWithRest = Record.map(
            importedRoots,
            (ast) =>
              SchemaAST.isObjects(ast) &&
              Arr.isReadonlyArrayNonEmpty(ast.indexSignatures),
          );

          // Effect's toRepresentations gives the emitter one reference table
          // across all operations. A recursive component can refer to a
          // declaration in that table without expanding its own shape.
          // See ../../refs/effect/packages/effect/src/SchemaRepresentation.ts
          // (toRepresentations).
          const document = yield* Effect.try(() => {
            const representations = SchemaRepresentation.toRepresentations(
              Arr.map(imported, ({ ast }) => ast),
            );

            /**
             * The prepare helper adds optional member handling to REST JSON
             * schemas and uses byte codecs for raw blobs in other protocols.
             * In S3 SelectObjectContent, a Records event carries bytes even
             * though OpenAPI describes that payload as text.
             *
             * @see ../../refs/smithy/docs/source-2.0/spec/streaming.rst (eventPayload trait)
             */
            const prepare = (
              schema: SchemaRepresentation.Representation,
              name: string,
            ) => {
              const traits = memberTraits(name) ?? {};

              return Match.value(protocol).pipe(
                Match.when("restJson1", () => restJsonRepresentation(schema)),
                Match.when("restXml", () =>
                  Arr.findFirst(
                    Record.toEntries(traits),
                    ([key, { httpBlob, eventPayload }]) =>
                      Option.fromUndefinedOr(httpBlob).pipe(
                        Option.map((blob) => Struct.assign(blob, { key })),
                        Option.orElse(() =>
                          Match.value(eventPayload).pipe(
                            Match.when({ type: "blob" }, () =>
                              Option.some({ key }),
                            ),
                            Match.orElse(() => Option.none()),
                          ),
                        ),
                      ),
                  ).pipe(
                    Option.map((payload) => binarySchema(schema, payload)),
                    Option.getOrElse(() => schema),
                    (shape) =>
                      Match.value(shape).pipe(
                        Match.tag("Union", (union) =>
                          Struct.assign(union, {
                            types: Arr.map(union.types, (variant) =>
                              xmlStructure(variant, traits, false),
                            ),
                          }),
                        ),
                        Match.orElse(() =>
                          xmlStructure(
                            shape,
                            traits,
                            HashSet.has(xmlProjections, name),
                          ),
                        ),
                      ),
                  ),
                ),
                Match.orElse(() => schema),
              );
            };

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

          return { schemas: { document, structsWithRest }, importedRoots };
        },
      );

      /**
       * Pass one or more OpenAPI documents for a Smithy service to the
       * readClientModel service method. The emitter uses the result to bind each
       * generated method to its request, response, and modeled error schemas.
       * Generation fails if a document contains no operations or the documents
       * disagree about the service configuration or a shared component.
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

          // Every generated operation selects its route from the same service
          // configuration. Documents with the same service name can still
          // disagree about the route or signing settings for a call.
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

          // The AWS document schema omits HTTP paths. The catalog reads the
          // original OpenAPI document so each generated call keeps its
          // modeled HTTP method and path.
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
          const { schemas, importedRoots } = yield* readSchemas(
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

          // The AWS Query codecs need the modeled wire names for form fields
          // and XML reply members. A missing input or output shape would
          // leave the corresponding codec without those names.
          // See ../../refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst
          // (Query key resolution and Response serialization).
          const query = yield* Match.value(serviceDefinition).pipe(
            Match.when({ protocol: "awsQuery" }, () =>
              Effect.gen(function* () {
                yield* Effect.forEach(operations, ({ input, output }) =>
                  Effect.forEach(
                    Arr.prepend(
                      Option.toArray(Option.fromNullOr(output)),
                      input,
                    ),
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

          // The REST XML reader matches HTTP bindings to modeled fields. A
          // GetBucketPolicy response, for example, carries the policy as raw
          // text and needs a different decoder from a structured XML reply.
          // See ../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpPayload trait).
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
