import {
  Context,
  Duration,
  Effect,
  flow,
  Layer,
  Option,
  Schedule,
} from "effect";

const backoff = (initial: Duration.Input, ceiling: Duration.Duration) =>
  Schedule.exponential(initial).pipe(
    Schedule.modifyDelay(({ duration }) =>
      Effect.succeed(Duration.min(duration, ceiling)),
    ),
    Schedule.jittered,
  );

/**
 * A pending resource needs another read. A rejected request needs an
 * explicit rule that allows another attempt. Both schedules spread
 * concurrent requests and increase the wait when the provider needs time.
 *
 * @see ../../../refs/effect/packages/effect/src/Schedule.ts (exponential, modifyDelay and jittered)
 */
export class ResourceStabilization extends Context.Service<ResourceStabilization>()(
  "nomoss/core/resource/resourceStabilization",
  {
    make: Effect.sync(() => {
      const observationSchedule = backoff("1 second", Duration.seconds(10));
      const rejectionSchedule = backoff("200 millis", Duration.seconds(5));

      /**
       * The waitFor function returns the first observation that satisfies
       * the condition. A provider failure or an expired deadline fails the wait.
       *
       * @see ../../../refs/effect/packages/effect/src/Effect.ts (repeat and timeout)
       */
      const waitFor = <A>(
        accepts: (state: A) => boolean,
        timeout: Duration.Input,
      ) => {
        const policy = { until: accepts, schedule: observationSchedule };

        return flow(
          Effect.repeat<typeof policy, A>(policy),
          Effect.timeout(timeout),
        );
      };

      /**
       * The waitForPresence service method returns the first present
       * observation. Callers can filter each read for the desired state.
       *
       * @see ../../../refs/effect/packages/effect/src/Effect.ts (repeat and fromOption)
       */
      const waitForPresence = <A>(timeout: Duration.Input) =>
        flow(
          waitFor<Option.Option<A>>(Option.isSome, timeout),
          Effect.flatMap((state: Option.Option<A>) => Effect.fromOption(state)),
        );

      /**
       * The waitForAbsence service method lets teardown complete once a provider
       * read confirms the resource is gone. A failed read or an expired
       * deadline leaves deletion unconfirmed.
       *
       * @see ../../../refs/effect/packages/effect/src/Effect.ts (repeat)
       */
      const waitForAbsence = (timeout: Duration.Input) =>
        flow(
          waitFor<Option.Option<unknown>>(Option.isNone, timeout),
          Effect.asVoid,
        );

      /**
       * The observeWithinAttempts service method returns the first matching
       * observation or the final observation when the allowed repeats run
       * out. The repeat count excludes the initial read. A provider error
       * ends the wait.
       *
       * @see ../../../refs/effect/packages/effect/src/Schedule.ts (upTo)
       */
      const observeWithinAttempts = <A>(
        accepts: (state: A) => boolean,
        repeats: number,
      ) => {
        const policy = {
          until: accepts,
          schedule: observationSchedule.pipe(Schedule.upTo({ times: repeats })),
        };

        return Effect.repeat<typeof policy, A>(policy);
      };

      /**
       * Retry a provider rejection only for the supplied failure rule.
       * Return the provider failure when the next delay would spend the
       * remaining retry budget.
       *
       * @see ../../../refs/effect/packages/effect/src/Effect.ts (retry)
       * @see ../../../refs/effect/packages/effect/src/Schedule.ts (while)
       */
      const retrySchedule = (
        accepts: (failure: unknown) => boolean,
        budget: Duration.Input,
      ) => {
        const limit = Duration.toMillis(budget);

        return rejectionSchedule.pipe(
          Schedule.while(
            ({ input, elapsed, duration }) =>
              accepts(input) && elapsed + Duration.toMillis(duration) < limit,
          ),
        );
      };

      return {
        observationSchedule,
        waitFor,
        waitForPresence,
        waitForAbsence,
        observeWithinAttempts,
        retrySchedule,
      };
    }),
  },
) {}

export const resourceStabilizationLayer = Layer.effect(
  ResourceStabilization,
  ResourceStabilization.make,
);
