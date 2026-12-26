import {
  Array as Arr,
  Context,
  Effect,
  HashMap,
  Layer,
  Match,
  Option,
  Predicate,
  RcMap,
  Schema,
  Stream,
  Struct,
  SubscriptionRef,
  Tuple,
} from "effect";
import { Channels } from "./channels.js";
import {
  type FeedContract,
  FeedSubscription,
  type FeedSubscriptionMessage,
} from "./generated/messages.js";
import { invalidMessage } from "./protocol.js";

/**
 * The Subscription type describes one selection on a feed. A history request
 * must include its start time or order book source even when the caller
 * removes it.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedOrderBookSubscription and FeedTimeSeriesSubscription)
 */
export type Subscription = NonNullable<FeedSubscriptionMessage["add"]>[number];

/**
 * The key function treats a new start time as a change to the same series.
 * Orders from different sources remain separate subscriptions.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedOrderBookSubscription and FeedTimeSeriesSubscription)
 */
const key = ({ type, symbol, source }: Subscription) =>
  Tuple.make(type, symbol, source);

type Key = ReturnType<typeof key>;

type Active = HashMap.HashMap<Key, Subscription>;

/**
 * The Watchlist interface lets recovery read the requested symbols after
 * dxFeed opens a replacement channel. A reader can release its symbols
 * while the socket is offline.
 *
 * @see ../../../refs/effect/packages/effect/src/SubscriptionRef.ts (get)
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedSubscriptionMessage)
 */
export interface Watchlist {
  readonly active: SubscriptionRef.SubscriptionRef<{
    readonly entries: Active;
    readonly reset: boolean;
  }>;
  readonly replacement: (
    selection: Active,
  ) => ReadonlyArray<FeedSubscriptionMessage>;
}

const entriesOf = (active: Active) => Arr.fromIterable(HashMap.values(active));

/**
 * The latest function keeps the last request for a series when an edit
 * supplies several start times. HashMap.fromIterable replaces earlier values
 * with the same key.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedTimeSeriesSubscription)
 * @see ../../../refs/effect/packages/effect/src/HashMap.ts (fromIterable)
 */
const latest = (entries: ReadonlyArray<Subscription>) =>
  HashMap.fromIterable(
    Arr.map(entries, (entry) => Tuple.make(key(entry), entry)),
  );

const history = Predicate.or(
  Predicate.hasProperty("source"),
  Predicate.hasProperty("fromTime"),
);

const regular = Predicate.not(history);

const named = Predicate.Struct({ symbol: (symbol: string) => symbol !== "*" });

/**
 * The contracts map applies the rules of the channel to each subscription.
 * The caller selects a contract when it opens the channel. Individual
 * entries omit that choice, so the generated FeedSubscription schema accepts
 * all three forms.
 *
 * Schema.makeFilter enforces the rules for the selected contract. HISTORY
 * requires a start time or an order book source. Only STREAM and AUTO accept
 * the wildcard symbol. One invalid entry prevents the entire edit.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedChannelRequestMessage, FeedSymbol and FeedSubscription)
 * @see ../../../refs/effect/packages/effect/src/Schema.ts (check and makeFilter)
 */
const contracts = {
  AUTO: FeedSubscription,
  STREAM: FeedSubscription.check(Schema.makeFilter(regular)),
  TICKER: FeedSubscription.check(
    Schema.makeFilter(Predicate.and(named, regular)),
  ),
  HISTORY: FeedSubscription.check(
    Schema.makeFilter(Predicate.and(named, history)),
  ),
};

/**
 * The FeedSubscriptions service lets readers share a subscription on
 * one feed channel. When a reader leaves, the client cancels only the
 * subscriptions that no other reader on that channel needs.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedSubscriptionMessage)
 * @see ../../../refs/effect/packages/effect/src/SubscriptionRef.ts (update and changes)
 */
