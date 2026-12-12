import {
  Array as Arr,
  Boolean as Bool,
  Iterable,
  Match,
  Option,
  Record,
  Result,
  Schema,
  type SchemaRepresentation as SR,
} from "effect";
import { ts } from "ts-morph";
import type { makeSchemaCheckEmitter } from "./schemaCheckEmitter.js";
import {
  annotateSchema,
  requireValue,
  type SchemaEmissionError,
  type SchemaPath,
  schema,
  schemaCall,
} from "./schemaEmission.js";
import { jsonExpression } from "./typeScriptJson.js";
import { access, call, identifier, literal } from "./typeScriptNodes.js";

const factory = ts.factory;
const typeReference = factory.createTypeReferenceNode;
const values = <A>(entries: readonly A[], pick: (entry: A) => ts.Expression) =>
  factory.createArrayLiteralExpression(Arr.map(entries, pick));

export interface SchemaExpression {
  readonly value: ts.Expression;
  readonly type: ts.TypeNode;
}

interface Resolvers {
  readonly reference: (
    id: string,
    path: SchemaPath,
    eager: boolean,
  ) => Result.Result<string, SchemaEmissionError>;
  readonly declaration: (
    node: SR.Declaration,
    children: readonly SchemaExpression[],
    path: SchemaPath,
  ) => Result.Result<SchemaExpression, SchemaEmissionError>;
  readonly emitCheck: ReturnType<typeof makeSchemaCheckEmitter>["emitCheck"];
  readonly defer: () => void;
}

const primitives: Readonly<Record<string, string>> = {
  Any: "Any",
  BigInt: "BigInt",
  Boolean: "Boolean",
  Never: "Never",
  Null: "Null",
  Number: "Number",
  ObjectKeyword: "ObjectKeyword",
  String: "String",
  Symbol: "Symbol",
  Undefined: "Undefined",
  Unknown: "Unknown",
  Void: "Void",
};
const readLiteral = Schema.decodeUnknownOption(
  Schema.Union([Schema.String, Schema.Finite, Schema.Boolean, Schema.Null]),
);

export const schemaMember = (name: string): SchemaExpression => ({
  value: access(schema, name),
  type: factory.createTypeQueryNode(
    factory.createQualifiedName(
      factory.createQualifiedName(schema, name),
      "Type",
    ),
  ),
});

const withOptionalKey = (expression: ts.Expression, optional: boolean) =>
  Bool.match(optional, {
    onTrue: () => schemaCall("optionalKey", [expression]),
    onFalse: () => expression,
  });

const emitLiteral = (value: SR.Literal["literal"], path: SchemaPath) =>
  readLiteral(value).pipe(
    requireValue(path, "Unsupported schema literal"),
    Result.map((value) => {
      const node = Match.value(value).pipe(
        Match.when(Match.string, literal),
        Match.when(Match.number, (value) =>
          Bool.match(value < 0, {
            onTrue: () =>
              factory.createPrefixUnaryExpression(
                ts.SyntaxKind.MinusToken,
                factory.createNumericLiteral(-value),
              ),
            onFalse: () => factory.createNumericLiteral(value),
          }),
        ),
        Match.when(true, () => factory.createTrue()),
        Match.when(false, () => factory.createFalse()),
        Match.when(null, () => factory.createNull()),
        Match.exhaustive,
      );

      return {
        value: schemaCall("Literal", [node]),
        type: factory.createLiteralTypeNode(node),
      };
    }),
  );

/**
 * Derive the validator expression and its type in the same visit. A deferred
 * reference contributes a type and a reachable declaration, but it only reads
 * the referenced value when the schema runs. Its thunk needs a type annotation
 * so TypeScript can infer the initializers on both sides of the cycle.
 *
 * @see ../../refs/effect/packages/effect/src/SchemaRepresentation.ts (Reference and Suspend)
 * @see ../../refs/effect/packages/effect/src/Schema.ts (suspend and Codec)
 */
