import {
  Array as Arr,
  Context,
  Effect,
  JsonPointer,
  Layer,
  Match,
  Option,
  Record,
  Schema,
  type SchemaAST,
  String as Str,
} from "effect";
import {
  Node,
  type Project,
  type SourceFile,
  ts,
  VariableDeclarationKind,
} from "ts-morph";
import type { ResourceRequestMapping } from "../../../../src/core/resource/model.js";
import type { OperationCatalog } from "../../../codegen/catalogSchemas.js";
import { OperationCatalogs } from "../../../codegen/operationCatalogs.js";
import { ResourceSourceInvalid } from "../../../codegen/resourceErrors.js";
import {
  applyResourceRelationships,
  referenceSchema,
  resourceInputReference,
} from "../../../codegen/resourceInputSchemas.js";
import type {
  JsonSchemaResourcePreparation,
  OpenApiResourceCatalog,
} from "../../../codegen/resourceSchemas.js";
import { SchemaCompilation } from "../../../codegen/schemaCompilation.js";
import {
  access,
  call,
  identifier,
  literal,
  print,
  property,
} from "../../../codegen/typeScriptNodes.js";
import { StripeAnnotations } from "../schemas/stripeAnnotations.js";
import { StripeSchemaEmitter } from "../schemas/stripeSchemaEmitter.js";

const factory = ts.factory;

/**
 * The StripeResourceInputs service requires the complete resource catalog to
 * resolve allowed entity types, including when callers select only a few input
 * schemas to compile. Entity codecs retain relationships in saved declarations,
 * while resolved input schemas keep the provider's request constraints.
 */
