import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Filter,
  JsonPointer,
  Layer,
  Match,
  MutableHashMap,
  MutableRef,
  Option,
  Record,
  Schema,
  SchemaAST,
  SchemaGetter,
  String as Str,
  Struct,
} from "effect";
import {
  Node,
  type SourceFile,
  ts,
  VariableDeclarationKind,
  type VariableStatement,
} from "ts-morph";
import { type Asset, AssetSchema } from "../../src/core/asset.js";
import {
  type ResourceSchemaAnnotation,
  ResourceSchemaAnnotationSchema,
} from "../../src/core/resource/model.js";
import type { CloudFormationResourceDefinition } from "../awsResources/awsResourceDefinition.js";
import { AwsResourceTypeScript } from "../awsResources/awsResourceTypeScript.js";
import { dependencyRule, indexRule } from "../awsResources/registrySchema.js";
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

/**
 * The assetInput schema keeps the declaration tied to the core asset codec.
 * A provider policy can accept a prepared ZIP descriptor at a property whose
 * AWS schema accepts the resulting S3 location. The emitted module uses the
 * same codec that core uses to prepare the plan.
 *
 * @see ../../refs/effect/packages/effect/src/Schema.ts (declare and link)
 */
const assetInput = Schema.declare<Asset>(Schema.is(AssetSchema), {
  // @effect-diagnostics-next-line experimentalApiUsage:off
  toCode: () => ({ runtime: "AssetSchema", Type: "typeof AssetSchema.Type" }),
  toCodec: () =>
    Schema.link<Asset>()(AssetSchema, {
      decode: SchemaGetter.passthrough(),
      encode: SchemaGetter.passthrough(),
    }),
});

/**
 * The resourceDeclarationType helper expects a validated Registry type
 * such as AWS::ApiGatewayV2::Model. The registry uses its result to locate
 * the published schemas without rendering the declaration again.
 *
 * @see ../awsResources/awsResourceDefinition.ts (RegistryResourceSchema)
 * @see ../../refs/effect/packages/effect/src/String.ts (split)
 */
export const resourceDeclarationType = (typeName: string) => {
  const [provider, service, resource] = Str.split(typeName, "::");

  return {
    name: `${provider}${resource}`,
    type: {
      provider: "aws",
      service: Str.toLowerCase(service),
      resource: Str.toLowerCase(resource),
      operation: "create",
    },
  } as const;
};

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
    Option.filter((args) => args.length === 1 || args.length === 2),
    Option.flatMap(([source, flags]) =>
      Option.all({
        source: Option.liftPredicate(source, ts.isStringLiteralLike).pipe(
          Option.map(({ text }) => text),
        ),
        flags: Option.fromUndefinedOr(flags).pipe(
          Option.match({
            onNone: () => Option.some(""),
            onSome: (value) =>
              Option.liftPredicate(value, ts.isStringLiteralLike).pipe(
                Option.map(({ text }) => text),
              ),
          }),
        ),
      }),
    ),
    Option.map((pattern) => new ResourcePattern(pattern)),
  );

const methodReceiver = (call: ts.CallExpression, name: string) =>
  Option.liftPredicate(call.expression, ts.isPropertyAccessExpression).pipe(
    Option.filter((member) => member.name.text === name),
    Option.map((member) => member.expression),
  );

/**
 * Every matching index signature validates a dictionary entry. An open
 * dictionary also preserves values whose keys match no pattern. Dependent
 * fields must be checked together after Effect has decoded the object.
 *
 * @see ../../refs/effect/packages/effect/src/Schema.ts (StructWithRest and makeFilter)
 * @see ../../refs/effect/packages/effect/src/SchemaRepresentation.ts (includeAnnotationKey)
 */