export class FeedSubscriptions extends Context.Service<FeedSubscriptions>()(
  "@nomoss/dxfeed-sdk/subscriptions/FeedSubscriptions",
  {
    make: Effect.gen(function* () {
      const { checkChannel, sendSubscription } = yield* Channels;

      /**
       * The open method creates a watchlist for one channel. If several
       * readers request the same symbol, the feed keeps it on the list until
       * the last reader releases it.
       *
       * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedSubscriptionMessage)
       * @see ../../../refs/effect/packages/effect/src/RcMap.ts (make and get)
       */
      const open = Effect.fn("FeedSubscriptions.open")(function* (
        channel: number,
        contract: FeedContract,
      ) {
        const active = yield* SubscriptionRef.make({
          entries: HashMap.empty<Key, Subscription>(),
          reset: false,
        });

        const validate = Schema.decodeEffect(Schema.Array(contracts[contract]));

        const base = {
          type: "FEED_SUBSCRIPTION",
          channel,
        } satisfies FeedSubscriptionMessage;

        const batchSize = 128;

        /**
         * The additions function splits large selections across messages.
         * Array.chunksOf produces only nonempty groups because dxLink
         * requires at least one entry whenever a message includes add.
         *
         * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedSubscriptionMessage)
         * @see ../../../refs/effect/packages/effect/src/Array.ts (chunksOf)
         */
        const additions = (selection: Active) =>
          Arr.map(Arr.chunksOf(entriesOf(selection), batchSize), (add) =>
            Struct.assign(base, { add }),
          );

        /**
         * The replacement function clears the previous watchlist once. A
         * second reset would discard the symbols sent in the first message.
         * Array.matchLeft also handles an empty selection, which requires a
         * reset with no add field.
         *
         * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedSubscriptionMessage)
         * @see ../../../refs/effect/packages/effect/src/Array.ts (matchLeft)
         */
        const replacement = (
          selection: Active,
        ): Array<FeedSubscriptionMessage> =>
          Arr.matchLeft(additions(selection), {
            onEmpty: () => [Struct.assign(base, { reset: true })],
            onNonEmpty: (first, rest) =>
              Arr.prepend(rest, Struct.assign(first, { reset: true })),
          });

        /**
         * The changes function preserves subscriptions that both selections
         * share. A new start time replaces the previous one with a single
         * add. A removal includes the original start time because dxLink
         * requires it even though it identifies the series by event type and
         * symbol.
         *
         * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedTimeSeriesSubscription)
         * @see ../../../refs/effect/packages/effect/src/HashMap.ts (filter and get)
         */
        const changes = (
          current: Active,
          next: Active,
        ): Array<FeedSubscriptionMessage> => {
          const removed = HashMap.filter(
            current,
            (_, id) => !HashMap.has(next, id),
          );

          const added = HashMap.filter(
            next,
            (entry, id) =>
              !Option.exists(
                HashMap.get(current, id),
                (old) => old.fromTime === entry.fromTime,
              ),
          );

          const removals = Arr.map(
            Arr.chunksOf(entriesOf(removed), batchSize),
            (remove) => Struct.assign(base, { remove }),
          );

          return Arr.appendAll(removals, additions(added));
        };

        /**
         * The outgoing stream sends the latest watchlist from each group of
         * edits that Effect delivers together. Stream.mapAccumArray retains
         * the previous selection so the feed can send only the differences.
         * If any edit requests a reset, the feed sends the full selection.
         *
         * The local watchlist can change before a price arrives. A socket
         * write failure ends the event stream.
         *
         * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedSubscriptionMessage)
         * @see ../../../refs/effect/packages/effect/src/SubscriptionRef.ts (changes)
         * @see ../../../refs/effect/packages/effect/src/Stream.ts (mapAccumArray and drainFork)
         */
        const outgoing = SubscriptionRef.changes(active).pipe(
          Stream.mapAccumArray(
            () => HashMap.empty<Key, Subscription>(),
            (previous, selections) => {
              const next = Arr.lastNonEmpty(selections).entries;

              const messages = Match.value(
                Arr.some(selections, (selection) => selection.reset),
              ).pipe(
                Match.when(true, () => replacement(next)),
                Match.orElse(() => changes(previous, next)),
              );

              return Tuple.make(next, messages);
            },
          ),
          Stream.mapEffect(sendSubscription),
        );

        /**
         * The change function rejects the whole edit if an entry violates
         * the channel contract or the channel has closed.
         * SubscriptionRef.update applies each accepted edit to the latest
         * selection so two concurrent additions can both take effect.
         *
         * @see ../../../refs/effect/packages/effect/src/Schema.ts (decodeEffect)
         * @see ../../../refs/effect/packages/effect/src/SubscriptionRef.ts (update)
         */
        const change = (
          entries: ReadonlyArray<Subscription>,
          update: (current: Active, requested: Active) => Active,
          reset = false,
        ) =>
          validate(entries).pipe(
            Effect.mapError(invalidMessage("send")),
            Effect.map(latest),
            Effect.tap(() => checkChannel(channel)),
            Effect.flatMap((requested) =>
              SubscriptionRef.update(active, (current) => ({
                entries: update(current.entries, requested),
                reset,
              })),
            ),
          );

        const add = (entries: ReadonlyArray<Subscription>) =>
          change(entries, HashMap.union);

        /**
         * The shared map keeps a symbol active until its last reader leaves.
         * RcMap releases the entry even during an outage so recovery omits
         * symbols that readers no longer need.
         *
         * @see ../../../refs/effect/packages/effect/src/RcMap.ts (make and get)
         */
        const shared = yield* RcMap.make({
          lookup: (entry: Subscription) =>
            Effect.addFinalizer(() =>
              SubscriptionRef.update(active, ({ entries }) => ({
                entries: HashMap.remove(entries, key(entry)),
                reset: false,
              })),
            ),
        });

        /**
         * The retain method keeps each symbol on the watchlist until the
         * last reader that requested it closes its scope.
         *
         * @see ../../../refs/effect/packages/effect/src/RcMap.ts (get)
         */
        const retain = (entries: ReadonlyArray<Subscription>) =>
          Effect.forEach(entries, (entry) => RcMap.get(shared, entry), {
            discard: true,
          }).pipe(Effect.andThen(add(entries)));

        const setSubscriptions = (entries: ReadonlyArray<Subscription>) =>
          change(entries, (_, requested) => requested, true);

        return {
          retain,

          selection: { active, replacement },
          outgoing,

          /**
           * The has method tells the ticker whether a queued event still
           * belongs to the current watchlist. The caller may have removed
           * the symbol after the event arrived.
           *
           * @see ../../../refs/effect/packages/effect/src/SubscriptionRef.ts (get)
           */
          has: (entry: Subscription) =>
            SubscriptionRef.get(active).pipe(
              Effect.map(({ entries }) => HashMap.has(entries, key(entry))),
            ),

          /**
           * The add method changes the start time of an existing series
           * when the caller supplies a new `fromTime`. Readers need separate
           * channels to request different start times for the same series.
           *
           * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedTimeSeriesSubscription)
           */
          add,

          /**
           * The remove method leaves the other symbols active. Include the
           * source for an order book or the start time for a historical
           * series.
           *
           * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedOrderBookSubscription and FeedTimeSeriesSubscription)
           */
          remove: (entries: ReadonlyArray<Subscription>) =>
            change(entries, (current, requested) =>
              HashMap.removeMany(current, HashMap.keys(requested)),
            ),

          /**
           * The setSubscriptions method replaces the entire watchlist. If
           * validation fails, the caller can continue to read the previous
           * selection.
           *
           * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedSubscriptionMessage)
           * @see ../../../refs/effect/packages/effect/src/Schema.ts (decodeEffect)
           */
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
           * The resubscribe effect requests the current selection again
           * on an open feed. Socket failures reach the events stream.
           *
           * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedSubscriptionMessage)
           */
          resubscribe: change([], (current) => current, true),

          /**
           * The subscriptions effect returns the list the client requested.
           * If dxFeed rejects a change after the socket accepts it, the list
           * still includes that change. The reader receives the rejection
           * through the feed's events stream.
           *
           * @see ../../../refs/effect/packages/effect/src/SubscriptionRef.ts (get)
           * @see ../../../tools/dxfeed/specs/asyncapi.yml (ErrorMessage)
           */
          subscriptions: SubscriptionRef.get(active).pipe(
            Effect.map(({ entries }) => entriesOf(entries)),
          ),

          /**
           * The subscriptionChanges stream gives each reader the current
           * watchlist as its first value. Each later value replaces the whole
           * list, so the reader can discard its previous copy.
           *
           * @see ../../../refs/effect/packages/effect/src/SubscriptionRef.ts (changes)
           */
          subscriptionChanges: SubscriptionRef.changes(active).pipe(
            Stream.map(({ entries }) => entriesOf(entries)),
          ),
        };
      });

      return { open };
    }),
  },
) {
  /**
   * The layer method binds watchlist edits to the session that owns
   * the feed channels. A replacement socket serves the same watchlists.
   *
   * @see ../../../refs/effect/packages/effect/src/Layer.ts (effect)
   */
  static layer() {
    return Layer.effect(FeedSubscriptions, FeedSubscriptions.make);
  }
}
