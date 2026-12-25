import {
  Array as Arr,
  Effect,
  HashMap,
  HashSet,
  Option,
  PubSub,
  RcMap,
  Ref,
  Schema,
  Stream,
} from "effect";
import { type openChannels, ServiceError } from "./channels.js";
import { decodeFeedData } from "./feedData.js";
import {
  type DomChannelRequestMessage,
  type DomSetupMessage,
  type FeedChannelRequestMessage,
  type FeedConfigMessage,
  type FeedEvent,
  type FeedSetupMessage,
  ServerMessage,
} from "./generated/messages.js";
import type { ParametersOf } from "./protocol.js";
import { trackSubscriptions } from "./subscriptions.js";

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

const matchesEvent =
  <T extends FeedEvent["eventType"]>(type: T) =>
  (event: FeedEvent): event is TickerEvent<T> =>
    event.eventType === type && event.eventSymbol !== undefined;

const server = ServerMessage.pipe(Schema.toTaggedUnion("type"));

/**
 * The makeFeeds function lets readers in one session share a feed when
 * their configurations and history start times agree. Readers that need
 * independent control of the watchlist can open a dedicated feed instead.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedChannelRequestMessage)
 * @see ../../../refs/effect/packages/effect/src/RcMap.ts (make and get)
 */
