import {
  Array as Arr,
  Boolean as Bool,
  Function as Fn,
  JsonPointer,
  Match,
  Number as Num,
  Option,
  Result,
  Schema,
  SchemaAST,
  SchemaGetter,
  type SchemaRepresentation,
} from "effect";
import { Project, ts } from "ts-morph";
import {
  type ResourceInputJson,
  ResourceInputJsonSchema,
  ResourceOutputSchema,
  ResourceReferenceSchema,
  type ResourceRequestMapping,
  type ResourceType,
} from "../../src/core/resource/model.js";
import type { SchemaDeclarationGenerator } from "./schemaCompilation.js";
import { jsonExpression } from "./typeScriptJson.js";
import { identifier, print, printer } from "./typeScriptNodes.js";

const factory = ts.factory;

const expressionProject = new Project({ useInMemoryFileSystem: true });

const retainSchema = <A>(
  original: A,
  unchanged: boolean,
  replacement: () => A,
) => Bool.match(unchanged, { onTrue: () => original, onFalse: replacement });

/**
 * A dictionary entry can hold an output reference until apply. Literal entries
 * still pass the provider's value checks during declaration.
 * @see ../../refs/effect/packages/effect/src/Schema.ts (Union)
 */
const deferredScalar = (ast: SchemaAST.AST) => {
  const value = Schema.make(ast);
  const output = ResourceOutputSchema(value).annotate({
    toCode: ({
      typeParameters,
    }: Parameters<SchemaDeclarationGenerator>[0]) => ({
      runtime: `ResourceOutputSchema(${typeParameters[0].runtime})`,
      Type: `ResourceOutput<${typeParameters[0].Type}>`,
    }),
  });

  return Schema.Union([value, output]).ast;
};

const aggregateReferences = [
  [SchemaAST.isObjects, "ResourceInputProperties"],
  [SchemaAST.isArrays, "ResourceInputItems"],
  [SchemaAST.isUnion, "ResourceInputAlternatives"],
] as const;

/**
 * The resourceInputReference policy shares the aggregate validators that
 * declaration and request schemas retain from the same provider input.
 *
 * @see ../../refs/effect/packages/effect/src/SchemaRepresentation.ts (ReferencePolicy)
 */
export const resourceInputReference: SchemaRepresentation.ReferencePolicy = ({
  ast,
  identifier,
  occurrences,
}) =>
  Option.fromUndefinedOr(identifier).pipe(
    Option.orElse(() =>
      Option.liftPredicate(occurrences, Num.isGreaterThan(1)).pipe(
        Option.flatMap(() =>
          Arr.findFirst(aggregateReferences, ([accepts]) => accepts(ast)),
        ),
        Option.map(([, name]) => name),
      ),
    ),
    Option.getOrUndefined,
  );

/**
 * A resource field path selects the same value through a union or a deferred
 * schema, since neither adds a field. Projections preserve the retained fields'
 * optionality. Relationship rules also admit the new entity codecs in a
 * dictionary's index signature because it applies to its named fields.
 *
 * Each propertyPath names properties and uses '*' to select
 * array elements. An empty path selects the current node. A union or
 * deferred schema adds no property, so the same path applies inside it.
 * JSON dictionaries can still accept references inside their values. With
 * acceptValues enabled, relationship fields also accept their original
 * provider values under the original constraints.
 */
const projectInput = (
  ast: SchemaAST.AST,
  relationships: ReadonlyArray<{
    readonly propertyPath: ReadonlyArray<string>;
    readonly reference?: SchemaAST.AST;
  }>,
  acceptValues = false,
  mode: "relationships" | "select" | "omit" = "relationships",
  deferOutputs = false,
): SchemaAST.AST => {
  // Beyond the last named relationship, every descendant needs only the
  // dictionary transformation. Reuse that schema when a suspended recursive
  // definition resolves to an ancestor so Codegen can emit a reference.
  // See refs/effect/packages/effect/src/Function.ts (memoize) and
  // refs/effect/packages/effect/src/SchemaAST.ts (Suspend).
  return Bool.match(
    deferOutputs && mode === "relationships" && relationships.length === 0,
    {
      onTrue: () => dictionaryInputs(ast),
      onFalse: () =>
        transformResourcePaths(
          ast,
          relationships,
          acceptValues,
          mode,
          deferOutputs,
        ),
    },
  );
};

