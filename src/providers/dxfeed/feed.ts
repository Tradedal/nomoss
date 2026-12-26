import {
  Array as Arr,
  Context,
  Effect,
  Function as Fn,
  flow,
  HashMap,
  HashSet,
  Layer,
  Option,
  Predicate,
  PubSub,
  RcMap,
  Ref,
  Schema,
  Scope,
  ScopedRef,
  Semaphore,
  Sink,
  Stream,
  Struct,
  SubscriptionRef,
} from "effect";
import { ChannelOverflow, Channels, ServiceError } from "./channels.js";
import { decodeFeedData } from "./feedData.js";
import {
  type DomChannelRequestMessage,
  type DomConfigMessage,
  type DomSetupMessage,
  type FeedChannelRequestMessage,
  type FeedConfigMessage,
  type FeedEvent,
  type FeedSetupMessage,
  ServerMessage,
} from "./generated/messages.js";
import type { ParametersOf } from "./protocol.js";
import { FeedSubscriptions } from "./subscriptions.js";

/**
 * The SubscriptionOptions interface describes the feed a reader can share.
 * Different field layouts or history start times require separate channels.
 * Symbol aliases affect only which events the reader accepts.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedSetupMessage and FeedTimeSeriesSubscription)
 * @see ../../../refs/effect/packages/effect/src/RcMap.ts (get)
 */
export interface SubscriptionOptions {
  readonly config?: ParametersOf<typeof FeedSetupMessage>;
  readonly fromTime?: number | undefined;

  /**
   * The eventSymbolAliases option lets a reader recognize a candle series
   * when dxFeed returns a different spelling of the requested symbol.
   * The aliases require no additional subscriptions.
   *
   * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedTimeSeriesSubscription and CandleEvent)
   */
  readonly eventSymbolAliases?: ReadonlyArray<string>;
}

type TickerEvent<T extends FeedEvent["eventType"]> = Extract<
  FeedEvent,
  { eventType: T }
> & { readonly eventSymbol: string };

/**
 * The matchesEvent predicate excludes events without a symbol because a
 * ticker cannot associate them with a watchlist entry.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedEvent)
 * @see ../../../refs/effect/packages/effect/src/Predicate.ts (isString)
 */
const matchesEvent =
  <T extends FeedEvent["eventType"]>(type: T) =>
  (event: FeedEvent): event is TickerEvent<T> =>
    event.eventType === type && Predicate.isString(event.eventSymbol);

/**
 * The acquireReader function keeps a successful reader in the caller's
 * scope. If setup fails or the caller interrupts it, Effect releases each
 * resource acquired so far before the caller can retry the subscription.
 *
 * @see ../../../refs/effect/packages/effect/src/ScopedRef.ts (fromAcquire and get)
 * @see ../../../refs/effect/packages/effect/src/Effect.ts (interruptible and fn)
 */
const acquireReader = flow(
  Effect.interruptible,
  ScopedRef.fromAcquire,
  Effect.flatMap(ScopedRef.get),
);

const server = ServerMessage.pipe(Schema.toTaggedUnion("type"));

/**
 * The Feeds service lets readers in one session share a feed when
 * their configurations and history start times agree. Readers that need
 * independent control of the watchlist can open a dedicated feed instead.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedChannelRequestMessage)
 * @see ../../../refs/effect/packages/effect/src/RcMap.ts (make and get)
 */