export class StripeResourceInputs extends Context.Service<StripeResourceInputs>()(
  "nomoss/tools/stripe/generator/resources/stripeResourceInputs",
  {
    make: Effect.gen(function* () {
      const catalogs = yield* OperationCatalogs;
      const compilation = yield* SchemaCompilation;
      const emitter = yield* StripeSchemaEmitter;
      const annotations = yield* StripeAnnotations;

      const prepareInputContracts = Effect.fn(
        "StripeResourceInputs.prepareInputContracts",
      )(function* (
        catalog: OperationCatalog,
        resources: OpenApiResourceCatalog,
        resourceTypes: ReadonlyArray<string>,
        localResources: ReadonlyArray<JsonSchemaResourcePreparation>,
        includeEntities = true,
      ) {
        const definitions = Arr.filter(
          Record.values(resources),
          (resource) =>
            resource.operations !== undefined &&
            (resourceTypes.length === 0 ||
              Arr.contains(resourceTypes, resource.typeName)),
        );

        /**
         * The schema selected for creation belongs to the document that
         * supplied the resource. The same path in a different document could
         * impose another resource's requirements on this declaration.
         */
        const inputs = yield* Effect.forEach(definitions, (resource) =>
          Effect.gen(function* () {
            yield* Effect.fail(
              new ResourceSourceInvalid({
                typeName: resource.typeName,
                message:
                  "Resource inputs must be compiled from their catalog's provider source",
              }),
            ).pipe(
              Effect.when(
                Effect.succeed(
                  resource.source.provider !== catalog.source.provider ||
                    resource.source.service !== catalog.source.service ||
                    resource.source.name !== catalog.source.name ||
                    resource.source.format !== catalog.source.format,
                ),
              ),
            );

            const body: Schema.JsonObject = yield* Option.fromNullishOr(
              resource.inputSchemaPath,
            ).pipe(
              Effect.fromOption,
              Effect.flatMap((inputSchemaPath) =>
                catalogs.resolveOpenApiObject(catalog.document, {
                  $ref: inputSchemaPath,
                }),
              ),
              Effect.mapError(
                () =>
                  new ResourceSourceInvalid({
                    typeName: resource.typeName,
                    message: `Creation schema ${resource.inputSchemaPath} does not resolve in ${catalog.source.name}`,
                  }),
              ),
            );

            const operation = yield* Arr.findFirst(
              catalog.operations,
              (operation) =>
                operation.operationId === resource.operations?.create,
            ).pipe(Effect.fromOption);
            const input = yield* Match.value(operation.parameters.length).pipe(
              Match.when(0, () => Effect.succeed(body)),
              Match.orElse(() =>
                catalogs.buildOperationInputSchema(
                  catalog,
                  operation,
                  Arr.findFirst(
                    Record.keys(operation.requestBody?.content ?? {}),
                    (mediaType) =>
                      Option.exists(
                        Option.fromNullishOr(resource.inputSchemaPath),
                        Str.includes(JsonPointer.escapeToken(mediaType)),
                      ),
                  ).pipe(Option.getOrUndefined),
                ),
              ),
            );

            return input;
          }),
        );

        const components = yield* Schema.decodeUnknownEffect(
          Schema.Record(Schema.String, Schema.JsonObject),
        )(catalog.document.components.schemas);

        const imported = yield* Arr.match(inputs, {
          onEmpty: () => Effect.succeed([]),
          onNonEmpty: (roots) =>
            compilation
              .normalizeSchemas(catalog.document.openapi, roots, components)
              .pipe(
                Effect.flatMap((normalized) =>
                  compilation.importSchemas(normalized, { patterns: "apply" }),
                ),
              ),
        });

        /**
         * The targets of a relationship establish which resource a field can
         * depend on. When no target resolves, the field keeps its provider
         * validation and does not accept a reference to a deferred output.
         */
        const result = Arr.map(imported, (schema, index) => {
          const resource = definitions[index];

          const declarations = Arr.flatMap(
            Match.value(includeEntities).pipe(
              Match.when(true, () => resource.relationships),
              Match.orElse(() => []),
            ),
            (relationship) => {
              const references = Arr.getSomes(
                Arr.map(relationship.targets, (target) =>
                  Option.gen(function* () {
                    const source = yield* Arr.findFirst(
                      Record.values(resources),
                      (entry) =>
                        entry.providerResource === target.resource &&
                        entry.resource !== undefined,
                    );
                    const resourceName = yield* Option.fromUndefinedOr(
                      source.resource,
                    );
                    const [outputName] = yield* Arr.findFirst(
                      Record.toEntries(source.outputs),
                      ([, output]) =>
                        output.valuePath ===
                        Str.substring("/properties".length)(
                          target.propertyPath,
                        ),
                    );

                    const resourceType = Schema.Struct({
                      provider: Schema.Literal("stripe"),
                      service: Schema.Literal(
                        Str.toLowerCase(Str.split(source.typeName, "::")[1]),
                      ),
                      resource: Schema.Literal(resourceName),
                    });
                    const mapping: ResourceRequestMapping = {
                      value: null,
                      outputs: [{ source: [outputName], target: [] }],
                    };
                    const reference = referenceSchema(resourceType, mapping);

                    return reference;
                  }),
                ),
              );

              const transformed = Arr.match(references, {
                onEmpty: () => [],
                onNonEmpty: (references) => [
                  {
                    propertyPath: relationship.propertyPath,
                    reference: Schema.Union(references).ast,
                  },
                ],
              });

              return transformed;
            },
          );

          const values = Schema.toType(schema);
          const entities = Schema.toType(
            Schema.make(applyResourceRelationships(schema.ast, declarations)),
          );

          return { resource, values, entities, document: undefined };
        });

        const selectedLocals = Arr.filter(
          localResources,
          (resource) =>
            resourceTypes.length === 0 ||
            Arr.contains(resourceTypes, resource.catalog.typeName),
        );

        const localSchemas = yield* Effect.forEach(
          selectedLocals,
          Effect.fnUntraced(function* (entry) {
            const configured = Match.value(includeEntities).pipe(
              Match.when(true, () =>
                Option.getOrElse(
                  Option.fromUndefinedOr(entry.catalog.references),
                  () => [],
                ),
              ),
              Match.orElse(() => []),
            );

            const targets = [
              ...Record.values(resources),
              ...Arr.map(localResources, (resource) => resource.catalog),
            ];

            const references = yield* Effect.forEach(
              configured,
              Effect.fnUntraced(function* (reference) {
                const target = yield* Arr.findFirst(
                  targets,
                  (resource) => resource.typeName === reference.resourceType,
                ).pipe(
                  Effect.fromOption(
                    () =>
                      new ResourceSourceInvalid({
                        typeName: entry.catalog.typeName,
                        message: `Reference selects absent resource ${reference.resourceType}`,
                      }),
                  ),
                );
                yield* Record.get(target.outputs, reference.output).pipe(
                  Effect.fromOption(
                    () =>
                      new ResourceSourceInvalid({
                        typeName: entry.catalog.typeName,
                        message: `Reference selects absent output ${reference.output} of ${reference.resourceType}`,
                      }),
                  ),
                );

                const resourceName = yield* Option.fromUndefinedOr(
                  target.resource,
                ).pipe(Effect.fromOption);
                const identity = Schema.Struct({
                  provider: Schema.Literal("stripe"),
                  service: Schema.Literal(
                    Str.toLowerCase(Str.split(target.typeName, "::")[1]),
                  ),
                  resource: Schema.Literal(resourceName),
                });
                const codec = referenceSchema(identity, {
                  value: null,
                  outputs: [{ source: [reference.output], target: [] }],
                });

                const relationship: {
                  readonly propertyPath: ReadonlyArray<string>;
                  readonly reference: SchemaAST.AST;
                } = {
                  propertyPath: reference.propertyPath,
                  reference: codec.ast,
                };

                return relationship;
              }),
            );

            const values = Schema.toType(entry.inputSchema);
            const entities = Schema.toType(
              Schema.make(
                applyResourceRelationships(entry.inputSchema.ast, references),
              ),
            );

            return {
              resource: entry.catalog,
              values,
              entities,
              document: entry.documentSchema,
            };
          }),
        );

        return yield* Arr.match([...result, ...localSchemas], {
          onEmpty: () =>
            Effect.fail(
              new ResourceSourceInvalid({
                typeName: catalog.source.name,
                message:
                  "No discovered resource inputs are available for compilation",
              }),
            ),
          onNonEmpty: Effect.succeed,
        });
      });

      /**
       * The prepareResourceInputSchemas method returns validators in catalog
       * order. Entity mode requires compatible resource entities at mapped
       * relationships. Value mode validates the resolved provider inputs.
       * Selecting resource types limits the returned roots. Relationships
       * still resolve against the complete catalog.
       */
      const prepareResourceInputSchemas = Effect.fn(
        "StripeResourceInputs.prepareResourceInputSchemas",
      )(function* (
        catalog: OperationCatalog,
        resources: OpenApiResourceCatalog,
        relationships: "entities" | "values" = "entities",
        resourceTypes: ReadonlyArray<string> = [],
        localResources: ReadonlyArray<JsonSchemaResourcePreparation> = [],
      ) {
        const contracts = yield* prepareInputContracts(
          catalog,
          resources,
          resourceTypes,
          localResources,
          relationships === "entities",
        );

        return Arr.map(contracts, (contract) => contract[relationships]);
      });

      /**
       * The emitResourceInputModules service method gives resource registration
       * the same schemas that validate declarations. Its returned modules
       * include the annotations for dispatch and imports for deferred outputs.
       * They belong to the supplied project and cover executable resources.
       * The caller must resolve references to schemas in other modules before
       * publication. Failures in compilation or annotation also propagate.
       */
      const emitResourceInputModules = Effect.fn(
        "StripeResourceInputs.emitResourceInputModules",
      )(function* (
        project: Project,
        catalog: OperationCatalog,
        resources: OpenApiResourceCatalog,
        localResources: ReadonlyArray<JsonSchemaResourcePreparation> = [],
        resourceTypes: ReadonlyArray<string> = [],
      ) {
        const contracts = yield* prepareInputContracts(
          catalog,
          resources,
          resourceTypes,
          localResources,
        );

        const compiled = yield* Effect.forEach(
          contracts,
          Effect.fnUntraced(function* ({
            resource,
            values,
            entities,
            document,
          }) {
            const [provider, , name] = Str.split(resource.typeName, "::");
            const propsName =
              resource.propsSchema ?? `${provider}${name}PropsSchema`;
            const entityName = Str.replace(
              /Schema$/,
              "EntitySchema",
            )(propsName);
            const inputs = [
              { resource, inputName: propsName, propsName, entity: false },
              { resource, inputName: entityName, propsName, entity: true },
            ];
            const localDocument = Option.toArray(
              Option.all({
                name: Option.fromUndefinedOr(resource.documentSchema),
                schema: Option.fromUndefinedOr(document),
              }),
            );

            const roots = [
              propsName,
              entityName,
              ...Arr.map(localDocument, ({ name }) => name),
            ];
            const code = yield* compilation.compileSchemas(
              [
                values,
                entities,
                ...Arr.map(localDocument, ({ schema }) => schema),
              ],
              {
                referencePolicy: (input) =>
                  Option.fromUndefinedOr(resourceInputReference(input)).pipe(
                    Option.map((reference) => `${propsName}Input${reference}`),
                    Option.getOrUndefined,
                  ),
              },
            );
            const modulesToEmit = Arr.appendAll(
              Arr.map(roots, (name) => ({ name, schemas: [name] })),
              Arr.match(Record.keys(code.references), {
                onEmpty: () => [],
                onNonEmpty: (schemas) => [
                  {
                    name: Str.replace(/Schema$/, "Validators")(propsName),
                    schemas,
                  },
                ],
              }),
            );

            const modules = yield* Effect.forEach(
              modulesToEmit,
              Effect.fnUntraced(function* ({ name, schemas }) {
                const module = yield* emitter.emitSchemaModule(
                  project,
                  `resourceInputs/${name}.ts`,
                  schemas,
                  code,
                  roots,
                );
                const identifiers = module.getDescendantsOfKind(
                  ts.SyntaxKind.Identifier,
                );
                const usesSchema = Arr.some(
                  identifiers,
                  (identifier) =>
                    identifier.getText() === "Schema" &&
                    !Node.isImportSpecifier(identifier.getParent()),
                );

                const namedImports = Arr.filter(
                  [
                    { name: "ResourceReferenceSchema", isTypeOnly: false },
                    { name: "ResourceEntity", isTypeOnly: true },
                    { name: "ResourceInputJsonSchema", isTypeOnly: false },
                    { name: "ResourceInputJson", isTypeOnly: true },
                  ],
                  (entry) =>
                    Arr.some(
                      identifiers,
                      (identifier) => identifier.getText() === entry.name,
                    ),
                );

                module.addImportDeclarations(
                  Option.some({
                    moduleSpecifier: "nomoss/core/resource/model",
                    namedImports,
                  }).pipe(
                    Option.filter(() => namedImports.length > 0),
                    Option.toArray,
                  ),
                );

                yield* Effect.sync(() => {
                  const suppression = Arr.findFirst(
                    module.getStatementsWithComments(),
                    (statement) =>
                      Node.isCommentStatement(statement) &&
                      Str.startsWith("// biome-ignore-all")(
                        statement.getText(),
                      ),
                  );

                  Option.map(suppression, (statement) => statement.remove());
                  module.getImportDeclarationOrThrow("effect").remove();
                }).pipe(Effect.when(Effect.succeed(!usesSchema)));

                return module;
              }),
            );

            return { inputs, modules };
          }),
        );
        const inputs = Arr.flatMap(compiled, ({ inputs }) => inputs);
        const modules = Arr.flatMap(compiled, ({ modules }) => modules);

        yield* Effect.forEach(
          inputs,
          ({ resource, inputName, propsName, entity }) =>
            Effect.gen(function* () {
              const [provider, , name] = Str.split(resource.typeName, "::");

              const module = project.getSourceFileOrThrow(
                `resourceInputs/${inputName}.ts`,
              );

              module.addImportDeclaration({
                moduleSpecifier: "nomoss/core/resource/model",
                namedImports: [
                  "annotateResourceSchema",
                  ...Match.value(entity).pipe(
                    Match.when(false, () => ["ResourceSchemaAnnotationSchema"]),
                    Match.orElse(() => []),
                  ),
                ],
              });

              module.addImportDeclarations(
                Match.value(entity).pipe(
                  Match.when(true, () => [
                    {
                      moduleSpecifier: `./${propsName}.js`,
                      namedImports: [`${provider}${name}ResourceSchema`],
                    },
                  ]),
                  Match.orElse(() => []),
                ),
              );

              yield* annotations.annotateProps(
                module,
                { ...resource, propsSchema: inputName },
                !entity,
              );
            }),
          { discard: true },
        );

        const configured = Arr.flatMap(inputs, (input) =>
          Option.fromUndefinedOr(input.resource.declaration).pipe(
            Option.map((declaration) => ({ ...input, declaration })),
            Option.toArray,
          ),
        );
        const declarations = yield* Effect.forEach(
          configured,
          Effect.fnUntraced(function* ({
            resource,
            declaration,
            inputName,
            propsName,
            entity,
          }) {
            yield* Effect.fail(
              new ResourceSourceInvalid({
                typeName: resource.typeName,
                message:
                  "Local declaration properties must have distinct names and declared required fields",
              }),
            ).pipe(
              Effect.when(
                Effect.succeed(
                  Record.has(declaration.properties, declaration.property) ||
                    Record.has(declaration.properties, "logicalId") ||
                    Record.has(declaration.properties, "lifecycle") ||
                    Record.has(declaration.properties, "props") ||
                    !Arr.every(declaration.required ?? [], (name) =>
                      Record.has(declaration.properties, name),
                    ),
                ),
              ),
            );

            const [provider, , name] = Str.split(resource.typeName, "::");
            const localName = `${provider}${name}LocalPropsSchema`;
            const localPath = `resourceInputs/${localName}.ts`;
            const components = yield* Schema.decodeUnknownEffect(
              Schema.Record(Schema.String, Schema.JsonObject),
            )(catalog.document.components.schemas);
            const normalized = yield* compilation.normalizeSchemas(
              catalog.document.openapi,
              [
                {
                  type: "object",
                  additionalProperties: false,
                  properties: declaration.properties,
                  required: declaration.required ?? [],
                },
              ],
              components,
            );
            const imported = yield* compilation.importSchemas(normalized, {
              patterns: "apply",
            });
            const code = yield* compilation.compileSchemas(imported, {
              referencePolicy: ({ identifier }) =>
                Option.fromUndefinedOr(identifier).pipe(
                  Option.map(
                    (identifier) => `${provider}${name}LocalInput${identifier}`,
                  ),
                  Option.getOrUndefined,
                ),
            });
            const localNames = [...Record.keys(code.references), localName];
            const local = yield* emitter
              .emitSchemaModule(project, localPath, localNames, code, [
                localName,
              ])
              .pipe(
                Effect.when(
                  Effect.succeed(
                    project.getSourceFile(localPath) === undefined,
                  ),
                ),
              );
            const suffix = Match.value(entity).pipe(
              Match.when(true, () => "Entity"),
              Match.orElse(() => ""),
            );
            const schemaName = `${provider}${name}DeclarationProps${suffix}Schema`;
            const module = project.createSourceFile(
              `resourceInputs/${schemaName}.ts`,
            );
            module.addImportDeclarations([
              { moduleSpecifier: "effect", namedImports: ["Schema"] },
              {
                moduleSpecifier: "nomoss/core/resource/model",
                namedImports: ["annotateResourceSchema"],
              },
              {
                moduleSpecifier: `./${localName}.js`,
                namedImports: [localName],
              },
              {
                moduleSpecifier: `./${inputName}.js`,
                namedImports: [inputName],
              },
              {
                moduleSpecifier: `./${propsName}.js`,
                namedImports: [`${provider}${name}ResourceSchema`],
              },
            ]);
            module.addVariableStatement({
              isExported: true,
              declarationKind: VariableDeclarationKind.Const,
              docs: [
                {
                  description: (writer) =>
                    writer
                      .newLine()
                      .writeLine(
                        `The ${schemaName} schema preserves local lifecycle controls`,
                      )
                      .writeLine(
                        "in saved declarations. The configured provider property supplies the values",
                      )
                      .write("sent through the generated operation contract."),
                },
              ],
              declarations: [
                {
                  name: schemaName,
                  initializer: print(
                    call(identifier("annotateResourceSchema"), [
                      call(access(identifier("Schema"), "Struct"), [
                        factory.createObjectLiteralExpression(
                          [
                            factory.createSpreadAssignment(
                              access(identifier(localName), "fields"),
                            ),
                            property(
                              print(literal(declaration.property)),
                              identifier(inputName),
                            ),
                          ],
                          true,
                        ),
                      ]),
                      identifier(`${provider}${name}ResourceSchema`),
                    ]),
                  ),
                },
              ],
            });
            module.addTypeAlias({
              isExported: true,
              name: Str.replace(/Schema$/, "")(schemaName),
              type: print(
                factory.createIndexedAccessTypeNode(
                  factory.createTypeQueryNode(identifier(schemaName)),
                  factory.createLiteralTypeNode(literal("Type")),
                ),
              ),
            });

            return [...Option.toArray(local), module];
          }),
        );

        const emitted: ReadonlyArray<SourceFile> = [
          ...modules,
          ...Arr.flatten(declarations),
        ];
        return emitted;
      });

      return {
        applyResourceRelationships,
        prepareResourceInputSchemas,
        emitResourceInputModules,
      };
    }),
  },
) {}

export const stripeResourceInputsLayer = Layer.effect(
  StripeResourceInputs,
  StripeResourceInputs.make,
);