const dictionaryInputs = Fn.memoize(
  (ast: SchemaAST.AST): SchemaAST.AST =>
    transformResourcePaths(ast, [], true, "relationships", true),
);

const transformResourcePaths = (
  ast: SchemaAST.AST,
  relationships: Parameters<typeof projectInput>[1],
  acceptValues: boolean,
  mode: "relationships" | "select" | "omit",
  deferOutputs: boolean,
): SchemaAST.AST => {
  // An exhausted relationship path selects this value. Keep its original
  // constraints as an alternative only when the caller permits provider values
  // alongside entities; otherwise the declaration requires a resource entity.
  const references = Arr.filterMap(
    Arr.filter(
      relationships,
      (relationship) => relationship.propertyPath.length === 0,
    ),
    ({ reference }) => Result.fromNullishOr(reference, () => undefined),
  );

  const result: SchemaAST.AST = Match.value({
    count: relationships.length,
    mode,
    deferOutputs,
    selected: Arr.some(relationships, ({ propertyPath }) =>
      Arr.isReadonlyArrayEmpty(propertyPath),
    ),
  }).pipe(
    Match.whenOr(
      { count: 0, mode: "select" },
      { count: 0, mode: "omit" },
      { count: 0, deferOutputs: false },
      { mode: "select", selected: true },
      () => ast,
    ),
    Match.orElse(() =>
      Arr.match(references, {
        onNonEmpty: (references) =>
          new SchemaAST.Union(
            Match.value(acceptValues).pipe(
              Match.when(true, () => [
                ...references,
                projectInput(ast, [], acceptValues, mode, deferOutputs),
              ]),
              Match.orElse(() => references),
            ),
            undefined,
            undefined,
            undefined,
            undefined,
            ast.context,
          ),
        onEmpty: () =>
          Match.value(ast).pipe(
            Match.tag("Objects", (node) => {
              /**
               * Object relationships consume the named property position before
               * entering its value. The replacement property retains metadata
               * carried by that value's AST, including optionality and encoding.
               */
              const originalFields = node.propertySignatures;
              const fields = Arr.filterMap(originalFields, (field) => {
                const nested = Arr.map(
                  Arr.filter(
                    relationships,
                    (relationship) =>
                      relationship.propertyPath[0] === field.name,
                  ),
                  (relationship) => ({
                    propertyPath: Arr.drop(relationship.propertyPath, 1),
                    reference: relationship.reference,
                  }),
                );
                return Match.value({
                  mode,
                  matched: Arr.isReadonlyArrayNonEmpty(nested),
                  leaf: Arr.some(nested, ({ propertyPath }) =>
                    Arr.isReadonlyArrayEmpty(propertyPath),
                  ),
                }).pipe(
                  Match.whenOr(
                    { mode: "select", matched: false },
                    { mode: "omit", leaf: true },
                    () => Result.fail(undefined),
                  ),
                  Match.orElse(() =>
                    Result.succeed(
                      new SchemaAST.PropertySignature(
                        field.name,
                        projectInput(
                          field.type,
                          nested,
                          acceptValues,
                          mode,
                          deferOutputs,
                        ),
                      ),
                    ),
                  ),
                );
              });

              // TypeScript index signatures also constrain named properties.
              // Dictionary values must accept the entity codecs introduced on
              // those properties for the generated object type to remain valid.
              const relatedFields = Arr.filter(
                fields,
                (field) =>
                  mode === "relationships" &&
                  Arr.some(
                    relationships,
                    ({ propertyPath }) => propertyPath[0] === field.name,
                  ),
              );

              const dictionaries = Match.value(mode).pipe(
                Match.when("select", () => []),
                Match.when("omit", () => node.indexSignatures),
                Match.orElse(() =>
                  Arr.map(node.indexSignatures, (signature) => {
                    // Saved JSON dictionaries can contain unresolved resource
                    // references. Use core's JSON input codec for those values so
                    // saving a declaration preserves its dependencies.
                    const value = Match.value(signature.type).pipe(
                      Match.when(
                        {
                          _tag: "Declaration",
                          annotations: {
                            representation: { id: "effect/schema/Json" },
                          },
                        },
                        () => {
                          const json = Schema.declare<ResourceInputJson>(
                            Schema.is(ResourceInputJsonSchema),
                            {
                              // @effect-diagnostics-next-line experimentalApiUsage:off
                              toCode: () => {
                                const code = {
                                  runtime: print(
                                    identifier("ResourceInputJsonSchema"),
                                  ),
                                  Type: print(
                                    factory.createTypeReferenceNode(
                                      "ResourceInputJson",
                                    ),
                                  ),
                                };

                                return code;
                              },
                              toCodec: () =>
                                Schema.link<ResourceInputJson>()(
                                  ResourceInputJsonSchema,
                                  {
                                    decode: SchemaGetter.passthrough(),
                                    encode: SchemaGetter.passthrough(),
                                  },
                                ),
                            },
                          );

                          const dictionaryValue: SchemaAST.AST = json.ast;

                          return dictionaryValue;
                        },
                      ),
                      Match.when({ _tag: "String" }, (value) =>
                        retainSchema<SchemaAST.AST>(value, !deferOutputs, () =>
                          deferredScalar(value),
                        ),
                      ),
                      Match.orElse((ast) => ast),
                    );

                    return Arr.match(relatedFields, {
                      onEmpty: () =>
                        retainSchema(
                          signature,
                          value === signature.type,
                          () =>
                            new SchemaAST.IndexSignature(
                              signature.parameter,
                              value,
                            ),
                        ),
                      onNonEmpty: (relatedFields) =>
                        new SchemaAST.IndexSignature(
                          signature.parameter,
                          new SchemaAST.Union(
                            Arr.prepend(
                              Arr.map(relatedFields, (field) => field.type),
                              value,
                            ),
                          ),
                        ),
                    });
                  }),
                ),
              );

              const unchanged =
                fields.length === originalFields.length &&
                fields.every(
                  (field, index) => field.type === originalFields[index].type,
                ) &&
                dictionaries.length === node.indexSignatures.length &&
                dictionaries.every(
                  (signature, index) =>
                    signature.type === node.indexSignatures[index].type,
                );

              return retainSchema(
                node,
                unchanged,
                () =>
                  new SchemaAST.Objects(
                    fields,
                    dictionaries,
                    node.annotations,
                    node.checks,
                    node.encoding,
                    node.context,
                    node.encodingChecks,
                  ),
              );
            }),
            Match.tag("Arrays", (node) => {
              /**
               * The array schema must enforce its checks even when an
               * element refers to a value that execution has not produced.
               * A tuple's optional positions also retain their meaning
               * during declaration validation.
               */
              const nested = Arr.map(
                Arr.filter(
                  relationships,
                  (relationship) => relationship.propertyPath[0] === "*",
                ),
                (relationship) => ({
                  propertyPath: Arr.drop(relationship.propertyPath, 1),
                  reference: relationship.reference,
                }),
              );
              const elements = Arr.map(node.elements, (element) =>
                projectInput(element, nested, acceptValues, mode, deferOutputs),
              );
              const rest = Arr.map(node.rest, (element) =>
                projectInput(element, nested, acceptValues, mode, deferOutputs),
              );

              const unchanged =
                elements.every(
                  (element, index) => element === node.elements[index],
                ) &&
                rest.every((element, index) => element === node.rest[index]);

              return retainSchema(
                node,
                unchanged,
                () =>
                  new SchemaAST.Arrays(
                    node.isMutable,
                    elements,
                    rest,
                    node.annotations,
                    node.checks,
                    node.encoding,
                    node.context,
                    node.encodingChecks,
                  ),
              );
            }),
            /**
             * The path recorded for a relationship names properties inside
             * each union member or deferred schema. Neither kind of schema
             * adds a field, so the path must keep its position within the
             * value that the schema validates.
             */
            Match.tag("Union", (node) => {
              const originalMembers = node.types;
              const members = Arr.map(originalMembers, (member) =>
                projectInput(
                  member,
                  relationships,
                  acceptValues,
                  mode,
                  deferOutputs,
                ),
              );

              return retainSchema(
                node,
                members.every(
                  (member, index) => member === originalMembers[index],
                ),
                () =>
                  new SchemaAST.Union(
                    members,
                    node.options,
                    node.annotations,
                    node.checks,
                    node.encoding,
                    node.context,
                    node.encodingChecks,
                  ),
              );
            }),
            // Deferred schemas retain lazy evaluation. Resolve their contents
            // only when Effect requests them, using the same relationship path
            // because deferral adds no property position.
            Match.tag("Suspend", (node) => {
              const result: SchemaAST.AST = new SchemaAST.Suspend(
                () =>
                  projectInput(
                    node.thunk(),
                    relationships,
                    acceptValues,
                    mode,
                    deferOutputs,
                  ),
                node.annotations,
                undefined,
                node.encoding,
                node.context,
              );

              return result;
            }),
            Match.orElse((node) => node),
          ),
      }),
    ),
  );

  return result;
};

