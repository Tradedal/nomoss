import {
  Array as Arr,
  Context,
  Effect,
  Layer,
  Match,
  Option,
  Predicate,
  Record,
  Schema,
  String as Str,
  Struct,
} from "effect";
import {
  type Project,
  type SourceFile,
  ts,
  VariableDeclarationKind,
} from "ts-morph";
import { ResourceDeclarations } from "../../../codegen/resourceDeclarations.js";
import { ResourceSourceInvalid } from "../../../codegen/resourceErrors.js";
import type {
  OpenApiResourceCatalog,
  ResourceOperations,
  ResourceOutputCatalog,
} from "../../../codegen/resourceSchemas.js";
import { ResourceReadBinding } from "../../../codegen/resourceSchemas.js";
import { jsonExpression } from "../../../codegen/typeScriptJson.js";
import {
  access,
  call,
  constant,
  effectFunction,
  identifier,
  literal,
  print,
  property,
  yieldAll,
} from "../../../codegen/typeScriptNodes.js";
import type { StripeOpenApiInvocation } from "../../model.js";
import { StripeResourceClientEmitter } from "./stripeResourceClientEmitter.js";
import { StripeResourceDeclarations } from "./stripeResourceDeclarations.js";

const factory = ts.factory;
const equivalentIdentityParameters = Schema.toEquivalence(
  ResourceReadBinding.fields.parameters,
);

/**
 * Generate an update policy only when the saved identity used for reads
 * also supplies that operation's identity parameters. A different mapping
 * needs an explicit policy before the stack can use the mutation.
 *
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (toEquivalence)
 */
const selectPolicyOperations = (bindings: ResourceOperations) => {
  const update = Option.fromUndefinedOr(bindings.update).pipe(
    Option.filter((binding) =>
      equivalentIdentityParameters(
        binding.parameters,
        bindings.read.parameters,
      ),
    ),
  );

  return {
    create: bindings.create,
    read: bindings.read.operationId,
    update,
    remove: Option.fromUndefinedOr(bindings.remove),
  };
};

type PolicyOperations = ReturnType<typeof selectPolicyOperations>;

const operationReference = (operationId: string) =>
  identifier(`${operationId}Operation`);

const emitPolicyOperations = ({
  create,
  read,
  update,
  remove,
}: PolicyOperations) =>
  factory.createObjectLiteralExpression(
    Arr.appendAll(
      [
        property("create", operationReference(create)),
        property("read", operationReference(read)),
      ],
      Arr.getSomes([
        Option.map(update, ({ operationId }) =>
          property("update", operationReference(operationId)),
        ),
        Option.map(remove, ({ operationId }) =>
          property("remove", operationReference(operationId)),
        ),
      ]),
    ),
    true,
  );

const emitPolicyRequest = ({ request, declaration }: ResourceOutputCatalog) => {
  const requestConfiguration = Option.match(
    Option.fromUndefinedOr(declaration),
    {
      onNone: (): Option.Option<
        NonNullable<ResourceOutputCatalog["request"]>
      > => Option.fromUndefinedOr(request),
      onSome: ({ property: name }) =>
        Option.some(Struct.assign(request ?? {}, { propertyPath: [name] })),
    },
  );

  return Option.map(requestConfiguration, (configuration) =>
    property("request", jsonExpression(configuration)),
  );
};

/**
 * A retirement hint can set fields such as `active: false`. Identity always
 * comes from the saved object, so the hint's generated type excludes those
 * parameters.
 */
const emitRemovalValues = (
  module: SourceFile,
  remove: PolicyOperations["remove"],
  operations: ReadonlyArray<StripeOpenApiInvocation>,
) =>
  Option.flatMap(remove, (binding) =>
    Option.fromUndefinedOr(binding.values).pipe(
      Option.map((values) => ({ binding, values })),
    ),
  ).pipe(
    Option.match({
      onNone: () => factory.createObjectLiteralExpression(),
      onSome: ({ binding, values }) => {
        const { operationId, parameters } = binding;
        const inputType = `${operationId}Input`;
        const operation = Arr.findFirst(
          operations,
          ({ name }) => name === operationId,
        );

        module.addImportDeclarations(
          operation.pipe(
            Option.map(({ client }) => ({
              moduleSpecifier: `./${client}.js`,
              namedImports: [{ name: inputType, isTypeOnly: true }],
            })),
            Option.toArray,
          ),
        );

        return factory.createSatisfiesExpression(
          jsonExpression(values),
          factory.createTypeReferenceNode("Omit", [
            factory.createTypeReferenceNode(inputType),
            factory.createUnionTypeNode(
              Arr.map(Record.keys(parameters), (name) =>
                factory.createLiteralTypeNode(literal(name)),
              ),
            ),
          ]),
        );
      },
    }),
  );

