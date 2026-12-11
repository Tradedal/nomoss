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
  Scope,
  type SourceFile,
  ts,
  VariableDeclarationKind,
} from "ts-morph";
import { ResourceTypeSchema } from "../../src/core/resource/model.js";
import type { ProviderId } from "../../src/providers/provider.js";
import { ResourceSourceInvalid } from "./resourceErrors.js";
import type { ResourceOutputCatalog } from "./resourceSchemas.js";
import { jsonExpression } from "./typeScriptJson.js";
import {
  access,
  call,
  constant,
  identifier,
  literal,
  print,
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
              namedImports: ["ResourceOutputBinding"],
            }),
        );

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
        const resourceName = yield* Option.fromUndefinedOr(
          resource.resource,
        ).pipe(
          Effect.fromOption,
          Effect.mapError(
            () =>
              new ResourceSourceInvalid({
                typeName: resource.typeName,
                message:
                  "A resource declaration requires its dispatch identity",
              }),
          ),
        );
        const resourceIdentity = ResourceTypeSchema.make({
          provider: providerId,
          service: Str.toLowerCase(service),
          resource: resourceName,
        });
        const identityType: ts.TypeLiteralNode = factory.createTypeLiteralNode(
          Arr.map(Record.toEntries(resourceIdentity), ([field, value]) =>
            factory.createPropertySignature(
              [factory.createModifier(ts.SyntaxKind.ReadonlyKeyword)],
              field,
              undefined,
              factory.createLiteralTypeNode(literal(value)),
            ),
          ),
        );
        const entityType: ts.TypeReferenceNode =
          factory.createTypeReferenceNode("ResourceEntity", [identityType]);
        const identitySchemaName = `${provider}${name}ResourceTypeSchema`;
        module.addVariableStatement({
          isExported: true,
          declarationKind: VariableDeclarationKind.Const,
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
                          call(access(identifier("Schema"), "Literal"), [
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

        const resultType = factory.createTypeReferenceNode(
          `${provider}${name}Resource`,
          [factory.createTypeReferenceNode("Props")],
        );

        const fields = Arr.map(
          Record.toEntries(resource.outputs),
          ([outputName, output]) => {
            const field = factory.createPropertyAccessExpression(
              factory.createPropertyAccessExpression(
                identifier(`${provider}${name}OutputsSchema`),
                "fields",
              ),
              outputName,
            );

            const schema = Match.value(output.required).pipe(
              Match.when(true, () => field),
              Match.orElse(() =>
                factory.createCallExpression(
                  factory.createPropertyAccessExpression(
                    identifier("Schema"),
                    "requiredKey",
                  ),
                  undefined,
                  [field],
                ),
              ),
            );

            const outputType = factory.createIndexedAccessTypeNode(
              factory.createTypeReferenceNode("Required", [
                factory.createTypeReferenceNode(`${provider}${name}Outputs`),
              ]),
              factory.createLiteralTypeNode(literal(outputName)),
            );
            const property: OptionalKind<GetAccessorDeclarationStructure> = {
              name: outputName,
              returnType: print(outputType),
              docs: [
                {
                  description: (writer) =>
                    writer
                      .newLine()
                      .writeLine(
                        `The ${outputName} getter reads the value from the stack's saved outputs.`,
                      )
                      .write(
                        "It throws ResourceOutputResolutionMissing if the value is not available.",
                      ),
                },
              ],
              statements: [
                print(
                  constant(
                    "value",
                    call(access(identifier("ResourceOutputBinding"), "value"), [
                      access(factory.createThis(), "binding"),
                      access(factory.createThis(), "key"),
                      literal(outputName),
                      schema,
                    ]),
                    outputType,
                  ),
                ),
                print(factory.createReturnStatement(identifier("value"))),
              ],
            };
            return property;
          },
        );

        const declarationClass = module.addClass({
          isExported: true,
          name: `${provider}${name}Resource`,
          typeParameters: [{ name: "Props", default: print(propsType) }],
          extends: print(entityType),
          docs: [
            {
              description: (writer) =>
                writer
                  .newLine()
                  .writeLine(
                    `The ${provider}${name}Resource class identifies a declaration by its stack key.`,
                  )
                  .write(
                    "Use the entity in fields that accept this resource type before it has a provider ID.",
                  ),
            },
          ],
          ctors: [
            {
              parameters: [
                { name: "key", type: "ResourceKey" },
                { name: "props", type: "Props", isReadonly: true },
                {
                  name: "binding",
                  type: "ResourceOutputBinding",
                  hasQuestionToken: true,
                  scope: Scope.Private,
                  isReadonly: true,
                },
              ],
              statements: [
                print(
                  factory.createExpressionStatement(
                    call(factory.createSuper(), [
                      factory.createObjectLiteralExpression([
                        factory.createShorthandPropertyAssignment("key"),
                        factory.createPropertyAssignment(
                          "resourceType",
                          jsonExpression(resourceIdentity),
                        ),
                      ]),
                    ]),
                  ),
                ),
              ],
            },
          ],
          getAccessors: fields,
        });

        Bool.match(fields.length > 0 && options.outputReferences === true, {
          onFalse: () => undefined,
          onTrue: () => {
            Bool.match(
              module
                .getImportDeclarations()
                .some((declaration) =>
                  declaration
                    .getNamedImports()
                    .some((item) => item.getName() === "ResourceOutput"),
                ),
              {
                onTrue: () => undefined,
                onFalse: () =>
                  module.addImportDeclaration({
                    moduleSpecifier: "nomoss/core/resource/model",
                    namedImports: ["ResourceOutput"],
                  }),
              },
            );

            const outputsSchema = `${provider}${name}OutputsSchema`;
            const selectedSchema = factory.createElementAccessExpression(
              access(outputsSchema, "fields"),
              identifier("name"),
            );
            const reference = factory.createNewExpression(
              identifier("ResourceOutput"),
              undefined,
              [
                access(factory.createThis(), "key"),
                identifier("name"),
                call(access("Schema", "toType"), [selectedSchema]),
              ],
            );
            declarationClass.addMethod({
              name: "output",
              typeParameters: [
                {
                  name: "Name",
                  constraint: `keyof typeof ${outputsSchema}.fields`,
                },
              ],
              parameters: [{ name: "name", type: "Name" }],
              docs: [
                {
                  description: (writer) =>
                    writer
                      .newLine()
                      .writeLine(
                        "The output method lets a dependent declaration select one field before",
                      )
                      .writeLine(
                        "its value exists. Apply reads that field from the current resource",
                      )
                      .writeLine(
                        "instance and validates it as a decoded value.",
                      ),
                  tags: [
                    {
                      tagName: "see",
                      text: "refs/effect/packages/effect/src/Schema.ts (toType)",
                    },
                  ],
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
            { name: "key", type: "ResourceKey" },
            { name: "props", type: "Props" },
            {
              name: "binding",
              type: "ResourceOutputBinding",
              hasQuestionToken: true,
            },
          ],
          returnType: print(resultType),
          docs: [
            {
              description: (writer) =>
                writer
                  .newLine()
                  .writeLine(
                    `The create${provider}${name}Declaration function requires already validated properties.`,
                  )
                  .write(
                    "Supply the owning stack's binding if the entity needs to read saved outputs.",
                  ),
            },
          ],
        });

        declaration.addVariableStatement({
          declarationKind: VariableDeclarationKind.Const,
          declarations: [
            {
              name: "resource",
              type: print(resultType),
              initializer: print(
                factory.createNewExpression(
                  identifier(`${provider}${name}Resource`),
                  [factory.createTypeReferenceNode("Props")],
                  [
                    identifier("key"),
                    identifier("props"),
                    identifier("binding"),
                  ],
                ),
              ),
            },
          ],
        });
        declaration.addStatements((writer) =>
          writer
            .blankLine()
            .write(
              print(factory.createReturnStatement(identifier("resource"))),
            ),
        );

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
      return { emitResourceDeclaration, refreshResourceDeclaration };
    }),
  },
) {}

export const resourceDeclarationsLayer = Layer.effect(
  ResourceDeclarations,
  ResourceDeclarations.make,
);
