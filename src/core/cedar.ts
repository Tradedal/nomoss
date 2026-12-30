import { Effect, Layer, Match, Schema } from "effect";
import { CedarPolicy } from "./cedarPolicy.js";
import {
  ResourceDeletionDenied,
  ResourceDeletionPolicy,
} from "./resource/resourceDeletionPolicy.js";

export { CedarPolicy, cedarPolicyLayer } from "./cedarPolicy.js";

/**
 * The deployment supplies the target once. Every stack and SDK request
 * uses that target and the attributes of the saved instance. The policy
 * files decide which combinations allow the operation.
 *
 * @see ../../policies/resource.cedarschema (Delete)
 * @see ../../refs/effect/packages/effect/src/Layer.ts (effect)
 * @see ../../refs/effect/packages/effect/src/Effect.ts (result)
 */
export const resourcePolicyLayer = (target: string) =>
  Layer.effect(
    ResourceDeletionPolicy,
    Effect.gen(function* () {
      const environment = yield* Schema.decodeUnknownEffect(
        Schema.NonEmptyString,
      )(target);
      const policy = yield* CedarPolicy;
      const principal = { type: "Deployment", id: environment };
      return yield* ResourceDeletionPolicy.make(
        ({ action, instance, ...attrs }) => {
          const resource = { type: "Resource", id: instance };
          return policy
            .evaluate({
              principal,
              action: { type: "Action", id: action },
              resource,
              context: { environment },
              entities: [
                { uid: principal, attrs: {}, parents: [] },
                { uid: resource, attrs, parents: [] },
              ],
            })
            .pipe(
              Effect.filterOrFail(
                ({ decision }) => decision === "allow",
                ({ diagnostics: { reason } }) => {
                  const subject = `resource "${attrs.logicalId}" in the "${environment}" environment`;
                  const message = Match.value(reason.length).pipe(
                    Match.when(0, () =>
                      Match.value(policy.policyIds.length).pipe(
                        Match.when(
                          1,
                          () =>
                            `Policy "${policy.policyIds[0]}" does not allow deletion of ${subject}.`,
                        ),
                        Match.orElse(
                          () => `No policy allows deletion of ${subject}.`,
                        ),
                      ),
                    ),
                    Match.when(
                      1,
                      () =>
                        `Policy "${reason[0]}" blocks deletion of ${subject}.`,
                    ),
                    Match.orElse(
                      () =>
                        `Policies "${reason.join('", "')}" block deletion of ${subject}.`,
                    ),
                  );
                  return new ResourceDeletionDenied({ message });
                },
              ),
              Effect.mapError(
                ({ message }) => new ResourceDeletionDenied({ message }),
              ),
              Effect.asVoid,
              Effect.result,
            );
        },
      );
    }),
  );