const dependentCheck = (entry: ts.Expression) =>
  Option.liftPredicate(entry, ts.isArrayLiteralExpression).pipe(
    Option.map(({ elements: [key, target, required] }) => {
      const present = (name: ts.Expression) =>
        call(access("Object", "hasOwn"), [identifier("input"), name]);
      const targetCheck = Match.value(required.kind).pipe(
        Match.when(ts.SyntaxKind.TrueKeyword, () => present(target)),
        Match.orElse(() => factory.createLogicalNot(present(target))),
      );
      const predicate = factory.createArrowFunction(
        undefined,
        undefined,
        [
          factory.createParameterDeclaration(
            undefined,
            undefined,
            "input",
            undefined,
            factory.createKeywordTypeNode(ts.SyntaxKind.ObjectKeyword),
          ),
        ],
        undefined,
        undefined,
        factory.createLogicalOr(
          factory.createLogicalNot(present(key)),
          targetCheck,
        ),
      );
      return call(access("Schema", "makeFilter"), [predicate]);
    }),
    Option.getOrThrow,
  );

const applyRegistryRules = (expression: ts.CallExpression) =>
  methodReceiver(expression, "annotate").pipe(
    Option.flatMap((base) =>
      Arr.head(expression.arguments).pipe(
        Option.filter(ts.isObjectLiteralExpression),
        Option.flatMap(({ properties }) => {
          const [rules, remaining] = Arr.partition(
            properties,
            Filter.fromPredicate(
              (member: ts.ObjectLiteralElementLike) =>
                ts.isPropertyAssignment(member) &&
                ts.isStringLiteral(member.name) &&
                (member.name.text === indexRule ||
                  member.name.text === dependencyRule),
            ),
          );
          return Option.liftPredicate(rules, Arr.isReadonlyArrayNonEmpty).pipe(
            Option.map((members) => {
              const result = Arr.reduce(
                members,
                base,
                (value: ts.Expression, member) => {
                  const rule = Option.getOrThrow(
                    Option.liftPredicate(member, ts.isPropertyAssignment),
                  );
                  const input = rule.initializer;
                  const key = Option.getOrThrow(
                    Option.liftPredicate(rule.name, ts.isStringLiteral),
                  );

                  return Match.value(key.text).pipe(
                    Match.when(indexRule, () => {
                      const string = access("Schema", "String");
                      const fallback = Match.value(input).pipe(
                        Match.when(
                          ts.isArrayLiteralExpression,
                          ({ elements: [pattern, min, max] }) => {
                            const key = call(access(string, "check"), [
                              call(access("Schema", "isPattern"), [
                                factory.createNewExpression(
                                  access("globalThis", "RegExp"),
                                  undefined,
                                  [pattern, literal("u")],
                                ),
                              ]),
                            ]);
                            const limits = Option.liftPredicate(
                              min,
                              ts.isNumericLiteral,
                            ).pipe(
                              Option.filter((length) => length.text !== "0"),
                              Option.map((length) =>
                                call(access("Schema", "isMinLength"), [length]),
                              ),
                              Option.toArray,
                            );
                            return call(access("Schema", "Record"), [
                              key,
                              call(access(string, "check"), [
                                ...limits,
                                call(access("Schema", "isMaxLength"), [max]),
                              ]),
                            ]);
                          },
                        ),
                        Match.orElse(() =>
                          call(access("Schema", "Record"), [
                            string,
                            access("Schema", "Json"),
                          ]),
                        ),
                      );

                      return call(access("Schema", "StructWithRest"), [
                        call(access("Schema", "Struct"), [
                          factory.createObjectLiteralExpression(),
                        ]),
                        factory.createArrayLiteralExpression([fallback, value]),
                      ]);
                    }),
                    Match.orElse(() => {
                      const deps = Option.getOrThrow(
                        Option.liftPredicate(
                          input,
                          ts.isArrayLiteralExpression,
                        ),
                      );

                      return call(
                        access(value, "check"),
                        Arr.map(deps.elements, dependentCheck),
                      );
                    }),
                  );
                },
              );

              return Arr.match(remaining, {
                onEmpty: () => result,
                onNonEmpty: (fields) =>
                  call(access(result, "annotate"), [
                    factory.createObjectLiteralExpression(fields),
                  ]),
              });
            }),
          );
        }),
      ),
    ),
  );

type CheckDiagnostic = Pick<
  ReturnType<typeof Schema.isMinLength>,
  "annotations"
>;

const zeroArgumentChecks: Readonly<Record<string, () => CheckDiagnostic>> = {
  isFinite: Schema.isFinite,
  isInt: Schema.isInt,
  isUnique: Schema.isUnique,
};