export class Feeds extends Context.Service<Feeds>()(
  "@nomoss/dxfeed-sdk/feed/Feeds",
  {
    make: Effect.gen(function* () {
      const { open, count } = yield* Channels;

      const watchlists = yield* FeedSubscriptions;

      /**
       * The makeFeed method gives each channel its own field layout and
       * watchlist. Readers share one decoder because a configuration change
       * applies to subsequent messages on that channel.
       *
       * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedConfigMessage and FeedDataMessage)
       * @see ../../../refs/effect/packages/effect/src/Stream.ts (mapAccumEffect)
       */
      const makeFeed = Effect.fn("dxLink.makeFeed")(function* (
        parameters: FeedChannelRequestMessage["parameters"] = {
          contract: "AUTO",
        },
        config: ParametersOf<typeof FeedSetupMessage> = {
          acceptDataFormat: "COMPACT",
        },
      ) {
        const {
          channel,
          state,
          fail,
          messages,
          configure: setup,
        } = yield* open({
          service: "FEED",
          parameters,
        });

        const watchlist = yield* watchlists.open(channel, parameters.contract);

        /**
         * The configure method requests a new layout for this feed. The
         * previous field order still applies until the server sends the
         * next FEED_CONFIG message.
         *
         * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedConfigMessage)
         */
        const configure = (settings: ParametersOf<typeof FeedSetupMessage>) =>
          setup(
            Struct.assign(settings, {
              type: "FEED_SETUP",
              channel,
            } satisfies FeedSetupMessage),
            watchlist.selection,
          );

        yield* configure(config);

        const delivered = yield* Ref.make(0);

        const settings = yield* SubscriptionRef.make(
          Option.none<FeedConfigMessage>(),
        );

        /**
         * The events stream reports subscription write failures and server
         * rejections to the same readers. Stream.drainFork stops the writer
         * when the feed ends. Stream.mapAccumEffect keeps each batch with
         * the field layout that applied when it arrived.
         *
         * @see ../../../refs/effect/packages/effect/src/Stream.ts (drainFork and mapAccumEffect)
         * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedConfigMessage and ErrorMessage)
         */
        const events = messages.pipe(
          Stream.drainFork(watchlist.outgoing),
          Stream.filter(server.isAnyOf(["FEED_CONFIG", "FEED_DATA"])),
          Stream.mapAccumEffect(
            () => Option.none<FeedConfigMessage>(),
            (previous, message) =>
              decodeFeedData(previous, message).pipe(
                Effect.tap(([current]) =>
                  SubscriptionRef.set(settings, current).pipe(
                    Effect.when(
                      Effect.succeed(server.guards.FEED_CONFIG(message)),
                    ),
                  ),
                ),
              ),
          ),
          Stream.tap(() =>
            Ref.update(delivered, (n) => n + 1).pipe(
              Effect.andThen(count("feedEvents")),
            ),
          ),
          Stream.tapError(() => fail),
        );

        const controls = Struct.omit(watchlist, [
          "selection",
          "retain",
          "outgoing",
        ]);

        const feed = Struct.assign(controls, {
          channel,
          configure,
          status: state.status,
          changes: state.changes,
          settings: SubscriptionRef.get(settings),
          settingsChanges: SubscriptionRef.changes(settings).pipe(
            Stream.filter(Option.isSome),
            Stream.map((value) => value.value),
          ),
          delivered: Ref.get(delivered),
        });

        return { feed, events, retain: watchlist.retain };
      });

      /**
       * The openFeed method gives one consumer a dedicated channel for
       * several event types. Concurrent consumers would divide the events
       * between them because they read from the same queue.
       *
       * The caller's scope keeps the channel open even after the consumer
       * stops. If the server rejects a request after the socket accepts it,
       * the consumer receives the error through the events stream.
       *
       * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedSubscriptionMessage and ErrorMessage)
       * @see ../../../refs/effect/packages/effect/src/Stream.ts (toQueue)
       */
      const openFeed = (
        parameters?: FeedChannelRequestMessage["parameters"],
        config?: ParametersOf<typeof FeedSetupMessage>,
      ) =>
        makeFeed(parameters, config).pipe(
          Effect.flatMap(({ feed, events }) =>
            Stream.toQueue(events, { capacity: 256 }).pipe(
              Effect.map((queue) =>
                Struct.assign(feed, { events: Stream.fromQueue(queue) }),
              ),
            ),
          ),
          acquireReader,
        );

      /**
       * The feeds map gives readers separate channels when their history
       * start times differ. On one channel a new start time replaces the
       * previous one for that series. RcMap releases the channel when the
       * last reader leaves.
       *
       * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedTimeSeriesSubscription)
       * @see ../../../refs/effect/packages/effect/src/RcMap.ts (make and get)
       */
      const feeds = yield* RcMap.make({
        lookup: Effect.fnUntraced(function* ({ config }: SubscriptionOptions) {
          const {
            feed,
            events: source,
            retain,
          } = yield* makeFeed({ contract: "AUTO" }, config);

          const events = yield* Stream.toPubSubTake(source, {
            capacity: 256,
          });

          return {
            channel: feed.channel,
            settings: feed.settings,
            settingsChanges: feed.settingsChanges,
            retain,
            events,
          };
        }),
      });

      /**
       * The subscribe method delivers updates for the requested symbols to
       * every reader that subscribed before the update arrived. Readers with
       * the same configuration and history start time share an AUTO channel.
       *
       * Each reader releases its symbols when its scope closes. The last
       * reader to leave releases the channel. A channel failure reaches
       * all readers on that channel. If setup fails, the reader releases
       * its share immediately so a retry can open a fresh feed.
       *
       * @see ../../../refs/effect/packages/effect/src/ScopedRef.ts (fromAcquire and get)
       * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedTimeSeriesSubscription)
       * @see ../../../refs/effect/packages/effect/src/Stream.ts (toPubSubTake and flattenTake)
       * @see ../../../refs/effect/packages/effect/src/PubSub.ts (subscribe)
       */
      const subscribe = Effect.fn("dxLink.subscribe")(function* <
        T extends FeedEvent["eventType"],
      >(
        type: T,
        symbols: Arr.NonEmptyReadonlyArray<string>,
        {
          config = { acceptDataFormat: "COMPACT" },
          fromTime,
          eventSymbolAliases = [],
        }: SubscriptionOptions = {},
      ) {
        const scope = yield* Scope.fork(yield* Effect.scope);

        const feed = yield* RcMap.get(feeds, { config, fromTime }).pipe(
          Scope.provide(scope),
        );

        const reader = yield* PubSub.subscribe(feed.events).pipe(
          Scope.provide(scope),
        );

        const entries = Option.match(Option.fromUndefinedOr(fromTime), {
          onNone: () => Arr.map(symbols, (symbol) => ({ type, symbol })),
          onSome: (start) =>
            Arr.map(symbols, (symbol) => ({ type, symbol, fromTime: start })),
        });

        yield* feed.retain(entries).pipe(Scope.provide(scope));

        const accepted = HashSet.fromIterable(
          Arr.appendAll(symbols, eventSymbolAliases),
        );

        const accepts = Predicate.or(
          Fn.constant(Arr.contains(symbols, "*")),
          (symbol: string) => HashSet.has(accepted, symbol),
        );

        /**
         * The capacity semaphore reserves one permit per unread event. If a
         * reader falls behind, Semaphore.takeIfAvailable lets the feed stop
         * that reader without a delay for its peers. The reader receives its
         * buffered prices first and then ChannelOverflow.
         *
         * @see ../../../refs/effect/packages/effect/src/Semaphore.ts (takeIfAvailable and release)
         * @see ../../../refs/effect/packages/effect/src/Stream.ts (toQueue and mapArrayEffect)
         */
        const capacity = yield* Semaphore.make(256);

        /**
         * The queue holds events that match this reader. Stream.onExit
         * releases its interest in the shared feed as soon as delivery
         * fails, even if the application has yet to read the buffered
         * events.
         *
         * @see ../../../refs/effect/packages/effect/src/Stream.ts (fromSubscription, flattenTake and onExit)
         * @see ../../../refs/effect/packages/effect/src/Scope.ts (close)
         */
        const queue = yield* Stream.fromSubscription(reader).pipe(
          Stream.flattenTake,
          Stream.filter(matchesEvent(type)),
          Stream.filter((event) => accepts(event.eventSymbol)),
          Stream.tap(() =>
            capacity.takeIfAvailable(1).pipe(
              Effect.filterOrFail(
                (accepted) => accepted,
                () => new ChannelOverflow({ channel: feed.channel }),
              ),
            ),
          ),
          Stream.onExit((exit) => Scope.close(scope, exit)),
          Stream.toQueue({ capacity: "unbounded" }),
        );

        return {
          channel: feed.channel,
          events: Stream.fromQueue(queue).pipe(
            Stream.mapArrayEffect((events) =>
              capacity.release(events.length).pipe(Effect.map(() => events)),
            ),
          ),
          settings: feed.settings,
          settingsChanges: feed.settingsChanges,
        };
      }, acquireReader);

      /**
       * The openDepthOfMarket method gives the caller a stream of order book
       * snapshots for one symbol and the requested sources. The caller can
       * change the depth until its scope closes the channel.
       *
       * @see ../../../tools/dxfeed/specs/asyncapi.yml (DomSetupMessage and DomSnapshotMessage)
       */
      const openDepthOfMarket = Effect.fn("dxLink.openDepthOfMarket")(
        function* (
          parameters: DomChannelRequestMessage["parameters"],
          config: ParametersOf<typeof DomSetupMessage>,
        ) {
          const {
            channel,
            state,
            fail,
            messages,
            configure: setup,
          } = yield* open({
            service: "DOM",
            parameters,
          });

          /**
           * The configure method requests a new depth for the current book.
           * A different symbol requires a new channel because the server
           * accepts the symbol only when the client opens the channel.
           *
           * @see ../../../tools/dxfeed/specs/asyncapi.yml (DomChannelRequestMessage and DomSetupMessage)
           */
          const configure = (settings: ParametersOf<typeof DomSetupMessage>) =>
            setup(
              Struct.assign(settings, {
                type: "DOM_SETUP",
                channel,
              } satisfies DomSetupMessage),
            );

          yield* configure(config);

          const settings = yield* SubscriptionRef.make(
            Option.none<DomConfigMessage>(),
          );

          /**
           * The snapshots stream publishes order books under the settings
           * dxFeed confirmed for this channel. The caller can observe a
           * revised depth through settingsChanges even before another book
           * arrives.
           *
           * @see ../../../tools/dxfeed/specs/asyncapi.yml (DomConfigMessage and DomSnapshotMessage)
           * @see ../../../refs/effect/packages/effect/src/SubscriptionRef.ts (set and changes)
           */
          const snapshots = yield* messages.pipe(
            Stream.tap((message) => {
              const config = Option.liftPredicate(
                message,
                server.guards.DOM_CONFIG,
              );

              return SubscriptionRef.set(settings, config).pipe(
                Effect.when(Effect.succeed(Option.isSome(config))),
              );
            }),
            Stream.filter(server.guards.DOM_SNAPSHOT),
            Stream.tap(() => count("depthSnapshots")),
            Stream.tapError(() => fail),
            Stream.toQueue({ capacity: 256 }),
          );

          return {
            channel,
            snapshots: Stream.fromQueue(snapshots),
            settings: SubscriptionRef.get(settings),
            settingsChanges: SubscriptionRef.changes(settings).pipe(
              Stream.filter(Option.isSome),
              Stream.map((value) => value.value),
            ),
            configure,
            status: state.status,
            changes: state.changes,
          };
        },
        acquireReader,
      );

      /**
       * The openTicker method lets one consumer change its watchlist while
       * quotes or other events arrive. The ticker skips queued events for
       * symbols that have left the watchlist. Each independent consumer
       * needs its own ticker and can close it through its scope.
       *
       * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedRegularSubscription)
       * @see ../../../refs/effect/packages/effect/src/Stream.ts (filterEffect)
       */
      const openTicker = Effect.fn("dxLink.openTicker")(function* <
        T extends FeedEvent["eventType"],
      >(
        type: T,
        symbols: ReadonlyArray<string> = [],
        config: ParametersOf<typeof FeedSetupMessage> = {
          acceptDataFormat: "COMPACT",
        },
      ) {
        const feed = yield* openFeed({ contract: "TICKER" }, config);

        const entries = (names: ReadonlyArray<string>) =>
          Arr.map(names, (symbol) => ({ type, symbol }));

        yield* feed.add(entries(symbols));

        /**
         * The events stream checks the current selection when the reader
         * takes a price. A quote that arrived before the user removed its
         * symbol must no longer appear on the ticker.
         *
         * @see ../../../refs/effect/packages/effect/src/Stream.ts (filterEffect)
         * @see ../../../refs/effect/packages/effect/src/SubscriptionRef.ts (get)
         */
        const events = feed.events.pipe(
          Stream.filter(matchesEvent(type)),
          Stream.filterEffect((event) =>
            feed.has({ type, symbol: event.eventSymbol }),
          ),
        );

        return {
          channel: feed.channel,
          status: feed.status,
          changes: feed.changes,
          configure: feed.configure,
          settings: feed.settings,
          settingsChanges: feed.settingsChanges,
          reset: feed.reset,
          resubscribe: feed.resubscribe,
          subscriptions: feed.subscriptions,
          subscriptionChanges: feed.subscriptionChanges,
          events,

          /**
           * The add method extends the watchlist while the ticker continues
           * to deliver updates for the current symbols.
           *
           * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedSubscriptionMessage)
           */
          add: (names: ReadonlyArray<string>) => feed.add(entries(names)),

          /**
           * The remove method excludes queued events for the specified
           * symbols as soon as they leave the local watchlist.
           *
           * @see ../../../refs/effect/packages/effect/src/Stream.ts (filterEffect)
           */
          remove: (names: ReadonlyArray<string>) => feed.remove(entries(names)),

          /**
           * The setSymbols method replaces the current watchlist.
           * An empty list pauses delivery until the caller selects symbols
           * again.
           *
           * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedSubscriptionMessage)
           */
          setSymbols: (names: ReadonlyArray<string>) =>
            feed.setSubscriptions(entries(names)),
        };
      }, acquireReader);

      /**
       * The ticker method opens a separate channel for each run of the
       * stream and releases it when the stream ends. The watchlist stays
       * fixed for that run. The openTicker method allows changes.
       *
       * @see ../../../refs/effect/packages/effect/src/Stream.ts (unwrap)
       */
      const ticker = <T extends FeedEvent["eventType"]>(
        type: T,
        symbols: Arr.NonEmptyReadonlyArray<string>,
      ) =>
        Stream.unwrap(
          openTicker(type, symbols).pipe(Effect.map((feed) => feed.events)),
        );

      /**
       * The quotes method follows a fixed watchlist even after every symbol
       * has a price. The snapshot method ends the read once all symbols
       * have reported.
       *
       * @see ../../../refs/effect/packages/effect/src/Stream.ts (unwrap)
       */
      const quotes = (symbols: Arr.NonEmptyReadonlyArray<string>) =>
        ticker("Quote", symbols);

      /**
       * The candles method returns historical bars and then follows live
       * updates until the consumer ends the stream. The caller specifies a
       * dxFeed candle symbol such as AAPL{=d} and a start time in milliseconds
       * since the Unix epoch.
       *
       * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedTimeSeriesSubscription and CandleEvent)
       * @see ../../../refs/effect/packages/effect/src/Stream.ts (unwrap)
       */
      const candles = (symbol: string, fromTime: number) =>
        Stream.unwrap(
          Effect.gen(function* () {
            const feed = yield* openFeed(
              { contract: "HISTORY" },
              { acceptDataFormat: "COMPACT" },
            );

            yield* feed.add([{ type: "Candle", symbol, fromTime }]);

            return feed.events.pipe(
              Stream.filter((event) => event.eventType === "Candle"),
            );
          }),
        );

      /**
       * The snapshot method returns the latest event for each distinct symbol
       * as soon as every symbol has reported. If one symbol stays quiet, the
       * caller can limit the wait with Effect.timeout.
       *
       * @see ../../../refs/effect/packages/effect/src/Sink.ts (reduceWhile)
       * @see ../../../refs/effect/packages/effect/src/Stream.ts (run)
       * @see ../../../refs/effect/packages/effect/src/HashMap.ts (set)
       */
      const snapshot = Effect.fn("dxLink.snapshot")(function* <
        T extends FeedEvent["eventType"],
      >(type: T, symbols: Arr.NonEmptyReadonlyArray<string>) {
        const distinctSymbols = HashSet.size(HashSet.fromIterable(symbols));

        const complete = (latest: HashMap.HashMap<string, TickerEvent<T>>) =>
          HashMap.size(latest) === distinctSymbols;

        return yield* ticker(type, symbols).pipe(
          Stream.run(
            Sink.reduceWhile(
              () => HashMap.empty<string, TickerEvent<T>>(),
              Predicate.not(complete),
              (latest, event) => HashMap.set(latest, event.eventSymbol, event),
            ),
          ),
          Effect.filterOrFail(
            complete,
            () =>
              new ServiceError({
                channel: 0,
                reason: "Session ended before snapshot completed",
              }),
          ),
        );
      });

      return {
        candles,
        subscribe,
        openTicker,
        ticker,
        snapshot,
        quotes,
        openFeed,
        openDepthOfMarket,
      };
    }),
  },
) {
  /**
   * The layer method gives each session its own pool of feeds. RcMap
   * releases a shared channel when its last reader leaves.
   *
   * @see ../../../refs/effect/packages/effect/src/RcMap.ts (make and get)
   * @see ../../../refs/effect/packages/effect/src/Layer.ts (effect)
   */
  static layer() {
    return Layer.effect(Feeds, Feeds.make);
  }
}