export const makeFeeds = Effect.fn("dxLink.makeFeeds")(function* ({
  open,
  send,
  count,
}: Effect.Success<ReturnType<typeof openChannels>>) {
  const makeFeed = Effect.fn("dxLink.makeFeed")(function* (
    parameters: FeedChannelRequestMessage["parameters"] = { contract: "AUTO" },
    config: ParametersOf<typeof FeedSetupMessage> = {
      acceptDataFormat: "COMPACT",
    },
  ) {
    const { channel, state, messages } = yield* open({
      service: "FEED",
      parameters,
    });

    /**
     * The configure method requests a new layout for this feed. The
     * previous field order still applies until the server sends the
     * next FEED_CONFIG message.
     *
     * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedConfigMessage)
     */
    const configure = (settings: ParametersOf<typeof FeedSetupMessage>) =>
      send({ ...settings, type: "FEED_SETUP", channel });

    yield* configure(config);

    const delivered = yield* Ref.make(0);
    const events = messages.pipe(
      Stream.filter(server.isAnyOf(["FEED_CONFIG", "FEED_DATA"])),
      Stream.mapAccumEffect(
        () => Option.none<FeedConfigMessage>(),
        decodeFeedData,
      ),
      Stream.tap(() =>
        Ref.update(delivered, (n) => n + 1).pipe(
          Effect.andThen(count("feedEvents")),
        ),
      ),
      Stream.tapError(() => state.set("Failed")),
    );

    const subscriptions = yield* trackSubscriptions(channel, send);

    return {
      channel,
      events,
      configure,
      status: state.status,
      changes: state.changes,
      delivered: Ref.get(delivered),
      ...subscriptions,
    };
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
  const openFeed = Effect.fn("dxLink.openFeed")(function* (
    parameters?: FeedChannelRequestMessage["parameters"],
    config?: ParametersOf<typeof FeedSetupMessage>,
  ) {
    const { retain, events, ...feed } = yield* makeFeed(parameters, config);
    const queue = yield* Stream.toQueue(events, { capacity: 256 });

    return { ...feed, events: Stream.fromQueue(queue) };
  });

  // A history request needs a separate channel for each start time because
  // dxFeed replaces the previous start time for the same series. RcMap.get
  // lets readers share a channel only when the configuration and start time
  // agree. See tools/dxfeed/specs/asyncapi.yml (FeedTimeSeriesSubscription)
  // and refs/effect/packages/effect/src/RcMap.ts (get).
  const feeds = yield* RcMap.make({
    lookup: Effect.fnUntraced(function* ({ config }: SubscriptionOptions) {
      const feed = yield* makeFeed({ contract: "AUTO" }, config);
      const events = yield* Stream.toPubSubTake(feed.events, { capacity: 256 });

      return { events, retain: feed.retain, channel: feed.channel };
    }),
  });

  /**
   * The subscribe method delivers updates for the requested symbols to
   * every reader that subscribed before the update arrived. Readers with
   * the same configuration and history start time share an AUTO channel.
   *
   * Each reader releases its symbols when its scope closes. The last
   * reader to leave releases the channel. A channel failure reaches
   * all readers on that channel.
   *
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
    const feed = yield* RcMap.get(feeds, { config, fromTime });
    const reader = yield* PubSub.subscribe(feed.events);

    const entries = Option.match(Option.fromUndefinedOr(fromTime), {
      onNone: () => Arr.map(symbols, (symbol) => ({ type, symbol })),
      onSome: (start) =>
        Arr.map(symbols, (symbol) => ({ type, symbol, fromTime: start })),
    });

    yield* feed.retain(entries);

    const accepted = HashSet.fromIterable([...symbols, ...eventSymbolAliases]);

    const events = Stream.fromSubscription(reader).pipe(
      Stream.flattenTake,
      Stream.filter(matchesEvent(type)),
      Stream.filter((event) => HashSet.has(accepted, event.eventSymbol)),
    );

    return { channel: feed.channel, events };
  });

  /**
   * The openDepthOfMarket method gives the caller a stream of order book
   * snapshots for one symbol and the requested sources. The caller can
   * change the depth until its scope closes the channel.
   *
   * @see ../../../tools/dxfeed/specs/asyncapi.yml (DomSetupMessage and DomSnapshotMessage)
   */
  const openDepthOfMarket = Effect.fn("dxLink.openDepthOfMarket")(function* (
    parameters: DomChannelRequestMessage["parameters"],
    config: ParametersOf<typeof DomSetupMessage>,
  ) {
    const { channel, state, messages } = yield* open({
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
      send({ ...settings, type: "DOM_SETUP", channel });

    yield* configure(config);

    const snapshots = messages.pipe(
      Stream.filter(server.guards.DOM_SNAPSHOT),
      Stream.tap(() => count("depthSnapshots")),
      Stream.tapError(() => state.set("Failed")),
    );

    return {
      channel,
      snapshots,
      configure,
      status: state.status,
      changes: state.changes,
    };
  });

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
       * symbols once the socket accepts the change.
       *
       * @see ../../../refs/effect/packages/effect/src/Stream.ts (filterEffect)
       */
      remove: (names: ReadonlyArray<string>) => feed.remove(entries(names)),

      /**
       * The setSymbols method replaces the watchlist in one request.
       * An empty list pauses delivery until the caller selects symbols
       * again.
       *
       * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedSubscriptionMessage)
       */
      setSymbols: (names: ReadonlyArray<string>) =>
        feed.setSubscriptions(entries(names)),
    };
  });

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
   * @see ../../../refs/effect/packages/effect/src/Stream.ts (scan and runHead)
   * @see ../../../refs/effect/packages/effect/src/HashMap.ts (set)
   */
  const snapshot = Effect.fn("dxLink.snapshot")(function* <
    T extends FeedEvent["eventType"],
  >(type: T, symbols: Arr.NonEmptyReadonlyArray<string>) {
    const distinctSymbols = Arr.dedupe(symbols).length;

    const result = yield* ticker(type, symbols).pipe(
      Stream.scan(
        () => HashMap.empty<string, TickerEvent<T>>(),
        (latest, event) => HashMap.set(latest, event.eventSymbol, event),
      ),
      Stream.filter((latest) => HashMap.size(latest) === distinctSymbols),
      Stream.runHead,
    );

    return yield* Effect.fromOption(
      result,
      () =>
        new ServiceError({
          channel: 0,
          reason: "Session ended before snapshot completed",
        }),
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
});
