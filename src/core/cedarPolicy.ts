import * as Cedar from "@cedar-policy/cedar-wasm/nodejs";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  FileSystem,
  Layer,
  Match,
  Record,
} from "effect";

class CedarPolicyError extends Data.TaggedError("CedarPolicyError")<{
  readonly message: string;
}> {}

const invalid = () =>
  new CedarPolicyError({ message: "Cedar could not evaluate the policy set." });

type PolicyFiles = {
  readonly schema: string;
  readonly policies: Readonly<Record<string, string>>;
};

type Request = Pick<
  Cedar.AuthorizationCall,
  "principal" | "action" | "resource" | "context" | "entities"
>;

/**
 * Each Layer reads the named files once. The evaluator always uses the
 * same text it validated, even if a file changes during deployment.
 * Cedar can skip a rule that raises an error. A decision with such
 * diagnostics cannot authorize a mutation.
 *
 * @see ../../refs/effect/packages/effect/src/FileSystem.ts (readFileString)
 * @see @cedar-policy/cedar-wasm/nodejs (validate, isAuthorized and Response.diagnostics)
 */
export class CedarPolicy extends Context.Service<CedarPolicy>()(
  "nomoss/core/cedarPolicy",
  {
    make: Effect.fn("CedarPolicy.make")(function* (files: PolicyFiles) {
      const fs = yield* FileSystem.FileSystem;
      const schema = yield* fs.readFileString(files.schema);
      const staticPolicies = yield* Effect.all(
        Record.map(files.policies, (path) => fs.readFileString(path)),
      );
      const policies = { staticPolicies };
      yield* Effect.try({
        try: () => Cedar.validate({ schema, policies }),
        catch: invalid,
      }).pipe(
        Effect.flatMap((answer) =>
          Match.value(answer).pipe(
            Match.when({ type: "failure" }, ({ errors }) =>
              Effect.fail(
                new CedarPolicyError({
                  message: Arr.join(
                    Arr.map(errors, (error) => error.message),
                    "; ",
                  ),
                }),
              ),
            ),
            Match.when({ type: "success" }, (value) => Effect.succeed(value)),
            Match.exhaustive,
          ),
        ),
        Effect.filterOrFail(
          (answer) => answer.validationErrors.length === 0,
          (answer) =>
            new CedarPolicyError({
              message: Arr.join(
                Arr.map(
                  answer.validationErrors,
                  ({ policyId, error }) => `${policyId}: ${error.message}`,
                ),
                "; ",
              ),
            }),
        ),
      );

      const evaluate = Effect.fn("CedarPolicy.evaluate")((request: Request) =>
        Effect.try({
          try: () =>
            Cedar.isAuthorized({
              ...request,
              schema,
              policies,
              validateRequest: true,
            }),
          catch: invalid,
        }).pipe(
          Effect.filterOrFail((answer) => answer.type === "success", invalid),
          Effect.map((answer) => answer.response),
          Effect.filterOrFail(
            (response) => response.diagnostics.errors.length === 0,
            invalid,
          ),
        ),
      );
      return { evaluate, policyIds: Record.keys(staticPolicies) };
    }),
  },
) {}

/**
 * Use stable policy IDs as keys and file paths as values. Cedar reports
 * the IDs of the rules that determined each decision.
 *
 * @see ../../refs/effect/packages/effect/src/Layer.ts (effect)
 * @see @cedar-policy/cedar-wasm/nodejs (StaticPolicySet)
 */
export const cedarPolicyLayer = (files: PolicyFiles) =>
  Layer.effect(CedarPolicy, CedarPolicy.make(files));
