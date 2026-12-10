import {
  Array as Arr,
  Context,
  Effect,
  Layer,
  Match,
  Option,
  Path,
  Record,
  String as Str,
  Tuple,
} from "effect";
import {
  type ImportDeclarationStructure,
  Node,
  type OptionalKind,
  Project,
  QuoteKind,
  type SourceFile,
  ts,
  VariableDeclarationKind,
} from "ts-morph";
import type {
  OperationCatalog,
  OperationMetadata,
} from "../../../codegen/catalogSchemas.js";
import type {
  JsonSchemaResourcePreparation,
  OpenApiResourceCatalog,
  OpenApiResourcePreparation,
  ResourceOutputCatalog,
} from "../../../codegen/resourceSchemas.js";
import type { SchemaModuleEmission } from "../../../codegen/schemaEmitter.js";
import {
  literal,
  namedImport,
  print,
} from "../../../codegen/typeScriptNodes.js";
import type {
  StripeOpenApiInvocation,
  StripeOpenApiSource,
} from "../../model.js";
import { StripeResourceBindingsEmitter } from "../resources/stripeResourceBindingsEmitter.js";
import { StripeResourceInputs } from "../resources/stripeResourceInputs.js";
import { StripeCatalogEmitter } from "./stripeCatalogEmitter.js";
import { StripeClientEmitter } from "./stripeClientEmitter.js";

export const renderSchemaModules = (
  project: Project,
  schemas: SchemaModuleEmission,
) =>
  Arr.map(schemas.modules, ({ name, statements }) =>
    project.createSourceFile(
      name,
      Arr.prependAll(Arr.map(statements, print), [
        "// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.",
        print(namedImport("effect", ["Schema"])),
      ]).join("\n"),
    ),
  );

/**
 * Resource declarations import the same operation contracts as direct client
 * calls. Resolve those imports after compiling declaration inputs so all
 * generated files can be checked together before replacing the client.
 */