const numericArgumentChecks: Readonly<
  Record<string, (input: number) => CheckDiagnostic>
> = {
  isGreaterThan: Schema.isGreaterThan,
  isGreaterThanOrEqualTo: Schema.isGreaterThanOrEqualTo,
  isLessThan: Schema.isLessThan,
  isLessThanOrEqualTo: Schema.isLessThanOrEqualTo,
  isMinLength: Schema.isMinLength,
  isMaxLength: Schema.isMaxLength,
  isMinCodePoints: Schema.isMinCodePoints,
  isMaxCodePoints: Schema.isMaxCodePoints,
  isMinProperties: Schema.isMinProperties,
  isMaxProperties: Schema.isMaxProperties,
  isMultipleOf: Schema.isMultipleOf,
};

const defaultCheckExpected = (check: ts.CallExpression) => {
  const checkName = Option.liftPredicate(
    check.expression,
    ts.isPropertyAccessExpression,
  ).pipe(
    Option.filter(
      ({ expression }) =>
        ts.isIdentifier(expression) && expression.text === "Schema",
    ),
    Option.map(({ name }) => name.text),
  );

  const filter = checkName.pipe(
    Option.flatMap((name) =>
      Match.value(check.arguments.length).pipe(
        Match.when(0, () =>
          Option.map(Record.get(zeroArgumentChecks, name), (make) => make()),
        ),
        Match.when(1, () => {
          const [argument] = check.arguments;
          const numericArgument = Option.liftPredicate(
            argument,
            (node) =>
              ts.isNumericLiteral(node) ||
              (ts.isPrefixUnaryExpression(node) &&
                node.operator === ts.SyntaxKind.MinusToken &&
                ts.isNumericLiteral(node.operand)),
          );

          return Option.zipWith(
            Record.get(numericArgumentChecks, name),
            numericArgument,
            (make, node) => make(Number(node.getText())),
          );
        }),
        Match.orElse(() => Option.none<CheckDiagnostic>()),
      ),
    ),
    Option.orElse(() =>
      Option.map(readPattern(check), ({ source, flags }) =>
        Schema.isPattern(new globalThis.RegExp(source, flags)),
      ),
    ),
  );

  return Option.flatMap(filter, ({ annotations }) =>
    Option.fromUndefinedOr(annotations?.expected),
  );
};

/**
 * The hasDefaultExpected predicate identifies annotations the emitter can
 * omit without changing diagnostics or metadata. The annotation must contain
 * only `expected`, and the Effect filter must supply the same message.
 *
 * @see ../../refs/effect/packages/effect/src/SchemaAST.ts (Filter.annotate)
 */
const hasDefaultExpected = (annotation: ts.CallExpression) => {
  const defaultMessage = methodReceiver(annotation, "annotate").pipe(
    Option.filter(ts.isCallExpression),
    Option.flatMap(defaultCheckExpected),
  );
  const explicitMessage = Arr.head(annotation.arguments).pipe(
    Option.filter(() => annotation.arguments.length === 1),
    Option.filter(ts.isObjectLiteralExpression),
    Option.filter(({ properties }) => properties.length === 1),
    Option.flatMap(({ properties }) => Arr.head(properties)),
    Option.filter(ts.isPropertyAssignment),
    Option.filter(
      ({ name }) =>
        (ts.isStringLiteral(name) || ts.isIdentifier(name)) &&
        name.text === "expected",
    ),
    Option.map(({ initializer }) => initializer),
    Option.filter(ts.isStringLiteral),
    Option.map(({ text }) => text),
  );

  return Option.getOrElse(
    Option.zipWith(
      defaultMessage,
      explicitMessage,
      (expected, actual) => expected === actual,
    ),
    () => false,
  );
};

/**
 * The printResourceModule helper lets fields share a regex validator while
 * retaining their own diagnostic messages. Effect's annotated filters keep
 * metadata separate from the base validator.
 *
 * @see ../../refs/effect/packages/effect/src/SchemaAST.ts (Filter.annotate)
 */
