import {
  Array as Arr,
  Boolean as Bool,
  Context,
  Effect,
  Graph,
  Iterable,
  Layer,
  Match,
  MutableHashMap,
  MutableHashSet,
  MutableList,
  Option,
  pipe,
  Record,
  Result,
  type Schema,
  type SchemaRepresentation as SR,
  String as Str,
  Struct,
} from "effect";
import { ts } from "ts-morph";
import { makeSchemaCheckEmitter } from "./schemaCheckEmitter.js";
import {
  emissionError,
  requireValue,
  type SchemaEmissionError,
  type SchemaPath,
  schemaCall,
} from "./schemaEmission.js";
import {
  makeSchemaExpressionEmitter,
  type SchemaExpression,
  schemaMember,
} from "./schemaExpressionEmitter.js";
import {
  access,
  call,
  constant,
  expressionArrow,
  identifier,
  literal,
  namedImport,
  print,
} from "./typeScriptNodes.js";

const factory = ts.factory;

interface SchemaImport {
  readonly module: string;
  readonly name: string;
}

/**
 * A provider declaration can name an imported schema or apply a constructor to
 * one child schema. A call preserves the child's decoded type and can use the
 * representation payload to describe how the provider encodes that type.
 *
 * @see ../../refs/effect/packages/effect/src/SchemaRepresentation.ts (Declaration and RepresentationAnnotation)
 */
export type SchemaConstructor = SchemaImport &
  (
    | { readonly kind: "value" }
    | {
        readonly kind: "call";
        readonly emit?: (
          factoryName: ts.Identifier,
          child: ts.Expression,
          payload: Schema.Json,
          path: SchemaPath,
        ) => Result.Result<ts.Expression, SchemaEmissionError>;
      }
  );

/**
 * Use the roots and reference table from the same Effect representation
 * document. Root keys are the names the provider uses to look up its exports.
 *
 * @see ../../refs/effect/packages/effect/src/SchemaRepresentation.ts (toRepresentations)
 */
export interface SchemaDocument {
  readonly roots: Readonly<Record<string, SR.Representation>>;
  readonly references: SR.References;
}

const rootModule = "schemas.ts";
const patternModule = "schemaPatterns.ts";

interface SchemaModuleLayout {
  readonly referenceModule: (binding: string, projection: string) => string;
  readonly rootModule?: (binding: string, projection: string) => string;
  readonly referencesShareModule?: boolean;
  readonly roots?: Readonly<
    Record<string, { readonly module: string; readonly typeName?: string }>
  >;
}

type Declaration = SchemaExpression & {
  readonly name: string;
  readonly typeName: string;
  readonly file: string;
  readonly deferModel: boolean;
};

/**
 * Counts describe one compilation before bundling. Named exports that use the
 * same initializer count as one validator. Pattern locations include each use
 * of a shared regular expression. Repeated checks report matching payloads for
 * checks that take no child schemas.
 */
export type SchemaEmissionStats = {
  readonly roots: number;
  readonly references: number;
  readonly validators: number;
  readonly deferredValidators: number;
  readonly distinctPatterns: number;
  readonly regexUses: number;
  readonly patterns: ReadonlyArray<{
    readonly source: string;
    readonly flags: string;
    readonly name: string;
    readonly locations: readonly SchemaPath[];
  }>;
  readonly checkUses: number;
  readonly checksByKind: Readonly<Record<string, number>>;
  readonly repeatedChecks: ReadonlyArray<{
    readonly id: string;
    readonly payload: Schema.Json;
    readonly locations: readonly SchemaPath[];
  }>;
};

/**
 * Resolve imports using `owners`, which gives the module for each generated
 * export. Each document in `roots` maps its keys to the validator names.
 * Supply the Effect Schema import in each module before printing.
 */
export interface SchemaModuleEmission {
  readonly roots: Readonly<Record<string, Readonly<Record<string, string>>>>;
  readonly modules: ReadonlyArray<{
    readonly name: string;
    readonly statements: ReadonlyArray<ts.Statement>;
  }>;
  readonly owners: Readonly<Record<string, string>>;
  readonly stats: SchemaEmissionStats;
}