const emitStripePolicyDefinition = Effect.fnUntraced(function* (
  module: SourceFile,
  resource: ResourceOutputCatalog,
  bindings: ResourceOperations,
  operations: ReadonlyArray<StripeOpenApiInvocation>,
) {
  const selected = selectPolicyOperations(bindings);
  const operationIds = Arr.appendAll(
    [selected.create, selected.read],
    Arr.getSomes([
      Option.map(selected.remove, ({ operationId }) => operationId),
      Option.map(selected.update, ({ operationId }) => operationId),
    ]),
  );

  const clients = yield* Effect.forEach(operationIds, (operationId) =>
    Effect.fromOption(
      Arr.findFirst(operations, ({ name }) => name === operationId),
      () =>
        new ResourceSourceInvalid({
          typeName: resource.typeName,
          operationId,
          message: `Stack execution requires a generated client for ${operationId}`,
        }),
    ),
  );

  const removalValues = emitRemovalValues(module, selected.remove, clients);
  const [provider, , name] = Str.split(resource.typeName, "::");
  const outputsSchema = `${provider}${name}OutputsSchema`;
  const responseSchema = Option.fromUndefinedOr(resource.responseSchema).pipe(
    Option.map(() => `${provider}${name}ResponseSchema`),
  );
  const propsSchema = Option.match(
    Option.fromUndefinedOr(resource.declaration),
    {
      onNone: () => resource.propsSchema ?? `${provider}${name}PropsSchema`,
      onSome: () => `${provider}${name}DeclarationPropsSchema`,
    },
  );

  module.addImportDeclarations([
    {
      moduleSpecifier: `./resourceInputs/${propsSchema}.js`,
      namedImports: [propsSchema],
    },
    {
      moduleSpecifier: "./resourceOutputs.js",
      namedImports: Arr.prepend(Option.toArray(responseSchema), outputsSchema),
    },
    {
      moduleSpecifier: `./resourceBindings/${name}.js`,
      namedImports: [
        `bind${provider}${name}ReadInput`,
        `project${provider}${name}Outputs`,
      ],
    },
  ]);

  const observedProperties = Option.match(
    Option.fromUndefinedOr(resource.observedProperties),
    {
      onNone: () => jsonExpression([]),
      onSome: () =>
        access(
          factory.createElementAccessExpression(
            identifier("stripeResourceCatalog"),
            literal(resource.typeName),
          ),
          "observedProperties",
        ),
    },
  );
  const inputOutputs = Record.getSomes(
    Record.map(resource.outputs, ({ inputParameter }) =>
      Option.fromUndefinedOr(inputParameter),
    ),
  );

  const configuration = factory.createObjectLiteralExpression(
    Arr.flatten([
      [
        property("propsSchema", identifier(propsSchema)),
        property("outputsSchema", identifier(outputsSchema)),
        property("identify", identifier(`bind${provider}${name}ReadInput`)),
        property(
          "projectOutputs",
          identifier(`project${provider}${name}Outputs`),
        ),
        property("observedProperties", observedProperties),
      ],
      Arr.getSomes([
        emitPolicyRequest(resource),
        Option.map(responseSchema, (name) =>
          property("responseSchema", identifier(name)),
        ),
        Option.liftPredicate(
          inputOutputs,
          Predicate.not(Record.isEmptyRecord),
        ).pipe(
          Option.map((outputs) =>
            property("inputOutputs", jsonExpression(outputs)),
          ),
        ),
      ]),
      [
        property("operations", emitPolicyOperations(selected)),
        property("removalValues", removalValues),
        property(
          "deletedResponseMeansMissing",
          jsonExpression(resource.deletedResponseMeansMissing ?? false),
        ),
      ],
    ]),
    true,
  );

  const definitionName = `stripe${name}ResourcePolicyDefinition`;
  module.addVariableStatement({
    leadingTrivia: (writer) => writer.blankLine(),
    declarationKind: VariableDeclarationKind.Const,
    declarations: [
      {
        name: definitionName,
        initializer: print(
          call(identifier("stripeResourcePolicyDefinition"), [configuration]),
        ),
      },
    ],
  });

  return { definition: identifier(definitionName), clients };
});

