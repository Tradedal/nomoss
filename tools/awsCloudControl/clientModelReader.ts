import type { AwsXmlMembers } from "@nomoss/aws-sdk-core/model";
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
import {
  AwsOpenApiDocument,
  type AwsOpenApiInvocation,
  AwsOpenApiService,
  OpenApiComponentName,
} from "./model.js";
import { AwsOpenApi } from "./openApi.js";
import { AwsRestXmlModelReader } from "./restXmlModelReader.js";
import {
  type awsSchemaConstructors,
  awsSchemaDeclaration,
} from "./schemaDeclarations.js";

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

const projectJsonSchema = (
  schema: SchemaRepresentation.Representation,
  projectMember: (
    member: SchemaRepresentation.PropertySignature,
  ) => SchemaRepresentation.PropertySignature,
) =>
  Match.value(schema).pipe(
    Match.tag("Objects", (object) =>
      Struct.assign(object, {
        propertySignatures: Arr.map(object.propertySignatures, projectMember),
      }),
    ),
    Match.orElse((schema) => schema),
  );

const streamingBody = {
  upload: "AwsUploadBody",
  download: "AwsDownloadBody",
} as const;
const binaryBytes = SchemaRepresentation.toRepresentation(
  Schema.Uint8Array.ast,
).representation;
const cborDate = SchemaRepresentation.toRepresentation(
  Schema.Date.ast,
).representation;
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
       * The HTTP binding supplies both the blob's direction and whether the
       * member is required. A raw event payload uses the structure's
       * optionality and its bytes come from the event message.
       *
       * @see ../../refs/smithy/docs/source-2.0/spec/streaming.rst (streaming and eventPayload traits)
       * @see ../../refs/effect/packages/effect/src/SchemaRepresentation.ts (toRepresentation)
       * @see ../../refs/effect/packages/effect/src/SchemaRepresentation.ts (Declaration and RepresentationAnnotation)
       */
      const projectXmlPayload = (
        field: SchemaRepresentation.PropertySignature,
        member: XmlMembers[string] | undefined,
      ): SchemaRepresentation.PropertySignature =>
        Match.value(member).pipe(
          Match.when({ httpBlob: Match.defined }, ({ httpBlob }) => {
            const type = Option.fromUndefinedOr(httpBlob.streaming).pipe(
              Option.map((direction) =>
                awsSchemaDeclaration(streamingBody[direction], Option.none()),
              ),
              Option.getOrElse(() => binaryBytes),
            );

            return Struct.assign(field, {
              type,
              isOptional: !httpBlob.required,
            });
          }),
          Match.when({ eventPayload: { type: "blob" } }, () =>
            Struct.assign(field, { type: binaryBytes }),
          ),
          Match.orElse(() => field),
        );

      /**
       * REST JSON treats a null optional member as absent. Inline union
       * variants require their single member. A member bound as a raw HTTP
       * blob uses bytes and retains the optionality from its modeled field.
       *
       * @see ../../refs/smithy/smithy-aws-protocol-tests/model/restJson1/json-structs.smithy (RestJsonDoesntDeserializeNullStructureValues)
       * @see ../../refs/smithy/smithy-jsonschema/src/main/java/software/amazon/smithy/jsonschema/DefaultRefStrategy.java (isInlined)
       * @see ../../refs/smithy/smithy-jsonschema/src/main/java/software/amazon/smithy/jsonschema/JsonSchemaShapeVisitor.java (unionShape)
       * @see ../../refs/smithy/docs/source-2.0/aws/protocols/aws-restjson1-protocol.rst (Content-Type)
       * @see ../../refs/effect/packages/effect/src/SchemaRepresentation.ts (toRepresentations)
       */
      const projectRestJsonMember = (
        member: SchemaRepresentation.PropertySignature,
        blob: Option.Option<{
          readonly member: string;
          readonly streaming: boolean;
          readonly eventStream?: true;
        }>,
      ) =>
        Match.value({
          rawBlob: Option.filter(blob, (blob) => blob.member === member.name),
          optional: member.isOptional,
        }).pipe(
          Match.when({ rawBlob: Option.isSome }, ({ rawBlob }) => {
            const type = Match.value(rawBlob.value).pipe(
              Match.when({ eventStream: true }, () =>
                awsSchemaDeclaration(
                  "awsEventStreamInput",
                  Option.some(member.type),
                ),
              ),
              Match.when({ streaming: true }, () =>
                awsSchemaDeclaration(streamingBody.upload, Option.none()),
              ),
              Match.orElse(() => binaryBytes),
            );

            return Struct.assign(member, { type });
          }),
          Match.when({ optional: true }, () =>
            Struct.assign(member, {
              type: awsSchemaDeclaration(
                "optionalRestJsonMember",
                Option.some(member.type),
              ),
            }),
          ),
          Match.orElse(() => member),
        );

      /**
       * The xmlCodec helper can expose only the codec when the caller reads
       * the entire EC2 document. Effect retains its encoded and decoded
       * types without publishing the struct methods in the declaration.
       *
       * @see ../../refs/effect/packages/effect/src/Schema.ts (revealCodec)
       * @see ../../refs/smithy/docs/source-2.0/spec/protocol-traits.rst (XML bindings)
       */
      const xmlCodec = (
        schema: SchemaRepresentation.Representation,
        codec: keyof typeof awsSchemaConstructors,
        parameters: ReadonlyArray<Schema.Json>,
        revealCodec = false,
      ) =>
        awsSchemaDeclaration(codec, Option.some(schema), {
          parameters,
          revealCodec,
        });

      const projectStructure = (
        schema: SchemaRepresentation.Representation,
        members: XmlMembers,
        project: boolean,
        protocol: "restXml" | "awsQuery" | "ec2Query",
        form: boolean,
        emptyXmlAsAbsent: readonly string[] = [],
      ): SchemaRepresentation.Representation =>
        Match.value({ schema, form }).pipe(
          Match.when(
            { form: true, schema: { _tag: "Objects" } },
            ({ schema }) => {
              // Smithy's memberMetadata hook resolves EC2 form key overrides.
              // Effect's encodeKeys applies them to the existing struct.
              // Arrays stay intact for the form serializer.
              // See refs/smithy/docs/source-2.0/aws/protocols/aws-ec2-query-protocol.rst (Query key resolution)
              // and refs/effect/packages/effect/src/Schema.ts (encodeKeys).
              const names = Record.filterMap(members, ({ ec2QueryName }) =>
                Result.fromNullishOr(ec2QueryName, () => undefined),
              );

              return Match.value(Record.isEmptyRecord(names)).pipe(
                Match.when(true, () => schema),
                Match.orElse(() =>
                  awsSchemaDeclaration(
                    "encodeKeys",
                    Option.some(schema),
                    names,
                  ),
                ),
              );
            },
          ),
          Match.when(
            { form: false, schema: { _tag: "Objects" } },
            ({ schema: object }) => {
              const fields = object.propertySignatures;
              const indices = object.indexSignatures;

              // Effect imports a closed empty object with a Never index. Keep
              // that type while decoding the empty element as an object.
              // See ../../refs/effect/packages/effect/src/SchemaRepresentation.ts (fromJsonSchemaMultiDocument).
              return Match.value({
                indexed: Arr.isReadonlyArrayNonEmpty(indices),
                emptyStructure:
                  protocol === "restXml" &&
                  Arr.isReadonlyArrayEmpty(fields) &&
                  Arr.every(indices, ({ type }) => type._tag === "Never"),
              }).pipe(
                Match.when({ indexed: true, emptyStructure: true }, () =>
                  xmlCodec(object, "awsXmlEmptyStructure", []),
                ),
                Match.when({ indexed: true }, () =>
                  Match.value(protocol).pipe(
                    Match.when(Match.is("restXml", "awsQuery"), () =>
                      projectJsonSchema(object, (field) =>
                        projectXmlPayload(field, members[String(field.name)]),
                      ),
                    ),
                    Match.orElse(() => object),
                  ),
                ),
                Match.orElse(() => {
                  const query = protocol === "awsQuery";
                  const names = Record.filterMap(
                    members,
                    ({ name, attribute }, field) => {
                      const element = name ?? field;
                      const wire = Match.value(attribute).pipe(
                        Match.when(true, () => `@_${element}`),
                        Match.orElse(() => element),
                      );

                      return Result.liftPredicate(
                        wire,
                        (wire) => wire !== field,
                        () => undefined,
                      );
                    },
                  );
                  const propertySignatures = Arr.map(fields, (field) => {
                    const member = members[String(field.name)];
                    const projected = projectXmlPayload(field, member);

                    const fieldType = projected.type;

                    const type = Match.value(member).pipe(
                      Match.when(
                        { item: Match.string },
                        ({ item, flattened }) =>
                          xmlCodec(
                            fieldType,
                            "awsXmlList",
                            Match.value(query).pipe(
                              Match.when(true, () => [
                                Option.getOrNull(
                                  Option.liftPredicate(
                                    item,
                                    () => flattened !== true,
                                  ),
                                ),
                                true,
                              ]),
                              Match.orElse(() =>
                                Option.toArray(
                                  Option.liftPredicate(
                                    item,
                                    () => flattened !== true,
                                  ),
                                ),
                              ),
                            ),
                          ),
                      ),
                      Match.when({ map: Match.defined }, ({ map, flattened }) =>
                        xmlCodec(fieldType, "awsXmlMap", [
                          map.key,
                          map.value,
                          flattened === true,
                          ...Option.toArray(
                            Option.liftPredicate(true, () => query),
                          ),
                        ]),
                      ),
                      Match.when(
                        () =>
                          protocol === "restXml" &&
                          field.isOptional &&
                          fieldType._tag === "Reference" &&
                          emptyXmlAsAbsent.includes(String(field.name)),
                        () =>
                          xmlCodec(fieldType, "awsXmlOptionalStructure", []),
                      ),
                      Match.orElse(() => fieldType),
                    );

                    const namespaced = Option.fromUndefinedOr(
                      member?.namespace,
                    ).pipe(
                      Option.filter(() => !query),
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

                    return Struct.assign(projected, { type: namespaced });
                  });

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
                        Option.toArray(
                          Option.liftPredicate(names, () => renamed),
                        ),
                        protocol === "ec2Query",
                      ),
                    ),
                    Match.orElse(() => struct),
                  );
                }),
              );
            },
          ),
          Match.orElse(({ schema }) => schema),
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
          emptyXmlAsAbsent: Readonly<Record<string, readonly string[]>>,
        ) {
          const restJsonBlobs = Record.fromEntries(
            Arr.flatMap(operations, ({ input, output, rest, eventStream }) =>
              Arr.getSomes([
                Option.fromUndefinedOr(rest?.requestBlob).pipe(
                  Option.map((binding) => [input, binding] as const),
                ),
                Option.all({
                  name: Option.fromNullOr(output),
                  blob: Option.liftPredicate(
                    rest?.response?.payload,
                    (blob): blob is NonNullable<typeof blob> =>
                      blob !== undefined &&
                      blob.text === undefined &&
                      blob.document === undefined &&
                      eventStream === undefined,
                  ),
                }).pipe(
                  Option.map(
                    ({ name, blob: { member } }) =>
                      [name, { member, streaming: false }] as const,
                  ),
                ),
              ]),
            ),
          );
          const events = Arr.flatMap(
            Arr.getSomes(
              Arr.map(operations, ({ eventStream }) =>
                Option.fromUndefinedOr(eventStream),
              ),
            ),
            ({ events }) => Record.values(events),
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

          // Import event components with the output union so the stream decoder
          // and the operation refer to the same payload validators. Effect
          // SchemaRepresentation.toRepresentations preserves their references.
          const schemas = yield* Effect.forEach(names, (name) =>
            Effect.fromOption(
              Record.get(definitions, name),
              () =>
                new AwsClientModelReaderError({
                  message: `Missing OpenAPI component ${name}`,
                }),
            ).pipe(
              Effect.flatMap((schema) =>
                Match.value(HashSet.has(eventNames, name)).pipe(
                  Match.when(true, () =>
                    Schema.encodeEffect(OpenApiComponentName)(name),
                  ),
                  Match.orElse(() => Effect.succeed(schema)),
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
            // @effect-diagnostics-next-line experimentalApiUsage:off
            closeObjects: true,
            patterns: "apply",
            onEnter: (input) => {
              const model = Match.value(input.default).pipe(
                Match.when(null, () =>
                  Struct.omit(input, ["description", "default"]),
                ),
                Match.orElse(() => Struct.omit(input, ["description"])),
              );

              // Smithy's JsonSchemaShapeVisitor preserves Java's Unicode property
              // spelling. Effect's FromJsonSchemaOptions.onEnter lets the ECMAScript
              // validator use the same Alphabetic set for Thin Client names.
              // See ../../refs/effect/packages/effect/src/SchemaRepresentation.ts (onEnter).
              return Match.value(input.pattern).pipe(
                Match.when(Match.string, (pattern) =>
                  Struct.assign(model, {
                    pattern: pattern.replaceAll(
                      "\\p{IsAlphabetic}",
                      "\\p{Alphabetic}",
                    ),
                  }),
                ),
                Match.orElse(() => model),
                importNode,
              );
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

          const document = yield* Effect.try(() => {
            /**
             * The prepare helper adds optional member handling to REST JSON
             * schemas and uses byte codecs for raw blobs in other protocols.
             * In S3 SelectObjectContent, a Records event carries bytes even
             * though OpenAPI describes that payload as text.
             * EC2 replies use their modeled XML list wrappers, such as
             * subnetSet with item children. Both EC2 schema documents use
             * this projection. The form applies the modeled key overrides
             * and leaves its arrays for the request serializer.
             *
             * @see ../../refs/smithy/docs/source-2.0/spec/streaming.rst (eventPayload trait)
             * @see ../../refs/smithy/docs/source-2.0/aws/protocols/aws-ec2-query-protocol.rst (Lists and XML shape serialization)
             */
            const prepare = (
              schema: SchemaRepresentation.Representation,
              name: string,
              form = false,
            ) => {
              const traits = memberTraits(name) ?? {};

              return Match.value(protocol).pipe(
                // CBOR tag 1 decodes to Date and byte strings decode to Uint8Array.
                // See refs/smithy/docs/source-2.0/additional-specs/protocols/smithy-rpc-v2-cbor.rst
                // (Shape serialization) and refs/effect/packages/effect/src/Schema.ts (Date, Uint8Array).
                Match.when("rpcv2Cbor", () =>
                  projectJsonSchema(schema, (member) =>
                    Match.value(traits[String(member.name)]?.cborType).pipe(
                      Match.when("timestamp", () =>
                        Struct.assign(member, { type: cborDate }),
                      ),
                      Match.when("blob", () =>
                        Struct.assign(member, { type: binaryBytes }),
                      ),
                      Match.orElse(() => member),
                    ),
                  ),
                ),
                Match.when("restJson1", () => {
                  const blob = Record.get(restJsonBlobs, name);

                  return projectJsonSchema(schema, (member) =>
                    projectRestJsonMember(member, blob),
                  );
                }),
                Match.when(
                  Match.is("restXml", "awsQuery", "ec2Query"),
                  (protocol) =>
                    Match.value(schema).pipe(
                      Match.tag("Union", (union) =>
                        Struct.assign(union, {
                          types: Arr.map(union.types, (variant) =>
                            projectStructure(
                              variant,
                              traits,
                              false,
                              protocol,
                              form,
                            ),
                          ),
                        }),
                      ),
                      Match.orElse(() =>
                        projectStructure(
                          schema,
                          traits,
                          HashSet.has(xmlProjections, name),
                          protocol,
                          form,
                          emptyXmlAsAbsent[name],
                        ),
                      ),
                    ),
                ),
                Match.orElse(() => schema),
              );
            };

            /**
             * The projectSchemas helper applies the same wire rules to the
             * selected OpenAPI components and every named schema they reference.
             * An EC2 request therefore uses form keys inside a nested filter as
             * well as on the operation input. An empty selection yields an empty
             * document for operations that declare no result or errors.
             *
             * @see ../../refs/effect/packages/effect/src/SchemaRepresentation.ts (toRepresentations)
             * @see ../../refs/smithy/docs/source-2.0/aws/protocols/aws-ec2-query-protocol.rst (Query key resolution and Response serialization)
             */
            const projectSchemas = (
              roots: ReadonlyArray<string>,
              project: typeof prepare,
            ) =>
              Arr.match(roots, {
                onEmpty: () => ({
                  roots: Record.empty<
                    string,
                    SchemaRepresentation.Representation
                  >(),
                  references: Record.empty<
                    string,
                    SchemaRepresentation.Representation
                  >(),
                }),
                onNonEmpty: (roots) => {
                  const { representations, references } =
                    SchemaRepresentation.toRepresentations(
                      Arr.map(roots, (root) => importedRoots[root]),
                    );

                  return {
                    roots: Record.map(
                      Record.fromEntries(Arr.zip(roots, representations)),
                      project,
                    ),
                    references: Record.map(references, project),
                  };
                },
              });

            // The EC2 Query schema document gives a shape independent form
            // and XML definitions when both sides use it. A form override
            // therefore cannot change the element read from a reply. See
            // refs/smithy/docs/source-2.0/aws/protocols/aws-ec2-query-protocol.rst
            // (ec2QueryName trait and Response serialization).
            return Match.value(protocol).pipe(
              Match.when("ec2Query", () => {
                const inputs = Arr.dedupe(
                  Arr.map(operations, ({ input }) => input),
                );
                const outputs = Arr.dedupe(
                  Arr.flatMap(operations, ({ output, errors }) =>
                    Arr.appendAll(
                      Option.toArray(Option.fromNullOr(output)),
                      Arr.map(errors, ({ name }) => name),
                    ),
                  ),
                );
                const query = projectSchemas(inputs, (shape, name) =>
                  prepare(shape, name, true),
                );

                return {
                  primary: projectSchemas(outputs, prepare),
                  query: Option.some(query),
                };
              }),
              Match.orElse(() => ({
                primary: projectSchemas(names, prepare),
                query: Option.none(),
              })),
            );
          });

          return {
            schemas: { document, structsWithRest },
            importedRoots,
          };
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
        function* (
          documents: ReadonlyArray<OpenApiSpecification>,
          emptyXmlAsAbsent: Readonly<Record<string, readonly string[]>> = {},
        ) {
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

          const definitions: JsonSchema.Definitions =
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
            emptyXmlAsAbsent,
          );
          const readDocument = xml.documentReader(memberTraits, importedRoots);

          const errors = MutableHashMap.empty<
            string,
            AwsOpenApiInvocation["errors"][number]
          >();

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
              Effect.flatMap((restXml) =>
                Effect.gen(function* () {
                  Arr.forEach(operation.errors, (error) =>
                    MutableHashMap.modifyAt(
                      errors,
                      error.name,
                      Option.orElse(() => Option.some(error)),
                    ),
                  );

                  // REST JSON uses a JSON document for an ordinary event. An
                  // eventPayload binding can assign the original bytes to one
                  // member instead. Both use the existing member metadata.
                  // See refs/smithy/docs/source-2.0/spec/streaming.rst (eventPayload).
                  const eventPayloads = yield* Effect.forEach(
                    Record.toEntries(
                      Option.fromUndefinedOr(operation.rest).pipe(
                        Option.flatMap(() =>
                          Option.fromUndefinedOr(operation.eventStream?.events),
                        ),
                        Option.getOrElse(() => ({})),
                      ),
                    ),
                    ([event, component]) => {
                      const member = Arr.findFirst(
                        Record.toEntries(memberTraits(component) ?? {}),
                        ([, traits]) => traits.eventPayload !== undefined,
                      ).pipe(Option.getOrUndefined);
                      const blobMember = member?.[0];

                      return Effect.succeed([
                        event,
                        { component, blobMember },
                      ] as const).pipe(
                        Effect.filterOrFail(
                          () =>
                            member === undefined ||
                            member[1].eventPayload?.type === "blob",
                          () =>
                            new AwsClientModelReaderError({
                              message: `${component} uses an unsupported REST JSON event payload type`,
                            }),
                        ),
                      );
                    },
                  );

                  return Struct.assign(operation, {
                    xml: Option.getOrUndefined(restXml),
                    restJsonEvents: Record.fromEntries(eventPayloads),
                  });
                }),
              ),
            ),
          );

          return {
            service: serviceDefinition,
            operations: prepared,
            schemas,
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
