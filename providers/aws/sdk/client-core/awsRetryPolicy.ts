import {
  Clock,
  Context,
  DateTime,
  Effect,
  Match,
  Number as Num,
  Option,
  Random,
  Schedule,
  Schema,
} from "effect";

import { HttpClientError } from "effect/http";
import { AwsServiceError } from "./awsClientModel.js";

export interface AwsRetryContext {
  readonly attempt: number;
  readonly retryAfter: string | undefined;
}

/**
 * The AwsRetryPolicy service lets a caller honor an AWS retry hint while
 * retaining control of attempt limits and cancellation.
 */
export class AwsRetryPolicy extends Context.Service<AwsRetryPolicy>()(
  "@nomoss/aws/sdk/client-core/awsRetryPolicy",
  {
    make: Effect.sync(() => {
      /**
       * The retryDelay service method returns the wait in milliseconds for
       * an attempt. A valid Retry-After value can extend the usual backoff.
       */
      const retryDelay = Effect.fn("AwsRetryPolicy.retryDelay")(function* (
        context: AwsRetryContext,
      ) {
        const now = yield* Clock.currentTimeMillis;
        const jitter = yield* Random.next;
        const backoff =
          jitter * Num.min(20_000, 100 * 2 ** (context.attempt - 1));

        const providerDelay = Option.fromUndefinedOr(context.retryAfter).pipe(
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
        Schedule.recurs(maxAttempts - 1).pipe(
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
          Schedule.addDelay(({ attempt, output }) =>
            retryDelay({ attempt, retryAfter: output.retryAfter }),
          ),
        );

      return { retryDelay, schedule };
    }),
  },
) {}
