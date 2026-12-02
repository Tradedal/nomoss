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
  Predicate,
  Record,
  Result,
  Schema,
  SchemaAST,
  SchemaRepresentation,
  Struct,
} from "effect";
import type { ts } from "ts-morph";
import type { OpenApiSpecification } from "../codegen/catalogSchemas.js";
import { OperationCatalogs } from "../codegen/operationCatalogs.js";
import {
  SchemaCompilation,
  type SchemaDeclarationGenerator,
} from "../codegen/schemaCompilation.js";
import { jsonExpression } from "../codegen/typeScriptJson.js";
import { access, call, identifier, print } from "../codegen/typeScriptNodes.js";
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

const Max128CodePoints = Schema.Struct({
  id: Schema.Literal(SchemaRepresentation.isMaxCodePointsReviver.id),
  payload: Schema.Struct({ maxCodePoints: Schema.Literal(128) }),
});
const isMax128CodePoints = Schema.is(Max128CodePoints);
const isMax128Filter = Schema.is(
  Schema.TaggedStruct("Filter", {
    annotations: Schema.Struct({ representation: Max128CodePoints }),
  }),
);
const hasMax128CodePoints = Predicate.compose(
  Predicate.isNotUndefined<SchemaAST.Checks | undefined>,
  (checks) => Arr.some(checks, isMax128Filter),
);

/**
 * A map key can have the same length check as a named string shape. The
 * reference policy gives Effect a definition for that anonymous key while
 * retaining every identifier the model already assigned.
 *
 * @see ../../refs/effect/packages/effect/src/SchemaRepresentation.ts (ReferencePolicy)
 */
const jsonReferencePolicy: SchemaRepresentation.ReferencePolicy = (candidate) =>
  Match.value(candidate).pipe(
    Match.when({ identifier: Match.string }, ({ identifier }) => identifier),
    Match.when(
      { ast: { _tag: "String", checks: hasMax128CodePoints } },
      () => "_StringMax128",
    ),
    Match.orElse(() => undefined),
  );

const max128Expected = Schema.isMaxCodePoints(128).annotations?.expected;
const max128Code = () => ({
  runtime: "max128CodePoints",
  importDeclarations: [
    'import { max128CodePoints } from "@nomoss/aws/json-codecs"',
  ],
});

/**
 * Only the built-in maximum check is shared. A field's own annotations,
 * minimum length, and pattern continue to apply to its values.
 *
 * @see ../../refs/smithy/docs/source-2.0/spec/constraint-traits.rst (length trait)
 * @see ../../node_modules/effect/src/Codegen.ts (Module.addSchemas and filter toCode)
 */
const shareJsonStringChecks = (schema: SchemaRepresentation.Representation) =>
  Match.value(schema).pipe(
    Match.tag("String", (string) =>
      Struct.assign(string, {
        checks: Arr.map(string.checks, (check) =>
          Match.value(check).pipe(
            Match.when(
              { _tag: "Filter", representation: isMax128CodePoints },
              (check) => {
                const annotations = Match.value(check.annotations).pipe(
                  Match.when({ expected: max128Expected }, (annotations) =>
                    Struct.omit(annotations, ["expected"]),
                  ),
                  Match.orElse((annotations) => annotations),
                );

                return Struct.assign(check, {
                  annotations: { ...annotations, toCode: max128Code },
                });
              },
            ),
            Match.orElse((check) => check),
          ),
        ),
      }),
    ),
    Match.orElse((schema) => schema),
  );

