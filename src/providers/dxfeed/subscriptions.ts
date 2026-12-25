import {
  Array as Arr,
  Effect,
  HashMap,
  Match,
  Option,
  Stream,
  SubscriptionRef,
} from "effect";
import type {
  FeedSubscriptionMessage,
  openProtocol,
} from "./generated/messages.js";

export type Subscription = NonNullable<FeedSubscriptionMessage["add"]>[number];

const key = ({ type, symbol, source }: Subscription) =>
  [type, symbol, source] as const;

type Key = ReturnType<typeof key>;
interface SubscriptionState {
  readonly entry: Subscription;
  readonly readers: number;
}

type Active = HashMap.HashMap<Key, SubscriptionState>;

const releaseReader = (previous: Option.Option<SubscriptionState>) =>
  previous.pipe(
    Option.filter(({ readers }) => readers > 1),
    Option.map(({ entry, readers }) => ({ entry, readers: readers - 1 })),
  );

const entriesOf = (active: Active) =>
  Arr.map(Arr.fromIterable(HashMap.values(active)), ({ entry }) => entry);

const latest = (entries: ReadonlyArray<Subscription>) =>
  HashMap.fromIterable(
    Arr.map(entries, (entry) => [key(entry), entry] as const),
  );

/**
 * The trackSubscriptions function lets readers share a subscription on
 * one feed channel. When a reader leaves, the client cancels only the
 * subscriptions that no other reader on that channel needs.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedSubscriptionMessage)
 * @see ../../../refs/effect/packages/effect/src/SubscriptionRef.ts (updateEffect)
 */