export const applyResourceRelationships = (
  ast: SchemaAST.AST,
  relationships: ReadonlyArray<{
    readonly propertyPath: ReadonlyArray<string>;
    readonly reference: SchemaAST.AST;
  }>,
  options: {
    readonly acceptValues?: boolean;
    readonly deferDictionaryValues?: boolean;
  } = {},
) =>
  projectInput(
    ast,
    relationships,
    options.acceptValues,
    "relationships",
    options.deferDictionaryValues,
  );

/**
 * The Registry classifies fields by JSON Pointer from its properties object.
 * Unescaping tokens preserves field names that contain a slash or tilde.
 * @see ../../refs/cloudformation-resource-schema/README.md (Resource semantics)
 * @see ../../refs/effect/packages/effect/src/JsonPointer.ts (parseUriFragment)
 */
export const registryPropertyPaths = (paths: ReadonlyArray<string>) =>
  Arr.getSomes(
    Arr.map(paths, (path) =>
      Option.fromUndefinedOr(JsonPointer.parseUriFragment(`#${path}`)).pipe(
        Option.filter((tokens) => tokens[0] === "properties"),
        Option.map((tokens) => Arr.drop(tokens, 1)),
      ),
    ),
  );

/**
 * Read-only paths select saved outputs, while write-only paths remove values
 * the provider never returns. A selected parent retains the modeled schema
 * for its entire value.
 * @see ../../refs/cloudformation-resource-schema/README.md (readOnlyProperties and writeOnlyProperties)
 */