const emitStripePolicyRegistration = (
  module: SourceFile,
  policies: ReadonlyArray<{
    readonly definition: ts.Identifier;
    readonly clients: ReadonlyArray<StripeOpenApiInvocation>;
  }>,
) =>
  Arr.match(policies, {
    onEmpty: () => Option.none(),
    onNonEmpty: (definitions) => {
      const clients = Arr.dedupeWith(
        Arr.flatMap(definitions, (policy) => policy.clients),
        (left: StripeOpenApiInvocation, right: StripeOpenApiInvocation) =>
          left.name === right.name,
      );

      module.addImportDeclarations(
        Arr.map(clients, ({ client, name }) => ({
          moduleSpecifier: `./${client}.js`,
          namedImports: [`${name}Operation`],
        })),
      );
      module.addImportDeclaration({
        moduleSpecifier: "../../management/resourcePolicy.js",
        namedImports: [
          "stripeResourcePolicyDefinition",
          "stripeResourcePoliciesLayer",
        ],
      });

      return Option.some(
        call(identifier("stripeResourcePoliciesLayer"), [
          factory.createArrayLiteralExpression(
            Arr.map(definitions, ({ definition }) => definition),
            true,
          ),
        ]),
      );
    },
  });

const emitCommandLayerExport = (
  module: SourceFile,
  registrations: ReadonlyArray<ts.Expression>,
) => {
  const layer = Arr.match(registrations, {
    onEmpty: () => access(identifier("Layer"), "empty"),
    onNonEmpty: (layers) =>
      call(access(identifier("Layer"), "mergeAll"), layers),
  });

  module.addVariableStatement({
    leadingTrivia: (writer) => writer.blankLine(),
    isExported: true,
    declarationKind: VariableDeclarationKind.Const,
    docs: [
      {
        description: (writer) =>
          writer
            .newLine()
            .writeLine(
              "Keep this Layer in the application when removing a Stripe declaration.",
            )
            .writeLine(
              "The stack needs the saved resource type's policy to finish removal.",
            )
            .writeLine(
              "The policy is prepared when that type receives its first command.",
            ),
        tags: [
          {
            tagName: "see",
            text: "../../../resourceCommandPolicyLayer.ts (registerResourceCommands)",
          },
        ],
      },
    ],
    declarations: [
      {
        name: "stripeGeneratedResourceCommandLayer",
        initializer: print(layer),
      },
    ],
  });
};

/**
 * The StripeResourceBindingsEmitter service gives provider and local resources
 * the same contracts for declarations and saved outputs. A provider resource
 * also has a client for creation and reads of its saved identity. Local input
 * and document contracts use the same native schema compiler as provider inputs.
 */
