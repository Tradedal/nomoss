import {
  Array as Arr,
  Context,
  Data,
  Effect,
  JsonPointer,
  Layer,
  Match,
  MutableHashMap,
  Option,
  Record,
  Schema,
  String as Str,
  Struct,
} from "effect";
import {
  type SourceFile,
  ts,
  VariableDeclarationKind,
  type VariableStatement,
} from "ts-morph";
import {
  type ResourceSchemaAnnotation,
  ResourceSchemaAnnotationSchema,
} from "../../src/core/resource/model.js";
import type { CloudFormationResourceDefinition } from "../awsResources/awsResourceDefinition.js";
import { AwsResourceTypeScript } from "../awsResources/awsResourceTypeScript.js";
import { ResourceDeclarations } from "../codegen/resourceDeclarations.js";
import { ResourceSourceInvalid } from "../codegen/resourceErrors.js";
import {
  applyResourceRelationships,
  referenceSchema,
  resourceInputReference,
} from "../codegen/resourceInputSchemas.js";
import type { ResourceOutputCatalog } from "../codegen/resourceSchemas.js";
import {
  SchemaCompilation,
  schemaCompilationLayer,
} from "../codegen/schemaCompilation.js";
import { jsonExpression } from "../codegen/typeScriptJson.js";
import {
  access,
  call,
  constant,
  effectFunction,
  identifier,
  literal,
  print,
  printer,
  property,
  yieldAll,
} from "../codegen/typeScriptNodes.js";
import type { AwsServiceResourcePreparation } from "./model.js";

const factory = ts.factory;

class ResourcePattern extends Data.Class<{
  readonly source: string;
  readonly flags: string;
}> {}

const isMember = (node: ts.Expression, owner: string, member: string) =>
  ts.isPropertyAccessExpression(node) &&
  ts.isIdentifier(node.expression) &&
  node.expression.text === owner &&
  node.name.text === member;

const readPattern = (check: ts.CallExpression) =>
  Option.liftPredicate(
    check.arguments,
    (args) =>
      args.length === 1 && isMember(check.expression, "Schema", "isPattern"),
  ).pipe(
    Option.flatMap(Arr.head),
    Option.filter(ts.isNewExpression),
    Option.filter(({ expression }) =>
      isMember(expression, "globalThis", "RegExp"),
    ),
    Option.flatMap(({ arguments: args }) => Option.fromUndefinedOr(args)),
    Option.filter((args) => args.length === 2),
    Option.flatMap(([source, flags]) =>
      Option.all({
        source: Option.liftPredicate(source, ts.isStringLiteralLike).pipe(
          Option.map(({ text }) => text),
        ),
        flags: Option.liftPredicate(flags, ts.isStringLiteralLike).pipe(
          Option.map(({ text }) => text),
        ),
      }),
    ),
    Option.map((pattern) => new ResourcePattern(pattern)),
  );

/**
 * Applications using the AwsServiceResourceDeclarations service declare entities
 * with core resource identities and applied state. Registry constraints govern
 * resolved provider requests; declaration inputs additionally accept entities at
 * positions identified by imported relationships.
 */
