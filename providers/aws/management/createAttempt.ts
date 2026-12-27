import { Clock, Effect, Option, Schema } from "effect";
import { Digest } from "effect/crypto";
import {
  type ResourceNode,
  resourceInstanceKey,
} from "nomoss/core/resource/model";
import {
  ResourceCommandCreation,
  ResourceCommandStackName,
} from "nomoss/core/resource/resourceCommandPolicy";
import { AwsEnvironment } from "../awsEnvironment.js";

const encodeFingerprint = Schema.encodeEffect(
  Schema.fromJsonString(Schema.Json),
);

/**
 * The makeAwsCreateAttempt function binds a token to one request, resource
 * generation and AWS account and region. A retry can reuse the token only
 * for the same request. Each service reports its own error if the stack
 * cannot prove that a replay is safe.
 *
 * @see ../../../src/core/resource/resourceCommandPolicy.ts (ResourceCommandCreation)
 * @see ../../../refs/effect/packages/effect/src/crypto/Digest.ts (digestHex)
 */
export const makeAwsCreateAttempt = <E>(rejected: (logicalId: string) => E) =>
  Effect.gen(function* () {
    const environment = yield* AwsEnvironment;
    const digest = yield* Digest.Digest;

    return Effect.fn("AwsCreateAttempt.prepare")(function* (
      node: ResourceNode,
      request: Schema.Json,
    ) {
      const unavailable = () => rejected(node.key.logicalId);

      const creation = yield* ResourceCommandCreation.pipe(
        Effect.flatMap((creation) => Effect.fromOption(creation, unavailable)),
      );
      const stack = yield* ResourceCommandStackName.pipe(
        Effect.flatMap((stack) => Effect.fromOption(stack, unavailable)),
      );

      const { account, region } = yield* environment.resolve();
      const encoded = yield* encodeFingerprint([
        account,
        region,
        stack,
        resourceInstanceKey(node),
        request,
      ]);

      const fingerprint = yield* digest.digestHex(
        Digest.sha256,
        new TextEncoder().encode(encoded),
      );
      const startedAt = yield* Clock.currentTimeMillis;

      return yield* Option.match(creation.attempt, {
        onSome: (saved) =>
          Effect.succeed({
            token: saved.token,
            replay: true,
            record: Effect.void,
          }).pipe(
            Effect.filterOrFail(
              () => saved.fingerprint === fingerprint,
              unavailable,
            ),
          ),
        onNone: () =>
          Effect.gen(function* () {
            yield* Effect.fail(unavailable()).pipe(
              Effect.when(Effect.succeed(!creation.canSubmit)),
            );

            const token = yield* digest.digestHex(
              Digest.sha256,
              new TextEncoder().encode(`${fingerprint}:${startedAt}`),
            );

            return {
              token,
              replay: false,
              record: creation.recordAttempt({ token, fingerprint, startedAt }),
            };
          }),
      });
    });
  });