const printResourceModule = (
  module: SourceFile,
  source: ResourceOutputCatalog["source"],
): string => {
  const patterns = MutableHashMap.empty<
    ResourcePattern,
    { readonly name: ts.Identifier; readonly check: ts.CallExpression }
  >();

  module.organizeImports();
  module.transform((traversal) => {
    const node = traversal.visitChildren();

    return Match.value(node).pipe(
      Match.when(ts.isCallExpression, (check) => {
        const defaultAnnotation = Option.liftPredicate(
          traversal.currentNode,
          ts.isCallExpression,
        ).pipe(
          Option.filter(hasDefaultExpected),
          Option.flatMap(() => methodReceiver(check, "annotate")),
        );

        // The schema's validation order stays the same when consecutive
        // checks share an argument list because Effect appends filters in order.
        // See ../../refs/effect/packages/effect/src/Schema.ts (check).
        return applyRegistryRules(check).pipe(
          Option.orElse(() => defaultAnnotation),
          Option.orElse(() =>
            methodReceiver(check, "check").pipe(
              Option.filter(ts.isCallExpression),
              Option.filter((previous) =>
                Option.isSome(methodReceiver(previous, "check")),
              ),
              Option.map((previous) =>
                traversal.factory.updateCallExpression(
                  check,
                  previous.expression,
                  previous.typeArguments,
                  Arr.appendAll(previous.arguments, check.arguments),
                ),
              ),
            ),
          ),
          Option.orElse(() =>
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
            ),
          ),
          Option.getOrElse(() => check),
        );
      }),
      Match.when(ts.isStringLiteral, (node) =>
        Match.value(Str.includes("${")(node.text)).pipe(
          // AWS examples sometimes use literal interpolation syntax.
          // TypeScript escapes it when it prints a template without substitutions.
          // See node_modules/ts-morph/lib/ts-morph.d.ts (Node.transform).
          Match.when(true, () =>
            traversal.factory.createNoSubstitutionTemplateLiteral(node.text),
          ),
          Match.orElse(() => node),
        ),
      ),
      Match.when(ts.isSourceFile, (source) => {
        const [imports, declarations] = Arr.span(
          source.statements,
          ts.isImportDeclaration,
        );
        const shared = Arr.map(
          Arr.fromIterable(MutableHashMap.values(patterns)),
          ({ name, check }) =>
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

        return traversal.factory.updateSourceFile(
          source,
          Arr.flatten([imports, shared, declarations]),
        );
      }),
      Match.orElse(() => node),
    );
  });

  // The file header must stay outside import trivia. Full statement text
  // keeps the docs attached to each declaration when the module is printed.
  // See node_modules/ts-morph/lib/ts-morph.d.ts (Node.getFullText).
  const [imports, declarations] = Arr.span(
    module.getStatements(),
    Node.isImportDeclaration,
  );
  const statementText = (statement: Node) => Str.trim(statement.getFullText());

  const origin = Match.value(source.format).pipe(
    Match.when(
      "Effect",
      () => "// Generated from the native AWS SDK schemas. Do not edit.",
    ),
    Match.orElse(
      () =>
        "// Generated from the CloudFormation Registry resource schema. Do not edit.",
    ),
  );
  const header = Option.some(
    "// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.",
  ).pipe(
    Option.filter(() => MutableHashMap.size(patterns) > 0),
    Option.toArray,
    Arr.prepend(origin),
    Arr.join("\n"),
  );

  return Arr.join(
    Arr.flatten([
      [header, Arr.join(Arr.map(imports, statementText), "\n")],
      Arr.map(declarations, statementText),
      [""],
    ]),
    "\n\n",
  );
};

/**
 * The AwsServiceResourceDeclarations service lets a stack declare references
 * where the relationship catalog names a source output. The generated request
 * schema validates the resolved values against the Registry before AWS receives
 * them.
 */