export class AwsServiceResourceDeclarations extends Context.Service<AwsServiceResourceDeclarations>()(
  "nomoss/tools/awsServiceResources/resourceDeclarations/AwsServiceResourceDeclarations",
  {
    make: Effect.gen(function* () {
      const schemas = yield* AwsResourceTypeScript;
      const entities = yield* ResourceDeclarations;
      const compilation = yield* SchemaCompilation;

      /**
       * The emitRegistration service method adds a declaration function that
       * registers canonical schemas and returns an entity before provider I/O.
       * Its output accessors read the shared stack's applied state.
       */
      const emitRegistration = Effect.fn(
        "AwsServiceResourceDeclarations.emitRegistration",
      )((module: SourceFile, name: string) =>
        Effect.sync(() => {
          // Declaration callers supply a logical identity and properties before
          // provider execution. The generated signature uses the entity-aware
          // property type so dependencies can be declared before outputs exist.
          const inputType = factory.createTypeLiteralNode([
            factory.createPropertySignature(
              undefined,
              "logicalId",
              undefined,
              factory.createKeywordTypeNode(ts.SyntaxKind.StringKeyword),
            ),
            factory.createPropertySignature(
              undefined,
              "props",
              undefined,
              factory.createTypeReferenceNode(`${name}Props`),
            ),
          ]);

          const input = factory.createParameterDeclaration(
            undefined,
            undefined,
            "input",
            undefined,
            inputType,
          );

          const key = factory.createObjectLiteralExpression([
            property("logicalId", access(identifier("input"), "logicalId")),
          ]);

          // Resource registration keeps declaration, request, and output schemas
          // together. Core can then validate references before execution and
          // resolved provider values before saving an applied resource.
          const registration = factory.createObjectLiteralExpression(
            [
              property("propsSchema", identifier(`${name}PropsSchema`)),
              property("requestSchema", identifier(`${name}RequestSchema`)),
              property("outputsSchema", identifier(`${name}OutputsSchema`)),
              factory.createShorthandPropertyAssignment("props"),
            ],
            true,
          );

          const resourceHandle = call(access(identifier("graph"), "resource"), [
            identifier("key"),
          ]);

          const propsDecoder = call(
            access(identifier("Schema"), "decodeEffect"),
            [identifier(`${name}PropsSchema`)],
          );
          const decodeProps = call(propsDecoder, [
            access(identifier("input"), "props"),
          ]);

          const registerEntity = call(
            access(identifier("declaration"), "registerEntity"),
            [identifier(`${name}ResourceTypeSchema`), registration],
          );

          const createEntity = call(identifier(`create${name}Declaration`), [
            identifier("key"),
            identifier("props"),
            access(identifier("declaration"), "outputs"),
          ]);

          // Generated declarations decode properties before registering the
          // entity. Output getters bind to the owning declaration's state so
          // application outputs observe the values saved by that stack.
          const statements = [
            constant("graph", yieldAll(identifier("ResourceGraphBuilder"))),
            constant(
              "key",
              key,
              factory.createTypeReferenceNode("ResourceKey"),
            ),
            constant("declaration", yieldAll(resourceHandle)),
            constant("props", yieldAll(decodeProps)),
            factory.createExpressionStatement(yieldAll(registerEntity)),
            constant(
              "resource",
              createEntity,
              factory.createTypeReferenceNode(`${name}Resource`),
            ),
            factory.createReturnStatement(identifier("resource")),
          ];

          const method = effectFunction(name, [input], statements);

          const declaration: VariableStatement = module.addVariableStatement({
            isExported: true,
            declarationKind: VariableDeclarationKind.Const,
            docs: [
              {
                description: `The ${name} resource factory registers a validated declaration in the\nstack graph. Its outputs become available after apply saves the resource.`,
              },
            ],
            declarations: [{ name, initializer: print(method) }],
          });

          const body = declaration.getFirstDescendantByKindOrThrow(
            ts.SyntaxKind.Block,
          );

          Arr.forEach(Arr.drop(body.getStatements(), 1), (statement) =>
            statement.prependWhitespace("\n"),
          );

          declaration.formatText();

          return declaration;
        }),
      );

      /**
       * The renderResource service method returns a native resource module
       * whose writable properties and outputs come from the selected Registry
       * definition. Create-only properties retain their replacement rule in
       * saved metadata. An omitted replacement strategy uses the Registry's
       * create-then-delete default. Imported metadata identifies entity inputs,
       * including those inside arrays. Several output choices for the same
       * source type are retained in the generated relationship issues and keep
       * their ordinary provider input type until a mapping is reviewed.
       * The output binding import must resolve from the module's publication
       * directory. The caller validates and publishes the returned source.
       */
      const renderResource = Effect.fn(
        "AwsServiceResourceDeclarations.renderResource",
      )(function* (
        prepared: Pick<
          AwsServiceResourcePreparation,
          "definition" | "outputCatalog" | "metadata"
        > & {
          readonly relationshipValuePrefixes: Readonly<Record<string, string>>;
          readonly stateSecretOutputKeys?: ReadonlyArray<string>;
          readonly stableOutputsOnUpdate?: ResourceSchemaAnnotation["stableOutputsOnUpdate"];
        },
        outputBindingModule: string,
      ) {
        const registry = prepared.definition;
        const typeName = registry.typeName;

        const resourceMetadata = yield* Arr.findFirst(
          prepared.metadata.resources,
          (resource) => resource.definition.typeName === typeName,
        ).pipe(Effect.fromOption);

        const [provider, service, resource] = Str.split(typeName, "::");

        const name = `${provider}${resource}`;
        const serviceId = Str.toLowerCase(service);
        const resourceId = Str.toLowerCase(resource);

        // Native resource identities use the service and resource names in the
        // Registry type. Output classifications retain the selected Registry
        // paths so core reads the provider's saved model consistently.
        const catalog: ResourceOutputCatalog = {
          ...prepared.outputCatalog,
          resource: resourceId,
          createOnlyProperties: registry.createOnlyProperties,
          writeOnlyProperties: registry.writeOnlyProperties,
        };

        const definition: CloudFormationResourceDefinition = {
          registry,
          cloudFormationRelationships: {},
          outputCatalog: catalog,
        };

        // The replacement rule uses the precise field from the Registry. A
        // change to a Pipe's starting position replaces it, while a change
        // to a sibling setting can still use the update operation.
        // See ../../refs/cloudformation-resource-schema/README.md (createOnlyProperties)
        // and ../../refs/effect/packages/effect/src/JsonPointer.ts (parseUriFragment).
        const replacementProperties = yield* Effect.forEach(
          registry.createOnlyProperties,
          (path) => {
            const parsed = JsonPointer.parseUriFragment(`#${path}`);
            const pointer = Option.fromUndefinedOr(parsed);

            return pointer.pipe(
              Effect.fromOption(
                () =>
                  new ResourceSourceInvalid({
                    typeName,
                    message: `Create-only path ${path} is not a valid Registry JSON pointer`,
                  }),
              ),
              Effect.filterOrFail(
                (segments) => {
                  const selectsProperty =
                    segments.length >= 2 && segments[0] === "properties";
                  const propertyExists = Record.has(
                    registry.properties,
                    segments[1],
                  );

                  return (
                    selectsProperty &&
                    propertyExists &&
                    !Arr.contains(segments, "*")
                  );
                },
                () =>
                  new ResourceSourceInvalid({
                    typeName,
                    message: `Create-only path ${path} must select a declared property without a wildcard`,
                  }),
              ),
              Effect.map(Arr.drop(1)),
            );
          },
        );

        // Registry replacement order controls whether core can keep the old
        // resource until creation succeeds. Absent source metadata uses the
        // Registry default, and only create-only fields trigger this rule.
        const replacementStrategy =
          registry.replacementStrategy ?? "create_then_delete";

        const replacementOrder = Match.value(replacementStrategy).pipe(
          Match.when("delete_then_create", () => "destroyBeforeCreate"),
          Match.when("create_then_delete", () => "createBeforeDestroy"),
          Match.exhaustive,
        );

        const metadata: ResourceSchemaAnnotation = {
          provider: "aws",
          service: serviceId,
          resource: resourceId,
          operation: "create",
          stateSecretOutputKeys: prepared.stateSecretOutputKeys ?? [],
          primaryIdentifier: registry.primaryIdentifier,
        };

        const outputMetadata = Option.match(
          Option.fromUndefinedOr(prepared.stableOutputsOnUpdate),
          {
            onNone: () => metadata,
            onSome: (stableOutputsOnUpdate) =>
              Struct.assign(metadata, { stableOutputsOnUpdate }),
          },
        );

        const selectedMetadata = Arr.match(replacementProperties, {
          onEmpty: () => outputMetadata,
          onNonEmpty: (properties) =>
            Struct.assign(outputMetadata, {
              replacement: {
                order: replacementOrder,
                properties,
              },
            }),
        });

        const annotation: ResourceSchemaAnnotation =
          yield* Schema.decodeUnknownEffect(ResourceSchemaAnnotationSchema)(
            selectedMetadata,
          );

        const module = schemas.createModule();
        const coreImport = module.getImportDeclarationOrThrow("nomoss/core");

        coreImport.addNamedImports([
          "ResourceEntity",
          "ResourceReferenceSchema",
        ]);

        // A resource reference names a source type and one output to read.
        // When AWS suggests several outputs for the same type, publish the
        // choices for review and retain the ordinary provider input.
        const targetsByProperty = Arr.map(
          resourceMetadata.relationships,
          (relationship) => ({
            propertyPath: relationship.propertyPath,
            byType: Arr.groupBy(
              relationship.targets,
              (target) => target.typeName,
            ),
          }),
        );

        const relationshipIssues = Arr.flatMap(
          targetsByProperty,
          ({ propertyPath, byType }) => {
            const ambiguous = Arr.filter(
              Record.toEntries(byType),
              ([, targets]) => targets.length > 1,
            );
            return Arr.map(ambiguous, ([sourceType, targets]) => ({
              propertyPath,
              sourceType,
              sourceProperties: Arr.map(
                targets,
                (target) => target.propertyPath,
              ),
              message:
                "Choose one of the permitted source properties before using a resource reference",
            }));
          },
        );

        // Each unambiguous source type becomes an entity codec with an output
        // mapping. Core saves that mapping as a dependency and substitutes the
        // selected output at this input position when preparing the request.
        // Different source types remain alternatives at the same position.
        const relationships = Arr.flatMap(
          targetsByProperty,
          ({ propertyPath, byType }) => {
            const unambiguous = Arr.filter(
              Record.values(byType),
              (targets) => targets.length === 1,
            );
            const references = Arr.map(unambiguous, ([target]) => {
              const [, service, resource] = Str.split(target.typeName, "::");
              const identity = Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal(Str.toLowerCase(service)),
                resource: Schema.Literal(Str.toLowerCase(resource)),
              });
              const reference = referenceSchema(identity, {
                value: null,
                outputs: [{ source: target.propertyPath, target: [] }],
              });

              return reference.ast;
            });

            return Arr.match(references, {
              onEmpty: () => [],
              onNonEmpty: (references) => [
                {
                  propertyPath,
                  reference: Schema.Union(
                    Arr.map(references, (ast) => Schema.make(ast)),
                  ).ast,
                },
              ],
            });
          },
        );

        // The declaration can carry dependencies where the provider expects
        // values, such as a table name in a Lambda environment entry. The
        // original Registry schema validates those values after resolution.
        // See refs/effect/packages/effect/src/Schema.ts (Record and Union).
        const imported = schemas.importSchemas(definition);

        const propsAst = applyResourceRelationships(
          imported[0].ast,
          relationships,
          { acceptValues: true, deferDictionaryValues: true },
        );

        const code = yield* compilation.compileSchemas(
          [Schema.make(propsAst), imported[1], imported[0]],
          { referencePolicy: resourceInputReference },
        );

        schemas.emitSchemas(module, definition, code, name);
        schemas
          .emitSchema(module, `${name}RequestSchema`, code.codes[2], true)
          .setIsExported(true);

        // API Gateway expects the Route target in the form integrations/<id>.
        // The relationship resolves to an ID, and reads must return that ID
        // for comparison. See refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json
        // (CreateRouteRequest.Target) and refs/effect/packages/effect/src/Schema.ts (decodeTo).
        const codecProperties = yield* Effect.forEach(
          Record.toEntries(prepared.relationshipValuePrefixes),
          Effect.fnUntraced(function* ([field, prefix]) {
            const definition = registry.properties[field];
            const stringProperty =
              typeof definition === "object" && definition?.type === "string";

            const hasRelationship = Arr.some(
              relationships,
              ({ propertyPath }) =>
                Arr.length(propertyPath) === 1 && propertyPath[0] === field,
            );

            const acceptsPrefix = stringProperty && hasRelationship;
            yield* Effect.fail(
              new ResourceSourceInvalid({
                typeName,
                message: `Value prefix for ${field} requires a top-level string property with a resource relationship`,
              }),
            ).pipe(Effect.when(Effect.succeed(!acceptsPrefix)));

            // An object literal treats __proto__ as a prototype setter.
            // A computed name keeps that Registry field as an ordinary property.
            const key = Match.value(field).pipe(
              Match.when("__proto__", () =>
                factory.createComputedPropertyName(literal(field)),
              ),
              Match.orElse(literal),
            );

            const target = identifier("value");
            const startsWithPrefix = call(access(target, "startsWith"), [
              literal(prefix),
            ]);
            const match = identifier("Match");
            const select = call(access(match, "value"), [startsWithPrefix]);
            const arrow = (
              body: ts.Expression,
              params: ReadonlyArray<ts.ParameterDeclaration> = [],
            ) =>
              factory.createArrowFunction(
                undefined,
                undefined,
                params,
                undefined,
                factory.createToken(ts.SyntaxKind.EqualsGreaterThanToken),
                body,
              );
            const getter = (
              whenPrefixed: ts.Expression,
              whenBare: ts.Expression,
            ) =>
              call(access(identifier("SchemaGetter"), "transform"), [
                arrow(
                  call(access(select, "pipe"), [
                    call(access(match, "when"), [
                      factory.createTrue(),
                      arrow(whenPrefixed),
                    ]),
                    call(access(match, "orElse"), [arrow(whenBare)]),
                  ]),
                  [
                    factory.createParameterDeclaration(
                      undefined,
                      undefined,
                      target,
                    ),
                  ],
                ),
              ]);
            const string = access(identifier("Schema"), "String");
            const codec = call(access(string, "pipe"), [
              call(access(identifier("Schema"), "decodeTo"), [
                string,
                factory.createObjectLiteralExpression(
                  [
                    property(
                      "decode",
                      getter(
                        call(access(target, "substring"), [
                          factory.createNumericLiteral(prefix.length),
                        ]),
                        target,
                      ),
                    ),
                    property(
                      "encode",
                      getter(
                        target,
                        call(access(literal(prefix), "concat"), [target]),
                      ),
                    ),
                  ],
                  true,
                ),
              ]),
            ]);

            return factory.createPropertyAssignment(key, codec);
          }),
        );

        Arr.match(codecProperties, {
          onEmpty: () => undefined,
          onNonEmpty: (properties) => {
            module.addImportDeclaration({
              moduleSpecifier: "effect",
              namedImports: ["Match", "SchemaGetter"],
            });

            const codecs = factory.createObjectLiteralExpression(
              properties,
              true,
            );

            module.addVariableStatement({
              isExported: true,
              declarationKind: VariableDeclarationKind.Const,
              leadingTrivia: "\n",
              docs: [
                {
                  description: `The ${name}RelationshipValueCodecs object lets an operation accept bare\nIDs and AWS-prefixed IDs. Reads return the bare ID for comparison with the\ndeclared relationship.`,
                },
              ],
              declarations: [
                {
                  name: `${name}RelationshipValueCodecs`,
                  initializer: print(codecs),
                },
              ],
            });
          },
        });

        module.addVariableStatement({
          isExported: true,
          declarationKind: VariableDeclarationKind.Const,
          leadingTrivia: "\n",
          docs: [
            `The ${name}RelationshipIssues array lists inputs that can use several outputs\nfrom one source type. Each input retains its provider value until a reviewed\nmapping chooses an output.`,
          ],
          declarations: [
            {
              name: `${name}RelationshipIssues`,
              initializer: print(jsonExpression(relationshipIssues)),
            },
          ],
        });

        // Core reads identity and replacement rules from the property schema's
        // annotation. The exported metadata and annotated schema share one
        // value so declaration registration supplies the same rules to planning.
        const props = module.getVariableDeclarationOrThrow(
          `${name}PropsSchema`,
        );
        const propsStatement = props.getVariableStatementOrThrow();

        const metadataFactory = access(
          identifier("ResourceSchemaAnnotationSchema"),
          "make",
        );
        const metadataValue = call(metadataFactory, [
          jsonExpression(annotation),
        ]);

        module.insertVariableStatement(propsStatement.getChildIndex(), {
          isExported: true,
          declarationKind: VariableDeclarationKind.Const,
          declarations: [
            {
              name: `${name}ResourceSchema`,
              initializer: print(metadataValue),
            },
          ],
        });

        const propsSchema = props.getInitializerOrThrow().compilerNode;

        const annotatedProps = call(identifier("annotateResourceSchema"), [
          propsSchema,
          identifier(`${name}ResourceSchema`),
        ]);

        props.setInitializer(
          printer.printNode(
            ts.EmitHint.Expression,
            annotatedProps,
            module.compilerNode,
          ),
        );
        propsStatement.prependWhitespace("\n");

        // The resource declaration's getters use Registry output mappings to
        // find values that become available after the stack saves the resource.
        yield* entities.emitResourceDeclaration(
          module,
          catalog,
          factory.createTypeReferenceNode(`${name}Props`),
          "aws",
          outputBindingModule,
          { outputReferences: true },
        );

        yield* emitRegistration(module, name);

        module
          .getVariableDeclarationOrThrow(`${name}ResourceTypeSchema`)
          .getVariableStatementOrThrow()
          .prependWhitespace("\n");

        module.organizeImports();

        const patterns = MutableHashMap.empty<
          ResourcePattern,
          { readonly name: ts.Identifier; readonly check: ts.CallExpression }
        >();

        // Share the base pattern check across resource schemas. Effect's
        // Filter.annotate returns a new check, so each property keeps its
        // diagnostic. See refs/effect/packages/effect/src/SchemaAST.ts
        // (Filter.annotate and isPattern).
        // TypeScript's template literal node also preserves AWS examples with
        // literal interpolation syntax. See node_modules/ts-morph/lib/ts-morph.d.ts
        // (Node.transform).
        module.transform((traversal) => {
          const node = traversal.visitChildren();

          return Match.value(node).pipe(
            Match.when(ts.isCallExpression, (check) =>
              readPattern(check).pipe(
                Option.map((pattern) =>
                  MutableHashMap.get(patterns, pattern).pipe(
                    Option.getOrElse(() => {
                      const binding = {
                        name: traversal.factory.createUniqueName(
                          "resourcePattern",
                        ),
                        check,
                      };
                      MutableHashMap.set(patterns, pattern, binding);

                      return binding;
                    }),
                    (binding) => binding.name,
                  ),
                ),
                Option.getOrElse(() => check),
              ),
            ),
            Match.when(ts.isSourceFile, (source) => {
              const [imports, declarations] = Arr.span(
                source.statements,
                ts.isImportDeclaration,
              );
              const shared = Arr.fromIterable(
                MutableHashMap.values(patterns),
              ).map(({ name, check }) =>
                traversal.factory.createVariableStatement(
                  undefined,
                  traversal.factory.createVariableDeclarationList(
                    [
                      traversal.factory.createVariableDeclaration(
                        name,
                        undefined,
                        undefined,
                        check,
                      ),
                    ],
                    ts.NodeFlags.Const,
                  ),
                ),
              );

              return traversal.factory.updateSourceFile(source, [
                ...imports,
                ...shared,
                ...declarations,
              ]);
            }),
            Match.when(ts.isStringLiteral, (literal) =>
              Match.value(Str.includes("${")(literal.text)).pipe(
                Match.when(true, () =>
                  traversal.factory.createNoSubstitutionTemplateLiteral(
                    literal.text,
                  ),
                ),
                Match.orElse(() => literal),
              ),
            ),
            Match.orElse(() => node),
          );
        });

        const source: string = module.getFullText();

        return { source, annotation, name };
      });

      return { renderResource, emitRegistration };
    }),
  },
) {}

export const awsServiceResourceDeclarationsLayer = Layer.effect(
  AwsServiceResourceDeclarations,
  AwsServiceResourceDeclarations.make,
).pipe(Layer.provide(schemaCompilationLayer));