const streamingBody = { upload: "AwsUploadBody", download: "AwsDownloadBody" };
type XmlMembers = typeof AwsXmlMembers.Type;
type DeclarationInput = Parameters<SchemaDeclarationGenerator>[0];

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

      // The wireDeclaration helper receives the existing compiled schema
      // from Effect. The emitted codec can add wire rules while keeping
      // the public type that Effect derived from the modeled shape.
      // See node_modules/effect/src/SchemaRepresentation.ts (Generation.Declaration)
      const wireDeclaration = (
        schema: SchemaRepresentation.Representation,
        expression: (schema: ts.Expression) => ts.Expression,
        importDeclarations: ReadonlyArray<string> = [],
      ): SchemaRepresentation.Declaration => ({
        _tag: "Declaration",
        checks: [],
        typeParameters: [schema],
        annotations: {
          toCode: ({ typeParameters: [child] }: DeclarationInput) => ({
            runtime: print(expression(identifier(child.runtime))),
            Type: child.Type,
            importDeclarations,
          }),
        },
      });

      /**
       * The restJsonRepresentation helper adds null handling to optional
       * structure members. Smithy emits nested structures as references, so
       * members get the same JSON rules when used inside lists or maps.
       * Inline union variants require their single member.
       *
       * @see ../../refs/smithy/smithy-aws-protocol-tests/model/restJson1/json-structs.smithy (RestJsonDoesntDeserializeNullStructureValues)
       * @see ../../refs/smithy/smithy-jsonschema/src/main/java/software/amazon/smithy/jsonschema/DefaultRefStrategy.java (isInlined)
       * @see ../../refs/smithy/smithy-jsonschema/src/main/java/software/amazon/smithy/jsonschema/JsonSchemaShapeVisitor.java (unionShape)
       * @see ../../refs/effect/packages/effect/src/SchemaRepresentation.ts (toRepresentations)
       */
      const restJsonRepresentation = (
        schema: SchemaRepresentation.Representation,
      ): SchemaRepresentation.Representation =>
        Match.value(schema).pipe(
          Match.tag("Objects", (object) =>
            Struct.assign(object, {
              propertySignatures: Arr.map(object.propertySignatures, (member) =>
                Match.value(member.isOptional).pipe(
                  Match.when(true, () =>
                    Struct.assign(member, {
                      type: wireDeclaration(
                        member.type,
                        (child) =>
                          call(identifier("optionalRestJsonMember"), [child]),
                        [
                          'import { optionalRestJsonMember } from "@nomoss/aws/json-codecs"',
                        ],
                      ),
                    }),
                  ),
                  Match.orElse(() => member),
                ),
              ),
            }),
          ),
          Match.orElse((schema) => schema),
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
        codec: string,
        parameters: ReadonlyArray<Schema.Json>,
        exposeCodec = false,
      ) =>
        wireDeclaration(
          schema,
          (child) => {
            const expression = call(identifier(codec), [
              child,
              ...Arr.map(parameters, jsonExpression),
            ]);

            return Match.value(exposeCodec).pipe(
              Match.when(true, () =>
                call(access("Schema", "revealCodec"), [expression]),
              ),
              Match.orElse(() => expression),
            );
          },
          [`import { ${codec} } from "@nomoss/aws/rest-xml-codecs"`],
        );

      const projectStructure = (
        schema: SchemaRepresentation.Representation,
        members: XmlMembers,
        project: boolean,
        protocol: "restXml" | "awsQuery" | "ec2Query",
        form: boolean,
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
                  wireDeclaration(schema, (child) =>
                    call(access(child, "pipe"), [
                      call(access("Schema", "encodeKeys"), [
                        jsonExpression(names),
                      ]),
                    ]),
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
                Match.when({ indexed: true }, () => object),
                Match.orElse(() => {
                  const query = protocol === "awsQuery";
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
                  const propertySignatures = Arr.map(fields, (field) => {
                    const member = members[String(field.name)];

                    const type = Match.value(member).pipe(
                      Match.when(
                        { item: Match.string },
                        ({ item, flattened }) =>
                          xmlCodec(
                            field.type,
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
                        xmlCodec(field.type, "awsXmlMap", [
                          map.key,
                          map.value,
                          flattened === true,
                          ...Option.toArray(
                            Option.liftPredicate(true, () => query),
                          ),
                        ]),
                      ),
                      Match.orElse(() => field.type),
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

                    return Struct.assign(field, { type: namespaced });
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
        ) {
          const restJsonBlobs = Record.fromEntries(
            Arr.flatMap(operations, ({ input, output, rest }) =>
              Arr.getSomes([
                Option.fromUndefinedOr(rest?.requestBlob).pipe(
                  Option.map(({ member }) => [input, member] as const),
                ),
                Option.all({
                  name: Option.fromNullOr(output),
                  blob: Option.fromUndefinedOr(rest?.binaryResponse),
                }).pipe(
                  Option.map(({ name, blob }) => [name, blob.member] as const),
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
                Match.when(Match.is("awsJson1_0", "awsJson1_1"), () =>
                  shareJsonStringChecks(schema),
                ),
                Match.when("restJson1", () =>
                  Record.get(restJsonBlobs, name).pipe(
                    Option.map((key) =>
                      binarySchema(restJsonRepresentation(schema), { key }),
                    ),
                    Option.getOrElse(() => restJsonRepresentation(schema)),
                  ),
                ),
                Match.when(
                  Match.is("restXml", "awsQuery", "ec2Query"),
                  (protocol) =>
                    Option.liftPredicate(traits, () => !form).pipe(
                      Option.flatMap((members) =>
                        Arr.findFirst(
                          Record.toEntries(members),
                          ([key, { httpBlob, eventPayload }]) =>
                            Option.fromUndefinedOr(httpBlob).pipe(
                              Option.map((blob) =>
                                Struct.assign(blob, { key }),
                              ),
                              Option.orElse(() =>
                                Match.value(eventPayload).pipe(
                                  Match.when({ type: "blob" }, () =>
                                    Option.some({ key }),
                                  ),
                                  Match.orElse(() => Option.none()),
                                ),
                              ),
                            ),
                        ),
                      ),
                      Option.map((payload) => binarySchema(schema, payload)),
                      Option.getOrElse(() => schema),
                      (shape) =>
                        Match.value(shape).pipe(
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
                              shape,
                              traits,
                              HashSet.has(xmlProjections, name),
                              protocol,
                              form,
                            ),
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
             * WARNING: Let Effect resolve references and extend the projection
             * that already reads the shape. Stop before adding a handwritten
             * walk. Show the missing value and obtain approval under
             * ../../docs/development/effect-native-development.md (Change a provider generator).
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
                  const referencePolicy = Match.value(protocol).pipe(
                    Match.when(
                      Match.is("awsJson1_0", "awsJson1_1"),
                      () => jsonReferencePolicy,
                    ),
                    Match.orElse(() => undefined),
                  );
                  const { representations, references } =
                    SchemaRepresentation.toRepresentations(
                      Arr.map(roots, (root) => importedRoots[root]),
                      { referencePolicy },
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
