import {
  Array as Arr,
  Boolean as Bool,
  Context,
  Effect,
  Layer,
  Match,
  Option,
  Record,
  String as Str,
} from "effect";
import {
  type FunctionDeclaration,
  type GetAccessorDeclarationStructure,
  type OptionalKind,
  type SourceFile,
  ts,
  VariableDeclarationKind,
} from "ts-morph";
import { ResourceTypeSchema } from "../../src/core/resource/model.js";
import type { ProviderId } from "../../src/providers/provider.js";
import { ResourceSourceInvalid } from "./resourceErrors.js";
import type { ResourceOutputCatalog } from "./resourceSchemas.js";
import {
  access,
  call,
  constant,
  expressionArrow,
  identifier,
  literal,
  print,
  property,
  yieldAll,
} from "./typeScriptNodes.js";

const factory = ts.factory;

/**
 * The ResourceDeclarations service gives AWS and Stripe entities the same
 * stack identity contract. A dependent declaration can refer to an entity by
 * that identity before the provider assigns it an ID.
 */
export class ResourceDeclarations extends Context.Service<ResourceDeclarations>()(
  "nomoss/tools/codegen/resourceDeclarations",
  {
    make: Effect.sync(() => {
      /**
       * The registrationStatements method requires the provider's decoder for
       * stack inputs. Apply uses the request schema after it has resolved any
       * references. A mismatch between the declared type and the schema on
       * the graph fails registration before callers can use the entity.
       *
       * @see refs/effect/packages/effect/src/Effect.ts (fn)
       */
      const registrationStatements = (
        name: string,
        propsSchema: string,
        requestSchema: string,
        decodeProps: ts.Expression,
        options: { readonly retainOnDelete?: ts.Expression } = {},
      ) => {
        const key = factory.createObjectLiteralExpression([
          property("logicalId", access("input", "logicalId")),
        ]);
        const registration = factory.createObjectLiteralExpression(
          Arr.appendAll(
            [
              property("propsSchema", identifier(propsSchema)),
              property("requestSchema", identifier(requestSchema)),
              property("outputsSchema", identifier(`${name}OutputsSchema`)),
              factory.createShorthandPropertyAssignment("props"),
              property("lifecycle", access("input", "lifecycle")),
            ],
            Option.fromUndefinedOr(options.retainOnDelete).pipe(
              Option.map((value) => property("retainOnDelete", value)),
              Option.toArray,
            ),
          ),
          true,
        );

        const entity = call(access("declaration", "registerEntity"), [
          identifier(`${name}ResourceTypeSchema`),
          registration,
        ]);
        const resource = call(identifier(`create${name}Declaration`), [
          identifier("entity"),
          identifier("props"),
          access("declaration", "outputs"),
        ]);

        const statements: ReadonlyArray<ts.Statement> = [
          constant("props", yieldAll(decodeProps)),
          constant(
            "declaration",
            yieldAll(call(access("graph", "resource"), [key])),
          ),
          constant("entity", yieldAll(entity)),
          constant(
            "resource",
            resource,
            factory.createTypeReferenceNode(`${name}Resource`),
          ),
          factory.createReturnStatement(identifier("resource")),
        ];

        return statements;
      };

      /**
       * The emitResourceDeclaration service method adds an entity and returns
       * its factory. The catalog must identify the resource used for dispatch,
       * and the module must define an output schema for each catalog field.
       * Resolve the output binding import from the generated file's directory.
       */
      const emitResourceDeclaration = Effect.fn(
        "ResourceDeclarations.emitResourceDeclaration",
      )(function* (
        module: SourceFile,
        resource: ResourceOutputCatalog,
        propsType: ts.TypeNode,
        providerId: ProviderId,
        outputBindingModule: string,
        options: { readonly outputReferences?: boolean } = {},
      ) {
        const [provider, service, name] = Str.split(resource.typeName, "::");

        Option.getOrElse(
          Option.fromUndefinedOr(
            module.getImportDeclaration(outputBindingModule),
          ),
          () =>
            module.addImportDeclaration({
              moduleSpecifier: outputBindingModule,
              isTypeOnly: true,
              namedImports: ["ResourceOutputBinding"],
            }),
        ).setIsTypeOnly(true);

        const effectImport = Option.getOrElse(
          Option.fromUndefinedOr(module.getImportDeclaration("effect")),
          () => module.addImportDeclaration({ moduleSpecifier: "effect" }),
        );
        Option.getOrElse(
          Arr.findFirst(
            effectImport.getNamedImports(),
            (item) => item.getName() === "Schema",
          ),
          () => effectImport.addNamedImport("Schema"),
        );
        const resourceName = yield* Effect.fromOption(
          Option.fromUndefinedOr(resource.resource),
          () =>
            new ResourceSourceInvalid({
              typeName: resource.typeName,
              message: "A resource declaration requires its dispatch identity",
            }),
        );
        const resourceIdentity = ResourceTypeSchema.make({
          provider: providerId,
          service: Str.toLowerCase(service),
          resource: resourceName,
        });
        const resourceClass = `${provider}${name}Resource`;
        const identitySchemaName = `${provider}${name}ResourceTypeSchema`;
        module.addVariableStatement({
          isExported: true,
          declarationKind: VariableDeclarationKind.Const,
          docs: [
            {
              description: (writer) =>
                writer
                  .newLine()
                  .writeLine(
                    `The ${identitySchemaName} schema rejects a graph entry`,
                  )
                  .writeLine(
                    "for a different resource type. Its defaults supply the same type",
                  )
                  .writeLine("when a caller creates a declaration from a key."),
              tags: [
                {
                  tagName: "see",
                  text: "refs/effect/packages/effect/src/Schema.ts (tag)",
                },
              ],
            },
          ],
          declarations: [
            {
              name: identitySchemaName,
              initializer: print(
                call(access(identifier("Schema"), "Struct"), [
                  factory.createObjectLiteralExpression(
                    Arr.map(
                      Record.toEntries(resourceIdentity),
                      ([field, value]) =>
                        factory.createPropertyAssignment(
                          field,
                          call(access(identifier("Schema"), "tag"), [
                            literal(value),
                          ]),
                        ),
                    ),
                  ),
                ]),
              ),
            },
          ],
        });

        const type = `typeof ${identitySchemaName}.Type`;
        const outputs = `${provider}${name}OutputsSchema`;
        const fields = Arr.map(
          Record.toEntries(resource.outputs),
          ([outputName, output]) => {
            const field = access(access(outputs, "fields"), outputName);
            const schema = Match.value(output.required).pipe(
              Match.when(true, () => field),
              Match.orElse(() =>
                call(access("Schema", "requiredKey"), [field]),
              ),
            );

            const value = call(access(factory.createThis(), "readOutput"), [
              literal(outputName),
              schema,
            ]);

            const property: OptionalKind<GetAccessorDeclarationStructure> = {
              name: outputName,
              docs: [
                {
                  description: (writer) =>
                    writer
                      .newLine()
                      .writeLine(
                        `The ${outputName} getter reads the current applied value.`,
                      )
                      .write(
                        "An absent value throws ResourceOutputResolutionMissing.",
                      ),
                },
              ],
              statements: [print(factory.createReturnStatement(value))],
            };

            return property;
          },
        );

        const declarationClass = module.addClass({
          isExported: true,
          name: resourceClass,
          typeParameters: [{ name: "Props", default: print(propsType) }],
          extends: `ResourceDeclaration<${type}, Props>`,
          docs: [
            {
              description: (writer) =>
                writer
                  .newLine()
                  .writeLine(
                    `The ${resourceClass} class lets dependent declarations`,
                  )
                  .write(
                    "refer to this resource before the provider assigns an ID.",
                  ),
            },
          ],
          getAccessors: fields,
        });

        Bool.match(fields.length > 0 && options.outputReferences === true, {
          onFalse: () => undefined,
          onTrue: () => {
            const reference = call(
              access(factory.createThis(), "outputReference"),
              [access(outputs, "fields"), identifier("name")],
            );

            declarationClass.addMethod({
              name: "output",
              typeParameters: [
                { name: "Name", constraint: `keyof typeof ${outputs}.fields` },
              ],
              parameters: [{ name: "name", type: "Name" }],
              docs: [
                {
                  description: (writer) =>
                    writer
                      .newLine()
                      .writeLine(
                        "The output method lets a dependent request select a field",
                      )
                      .write(
                        "before apply can read its value from the current resource.",
                      ),
                },
              ],
              statements: [print(factory.createReturnStatement(reference))],
            });
          },
        });

        const declaration = module.addFunction({
          isExported: true,
          name: `create${provider}${name}Declaration`,
          leadingTrivia: (writer) => writer.blankLine(),
          typeParameters: [{ name: "Props" }],
          parameters: [
            { name: "source", type: `ResourceKey | ResourceEntity<${type}>` },
            { name: "props", type: "Props" },
            {
              name: "binding",
              type: "ResourceOutputBinding",
              hasQuestionToken: true,
            },
          ],
          returnType: `${resourceClass}<Props>`,
          docs: [
            {
              description: (writer) =>
                writer
                  .newLine()
                  .writeLine(
                    `The create${provider}${name}Declaration function takes validated props.`,
                  )
                  .write(
                    "Reading saved outputs requires the owning stack's binding.",
                  ),
            },
          ],
        });

        const fieldsForResource = call(
          access("ResourceDeclaration", "fields"),
          [
            expressionArrow(
              undefined,
              call(access(identitySchemaName, "make"), [
                factory.createObjectLiteralExpression(),
              ]),
            ),
            identifier("source"),
            identifier("props"),
            identifier("binding"),
          ],
        );

        const resourceValue = factory.createNewExpression(
          identifier(resourceClass),
          undefined,
          [identifier("fields")],
        );
        declaration.addStatements([
          print(constant("fields", fieldsForResource)),
          print(factory.createReturnStatement(resourceValue)),
        ]);

        const generated: FunctionDeclaration = declaration;

        return generated;
      });

      /**
       * The refreshResourceDeclaration service method updates an existing
       * binding while retaining its client and output projection. The module
       * must already contain the entity class, its default property type,
       * its identity schema and its factory. The caller validates the returned
       * module before publishing it.
       */
      const refreshResourceDeclaration = Effect.fn(
        "ResourceDeclarations.refreshResourceDeclaration",
      )(function* (
        module: SourceFile,
        resource: ResourceOutputCatalog,
        providerId: ProviderId,
        outputBindingModule: string,
      ) {
        const [provider, , name] = Str.split(resource.typeName, "::");

        const declaration = module.getClassOrThrow(
          `${provider}${name}Resource`,
        );
        const propsType = declaration
          .getTypeParameters()[0]
          .getDefaultOrThrow().compilerNode;

        declaration.remove();

        module.getImportDeclarationOrThrow("nomoss/core/resource/model").set({
          namedImports: [
            "ResourceDeclaration",
            { name: "ResourceEntity", isTypeOnly: true },
            { name: "ResourceKey", isTypeOnly: true },
          ],
        });

        Bool.match(resource.source.format === "JsonSchema", {
          onFalse: () => undefined,
          onTrue: () =>
            module.getImportDeclarationOrThrow("../resourceOutputs.js").set({
              namedImports: [`${provider}${name}OutputsSchema`],
            }),
        });

        module
          .getVariableDeclarationOrThrow(`${provider}${name}ResourceTypeSchema`)
          .getVariableStatementOrThrow()
          .remove();
        module
          .getFunctionOrThrow(`create${provider}${name}Declaration`)
          .remove();

        yield* emitResourceDeclaration(
          module,
          resource,
          propsType,
          providerId,
          outputBindingModule,
        );

        const refreshed: SourceFile = module;

        return refreshed;
      });
      return {
        emitResourceDeclaration,
        refreshResourceDeclaration,
        registrationStatements,
      };
    }),
  },
) {}

export const resourceDeclarationsLayer = Layer.effect(
  ResourceDeclarations,
  ResourceDeclarations.make,
);