export class StripeModuleEmitter extends Context.Service<StripeModuleEmitter>()(
  "nomoss/tools/stripe/generator/modules/stripeModuleEmitter",
  {
    make: Effect.all({
      path: Path.Path,
      catalogEmitter: StripeCatalogEmitter,
      clientEmitter: StripeClientEmitter,
      bindingsEmitter: StripeResourceBindingsEmitter,
      resourceInputs: StripeResourceInputs,
    }).pipe(
      Effect.map(
        ({
          path,
          catalogEmitter,
          clientEmitter,
          bindingsEmitter,
          resourceInputs,
        }) => {
          /**
           * The resolveImports service method lets generated modules use schemas
           * declared in other modules. The caller must first create every schema,
           * including custom schemas for declarations, and supply its owner as a
           * path relative to the project root. The result keeps the supplied module
           * order. References used only in types receive type-only imports. Imports
           * for external runtime services remain the responsibility of their emitters.
           */
          const resolveImports = Effect.fn(
            "StripeModuleEmitter.resolveImports",
          )(function* (
            modules: ReadonlyArray<SourceFile>,
            owners: Readonly<Record<string, string>>,
          ) {
            yield* Effect.forEach(
              modules,
              (module) =>
                Effect.sync(() => {
                  const current = path.relative("/", module.getFilePath());

                  const importedNames = Arr.flatMap(
                    module.getImportDeclarations(),
                    (declaration) =>
                      Arr.map(declaration.getNamedImports(), (binding) =>
                        binding.getName(),
                      ),
                  );

                  const references = Arr.flatMap(
                    module.getDescendantsOfKind(ts.SyntaxKind.Identifier),
                    (node) =>
                      Record.get(owners, node.getText()).pipe(
                        Option.filter(
                          (owner) =>
                            owner !== current &&
                            !Arr.contains(importedNames, node.getText()),
                        ),
                        Option.map((owner) =>
                          Tuple.make(
                            owner,
                            node.getText(),
                            Arr.some(node.getAncestors(), Node.isTypeNode),
                          ),
                        ),
                        Option.toArray,
                      ),
                  );

                  const imports = Arr.map(
                    Record.toEntries(
                      Arr.groupBy(references, ([owner]) => owner),
                    ),
                    ([owner, references]) => {
                      const relative = path.relative(
                        path.dirname(current),
                        owner,
                      );
                      const prefix = Match.value(
                        Str.startsWith(".")(relative),
                      ).pipe(
                        Match.when(true, () => ""),
                        Match.orElse(() => "./"),
                      );

                      const declaration: OptionalKind<ImportDeclarationStructure> =
                        {
                          moduleSpecifier: Str.replaceAll(
                            path.sep,
                            "/",
                          )(
                            Str.replace(/\.ts$/, ".js")(`${prefix}${relative}`),
                          ),
                          namedImports: Arr.map(
                            Arr.dedupe(Arr.map(references, ([, name]) => name)),
                            (name) => ({
                              name,
                              isTypeOnly: Arr.every(
                                Arr.filter(
                                  references,
                                  ([, reference]) => reference === name,
                                ),
                                ([, , typeOnly]) => typeOnly,
                              ),
                            }),
                          ),
                        };

                      return declaration;
                    },
                  );

                  module.addImportDeclarations(imports);
                }),
              { discard: true },
            );

            const resolved: ReadonlyArray<SourceFile> = modules;

            return resolved;
          });

          /**
           * The emitModules service method returns a complete client that callers
           * can inspect before publication changes any files. Supply the schemas
           * and metadata compiled for the selected operations and resources so
           * their callers and resource declarations import the intended validators.
           */
          const emitModules = Effect.fn("StripeModuleEmitter.emitModules")(
            function* (
              source: typeof StripeOpenApiSource.Type,
              catalog: OperationCatalog,
              operations: ReadonlyArray<StripeOpenApiInvocation>,
              schemas: SchemaModuleEmission,
              metadata: ReadonlyArray<OperationMetadata>,
              resources: ReadonlyArray<ResourceOutputCatalog>,
              localResources: ReadonlyArray<JsonSchemaResourcePreparation>,
              resourceCatalog: OpenApiResourceCatalog,
              unresolved: OpenApiResourcePreparation["unresolved"],
            ) {
              const project = new Project({
                useInMemoryFileSystem: true,
                manipulationSettings: { quoteKind: QuoteKind.Double },
              });

              const schemaModules = renderSchemaModules(project, schemas);

              const clients = yield* Effect.forEach(
                Record.toEntries(
                  Arr.groupBy(operations, (operation) => operation.client),
                ),
                ([name, operations]) =>
                  clientEmitter.emitClientModule(project, name, operations),
              );

              /**
               * The configuration module fixes the API version associated with
               * these schemas. An application can change the destination through
               * its transport and retain this version's validation contract.
               */
              const configuration =
                project.createSourceFile("configuration.ts");

              configuration.addVariableStatements(
                Arr.map(
                  Record.toEntries({
                    stripeOpenApiRevision: source.revision,
                    stripeApiVersion: catalog.document.info.version,
                    stripeApiBaseUrl: catalog.document.servers[0].url,
                  }),
                  ([name, value]) => ({
                    isExported: true,
                    declarationKind: VariableDeclarationKind.Const,
                    declarations: [
                      { name, initializer: print(literal(value)) },
                    ],
                  }),
                ),
              );

              const index = project.createSourceFile("index.ts");

              const operationMetadataModule =
                yield* catalogEmitter.emitOperationCatalogModule(
                  project,
                  metadata,
                  operations,
                );

              const resourceMetadataModule =
                yield* catalogEmitter.emitResourceCatalogModule(
                  project,
                  resourceCatalog,
                  resources,
                  unresolved,
                );

              const bindings = yield* Effect.forEach(resources, (resource) =>
                bindingsEmitter.emitResourceBindingsModule(
                  project,
                  resource,
                  operations,
                  resourceCatalog,
                ),
              );

              const commands = yield* bindingsEmitter.emitResourceCommandLayer(
                project,
                resources,
                operations,
              );

              const declarations =
                yield* bindingsEmitter.emitResourceDeclarations(
                  project,
                  resources,
                );

              const inputs = yield* resourceInputs.emitResourceInputModules(
                project,
                catalog,
                resourceCatalog,
                localResources,
              );

              const executableResources = Arr.filter(
                resources,
                (resource) =>
                  resource.operations !== undefined ||
                  resource.source.format === "JsonSchema",
              );

              const roots = Arr.flatMap(executableResources, (resource) => {
                const [provider, , name] = Str.split(resource.typeName, "::");
                const declaration = Option.fromUndefinedOr(
                  resource.declaration,
                ).pipe(
                  Option.map(() => `${provider}${name}DeclarationPropsSchema`),
                  Option.toArray,
                );

                return Arr.prepend(
                  declaration,
                  resource.propsSchema ?? `${provider}${name}PropsSchema`,
                );
              });

              /**
               * The owners map must include schemas for declarations before imports
               * can be resolved. Their references need the same single declaration
               * for each shared model as the provider contracts.
               */
              const inputAssignments = Arr.flatMap(inputs, (module) =>
                Arr.map(module.getVariableDeclarations(), (declaration) =>
                  Tuple.make(
                    declaration.getName(),
                    path.relative("/", module.getFilePath()),
                  ),
                ),
              );

              const owners = Record.union(
                schemas.owners,
                Record.fromEntries(inputAssignments),
                (_, input) => input,
              );

              const modules = Arr.dedupeWith(
                Arr.flatten([
                  schemaModules,
                  clients,
                  inputs,
                  bindings,
                  [commands, declarations],
                ]),
                (left, right) => left.getFilePath() === right.getFilePath(),
              );

              yield* resolveImports(modules, owners);

              const resourceExports = Arr.map(resources, (resource) => ({
                moduleSpecifier: `./resourceBindings/${Str.split(resource.typeName, "::")[2]}.js`,
              }));
              const inputExports = Arr.map(
                Arr.flatMap(roots, (name) => [
                  name,
                  Str.replace(/Schema$/, "EntitySchema")(name),
                ]),
                (name) => ({
                  moduleSpecifier: `./resourceInputs/${name}.js`,
                }),
              );
              const clientNames = Arr.dedupe(
                Arr.map(operations, (operation) => operation.client),
              );
              const clientExports = Arr.map(clientNames, (client) => ({
                moduleSpecifier: `./${client}.js`,
              }));

              const catalogExports = [
                { moduleSpecifier: "./configuration.js" },
                { moduleSpecifier: "./catalog.js" },
                { moduleSpecifier: "./resourceCatalog.js" },
                { moduleSpecifier: "./resourceOutputs.js" },
                { moduleSpecifier: "./resourceCommands.js" },
                { moduleSpecifier: "./resourceDeclarations.js" },
              ];
              const documentExports = Arr.flatMap(localResources, (resource) =>
                Option.fromUndefinedOr(resource.catalog.documentSchema).pipe(
                  Option.map((schema) => ({
                    moduleSpecifier: `./resourceInputs/${schema}.js`,
                  })),
                  Option.toArray,
                ),
              );

              index.addExportDeclarations(
                Arr.flatten([
                  catalogExports,
                  resourceExports,
                  inputExports,
                  documentExports,
                  clientExports,
                ]),
              );

              const generated: ReadonlyArray<SourceFile> = Arr.appendAll(
                modules,
                [
                  operationMetadataModule,
                  resourceMetadataModule,
                  configuration,
                  index,
                ],
              );

              return generated;
            },
          );

          return { resolveImports, emitModules };
        },
      ),
    ),
  },
) {}

export const stripeModuleEmitterLayer = Layer.effect(
  StripeModuleEmitter,
  StripeModuleEmitter.make,
);