export const trackSubscriptions = Effect.fn("dxLink.trackSubscriptions")(
  function* (
    channel: number,
    send: Effect.Success<ReturnType<typeof openProtocol>>["send"],
  ) {
    const active = yield* SubscriptionRef.make<Active>(HashMap.empty());

    /**
     * The add helper counts each request for a shared subscription as
     * another reader. On a dedicated feed, one call to `remove` cancels
     * the subscription even if the caller added it several times.
     *
     * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedSubscriptionMessage)
     */
    const add = (entries: ReadonlyArray<Subscription>, shared = false) =>
      SubscriptionRef.updateEffect(active, (current) => {
        const requested = latest(entries);

        const additions = HashMap.filter(requested, (entry, id) => {
          const previous = HashMap.get(current, id);

          return !Option.exists(
            previous,
            (state) => state.entry.fromTime === entry.fromTime,
          );
        });

        const changes = Arr.fromIterable(HashMap.values(additions));

        const next = HashMap.reduce(requested, current, (result, entry, id) => {
          const readers = HashMap.get(current, id).pipe(
            Option.filter(() => shared),
            Option.match({
              onNone: () => 1,
              onSome: (state) => state.readers + 1,
            }),
          );

          return HashMap.set(result, id, { entry, readers });
        });

        return send({ type: "FEED_SUBSCRIPTION", channel, add: changes }).pipe(
          Effect.when(Effect.succeed(changes.length > 0)),
          Effect.map(() => next),
        );
      });

    /**
     * The remove method accepts just the event type and symbol for a time
     * series. The client supplies the last start time because dxFeed
     * requires the field but ignores its value on removal.
     *
     * For an order book, the caller must also specify the source because
     * several sources can publish books for the same symbol.
     *
     * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedTimeSeriesSubscription and FeedOrderBookSubscription)
     */
    const remove = (entries: ReadonlyArray<Subscription>) =>
      SubscriptionRef.updateEffect(active, (current) => {
        const requested = latest(entries);
        const keys = Arr.fromIterable(HashMap.keys(requested));

        const released = Arr.map(keys, (id) =>
          HashMap.get(current, id).pipe(
            Option.filter(({ readers }) => readers === 1),
            Option.map(({ entry }) => entry),
          ),
        );

        const changes = Arr.getSomes(released);

        const next = Arr.reduce(keys, current, (result, id) =>
          HashMap.modifyAt(result, id, releaseReader),
        );

        return send({
          type: "FEED_SUBSCRIPTION",
          channel,
          remove: changes,
        }).pipe(
          Effect.when(Effect.succeed(changes.length > 0)),
          Effect.map(() => next),
        );
      });

    /**
     * The retain method keeps a reader's subscriptions active until its
     * scope closes. A reader that can leave before the session ends needs
     * a scope of its own.
     *
     * @see ../../../refs/effect/packages/effect/src/Effect.ts (acquireRelease)
     */
    const retain = (entries: ReadonlyArray<Subscription>) =>
      Effect.acquireRelease(add(entries, true), () =>
        remove(entries).pipe(Effect.ignore({ log: true })),
      );

    /**
     * The replace helper must omit `add` when the caller clears the
     * watchlist. The dxFeed protocol requires at least one subscription
     * whenever a request includes `add`.
     *
     * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedSubscriptionMessage)
     */
    const replace = (next: Active) => {
      const entries = entriesOf(next);

      return Match.value(entries.length).pipe(
        Match.when(0, () =>
          send({ type: "FEED_SUBSCRIPTION", channel, reset: true }),
        ),
        Match.orElse(() =>
          send({
            type: "FEED_SUBSCRIPTION",
            channel,
            reset: true,
            add: entries,
          }),
        ),
        Effect.map(() => next),
      );
    };

    /**
     * The setSubscriptions method replaces subscriptions for every event
     * type on the channel. If the caller supplies only quotes, the channel
     * stops trade updates even for symbols in the new list.
     *
     * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedSubscriptionMessage)
     */
    const setSubscriptions = (entries: ReadonlyArray<Subscription>) =>
      SubscriptionRef.updateEffect(active, () => {
        const next = HashMap.map(latest(entries), (entry) => ({
          entry,
          readers: 1,
        }));

        return replace(next);
      });

    return {
      retain,

      /**
       * The has method tells the ticker whether a queued event still
       * belongs to the current watchlist. The caller may have removed
       * the symbol after the event arrived.
       *
       * @see ../../../refs/effect/packages/effect/src/SubscriptionRef.ts (get)
       */
      has: (entry: Subscription) =>
        SubscriptionRef.get(active).pipe(Effect.map(HashMap.has(key(entry)))),

      /**
       * The add method changes the start time of an existing series
       * when the caller supplies a new `fromTime`. Readers need separate
       * channels to request different start times for the same series.
       *
       * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedTimeSeriesSubscription)
       */
      add: (entries: ReadonlyArray<Subscription>) => add(entries),
      remove,
      setSubscriptions,

      /**
       * The reset effect clears the watchlist but leaves the channel
       * open. The caller must supply the symbols again because
       * `resubscribe` now has an empty list.
       *
       * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedSubscriptionMessage)
       */
      reset: setSubscriptions([]),

      /**
       * The resubscribe effect restores the previous selection on the
       * same open channel if the client could not encode or write a
       * change. The caller must submit the change again to retry it.
       *
       * @see ../../../refs/effect/packages/effect/src/SubscriptionRef.ts (updateEffect)
       */
      resubscribe: SubscriptionRef.updateEffect(active, replace),

      /**
       * The subscriptions effect returns the list the client requested.
       * If dxFeed rejects a change after the socket accepts it, the list
       * still includes that change. The reader receives the rejection
       * through the feed's events stream.
       *
       * @see ../../../refs/effect/packages/effect/src/SubscriptionRef.ts (get)
       * @see ../../../tools/dxfeed/specs/asyncapi.yml (ErrorMessage)
       */
      subscriptions: SubscriptionRef.get(active).pipe(Effect.map(entriesOf)),

      /**
       * The subscriptionChanges stream gives each reader the current
       * watchlist as its first value. Each later value replaces the whole
       * list, so the reader can discard its previous copy.
       *
       * @see ../../../refs/effect/packages/effect/src/SubscriptionRef.ts (changes)
       */
      subscriptionChanges: SubscriptionRef.changes(active).pipe(
        Stream.map(entriesOf),
      ),
    };
  },
);
