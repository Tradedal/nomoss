import { Clock, Data, Effect, Option, Schema } from "effect";
import { Digest } from "effect/crypto";
import {
  type ResourceNode,
  resourceInstanceKey,
} from "nomoss/core/resource/model";
import {
  ResourceCommandCreation,
  ResourceCommandStackName,
} from "nomoss/core/resource/resourceCommandPolicy";
import { AwsEnvironment } from "../../awsEnvironment.js";

const encodeFingerprint = Schema.encodeEffect(
  Schema.fromJsonString(Schema.Json),
);

export class Ec2CreateReplayUnavailable extends Data.TaggedError(
  "Ec2CreateReplayUnavailable",
)<{ readonly logicalId: string }> {
  override get message() {
    return `EC2 cannot resume the saved creation of "${this.logicalId}" with this request and AWS target.`;
  }
}

/**
 * Reuse a saved token only for the original request and AWS account and region.
 * A stack without a saved token can submit only while its creation record
 * still identifies the request as unsubmitted.
 *
 * @see ../../../../src/core/resource/resourceCommandPolicy.ts (ResourceCommandCreation)
 * @see ../../../../refs/effect/packages/effect/src/crypto/Digest.ts (digestHex)
 */
export const makeEc2CreateAttempt = Effect.gen(function* () {
  const environment = yield* AwsEnvironment;
  const digest = yield* Digest.Digest;

  return Effect.fn("Ec2CreateAttempt.prepare")(function* (
    node: ResourceNode,
    request: Schema.Json,
  ) {
    const unavailable = () =>
      new Ec2CreateReplayUnavailable({ logicalId: node.key.logicalId });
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