export class AwsServiceResourceDeclarations extends Context.Service<AwsServiceResourceDeclarations>()(
  "nomoss/tools/awsServiceResources/resourceDeclarations/AwsServiceResourceDeclarations",
  {
    make: Effect.gen(function* () {
      const schemas = yield* AwsResourceTypeScript;
      const entities = yield* ResourceDeclarations;
      const compilation = yield* SchemaCompilation;

      /**
       * The emitRegistration helper adds a factory that validates stack inputs
       * and registers the schemas that planning and execution need. The module
       * must already define the resource identity and those schemas.
       */
      const emitRegistration = Effect.fn(
        "AwsServiceResourceDeclarations.emitRegistration",
      )((module: SourceFile, name: string) =>
        Effect.sync(() => {
          const inputType = factory.createTypeLiteralNode([
            factory.createPropertySignature(
              undefined,
              "logicalId",
              undefined,
              factory.createKeywordTypeNode(ts.SyntaxKind.StringKeyword),
            ),
            factory.createPropertySignature(
              undefined,
              "retainOnDelete",
              factory.createToken(ts.SyntaxKind.QuestionToken),
              factory.createKeywordTypeNode(ts.SyntaxKind.BooleanKeyword),
            ),
            factory.createPropertySignature(
              undefined,
              "lifecycle",
              factory.createToken(ts.SyntaxKind.QuestionToken),
              factory.createTypeReferenceNode("ResourceLifecycleOptions"),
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

          const propsSchema = `${name}PropsSchema`;
          const decodeProps = call(
            call(access("Schema", "decodeEffect"), [identifier(propsSchema)]),
            [access("input", "props")],
          );
          const statements = Arr.prepend(
            entities.registrationStatements(
              name,
              propsSchema,
              `${name}RequestSchema`,
              decodeProps,
              { retainOnDelete: access("input", "retainOnDelete") },
            ),
            constant("graph", yieldAll(identifier("ResourceGraphBuilder"))),
          );

          const method = effectFunction(name, [input], statements);

          const declaration: VariableStatement = module.addVariableStatement({
            isExported: true,
            declarationKind: VariableDeclarationKind.Const,
            docs: [
              {
                description: (writer) =>
                  writer
                    .newLine()
                    .writeLine(
                      `The ${name} function returns an entity that other resources`,
                    )
                    .writeLine(
                      "in this stack can reference. Invalid props fail before registration.",
                    ),
                tags: [
                  {
                    tagName: "see",
                    text: "refs/effect/packages/effect/src/Schema.ts (decodeEffect)",
                  },
                ],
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
       * The renderResource service method returns source for publication with
       * a catalog entry from the same Registry snapshot. A relationship with
       * several candidate outputs accepts the raw AWS value until the manifest
       * selects an output. The caller validates the source before publication.
       */
      const renderResource = Effect.fn(
        "AwsServiceResourceDeclarations.renderResource",
      )(function* (
        prepared: Pick<
          AwsServiceResourcePreparation,
          "definition" | "outputCatalog" | "metadata"
        > & {
          readonly relationshipValuePrefixes: Readonly<Record<string, string>>;
          readonly assetProperties: ReadonlyArray<string>;
          readonly stateSecretOutputKeys?: ReadonlyArray<string>;
          readonly stateSecretInputKeys?: ResourceSchemaAnnotation["stateSecretInputKeys"];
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

        const { name, type } = resourceDeclarationType(typeName);

        // Native resource identities use the service and resource names in the
        // Registry type. Output classifications retain the selected Registry
        // paths so core reads the provider's saved model consistently.
        const catalog: ResourceOutputCatalog = Struct.assign(
          prepared.outputCatalog,
          {
            resource: type.resource,
            createOnlyProperties: registry.createOnlyProperties,
            writeOnlyProperties: registry.writeOnlyProperties,
          },
        );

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

                  return selectsProperty && propertyExists;
                },
                () =>
                  new ResourceSourceInvalid({
                    typeName,
                    message: `Create-only path ${path} must select a declared property`,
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

        const metadata: ResourceSchemaAnnotation = Struct.assign(type, {
          stateSecretOutputKeys: prepared.stateSecretOutputKeys ?? [],
          primaryIdentifier: registry.primaryIdentifier,
        });

        const inputMetadata = Option.match(
          Option.fromUndefinedOr(prepared.stateSecretInputKeys),
          {
            onNone: () => metadata,
            onSome: (stateSecretInputKeys) =>
              Struct.assign(metadata, { stateSecretInputKeys }),
          },
        );
        const outputMetadata = Option.match(
          Option.fromUndefinedOr(prepared.stableOutputsOnUpdate),
          {
            onNone: () => inputMetadata,
            onSome: (stableOutputsOnUpdate) =>
              Struct.assign(inputMetadata, { stableOutputsOnUpdate }),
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
          "ResourceDeclaration",
          { name: "ResourceEntity", isTypeOnly: true },
          { name: "ResourceLifecycleOptions", isTypeOnly: true },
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

        const assetFields = yield* Effect.forEach(
          prepared.assetProperties,
          (key) =>
            Effect.succeed({
              propertyPath: [key],
              reference: assetInput.ast,
            }).pipe(
              Effect.filterOrFail(
                () => Record.has(registry.properties, key),
                () =>
                  new ResourceSourceInvalid({
                    typeName,
                    message: `Asset property ${key} must name a resource input.`,
                  }),
              ),
            ),
        );

        yield* Effect.sync(() => {
          coreImport.addNamedImport("AssetSchema");
        }).pipe(
          Effect.when(Effect.succeed(Arr.isReadonlyArrayNonEmpty(assetFields))),
        );

        const suspended = MutableRef.make(false);
        const code = yield* compilation.compileSchemas(
          [
            Schema.make(
              applyResourceRelationships(propsAst, assetFields, {
                acceptValues: true,
              }),
            ),
            imported[1],
            Schema.make(
              applyResourceRelationships(imported[0].ast, assetFields, {
                acceptValues: true,
              }),
            ),
          ],
          {
            referencePolicy: (candidate) => {
              MutableRef.update(
                suspended,
                (found) => found || SchemaAST.isSuspend(candidate.ast),
              );
              return resourceInputReference(candidate);
            },
          },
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
              docs: [
                {
                  description: (writer) =>
                    writer
                      .newLine()
                      .writeLine(
                        `The ${name}RelationshipValueCodecs object normalizes IDs for planning.`,
                      )
                      .writeLine(
                        "AWS requests use the required prefix, and decoded values use the bare ID",
                      )
                      .write("so they match the declared relationship."),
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

        Arr.match(relationshipIssues, {
          onEmpty: () => undefined,
          onNonEmpty: (issues) => {
            module.addVariableStatement({
              isExported: true,
              declarationKind: VariableDeclarationKind.Const,
              docs: [
                {
                  description: (writer) =>
                    writer
                      .newLine()
                      .writeLine(
                        `The ${name}RelationshipIssues constant lists ambiguous output choices.`,
                      )
                      .writeLine(
                        "Pass the raw AWS value for each listed field, or select a source",
                      )
                      .write(
                        "output in relationshipOverrides to enable resource references.",
                      ),
                },
              ],
              declarations: [
                {
                  name: `${name}RelationshipIssues`,
                  initializer: print(jsonExpression(issues)),
                },
              ],
            });
          },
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

        // Schema.suspend needs the named decoded types that Codegen emits
        // alongside its values. Removing an unused alias can leave another
        // alias unreferenced. Keep their imports until this set stabilizes.
        // See refs/effect/packages/effect/src/Schema.ts (suspend),
        // node_modules/effect/src/Codegen.ts (Module.addSchemas) and
        // node_modules/ts-morph/lib/ts-morph.d.ts (fixUnusedIdentifiers).
        yield* Effect.gen(function* () {
          module.addTypeAliases(
            Arr.map(Record.toEntries(code.references), ([name, schema]) => ({
              name,
              type: schema.Type,
            })),
          );
          module.getProject().compilerOptions.set({ noUnusedLocals: true });

          yield* Effect.sync(() => {
            const before = module.getTypeAliases().length;
            return (
              module.fixUnusedIdentifiers().getTypeAliases().length === before
            );
          }).pipe(Effect.repeat({ until: (done) => done }));
        }).pipe(Effect.when(Effect.succeed(MutableRef.get(suspended))));

        return {
          source: printResourceModule(module, catalog.source),
          annotation,
          name,
        };
      });

      return { renderResource };
    }),
  },
) {}

export const awsServiceResourceDeclarationsLayer = Layer.effect(
  AwsServiceResourceDeclarations,
  AwsServiceResourceDeclarations.make,
).pipe(Layer.provide(schemaCompilationLayer));
