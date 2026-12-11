import * as Clock from "effect/Clock";
import * as Context from "effect/Context";
import * as DateTime from "effect/DateTime";
import * as Duration from "effect/Duration";
import * as Effect from "effect/Effect";
import * as HttpClientError from "effect/http/HttpClientError";
import * as Layer from "effect/Layer";
import * as Match from "effect/Match";
import * as Num from "effect/Number";
import * as Option from "effect/Option";
import * as Random from "effect/Random";
import * as Schedule from "effect/Schedule";
import * as Schema from "effect/Schema";
import { AwsServiceError } from "./awsClientModel.js";

export class AwsRetryPolicy extends Context.Service<AwsRetryPolicy>()(
  "@nomoss/aws/sdk/client-core/awsRetryPolicy",
  {
    make: Effect.sync(() => {
      /**
       * Apply full jitter to the capped exponential delay. A valid
       * Retry-After value sets a minimum wait even when it exceeds the cap.
       *
       * @see ../../../../refs/effect/packages/effect/src/Schedule.ts (modifyDelay)
       * @see ../../../../refs/effect/packages/effect/src/Random.ts (nextBetween)
       */
      const retryDelay = Effect.fn("AwsRetryPolicy.retryDelay")(function* (
        duration: Duration.Duration,
        retryAfter: string | undefined,
      ) {
        const now = yield* Clock.currentTimeMillis;
        const capped = Duration.min(duration, Duration.seconds(20));
        const backoff = yield* Random.nextBetween(0, Duration.toMillis(capped));

        const providerDelay = Option.fromUndefinedOr(retryAfter).pipe(
          Option.flatMap((hint) =>
            Option.match(Schema.decodeOption(Schema.FiniteFromString)(hint), {
              onSome: (seconds) => Option.some(seconds * 1000),
              onNone: () =>
                DateTime.make(hint).pipe(
                  Option.map((date) => DateTime.toEpochMillis(date) - now),
                ),
            }),
          ),
          Option.getOrElse(() => 0),
        );

        const delay: number = Num.max(backoff, providerDelay);

        return delay;
      });

      /**
       * The schedule method takes a limit that includes the first HTTP
       * attempt. Eligible transport failures use backoff. A retryable AWS
       * rejection can ask the caller to wait longer through Retry-After.
       */
      const schedule = (maxAttempts: number) =>
        Schedule.exponential("100 millis").pipe(
          Schedule.upTo({ times: maxAttempts - 1 }),
          // Schedule.map evaluates a returned AwsServiceError as a failure.
          // Its plain retry fields let Schedule.while decide whether to retry.
          Schedule.map(({ input }) =>
            Match.value(input).pipe(
              Match.when(
                Schema.is(AwsServiceError),
                ({ retryable, retryAfter }) => ({
                  retryable,
                  retryAfter,
                }),
              ),
              Match.when(HttpClientError.isHttpClientError, ({ reason }) => ({
                retryable: reason._tag === "TransportError",
                retryAfter: undefined,
              })),
              Match.orElse(() => ({ retryable: false, retryAfter: undefined })),
            ),
          ),
          Schedule.while(({ output }) => output.retryable),
          Schedule.modifyDelay(({ duration, output }) =>
            retryDelay(duration, output.retryAfter),
          ),
        );

      return { schedule };
    }),
  },
) {
  static readonly layer = Layer.effect(AwsRetryPolicy, AwsRetryPolicy.make);
}