// These representation IDs resolve to public Schema values without a child
// schema. Provider constructors register separately and require one child.
const builtinDeclarations: Readonly<Record<string, string>> = {
  "effect/schema/Date": "Date",
  "effect/schema/Json": "Json",
  "effect/schema/MutableJson": "MutableJson",
  "effect/schema/Uint8Array": "Uint8Array",
};

const exported = (name: string, value: ts.Expression, type?: ts.TypeNode) => {
  const declaration = constant(name, value, type);

  return factory.updateVariableStatement(
    declaration,
    [factory.createModifier(ts.SyntaxKind.ExportKeyword)],
    declaration.declarationList,
  );
};

/**
 * Put nested schema calls inside the annotated initializer so a bundler can
 * discard the entire validator when the application never imports it.
 *
 * @see ../../refs/effect/packages/effect/src/Function.ts (apply)
 */
const initialize = (value: ts.Expression) =>
  pure(
    call(identifier("initializeSchema"), [expressionArrow(undefined, value)]),
  );

/** Reserve this annotation for initializers that a bundler can safely omit. */
const pure = (value: ts.Expression) =>
  ts.addSyntheticLeadingComment(
    value,
    ts.SyntaxKind.MultiLineCommentTrivia,
    " @__PURE__ ",
    false,
  );

/**
 * Provider compilers use the same naming and initialization rules for their
 * validators. Each module has its own name registry, so compiling another
 * module with the same service cannot change its exports.
 */