export const makeSchemaExpressionEmitter = (resolve: Resolvers) => {
  const emit = (
    node: SR.Representation,
    path: SchemaPath,
    eager = true,
  ): Result.Result<SchemaExpression, SchemaEmissionError> =>
    Result.gen(function* () {
      const child = (node: SR.Representation, ...at: SchemaPath) =>
        emit(node, [...path, ...at], eager);
      const children = (nodes: readonly SR.Representation[], key: string) =>
        Result.all(
          Iterable.map(nodes, (node, index) => child(node, key, index)),
        );

      const applyChecks = (
        node: Exclude<SR.Representation, SR.Reference>,
        expression: SchemaExpression,
      ) =>
        Result.gen(function* () {
          const checks = yield* Result.all(
            Iterable.map(node.checks, (check, index) =>
              resolve.emitCheck(
                check,
                [...path, "checks", index],
                (node, path) =>
                  emit(node, path, eager).pipe(
                    Result.map(({ value }) => value),
                  ),
              ),
            ),
          );
          const annotated = annotateSchema(expression.value, node.annotations);

          return {
            ...expression,
            value: Arr.match(checks, {
              onEmpty: () => annotated,
              onNonEmpty: (checks) => call(access(annotated, "check"), checks),
            }),
          };
        });

      const emitShape = (node: Exclude<SR.Representation, SR.Reference>) =>
        Result.gen(function* () {
          const expression = yield* Match.value(node).pipe(
            Match.tag("Literal", ({ literal }) => emitLiteral(literal, path)),
            Match.tag("Suspend", ({ thunk }) =>
              Result.gen(function* () {
                const resolved = yield* emit(
                  thunk,
                  [...path, "deferred"],
                  false,
                );
                resolve.defer();

                const type = typeReference(
                  factory.createQualifiedName(schema, "Codec"),
                  [resolved.type],
                );
                const value = schemaCall("suspend", [
                  factory.createArrowFunction(
                    undefined,
                    undefined,
                    [],
                    type,
                    undefined,
                    resolved.value,
                  ),
                ]);

                return { value, type: resolved.type };
              }),
            ),
            Match.tag("Objects", (object) =>
              Result.gen(function* () {
                const properties = yield* Result.all(
                  Iterable.map(object.propertySignatures, (property) =>
                    Result.gen(function* () {
                      const name = yield* Option.liftPredicate(
                        property.name,
                        (name): name is string | number =>
                          typeof name !== "symbol",
                      ).pipe(
                        requireValue(
                          path,
                          "Symbol property names require a declared symbol",
                        ),
                        Result.map(String),
                      );
                      const field = yield* child(property.type, name);
                      const value = Bool.match(property.isMutable, {
                        onTrue: () => schemaCall("mutableKey", [field.value]),
                        onFalse: () => field.value,
                      });
                      const key = Match.value(name).pipe(
                        Match.when("__proto__", (name) =>
                          factory.createComputedPropertyName(literal(name)),
                        ),
                        Match.orElse(literal),
                      );

                      const assignment = factory.createPropertyAssignment(
                        key,
                        annotateSchema(
                          withOptionalKey(value, property.isOptional),
                          property.annotations,
                          "annotateKey",
                        ),
                      );

                      // The schema property emitter keeps names such as Amplify's
                      // `then` member in the generated struct. Its value is a
                      // schema descriptor, so the field cannot make the struct
                      // behave like a promise.
                      // See ../../refs/effect/packages/effect/src/SchemaAST.ts (PropertySignature)
                      // and ../../refs/aws-api-models/models/amplifyuibuilder/service/2021-08-11/amplifyuibuilder-2021-08-11.json (ComponentConditionProperty).
                      const propertyAssignment = Match.value(name).pipe(
                        Match.when("then", () =>
                          ts.addSyntheticLeadingComment(
                            assignment,
                            ts.SyntaxKind.SingleLineCommentTrivia,
                            " biome-ignore lint/suspicious/noThenProperty: The modeled field holds a schema, which is not callable.",
                            true,
                          ),
                        ),
                        Match.orElse(() => assignment),
                      );

                      return {
                        value: propertyAssignment,
                        type: factory.createPropertySignature(
                          Bool.match(property.isMutable, {
                            onTrue: () => undefined,
                            onFalse: () => [
                              factory.createModifier(
                                ts.SyntaxKind.ReadonlyKeyword,
                              ),
                            ],
                          }),
                          literal(name),
                          Bool.match(property.isOptional, {
                            onTrue: () =>
                              factory.createToken(ts.SyntaxKind.QuestionToken),
                            onFalse: () => undefined,
                          }),
                          field.type,
                        ),
                      };
                    }),
                  ),
                );
                const indexes = yield* Result.all(
                  Iterable.map(object.indexSignatures, (index, position) =>
                    Result.gen(function* () {
                      const key = yield* child(
                        index.parameter,
                        "index",
                        position,
                        "key",
                      );
                      const value = yield* child(
                        index.type,
                        "index",
                        position,
                        "value",
                      );

                      return {
                        value: schemaCall("Record", [key.value, value.value]),
                        type: typeReference("Readonly", [
                          typeReference("Record", [key.type, value.type]),
                        ]),
                      };
                    }),
                  ),
                );

                const struct = {
                  value: schemaCall("Struct", [
                    factory.createObjectLiteralExpression(
                      Arr.map(properties, ({ value }) => value),
                      true,
                    ),
                  ]),
                  type: factory.createTypeLiteralNode(
                    Arr.map(properties, ({ type }) => type),
                  ),
                };

                return Match.value([properties.length, indexes.length]).pipe(
                  Match.when([0, 1], () => indexes[0]),
                  Match.when([Match.number, 0], () => struct),
                  Match.orElse(() => ({
                    value: schemaCall("StructWithRest", [
                      struct.value,
                      values(indexes, ({ value }) => value),
                    ]),
                    type: factory.createIntersectionTypeNode([
                      struct.type,
                      ...Arr.map(indexes, ({ type }) => type),
                    ]),
                  })),
                );
              }),
            ),
            Match.tag("Arrays", (array) =>
              Result.gen(function* () {
                const elements = yield* Result.all(
                  Iterable.map(array.elements, (element, index) =>
                    child(element.type, "elements", index).pipe(
                      Result.map(({ value, type }) => ({
                        value: annotateSchema(
                          withOptionalKey(value, element.isOptional),
                          element.annotations,
                          "annotateKey",
                        ),
                        type: Bool.match(element.isOptional, {
                          onTrue: () => factory.createOptionalTypeNode(type),
                          onFalse: () => type,
                        }),
                      })),
                    ),
                  ),
                );
                const rest = yield* children(array.rest, "rest");

                const tuple = schemaCall("Tuple", [
                  values(elements, ({ value }) => value),
                ]);
                const prefix = Arr.map(elements, ({ type }) => type);
                const readonlyTuple = (types: readonly ts.TypeNode[]) =>
                  factory.createTypeOperatorNode(
                    ts.SyntaxKind.ReadonlyKeyword,
                    factory.createTupleTypeNode(types),
                  );

                return Arr.match(rest, {
                  onEmpty: () => ({
                    value: tuple,
                    type: readonlyTuple(prefix),
                  }),
                  onNonEmpty: ([item, ...tail]) =>
                    Bool.match(elements.length === 0 && tail.length === 0, {
                      onTrue: () => ({
                        value: schemaCall("Array", [item.value]),
                        type: typeReference("ReadonlyArray", [item.type]),
                      }),
                      onFalse: () => ({
                        value: schemaCall("TupleWithRest", [
                          tuple,
                          values(rest, ({ value }) => value),
                        ]),
                        type: readonlyTuple([
                          ...prefix,
                          factory.createRestTypeNode(
                            factory.createArrayTypeNode(item.type),
                          ),
                          ...Arr.map(tail, ({ type }) => type),
                        ]),
                      }),
                    }),
                });
              }),
            ),
            Match.tag("Union", ({ types, options }) =>
              children(types, "types").pipe(
                Result.map((members) =>
                  Arr.match(members, {
                    onEmpty: () => schemaMember("Never"),
                    onNonEmpty: (members) => ({
                      value: schemaCall("Union", [
                        values(members, ({ value }) => value),
                        ...Option.toArray(
                          Option.fromUndefinedOr(options?.mode).pipe(
                            Option.map((mode) => jsonExpression({ mode })),
                          ),
                        ),
                      ]),
                      type: factory.createUnionTypeNode(
                        Arr.map(members, ({ type }) => type),
                      ),
                    }),
                  }),
                ),
              ),
            ),
            Match.tag("Declaration", (node) =>
              children(node.typeParameters, "typeParameters").pipe(
                Result.flatMap((children) =>
                  resolve.declaration(node, children, path),
                ),
              ),
            ),
            Match.orElse(({ _tag }) =>
              Record.get(primitives, _tag).pipe(
                requireValue(path, `Unsupported schema ${_tag}`),
                Result.map(schemaMember),
              ),
            ),
          );

          return yield* applyChecks(node, expression);
        });

      return yield* Match.value(node).pipe(
        Match.tag("Reference", ({ $ref }) =>
          resolve.reference($ref, path, eager).pipe(
            Result.map((name) => ({
              value: identifier(name),
              type: typeReference(name),
            })),
          ),
        ),
        Match.orElse(emitShape),
      );
    });

  return emit;
};
