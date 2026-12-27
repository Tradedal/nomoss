import {
  Array as Arr,
  Boolean as Bool,
  Match,
  Option,
  pipe,
  Record,
  String as Str,
} from "effect";
import {
  type ArgumentNode,
  astFromValue,
  type DocumentNode,
  type FieldNode,
  type GraphQLArgument,
  type GraphQLCompositeType,
  type GraphQLField,
  type GraphQLSchema,
  getNamedType,
  type InlineFragmentNode,
  isAbstractType,
  isCompositeType,
  isConstValueNode,
  isRequiredArgument,
  isUnionType,
  Kind,
  type NameNode,
  type OperationDefinitionNode,
  OperationTypeNode,
  parseType,
  print,
  type SelectionSetNode,
  type VariableDefinitionNode,
} from "graphql";

const name = (value: string): NameNode => ({ kind: Kind.NAME, value });

const variable = (arg: GraphQLArgument): VariableDefinitionNode => {
  const value =
    arg.astNode?.defaultValue ?? astFromValue(arg.defaultValue, arg.type);
  const defaults = Option.fromNullishOr(value).pipe(
    Option.filter(isConstValueNode),
    Option.match({
      onNone: () => ({}),
      onSome: (defaultValue) => ({ defaultValue }),
    }),
  );

  return {
    kind: Kind.VARIABLE_DEFINITION,
    variable: { kind: Kind.VARIABLE, name: name(arg.name) },
    type: parseType(String(arg.type)),
    ...defaults,
  };
};

type Field = GraphQLField<unknown, unknown>;

const fields = (type: GraphQLCompositeType): ReadonlyArray<Field> =>
  Match.value(type).pipe(
    Match.when(isUnionType, () => []),
    Match.orElse((object) => Record.values(object.getFields())),
  );

/**
 * Each root argument becomes an operation variable. A nested field can
 * only use its schema defaults because its required inputs would need
 * values from the caller. Depth counts object selections, starting with
 * the root result. Inline fragments share the enclosing selection depth.
 *
 * @see ../../refs/effect/packages/tools/graphql-generator/README.md (Generated files)
 * @see ../../node_modules/graphql/type/schema.d.ts (getRootType and getPossibleTypes)
 * @see ../../node_modules/graphql/utilities/astFromValue.d.ts (schema defaults)
 */
export const generateStatements = (schema: GraphQLSchema, maxDepth = 3) => {
  const select = (
    field: Field,
    depth: number,
    args: ReadonlyArray<ArgumentNode> = [],
  ): FieldNode => {
    const type = getNamedType(field.type);
    const node: FieldNode = {
      kind: Kind.FIELD,
      name: name(field.name),
      arguments: args,
    };

    return Option.liftPredicate(type, isCompositeType).pipe(
      Option.match({
        onSome: (object) => ({
          ...node,
          selectionSet: selectionSet(object, depth),
        }),
        onNone: () => node,
      }),
    );
  };

  const children = (
    type: GraphQLCompositeType,
    depth: number,
    common: ReadonlyArray<FieldNode> = [],
  ) =>
    pipe(
      fields(type),
      Arr.filter(
        (field) => !Arr.some(common, (base) => base.name.value === field.name),
      ),
      Arr.filter((field) => !Arr.some(field.args, isRequiredArgument)),
      Arr.filter(
        (field) => depth > 1 || !isCompositeType(getNamedType(field.type)),
      ),
      Arr.map((field) => select(field, depth - 1)),
    );

  const selectionSet = (
    type: GraphQLCompositeType,
    depth: number,
  ): SelectionSetNode => {
    const common = children(type, depth);
    const concrete = Option.liftPredicate(type, isAbstractType).pipe(
      Option.match({
        onSome: (abstract) => schema.getPossibleTypes(abstract),
        onNone: () => [],
      }),
    );
    const fragments = Arr.flatMap(
      concrete,
      (member): ReadonlyArray<InlineFragmentNode> =>
        Arr.match(children(member, depth, common), {
          onEmpty: () => [],
          onNonEmpty: (selections) => [
            {
              kind: Kind.INLINE_FRAGMENT,
              typeCondition: { kind: Kind.NAMED_TYPE, name: name(member.name) },
              selectionSet: { kind: Kind.SELECTION_SET, selections },
            },
          ],
        }),
    );

    return {
      kind: Kind.SELECTION_SET,
      selections: [
        ...common,
        ...fragments,
        { kind: Kind.FIELD, name: name("__typename") },
      ],
    };
  };

  const roots = Arr.flatMap(Record.values(OperationTypeNode), (operation) =>
    Arr.map(
      Record.values(schema.getRootType(operation)?.getFields() ?? {}),
      (field) => ({
        operation,
        field,
        title: Str.capitalize(field.name),
      }),
    ),
  );

  const qualify =
    Arr.dedupe(Arr.map(roots, (root) => root.title)).length !== roots.length;
  const definitions = Arr.map(
    roots,
    ({ operation, field, title }): OperationDefinitionNode => {
      const variables = Arr.map(field.args, variable);
      const args = Arr.map(
        variables,
        ({ variable }) =>
          ({
            kind: Kind.ARGUMENT,
            name: variable.name,
            value: variable,
          }) as const,
      );

      return {
        kind: Kind.OPERATION_DEFINITION,
        operation,
        name: name(
          Bool.match(qualify, {
            onTrue: () => `${Str.capitalize(operation)}_${field.name}`,
            onFalse: () => title,
          }),
        ),
        variableDefinitions: variables,
        selectionSet: {
          kind: Kind.SELECTION_SET,
          selections: [select(field, maxDepth, args)],
        },
      };
    },
  );

  const document: DocumentNode = { kind: Kind.DOCUMENT, definitions };
  return `${print(document)}\n`;
};