export class SchemaEmitter extends Context.Service<SchemaEmitter>()(
  "nomoss/tools/codegen/schemaEmitter",
  {
    make: Effect.succeed({
      /**
       * Generate TypeScript declarations for the selected roots and every
       * reference they use. Pass names already claimed by the surrounding
       * module so generated bindings avoid them. A failure identifies the
       * unsupported representation or the validators in an eager cycle.
       * With a layout, roots can keep their public module and payload type name.
       * Model placement receives the allocated TypeScript binding name.
       * Shared models defer dependency reads across modules.
       *
       * @see ../../refs/effect/packages/effect/src/SchemaRepresentation.ts (Representation)
       * @see ../../node_modules/@ts-morph/common/lib/typescript.d.ts (NodeFactory)
       */
      emitSchemaModule: Effect.fn("SchemaEmitter.emitSchemaModule")(function* (
        documents: Readonly<Record<string, SchemaDocument>>,
        constructors: Readonly<Record<string, SchemaConstructor>> = {},
        reserved: readonly string[] = [],
        layout?: SchemaModuleLayout,
      ) {
        const grouped = layout !== undefined;
        // The schema name registry reserves global names because AWS can
        // use names such as String and Proxy for modeled shapes.
        // See docs/development/sdk-schema-emission.md (Verify generated schemas).
        const names = MutableHashSet.fromIterable(
          Arr.appendAll(
            [
              "Schema",
              "Array",
              "Function",
              "ReadonlyArray",
              "Record",
              "Readonly",
              "Proxy",
              "String",
              "apply",
              "initializeSchema",
            ],
            reserved,
          ),
        );
        Bool.match(grouped, {
          onTrue: () => MutableHashSet.add(names, "Fn"),
          onFalse: () => names,
        });
        const deferred = MutableHashSet.empty<string>();
        const deferredTargets = MutableHashSet.empty<string>();
        const imports = MutableHashMap.empty<
          readonly [string, string],
          SchemaImport & { readonly alias: string }
        >();
        const definitions = MutableHashMap.empty<
          string,
          {
            readonly declaration: Declaration;
            readonly dependencies: readonly string[];
          }
        >();
        const compiledReferences = MutableHashSet.empty<string>();

        // The hyphen in `order-id` becomes `_`, so `order-id` and `order_id`
        // must compete for the same binding name.
        const invalidIdentifierCharacter = /[^A-Za-z0-9_$]/gu;

        // Leading digits are valid in a model name. The binding for `2fa`
        // starts with `_` so TypeScript can parse it as an identifier.
        const identifierStart = /^[A-Za-z_$]/u;

        const allocate = (
          source: string,
          suffix = (name: string, index: number) => `${name}_${index}`,
        ) => {
          const base = Str.replace(invalidIdentifierCharacter, "_")(source);
          const initial = Bool.match(identifierStart.test(base), {
            onTrue: () => base,
            onFalse: () => `_${base}`,
          });
          const name = pipe(
            Iterable.range(1),
            Iterable.map((i) =>
              Bool.match(i === 1, {
                onTrue: () => initial,
                onFalse: () => suffix(initial, i),
              }),
            ),
            Iterable.findFirst(
              (candidate) => !MutableHashSet.has(names, candidate),
            ),
            Option.getOrThrow,
          );
          MutableHashSet.add(names, name);

          return name;
        };

        const allocateExport = (source: string) =>
          allocate(source, (name, index) => `${name}${index - 1}`);

        const checks = makeSchemaCheckEmitter(allocate);

        const resolveImport = (entry: SchemaImport) => {
          const key = [entry.module, entry.name] as const;
          const alias = MutableHashMap.get(imports, key).pipe(
            Option.map((value) => value.alias),
            Option.getOrElse(() => allocate(entry.name)),
          );

          MutableHashMap.set(imports, key, { ...entry, alias });

          return identifier(alias);
        };

        const resolveDeclaration = (
          node: SR.Declaration,
          children: readonly SchemaExpression[],
          path: SchemaPath,
        ) => {
          const id = node.representation?.id ?? "<anonymous>";

          return Record.get(constructors, id).pipe(
            Option.match({
              onSome: (entry) =>
                Match.value(entry).pipe(
                  Match.when({ kind: "value" }, (entry) =>
                    Option.liftPredicate(
                      entry,
                      () => children.length === 0,
                    ).pipe(
                      requireValue(path, `${id} takes no schema arguments`),
                      Result.map((entry) => {
                        const value = resolveImport(entry);

                        return {
                          value,
                          type: factory.createTypeQueryNode(
                            factory.createQualifiedName(value, "Type"),
                          ),
                        };
                      }),
                    ),
                  ),
                  Match.when({ kind: "call" }, (entry) =>
                    Arr.head(children).pipe(
                      Option.filter(() => children.length === 1),
                      requireValue(path, `${id} requires one schema`),
                      Result.flatMap((child) => {
                        const factoryName = resolveImport(entry);
                        const value =
                          entry.emit?.(
                            factoryName,
                            child.value,
                            node.representation?.payload ?? null,
                            path,
                          ) ?? Result.succeed(call(factoryName, [child.value]));

                        return Result.map(value, (value) => ({
                          type: child.type,
                          value,
                        }));
                      }),
                    ),
                  ),
                  Match.exhaustive,
                ),
              onNone: () =>
                Record.get(builtinDeclarations, id).pipe(
                  Option.filter(() => children.length === 0),
                  requireValue(path, `Unsupported declaration ${id}`),
                  Result.map(schemaMember),
                ),
            }),
          );
        };

        // A suspended reference still needs a declaration. Schema.suspend reads
        // its target on demand, so only eager references set the initial order.
        // See refs/effect/packages/effect/src/Schema.ts (suspend).
        const compileBinding = Effect.fnUntraced(function* (
          name: string,
          source: SR.Representation,
          path: SchemaPath,
          references: Readonly<Record<string, string>>,
          file = rootModule,
          typeName = name,
          model = false,
        ) {
          const reached = MutableHashSet.empty<string>();
          const eager = MutableHashSet.empty<string>();

          const compile = makeSchemaExpressionEmitter({
            emitCheck: checks.emitCheck,
            defer: () => {
              MutableHashSet.add(deferred, name);
            },
            declaration: resolveDeclaration,
            reference: (id, path, initialize) =>
              Record.get(references, id).pipe(
                requireValue(path, `Unknown schema ${id}`),
                Result.tap((name) => {
                  MutableHashSet.add(reached, id);
                  Bool.match(initialize, {
                    onTrue: () => MutableHashSet.add(eager, name),
                    onFalse: () => MutableHashSet.add(deferredTargets, name),
                  });
                }),
              ),
          });

          const expression = yield* Effect.fromResult(compile(source, path));

          MutableHashMap.set(definitions, name, {
            declaration: {
              name,
              typeName,
              file,
              deferModel:
                model &&
                layout !== undefined &&
                !layout.referencesShareModule &&
                MutableHashSet.size(eager) > 0,
              value: expression.value,
              type: expression.type,
            },
            dependencies: Arr.fromIterable(eager),
          });

          return Arr.fromIterable(reached);
        });

        const roots = yield* Effect.forEach(
          Record.toEntries(documents),
          ([projection, document]) =>
            Effect.gen(function* () {
              // Effect's toRepresentations keeps a reference table per document.
              // Use the published TypeScript spelling for referenced shapes and
              // preserve numbered exports such as EC2's Tag and Tag1 when both
              // projections use the same Smithy name.
              // See refs/effect/packages/effect/src/SchemaRepresentation.ts (toRepresentations).
              const references = Record.map(document.references, (_, name) =>
                allocateExport(Str.capitalize(name)),
              );
              const pending = MutableList.make<string>();
              const roots = yield* Effect.forEach(
                Record.toEntries(document.roots),
                ([source, value]) => {
                  const path = [projection, source];
                  const location = layout?.roots?.[source];
                  const module =
                    location?.module ??
                    layout?.rootModule?.(source, projection);
                  const reuse =
                    module === undefined &&
                    value._tag === "Reference" &&
                    value.$ref === source;

                  return Bool.match(reuse, {
                    onTrue: () =>
                      Record.get(references, source).pipe(
                        requireValue(path, "Missing root reference"),
                        Effect.fromResult,
                        Effect.tap(() =>
                          Effect.sync(() => {
                            MutableList.append(pending, source);
                          }),
                        ),
                      ),
                    onFalse: () =>
                      Effect.gen(function* () {
                        const name = allocateExport(source);
                        const typeName = Option.fromUndefinedOr(
                          location?.typeName,
                        ).pipe(
                          Option.map(allocateExport),
                          Option.getOrElse(() => name),
                        );
                        const dependencies = yield* compileBinding(
                          name,
                          value,
                          path,
                          references,
                          module,
                          typeName,
                        );

                        MutableList.appendAll(pending, dependencies);

                        return name;
                      }),
                  }).pipe(Effect.map((name) => [source, name] as const));
                },
              );

              // A suspended cycle can put a reference back on the queue.
              // Compile the reachable definition the first time it is taken.
              // See refs/effect/packages/effect/src/MutableList.ts (take).
              yield* Effect.whileLoop({
                while: () => pending.length > 0,
                body: () => {
                  const source = MutableList.take(pending);

                  return Option.liftPredicate(
                    source,
                    (source): source is string => source !== MutableList.Empty,
                  ).pipe(
                    Option.map(
                      (source) => [source, references[source]] as const,
                    ),
                    Option.filter(
                      ([, name]) =>
                        !MutableHashSet.has(compiledReferences, name),
                    ),
                    Option.match({
                      onNone: () => Effect.succeed([]),
                      onSome: ([source, name]) => {
                        MutableHashSet.add(compiledReferences, name);

                        return compileBinding(
                          name,
                          document.references[source],
                          [projection, source],
                          references,
                          layout?.referenceModule(name, projection),
                          name,
                          true,
                        );
                      },
                    }),
                  );
                },
                step: (references) => {
                  MutableList.appendAll(pending, references);
                },
              });

              return [projection, Record.fromEntries(roots)] as const;
            }),
        );

        // Graph.topo visits the source of each edge first. Point edges from
        // dependencies to their consumers so generated initializers can read
        // the values they depend on. See refs/effect/packages/effect/src/Graph.ts (topo).
        const graph = Graph.directed<Declaration, undefined>((graph) => {
          const entries = Arr.fromIterable(definitions);
          const indexes = Record.fromEntries(
            Arr.map(entries, ([id, { declaration }]) => [
              id,
              Graph.addNode(graph, declaration),
            ]),
          );

          Arr.forEach(entries, ([id, entry]) =>
            Arr.forEach(entry.dependencies, (source) =>
              Graph.addEdge(graph, indexes[source], indexes[id], undefined),
            ),
          );
        });

        const ordered = yield* Effect.try({
          try: () => Arr.fromIterable(Graph.values(Graph.topo(graph))),
          catch: () => {
            const cycle = Graph.findCycle(graph).pipe(
              Option.map(({ path }) =>
                Arr.getSomes(
                  Arr.map(path, (index) =>
                    Graph.getNode(graph, index).pipe(
                      Option.map(({ name }) => name),
                    ),
                  ),
                ),
              ),
              Option.getOrElse(() => []),
            );

            return emissionError(
              cycle,
              "Eager schema references prevent initialization",
            );
          },
        });

        const checkEmission = checks.finish(
          initialize,
          Bool.match(grouped, {
            onTrue: () => exported,
            onFalse: () => constant,
          }),
        );

        const constructorImports = Arr.fromIterable(
          Iterable.map(MutableHashMap.values(imports), (entry) =>
            factory.createImportDeclaration(
              undefined,
              factory.createImportClause(
                false,
                undefined,
                factory.createNamedImports([
                  factory.createImportSpecifier(
                    false,
                    Option.getOrUndefined(
                      Option.liftPredicate(
                        entry.name,
                        (name) => name !== entry.alias,
                      ).pipe(Option.map(identifier)),
                    ),
                    identifier(entry.alias),
                  ),
                ]),
              ),
              literal(entry.module),
            ),
          ),
        );

        const initializer = Bool.match(grouped, {
          onTrue: () => ({
            imported: factory.createImportDeclaration(
              undefined,
              factory.createImportClause(
                false,
                undefined,
                factory.createNamedImports([
                  factory.createImportSpecifier(
                    false,
                    identifier("Function"),
                    identifier("Fn"),
                  ),
                ]),
              ),
              literal("effect"),
            ),
            apply: access(identifier("Fn"), "apply"),
          }),
          onFalse: () => ({
            imported: namedImport("effect/Function", ["apply"]),
            apply: identifier("apply"),
          }),
        });
        const initializerDeclarations = Arr.match(ordered, {
          onEmpty: () => [],
          onNonEmpty: () => [
            initializer.imported,
            constant(
              "initializeSchema",
              pure(call(initializer.apply, [identifier("undefined")])),
            ),
          ],
        });

        // A validator that participates in a suspended reference needs an
        // explicit type. Readers of other grouped validators can use their
        // inferred payload without emitting its fields a second time.
        // See refs/effect/packages/effect/src/Schema.ts (suspend and Codec).
        const hasDeferredValidators =
          MutableHashSet.size(deferred) > 0 ||
          Arr.some(ordered, ({ deferModel }) => deferModel);
        const validators = MutableHashMap.empty<
          readonly [string, string, string, boolean, boolean],
          string
        >();
        const validatorDeclarations = Arr.map(
          ordered,
          ({ name, typeName, file, deferModel, value, type }) => {
            const needsCodecType =
              deferModel || MutableHashSet.has(deferredTargets, name);
            const codecType = Option.liftPredicate(
              name,
              () => needsCodecType,
            ).pipe(
              Option.map(() =>
                factory.createTypeReferenceNode(
                  factory.createQualifiedName(identifier("Schema"), "Codec"),
                  [factory.createTypeReferenceNode(typeName)],
                ),
              ),
              Option.getOrUndefined,
            );

            const explicitType = Bool.match(grouped, {
              onTrue: () =>
                needsCodecType || MutableHashSet.has(deferred, name),
              onFalse: () => hasDeferredValidators,
            });
            const decodedType = Bool.match(explicitType, {
              onTrue: () => type,
              onFalse: () =>
                factory.createTypeQueryNode(
                  factory.createQualifiedName(identifier(name), "Type"),
                ),
            });

            // Printer.printNode renders each node with its resolved bindings
            // and annotations. Compare those subtrees and the codec annotation
            // so an alias keeps the schema's diagnostics and available methods.
            // The first matching export is already initialized in graph order.
            // See node_modules/@ts-morph/common/lib/typescript.d.ts (Printer).
            const key = [
              file,
              print(value),
              print(type),
              needsCodecType,
              deferModel,
            ] as const;
            const initializer = MutableHashMap.get(validators, key).pipe(
              Option.match({
                onNone: () => {
                  MutableHashMap.set(validators, key, name);

                  // Mutually importing model groups can load in either order.
                  // Schema.suspend waits until decoding to read their bindings.
                  // See refs/effect/packages/effect/src/Schema.ts (suspend).
                  return {
                    usesInitializer: !deferModel,
                    value: Bool.match(deferModel, {
                      onTrue: () =>
                        pure(
                          schemaCall("suspend", [
                            expressionArrow(undefined, value, codecType),
                          ]),
                        ),
                      onFalse: () => initialize(value),
                    }),
                  };
                },
                onSome: (name) => ({
                  value: identifier(name),
                  usesInitializer: false,
                }),
              }),
            );

            return {
              name,
              typeName,
              file,
              usesInitializer: initializer.usesInitializer,
              statements: [
                exported(name, initializer.value, codecType),
                factory.createTypeAliasDeclaration(
                  [factory.createModifier(ts.SyntaxKind.ExportKeyword)],
                  typeName,
                  undefined,
                  decodedType,
                ),
              ],
            };
          },
        );

        const modules = Arr.map(
          Record.toEntries(
            Arr.groupBy(validatorDeclarations, ({ file }) => file),
          ),
          ([name, declarations]) => ({
            name,
            statements: Arr.flatten([
              constructorImports,
              Bool.match(grouped, {
                onTrue: () =>
                  Bool.match(
                    Arr.some(
                      declarations,
                      ({ usesInitializer }) => usesInitializer,
                    ),
                    {
                      onTrue: () => initializerDeclarations,
                      onFalse: () => [],
                    },
                  ),
                onFalse: () =>
                  Arr.appendAll(
                    initializerDeclarations,
                    checkEmission.statements,
                  ),
              }),
              Arr.flatMap(declarations, ({ statements }) => statements),
            ]),
          }),
        );

        const patternFiles = Option.toArray(
          Option.liftPredicate(
            {
              name: patternModule,
              statements: Arr.appendAll(
                initializerDeclarations,
                checkEmission.statements,
              ),
            },
            () => grouped && Arr.isReadonlyArrayNonEmpty(checkEmission.names),
          ),
        );

        const owners = Record.fromEntries([
          ...Arr.flatMap(
            validatorDeclarations,
            ({ name, typeName, file }) =>
              [
                [name, file],
                [typeName, file],
              ] as const,
          ),
          ...Arr.flatMap(patternFiles, ({ name }) =>
            Arr.map(checkEmission.names, (binding) => [binding, name] as const),
          ),
        ]);

        const schemaModule: SchemaModuleEmission = {
          roots: Record.fromEntries(roots),
          modules: Arr.appendAll(modules, patternFiles),
          owners,
          stats: Struct.assign(
            {
              roots: Arr.reduce(
                roots,
                0,
                (total, [, names]) => total + Record.size(names),
              ),
              references: MutableHashSet.size(compiledReferences),
              validators: MutableHashMap.size(validators),
              deferredValidators: Arr.filter(
                ordered,
                ({ name, deferModel }) =>
                  deferModel || MutableHashSet.has(deferred, name),
              ).length,
            },
            checkEmission.stats,
          ),
        };

        return schemaModule;
      }),
    }),
  },
) {}

/** Supply this Layer to provider compilers that need TypeScript nodes for schema comparisons. */
export const schemaEmitterLayer = Layer.effect(
  SchemaEmitter,
  SchemaEmitter.make,
);
