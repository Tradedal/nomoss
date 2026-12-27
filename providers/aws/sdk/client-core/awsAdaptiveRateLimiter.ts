import * as Clock from "effect/Clock";
import * as Effect from "effect/Effect";
import * as Match from "effect/Match";
import * as Ref from "effect/Ref";
import * as Struct from "effect/Struct";

const beta = 0.7;
const scale = 0.4;
const smooth = 0.8;

const seconds = (nanos: bigint) => Number(nanos) / 1_000_000_000;

interface Bucket {
  readonly enabled: boolean;
  readonly tokens: number;
  readonly refillTime: number | undefined;
  readonly fillRate: number;
  readonly measuredRate: number;
  readonly requests: number;
  readonly sampleTime: number;
  readonly throttleTime: number;
  readonly lastMaxRate: number;
}

const availableTokens = (bucket: Bucket, now: number) =>
  Math.min(
    Math.max(1, bucket.fillRate),
    bucket.tokens + (now - (bucket.refillTime ?? now)) * bucket.fillRate,
  );

/**
 * The makeAwsAdaptiveRateLimiter effect gives one AWS client a token
 * bucket. Smithy's DefaultRateLimiter uses wall time and setTimeout.
 * Effect's Clock lets an interrupted caller abandon a wait without
 * consuming the token another request needs.
 *
 * Effect's adaptiveFeedback requires HTTP 429 with Retry-After. AWS
 * can throttle by error code alone. Its bucket starts empty and carries
 * fractional tokens across rate changes. Effect's tokenBucket starts
 * full and refills in whole tokens.
 *
 * @see ../../../../refs/effect/packages/effect/src/persistence/RateLimiter.ts (adaptiveFeedback and tokenBucket)
 * @see ../../../../refs/smithy-typescript/packages/core/src/submodules/retry/util-retry/DefaultRateLimiter.ts (acquireTokenBucket and updateClientSendingRate)
 * @see ../../../../refs/effect/packages/effect/src/Ref.ts (modify)
 * @see ../../../../refs/effect/packages/effect/src/Effect.ts (repeat and sleep)
 */
export const makeAwsAdaptiveRateLimiter = Effect.gen(function* () {
  const start = seconds(yield* Clock.monotonicTimeNanos);

  const state = yield* Ref.make<Bucket>({
    enabled: false,
    tokens: 0,
    refillTime: undefined,
    fillRate: 0.5,
    measuredRate: 0,
    requests: 0,
    sampleTime: Math.floor(start),
    throttleTime: start,
    lastMaxRate: 0,
  });

  /**
   * The getSendToken effect lets calls start immediately until the
   * first throttle. Concurrent callers must check again after a wait
   * because another caller can claim the available token first.
   */
  const getSendToken = Clock.clockWith((clock) =>
    Ref.modify(state, (bucket) => {
      const now = seconds(clock.monotonicTimeNanosUnsafe());
      const tokens = availableTokens(bucket, now);

      return Match.value(bucket.enabled).pipe(
        Match.when(false, () => [0, bucket] as const),
        Match.when(
          () => tokens >= 1,
          () =>
            [
              0,
              Struct.assign(bucket, { tokens: tokens - 1, refillTime: now }),
            ] as const,
        ),
        Match.orElse(
          () =>
            [
              Math.ceil(((1 - tokens) * 1000) / bucket.fillRate),
              bucket,
            ] as const,
        ),
      );
    }),
  ).pipe(
    Effect.tap((delay) =>
      Effect.sleep(delay).pipe(Effect.when(Effect.succeed(delay > 0))),
    ),
    Effect.repeat({ while: (delay) => delay > 0 }),
  );

  /**
   * The updateClientSendingRate method measures responses in half-second
   * intervals. A throttle cuts the rate to 70 percent. Smithy's CUBIC
   * curve lets the client recover up to twice the observed rate.
   *
   * @see ../../../../refs/smithy-typescript/packages/core/src/submodules/retry/util-retry/DefaultRateLimiter.ts (updateMeasuredRate and cubicSuccess)
   */
  const updateClientSendingRate = (throttled: boolean) =>
    Clock.clockWith((clock) =>
      Ref.update(state, (bucket) => {
        const now = seconds(clock.monotonicTimeNanosUnsafe());
        const sampleTime = Math.floor(now * 2) / 2;
        const elapsed = sampleTime - bucket.sampleTime;
        const count = bucket.requests + 1;

        const measurement = Match.value(elapsed).pipe(
          Match.when(0, () => ({
            requests: count,
            measuredRate: bucket.measuredRate,
          })),
          Match.orElse((seconds) => ({
            requests: 0,
            measuredRate:
              (smooth * count) / seconds + (1 - smooth) * bucket.measuredRate,
          })),
        );

        const { lastMaxRate, throttleTime, rate } = Match.value(throttled).pipe(
          Match.when(true, () => {
            const peak = Match.value(bucket.enabled).pipe(
              Match.when(true, () =>
                Math.min(measurement.measuredRate, bucket.fillRate),
              ),
              Match.orElse(() => measurement.measuredRate),
            );

            return {
              lastMaxRate: peak,
              throttleTime: now,
              rate: beta * peak,
            };
          }),
          Match.orElse(() => {
            const window = Math.cbrt((bucket.lastMaxRate * (1 - beta)) / scale);
            const elapsed = now - bucket.throttleTime - window;

            return {
              lastMaxRate: bucket.lastMaxRate,
              throttleTime: bucket.throttleTime,
              rate: scale * elapsed ** 3 + bucket.lastMaxRate,
            };
          }),
        );

        const fillRate = Math.max(
          0.5,
          Math.min(rate, 2 * measurement.measuredRate),
        );

        return {
          requests: measurement.requests,
          measuredRate: measurement.measuredRate,
          sampleTime,
          enabled: bucket.enabled || throttled,
          fillRate,
          lastMaxRate,
          throttleTime,
          refillTime: now,
          tokens: Math.min(availableTokens(bucket, now), Math.max(1, fillRate)),
        };
      }),
    );

  return { getSendToken, updateClientSendingRate };
});
