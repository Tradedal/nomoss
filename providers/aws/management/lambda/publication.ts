import { AwsSingleAttempt } from "@nomoss/aws-sdk-core/http-transport";
import { Clock, Data, Effect, Option } from "effect";
import { Digest } from "effect/crypto";
import { ResourceCommandCreation } from "nomoss/core/resource/resourceCommandPolicy";

class LambdaPublicationUnconfirmed extends Data.TaggedError(
  "LambdaPublicationUnconfirmed",
)<{ readonly message: string }> {}

/**
 * Lambda assigns a version number at publication and accepts no request token.
 * A retry after losing the response could publish another version. Save the
 * attempt before submitting and let the operator resolve an unknown outcome.
 *
 * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (PublishVersionRequest and PublishLayerVersionRequest)
 * @see ../../../../src/core/resource/resourceCommandPolicy.ts (ResourceCommandCreation)
 */
export const makeLambdaPublication = Effect.map(Digest.Digest, (digest) =>
  Effect.fn("LambdaPublication.submit")(function* <
    A,
    E,
    R,
    EncodeFailure,
    EncodeServices,
  >(
    token: string,
    encoded: Effect.Effect<string, EncodeFailure, EncodeServices>,
    submit: Effect.Effect<A, E, R>,
  ) {
    const creation = yield* ResourceCommandCreation;
    const previous = Option.flatMap(creation, ({ attempt }) => attempt);
    yield* Effect.fail(
      new LambdaPublicationUnconfirmed({
        message: `The previous Lambda publication for ${token} has no confirmed version. Inspect the published versions before trying again.`,
      }),
    ).pipe(Effect.when(Effect.succeed(Option.isSome(previous))));

    yield* creation.pipe(
      Option.map(
        Effect.fnUntraced(function* ({ recordAttempt }) {
          const payload = yield* encoded;
          const fingerprint = yield* digest.digestHex(
            Digest.sha256,
            new TextEncoder().encode(payload),
          );
          const startedAt = yield* Clock.currentTimeMillis;

          yield* recordAttempt({ token, fingerprint, startedAt });
        }),
      ),
      Effect.transposeOption,
    );

    return yield* submit.pipe(Effect.provideService(AwsSingleAttempt, true));
  }),
);