export const projectResourceProperties = (
  ast: SchemaAST.AST,
  paths: ReadonlyArray<ReadonlyArray<string>>,
  mode: "select" | "omit",
) =>
  projectInput(
    ast,
    Arr.map(paths, (propertyPath) => ({ propertyPath })),
    false,
    mode,
  );

/**
 * The referenceSchema helper gives generated declaration fields the
 * resource identity and output mapping needed to save a dependency.
 * Effect's compiler uses its code annotation to emit ResourceEntity as
 * the accepted TypeScript input and ResourceReferenceSchema as the codec
 * that preserves the dependency until execution resolves its value.
 */
export const referenceSchema = <Type extends ResourceType>(
  resourceType: Schema.Schema<Type>,
  mapping: ResourceRequestMapping,
) => {
  // Generated inputs expose ResourceEntity to application authors and encode
  // it through ResourceReferenceSchema. Both forms carry the same identity and
  // output mapping, allowing core to save and later resolve the dependency.
  const reference = ResourceReferenceSchema(resourceType, mapping).annotate({
    toCode: ({ typeParameters }: Parameters<SchemaDeclarationGenerator>[0]) => {
      // Effect supplies runtime and type expressions as source fragments.
      // Parse them as AST nodes before embedding them in the codec and entity
      // types so composed resource identities retain their original structure.
      const parsed = expressionProject.createSourceFile(
        "entity.ts",
        typeParameters[0].runtime,
        { overwrite: true },
      );
      const runtimeType = parsed
        .getFirstDescendantByKindOrThrow(ts.SyntaxKind.ExpressionStatement)
        .getExpression().compilerNode;

      const typeModule = expressionProject.createSourceFile("type.ts", "", {
        overwrite: true,
      });
      const entityType = typeModule
        .addTypeAlias({
          name: "Identity",
          type: typeParameters[0].Type,
        })
        .getTypeNodeOrThrow().compilerNode;

      const runtime: ts.CallExpression = factory.createCallExpression(
        identifier("ResourceReferenceSchema"),
        undefined,
        [runtimeType, jsonExpression(mapping)],
      );
      const type: ts.TypeReferenceNode = factory.createTypeReferenceNode(
        "ResourceEntity",
        [entityType],
      );

      const code = {
        runtime: printer.printNode(
          ts.EmitHint.Expression,
          runtime,
          parsed.compilerNode,
        ),
        Type: printer.printNode(
          ts.EmitHint.Unspecified,
          type,
          typeModule.compilerNode,
        ),
      };

      return code;
    },
  });

  return reference;
};
