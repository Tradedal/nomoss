import {
  Array as Arr,
  Equivalence,
  Match,
  Record,
  Schema,
  Struct,
} from "effect";

/** The policyDocument schema encodes a declared policy as the JSON text IAM accepts. */
export const policyDocument = Schema.fromJsonString(Schema.JsonObject);

// IAM percent encodes the JSON returned by GetRole and GetRolePolicy.
// Comparing the decoded objects prevents formatting from causing a write.
// See refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (GetRole and GetRolePolicy).
export const returnedPolicy = Schema.StringFromUriComponent.pipe(
  Schema.decodeTo(policyDocument),
);

const isPolicyObject = Schema.is(Schema.JsonObject);
const isStatementList = Schema.is(Schema.Array(Schema.Json));
const isSingleConditionValue = Schema.is(
  Schema.Tuple([Schema.Union([Schema.String, Schema.Finite, Schema.Boolean])]),
);

/**
 * The normalizePolicyConditions function treats a scalar and a list containing
 * that same value as the same condition. IAM can return either representation
 * after a write, so a role can be confirmed when its permissions match.
 *
 * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (GetRole and GetRolePolicy)
 * @see https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_grammar.html (condition_value_list)
 */
const normalizePolicyConditions = (policy: Schema.JsonObject) => {
  const normalizeOperator = (operator: Schema.Json) =>
    Match.value(operator).pipe(
      Match.when(isPolicyObject, (keys) =>
        Record.map(keys, (value) =>
          Match.value(value).pipe(
            Match.when(isSingleConditionValue, ([only]) => only),
            Match.orElse(() => value),
          ),
        ),
      ),
      Match.orElse(() => operator),
    );

  const normalizeStatement = (statement: Schema.Json) =>
    Match.value(statement).pipe(
      Match.when(isPolicyObject, (object) =>
        Match.value(object.Condition).pipe(
          Match.when(isPolicyObject, (condition) =>
            Struct.assign(object, {
              Condition: Record.map(condition, normalizeOperator),
            }),
          ),
          Match.orElse(() => object),
        ),
      ),
      Match.orElse(() => statement),
    );

  const normalized: Schema.JsonObject = Record.map(policy, (value, key) =>
    Match.value(key).pipe(
      Match.when("Statement", () =>
        Match.value(value).pipe(
          Match.when(isStatementList, (statements) =>
            Arr.map(statements, normalizeStatement),
          ),
          Match.orElse(() => normalizeStatement(value)),
        ),
      ),
      Match.orElse(() => value),
    ),
  );

  return normalized;
};

/**
 * The policyEqual function compares IAM permissions after normalizing condition
 * values. An external change to the document must block a destructive write.
 *
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (toEquivalence)
 * @see ../../../../refs/effect/packages/effect/src/Equivalence.ts (mapInput)
 */
export const policyEqual = Equivalence.mapInput(
  Schema.toEquivalence(Schema.JsonObject),
  normalizePolicyConditions,
);