export class StripeResourceBindingsEmitter extends Context.Service<StripeResourceBindingsEmitter>()(
  "nomoss/tools/stripe/generator/resources/stripeResourceBindingsEmitter",
  {
    make: Effect.gen(function* () {
      const declarations = yield* StripeResourceDeclarations;
      const entities = yield* ResourceDeclarations;
      const clients = yield* StripeResourceClientEmitter;

      /**
       * The emitResourceBindingsModule service method lets callers declare a
       * resource's dependencies and select the outputs to save after execution.
       * The returned module belongs to the supplied project, which must already
       * contain resourceOutputs.ts for the selected resource.
       *
       * A resource from OpenAPI must have executable create and read operations
       * and a discovered schema for creation. Missing selections fail with
       * ResourceSourceInvalid or NoSuchElementError. A JSON Schema resource
       * requires its generated value and entity input contracts in the same
       * project. Other source formats fail with ResourceSourceInvalid.
       */
      const emitResourceBindingsModule = Effect.fn(
        "StripeResourceBindingsEmitter.emitResourceBindingsModule",
      )(function* (
        project: Project,
        resource: ResourceOutputCatalog,
        operations: ReadonlyArray<StripeOpenApiInvocation>,
        resourceCatalog: OpenApiResourceCatalog,
      ) {
        const resourceName = Str.split(resource.typeName, "::")[2];
        const module = project.createSourceFile(
          `resourceBindings/${resourceName}.ts`,
        );

        const executionImports = Match.value(resource.source.format).pipe(
          Match.when("OpenApi", () => ["Context", "Effect", "Layer"]),
          Match.orElse(() => []),
        );

        const retentionImports = Match.value(
          Arr.some(
            Record.values(resource.outputs),
            (output) => output.retainOnRead === true,
          ),
        ).pipe(
          Match.when(true, () => ["Option"]),
          Match.orElse(() => []),
        );

        const schemaImports = ["Schema"];

        const effectImports = Arr.appendAll(
          Arr.appendAll(executionImports, retentionImports),
          schemaImports,
        );
        const effectDeclarations = Option.some({
          moduleSpecifier: "effect",
          namedImports: effectImports,
        }).pipe(
          Option.filter(() => effectImports.length > 0),
          Option.toArray,
        );

        module.addImportDeclarations(effectDeclarations);

        module.addImportDeclaration({
          moduleSpecifier: "nomoss/core/resource/model",
          namedImports: [
            "ResourceEntity",
            { name: "ResourceKey", isTypeOnly: true },
          ],
        });

        yield* Match.value(resource.source.format).pipe(
          Match.when("OpenApi", () =>
            Effect.gen(function* () {
              /**
               * The provider resource module lets creation consume resolved
               * props while reads use the identity in saved outputs. Both
               * operations require the contracts used by the direct client so
               * validation remains consistent across these callers.
               */
              const binding = yield* Effect.fromOption(
                Option.fromUndefinedOr(resource.operations),
              );

              const create = yield* Effect.fromOption(
                Arr.findFirst(
                  operations,
                  (operation) => operation.name === binding.create,
                ),
                () =>
                  new ResourceSourceInvalid({
                    typeName: resource.typeName,
                    message: `Creation operation ${binding.create} has no generated client`,
                  }),
              );

              const read = yield* Effect.fromOption(
                Arr.findFirst(
                  operations,
                  (operation) => operation.name === binding.read.operationId,
                ),
                () =>
                  new ResourceSourceInvalid({
                    typeName: resource.typeName,
                    message: `Read operation ${binding.read.operationId} has no generated client`,
                  }),
              );

              const update = yield* Effect.forEach(
                Option.toArray(Option.fromUndefinedOr(binding.update)),
                (selected) =>
                  Arr.findFirst(
                    operations,
                    (operation) => operation.name === selected.operationId,
                  ).pipe(
                    Effect.fromOption,
                    Effect.mapError(
                      () =>
                        new ResourceSourceInvalid({
                          typeName: resource.typeName,
                          message: `Update operation ${selected.operationId} has no generated client`,
                        }),
                    ),
                  ),
              );

              const [provider, , name] = Str.split(resource.typeName, "::");

              const discovered = yield* Record.get(
                resourceCatalog,
                resource.typeName,
              ).pipe(
                Effect.fromOption,
                Effect.mapError(
                  () =>
                    new ResourceSourceInvalid({
                      typeName: resource.typeName,
                      message:
                        "Resource binding has no discovered creation schema",
                    }),
                ),
              );

              const [inputProvider, , inputResource] = Str.split(
                discovered.typeName,
                "::",
              );
              const inputName =
                discovered.propsSchema ??
                `${inputProvider}${inputResource}PropsSchema`;

              module.addImportDeclaration({
                moduleSpecifier: `../resourceInputs/${inputName}.js`,
                isTypeOnly: true,
                namedImports: [Str.replace(/Schema$/, "")(inputName)],
              });
              const entityInputName = Option.match(
                Option.fromUndefinedOr(discovered.declaration),
                {
                  onNone: () =>
                    Str.replace(/Schema$/, "EntitySchema")(inputName),
                  onSome: () =>
                    `${provider}${name}DeclarationPropsEntitySchema`,
                },
              );
              module.addImportDeclaration({
                moduleSpecifier: `../resourceInputs/${entityInputName}.js`,
                isTypeOnly: true,
                namedImports: [Str.replace(/Schema$/, "")(entityInputName)],
              });

              module.addImportDeclarations([
                {
                  moduleSpecifier: "../resourceOutputs.js",
                  namedImports: [
                    `${provider}${name}OutputsSchema`,
                    { name: `${provider}${name}Outputs`, isTypeOnly: true },
                  ],
                },
                {
                  moduleSpecifier: `../${create.client}.js`,
                  namedImports: [
                    `${create.name}Input`,
                    { name: `${create.name}Output`, isTypeOnly: true },
                  ],
                },
                {
                  moduleSpecifier: `../${read.client}.js`,
                  isTypeOnly: true,
                  namedImports: [`${read.name}Input`, `${read.name}Output`],
                },
              ]);

              module.addImportDeclarations(
                Arr.map(update, (operation) => ({
                  moduleSpecifier: `../${operation.client}.js`,
                  namedImports: [
                    `${operation.name}Input`,
                    { name: `${operation.name}Output`, isTypeOnly: true },
                  ],
                })),
              );

              yield* declarations.emitOutputProjection(
                module,
                resource,
                factory.createTypeReferenceNode(`${create.name}Output`),
              );

              yield* clients.emitReadInputBinding(module, resource, read);

              yield* clients.emitResourceClient(
                module,
                resource,
                create,
                read,
                Arr.head(update).pipe(Option.getOrUndefined),
              );

              yield* entities.emitResourceDeclaration(
                module,
                resource,
                factory.createTypeReferenceNode(
                  Str.replace(/Schema$/, "")(entityInputName),
                ),
                "stripe",
                "nomoss/core/resource/resourceOutputBinding",
              );
            }),
          ),
          Match.when("JsonSchema", () =>
            Effect.gen(function* () {
              const [provider, , name] = Str.split(resource.typeName, "::");
              const propsSchema = yield* Option.fromUndefinedOr(
                resource.propsSchema,
              ).pipe(Effect.fromOption);
              const entitySchema = Str.replace(
                /Schema$/,
                "EntitySchema",
              )(propsSchema);
              const entityType = Str.replace(/Schema$/, "")(entitySchema);

              module.addImportDeclarations([
                {
                  moduleSpecifier: `../resourceInputs/${entitySchema}.js`,
                  isTypeOnly: true,
                  namedImports: [entityType],
                },
                {
                  moduleSpecifier: "../resourceOutputs.js",
                  namedImports: [
                    `${provider}${name}OutputsSchema`,
                    { name: `${provider}${name}Outputs`, isTypeOnly: true },
                  ],
                },
              ]);

              yield* entities.emitResourceDeclaration(
                module,
                resource,
                factory.createTypeReferenceNode(entityType),
                "stripe",
                "nomoss/core/resource/resourceOutputBinding",
              );
            }),
          ),
          Match.orElse(() =>
            Effect.fail(
              new ResourceSourceInvalid({
                typeName: resource.typeName,
                message:
                  "Stripe bindings require an OpenAPI or JSON Schema source",
              }),
            ),
          ),
        );

        const generated: SourceFile = module;

        return generated;
      });

      /**
       * The emitFileCommandRegistrations service method lets generated local
       * resources use the stack's command dispatch alongside provider resources.
       * Each registration supplies the file policy with validators for resolved
       * properties, published content, and saved outputs. The returned identifiers
       * compose into the generated command Layer. Missing schema or path
       * selections fail emission before publication.
       */
      const emitFileCommandRegistrations = Effect.fn(
        "StripeResourceBindingsEmitter.emitFileCommandRegistrations",
      )(function* (
        module: SourceFile,
        resources: ReadonlyArray<ResourceOutputCatalog>,
      ) {
        const files = Arr.filter(
          resources,
          (resource) => resource.file !== undefined,
        );

        const registrations = yield* Effect.forEach(
          files,
          Effect.fnUntraced(function* (resource) {
            const [provider, , name] = Str.split(resource.typeName, "::");
            const propsSchema = yield* Option.fromUndefinedOr(
              resource.propsSchema,
            ).pipe(Effect.fromOption);
            const documentSchema = yield* Option.fromUndefinedOr(
              resource.documentSchema,
            ).pipe(Effect.fromOption);
            const file = yield* Option.fromUndefinedOr(resource.file).pipe(
              Effect.fromOption,
            );
            const registrationName = `stripe${name}ResourceCommandMetadataLayer`;

            module.addImportDeclarations([
              {
                moduleSpecifier: `./resourceInputs/${propsSchema}.js`,
                namedImports: [propsSchema],
              },
              {
                moduleSpecifier: `./resourceInputs/${documentSchema}.js`,
                namedImports: [documentSchema],
              },
              {
                moduleSpecifier: "./resourceOutputs.js",
                namedImports: [`${provider}${name}OutputsSchema`],
              },
            ]);

            const definition = factory.createObjectLiteralExpression(
              [
                property("propsSchema", identifier(propsSchema)),
                property("documentSchema", identifier(documentSchema)),
                property(
                  "outputsSchema",
                  identifier(`${provider}${name}OutputsSchema`),
                ),
                property("file", jsonExpression(file)),
              ],
              true,
            );

            module.addVariableStatement({
              leadingTrivia: (writer) => writer.blankLine(),
              declarationKind: VariableDeclarationKind.Const,
              declarations: [
                {
                  name: registrationName,
                  initializer: print(
                    call(identifier("jsonFileResourcePolicyRegistration"), [
                      definition,
                    ]),
                  ),
                },
              ],
            });

            const registration: ts.Identifier = identifier(registrationName);

            return registration;
          }),
        );

        module.addImportDeclarations(
          Option.some({
            moduleSpecifier: "nomoss/providers/file",
            namedImports: ["jsonFileResourcePolicyRegistration"],
          }).pipe(
            Option.filter(() => files.length > 0),
            Option.toArray,
          ),
        );

        const emitted: ReadonlyArray<ts.Identifier> = registrations;

        return emitted;
      });

      /**
       * Publish the Layer with the operation clients generated from the same
       * catalog. A selected operation without its client fails generation
       * so a stack never receives an incomplete command registration.
       *
       * @see ../../openapi-source.json (resourceHints)
       * @see ../../../../refs/effect/packages/effect/src/Layer.ts (mergeAll)
       */
      const emitResourceCommandLayer = Effect.fn(
        "StripeResourceBindingsEmitter.emitResourceCommandLayer",
      )(function* (
        project: Project,
        resources: ReadonlyArray<ResourceOutputCatalog>,
        operations: ReadonlyArray<StripeOpenApiInvocation>,
      ) {
        const module = project.createSourceFile("resourceCommands.ts");
        module.addImportDeclaration({
          moduleSpecifier: "effect",
          namedImports: ["Layer"],
        });

        const executable = Arr.flatMap(resources, (resource) =>
          Option.fromUndefinedOr(resource.operations).pipe(
            Option.filter(() => resource.source.format === "OpenApi"),
            Option.map((bindings) => ({ resource, bindings })),
            Option.toArray,
          ),
        );

        const usesReadCatalog = Arr.some(executable, ({ resource }) =>
          Predicate.isNotUndefined(resource.observedProperties),
        );
        module.addImportDeclarations(
          Match.value(usesReadCatalog).pipe(
            Match.when(true, () => [
              {
                moduleSpecifier: "./resourceCatalog.js",
                namedImports: ["stripeResourceCatalog"],
              },
            ]),
            Match.orElse(() => []),
          ),
        );

        const policies = yield* Effect.forEach(
          executable,
          ({ resource, bindings }) =>
            emitStripePolicyDefinition(module, resource, bindings, operations),
        );

        const fileRegistrations = yield* emitFileCommandRegistrations(
          module,
          resources,
        );

        const stripeRegistration = emitStripePolicyRegistration(
          module,
          policies,
        );
        const registrations = Option.match(stripeRegistration, {
          onNone: () => fileRegistrations,
          onSome: (stripe) => Arr.prepend(fileRegistrations, stripe),
        });

        emitCommandLayerExport(module, registrations);

        const generated: SourceFile = module;
        return generated;
      });

      /**
       * The emitResourceDeclarations service method connects generated outputs
       * to the application's declaration graph so applied properties expose
       * ordinary values. Every resolved OpenAPI resource receives that
       * connection, including resources with incomplete lifecycle support.
       */
      const emitResourceDeclarations = Effect.fn(
        "StripeResourceBindingsEmitter.emitResourceDeclarations",
      )(function* (
        project: Project,
        resources: ReadonlyArray<ResourceOutputCatalog>,
      ) {
        const module = project.createSourceFile("resourceDeclarations.ts");
        module.addImportDeclarations([
          { moduleSpecifier: "effect", namedImports: ["Effect", "Schema"] },
          {
            moduleSpecifier: "nomoss/core/resource/model",
            isTypeOnly: true,
            namedImports: ["ResourceKey"],
          },
          {
            moduleSpecifier: "nomoss/core/resource/resourceGraphBuilder",
            namedImports: ["ResourceGraphBuilder"],
          },
        ]);

        const selected = Arr.filter(
          resources,
          (resource) =>
            resource.source.format === "OpenApi" ||
            resource.source.format === "JsonSchema",
        );
        const methods = Arr.map(selected, (resource) => {
          const [provider, , name] = Str.split(resource.typeName, "::");
          const requestSchema = Option.match(
            Option.fromUndefinedOr(resource.declaration),
            {
              onNone: () =>
                resource.propsSchema ?? `${provider}${name}PropsSchema`,
              onSome: () => `${provider}${name}DeclarationPropsSchema`,
            },
          );
          const propsSchema = Str.replace(
            /Schema$/,
            "EntitySchema",
          )(requestSchema);
          const propsType = Str.replace(/Schema$/, "")(propsSchema);
          const resourceType = `${provider}${name}Resource`;
          const declarationFactory = `create${provider}${name}Declaration`;
          const outputsSchema = `${provider}${name}OutputsSchema`;
          module.addImportDeclarations([
            {
              moduleSpecifier: `./resourceInputs/${requestSchema}.js`,
              namedImports: [requestSchema],
            },
            {
              moduleSpecifier: `./resourceBindings/${name}.js`,
              namedImports: [
                declarationFactory,
                { name: resourceType, isTypeOnly: true },
              ],
            },
            {
              moduleSpecifier: `./resourceInputs/${propsSchema}.js`,
              namedImports: [
                propsSchema,
                { name: propsType, isTypeOnly: true },
              ],
            },
            {
              moduleSpecifier: "./resourceOutputs.js",
              namedImports: [outputsSchema],
            },
          ]);
          const inputProperties = factory.createTypeLiteralNode([
            factory.createPropertySignature(
              [factory.createModifier(ts.SyntaxKind.ReadonlyKeyword)],
              "logicalId",
              undefined,
              factory.createKeywordTypeNode(ts.SyntaxKind.StringKeyword),
            ),
            factory.createPropertySignature(
              [factory.createModifier(ts.SyntaxKind.ReadonlyKeyword)],
              "props",
              undefined,
              Option.match(Option.fromUndefinedOr(resource.declaration), {
                onNone: () => factory.createTypeReferenceNode(propsType),
                onSome: (declaration) =>
                  factory.createIndexedAccessTypeNode(
                    factory.createTypeReferenceNode(propsType),
                    factory.createLiteralTypeNode(
                      literal(declaration.property),
                    ),
                  ),
              }),
            ),
          ]);
          const inputType = Option.match(
            Option.fromUndefinedOr(resource.declaration),
            {
              onNone: () => inputProperties,
              onSome: (declaration) =>
                factory.createIntersectionTypeNode([
                  inputProperties,
                  factory.createTypeReferenceNode("Omit", [
                    factory.createTypeReferenceNode(propsType),
                    factory.createLiteralTypeNode(
                      literal(declaration.property),
                    ),
                  ]),
                ]),
            },
          );
          const declarationProps = Option.match(
            Option.fromUndefinedOr(resource.declaration),
            {
              onNone: () => access(identifier("input"), "props"),
              onSome: (declaration) => {
                const effectImport =
                  module.getImportDeclarationOrThrow("effect");
                Arr.forEach(["Record", "Predicate"], (name) =>
                  Option.getOrElse(
                    Arr.findFirst(
                      effectImport.getNamedImports(),
                      (item) => item.getName() === name,
                    ),
                    () => effectImport.addNamedImport(name),
                  ),
                );

                return call(access(identifier("Record"), "filter"), [
                  factory.createObjectLiteralExpression(
                    [
                      property(
                        print(literal(declaration.property)),
                        access(identifier("input"), "props"),
                      ),
                      ...Arr.map(Record.keys(declaration.properties), (name) =>
                        property(
                          print(literal(name)),
                          access(identifier("input"), name),
                        ),
                      ),
                    ],
                    true,
                  ),
                  access(identifier("Predicate"), "isNotUndefined"),
                ]);
              },
            },
          );
          const method = constant(
            name,
            effectFunction(
              `StripeResources.${name}`,
              [
                factory.createParameterDeclaration(
                  undefined,
                  undefined,
                  "input",
                  undefined,
                  inputType,
                ),
              ],
              [
                constant(
                  "key",
                  factory.createObjectLiteralExpression([
                    property(
                      "logicalId",
                      access(identifier("input"), "logicalId"),
                    ),
                  ]),
                  factory.createTypeReferenceNode("ResourceKey"),
                ),
                constant(
                  "declaration",
                  yieldAll(
                    call(access(identifier("graph"), "resource"), [
                      identifier("key"),
                    ]),
                  ),
                ),
                constant(
                  "props",
                  yieldAll(
                    call(
                      call(
                        access(
                          identifier("Schema"),
                          Option.match(
                            Option.fromUndefinedOr(resource.declaration),
                            {
                              onNone: () => "decodeEffect",
                              onSome: () => "decodeUnknownEffect",
                            },
                          ),
                        ),
                        [
                          call(access(identifier("Schema"), "toType"), [
                            identifier(propsSchema),
                          ]),
                        ],
                      ),
                      [declarationProps],
                    ),
                  ),
                ),
                factory.createExpressionStatement(
                  yieldAll(
                    call(access(identifier("declaration"), "register"), [
                      factory.createObjectLiteralExpression(
                        [
                          property("propsSchema", identifier(propsSchema)),
                          property("outputsSchema", identifier(outputsSchema)),
                          property("requestSchema", identifier(requestSchema)),
                          factory.createShorthandPropertyAssignment("props"),
                        ],
                        true,
                      ),
                    ]),
                  ),
                ),
                constant(
                  "resource",
                  call(identifier(declarationFactory), [
                    identifier("key"),
                    identifier("props"),
                    access(identifier("declaration"), "outputs"),
                  ]),
                  factory.createTypeReferenceNode(resourceType),
                ),
                factory.createReturnStatement(identifier("resource")),
              ],
            ),
          );
          ts.addSyntheticLeadingComment(
            method,
            ts.SyntaxKind.MultiLineCommentTrivia,
            `*\n * The ${name} declaration method registers a managed resource and its\n * dependencies for the stack to apply. Relationship fields accept compatible\n * resource entities before their applied values exist. The returned entity\n * exposes output values after apply through the stack that owns the declaration.\n `,
            true,
          );
          return method;
        });
        module.addVariableStatement({
          isExported: true,
          declarationKind: VariableDeclarationKind.Const,
          docs: [
            {
              description: (writer) =>
                writer
                  .newLine()
                  .writeLine(
                    "The makeStripeResourceDeclarations Effect supplies the declaration methods",
                  )
                  .writeLine(
                    "used by StripeResources. Run it in the stack's shared graph so declarations",
                  )
                  .writeLine(
                    "register schemas in the resource model that will validate applied outputs.",
                  ),
            },
          ],
          declarations: [
            {
              name: "makeStripeResourceDeclarations",
              initializer: print(
                call(access(identifier("Effect"), "gen"), [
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
                          "graph",
                          yieldAll(identifier("ResourceGraphBuilder")),
                        ),
                        ...methods,
                        factory.createReturnStatement(
                          factory.createObjectLiteralExpression(
                            Arr.map(selected, (resource) =>
                              factory.createShorthandPropertyAssignment(
                                Str.split(resource.typeName, "::")[2],
                              ),
                            ),
                            true,
                          ),
                        ),
                      ],
                      true,
                    ),
                  ),
                ]),
              ),
            },
          ],
        });
        Arr.forEach(
          module.getDescendantsOfKind(ts.SyntaxKind.FunctionExpression),
          (operation) =>
            Arr.forEach(
              Arr.dropRight(
                operation
                  .getBody()
                  .asKindOrThrow(ts.SyntaxKind.Block)
                  .getStatements(),
                1,
              ),
              (statement) => statement.appendWhitespace("\n"),
            ),
        );

        const generated: SourceFile = module;

        return generated;
      });

      return {
        emitResourceBindingsModule,
        emitResourceCommandLayer,
        emitFileCommandRegistrations,
        emitResourceDeclarations,
      };
    }),
  },
) {}

export const stripeResourceBindingsEmitterLayer = Layer.effect(
  StripeResourceBindingsEmitter,
  StripeResourceBindingsEmitter.make,
);
