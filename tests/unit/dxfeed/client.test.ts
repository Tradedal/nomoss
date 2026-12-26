import { assert, it } from "@effect/vitest";
import { connect } from "@nomoss/dxfeed-sdk";
import {
  Array as Arr,
  Deferred,
  Effect,
  Exit,
  HashMap,
  Match,
  MutableRef,
  Option,
  Redacted,
  Scope,
  Stream,
} from "effect";
import { TestClock } from "effect/testing";
import { dxFeedServer } from "../../support/dxFeedServer.js";

it.effect(
  "a silent server receives a heartbeat after 30 seconds and quotes resume after the 60 second timeout",
  () => {
    const heartbeats = MutableRef.make(0);
    const price = MutableRef.make(100);
    const server = dxFeedServer({
      onRequest: (message) => {
        Match.value(message).pipe(
          Match.when({ type: "KEEPALIVE" }, () =>
            MutableRef.increment(heartbeats),
          ),
          Match.orElse(() => undefined),
        );
      },
      onSubscribe: (_, publish) =>
        publish({ Quote: ["eventSymbol", "bidPrice"] }, [
          "Quote",
          ["AAPL", MutableRef.get(price)],
        ]),
    });

    return Effect.gen(function* () {
      const session = yield* connect(server);
      const reader = yield* session.subscribe("Quote", ["AAPL"]);
      const first = Option.getOrThrow(yield* Stream.runHead(reader.events));
      assert.strictEqual(first.bidPrice, 100);

      yield* TestClock.adjust("29 seconds");
      assert.strictEqual(MutableRef.get(heartbeats), 0);
      yield* TestClock.adjust("1 second");
      assert.strictEqual(MutableRef.get(heartbeats), 1);

      MutableRef.set(price, 110);
      yield* TestClock.adjust("30 seconds");
      assert.strictEqual(yield* session.status, "Connecting");
      yield* TestClock.adjust("1 second");

      const next = Option.getOrThrow(yield* Stream.runHead(reader.events));
      assert.strictEqual(next.bidPrice, 110);
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);

it.effect(
  "a disconnect interrupts channel setup and the quote stream fails once retries run out",
  () => {
    const offline = MutableRef.make(false);
    const server = dxFeedServer({
      disconnectOnChannel: () => MutableRef.get(offline),
    });

    return Effect.gen(function* () {
      const session = yield* connect({
        url: server.url,
        maxReconnectAttempts: 1,
      });
      const ticker = yield* session.openTicker("Quote", ["AAPL"]);

      MutableRef.set(offline, true);
      const pending = yield* Effect.flip(session.openFeed());
      assert.strictEqual(pending._tag, "SocketError");

      yield* session.changes.pipe(
        Stream.filter((status) => status === "Connecting"),
        Stream.runHead,
      );
      const edit = yield* Effect.flip(ticker.add(["MSFT"]));
      assert.strictEqual(edit._tag, "ServiceError");

      yield* TestClock.adjust("1 second");
      const failure = yield* Effect.flip(Stream.runHead(ticker.events));
      assert.strictEqual(failure._tag, "SocketError");
      assert.strictEqual(yield* session.status, "Failed");
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);

it.effect(
  "recovery restores the latest quote and depth settings and leaves closed subscriptions behind",
  () => {
    const restored = new Set<string>();
    const channels = new Set<number>();
    const scale = MutableRef.make(1);
    const server = dxFeedServer({
      onRequest: (message, send) => {
        Match.value(message).pipe(
          Match.when({ type: "CHANNEL_REQUEST" }, ({ channel }) =>
            channels.add(channel),
          ),
          Match.when(
            { type: "FEED_SETUP" },
            ({ channel, acceptAggregationPeriod }) =>
              Match.value(acceptAggregationPeriod).pipe(
                Match.when(Match.number, (period) =>
                  send({
                    type: "FEED_CONFIG",
                    channel,
                    dataFormat: "COMPACT",
                    aggregationPeriod: period * MutableRef.get(scale),
                  }),
                ),
                Match.orElse(() => undefined),
              ),
          ),
          Match.when({ type: "DOM_SETUP" }, (message) => {
            const depth = Option.getOrThrow(
              Option.fromUndefinedOr(message.acceptDepthLimit),
            );

            send({
              type: "DOM_CONFIG",
              channel: message.channel,
              dataFormat: "FULL",
              aggregationPeriod: 0,
              depthLimit: depth / MutableRef.get(scale),
              orderFields: ["price"],
            });
          }),
          Match.orElse(() => undefined),
        );
      },
      onSubscribe: (entries, publish) => {
        Match.value(MutableRef.get(scale)).pipe(
          Match.when(2, () => {
            Arr.forEach(entries, ({ symbol }) => restored.add(symbol));
            publish({ Quote: ["eventSymbol", "bidPrice"] }, [
              "Quote",
              ["AAPL", 125],
            ]);
          }),
          Match.orElse(() => undefined),
        );
      },
    });

    return Effect.gen(function* () {
      const session = yield* connect(server);
      const temporary = yield* Scope.fork(yield* Effect.scope);
      const feed = yield* session.openFeed();
      const book = yield* session.openDepthOfMarket(
        { symbol: "AAPL", sources: ["NTV"] },
        { acceptDepthLimit: 2 },
      );
      const quotes = yield* session.subscribe("Quote", ["AAPL"]);
      yield* session
        .subscribe("Quote", ["MSFT"])
        .pipe(Scope.provide(temporary));
      yield* session
        .openTicker("Trade", ["QQQ"])
        .pipe(Scope.provide(temporary));

      yield* feed.configure({ acceptAggregationPeriod: 0.5 });
      yield* book.configure({ acceptDepthLimit: 8 });
      yield* feed.settingsChanges.pipe(
        Stream.filter((settings) => settings.aggregationPeriod === 0.5),
        Stream.runHead,
      );
      yield* book.settingsChanges.pipe(
        Stream.filter((settings) => settings.depthLimit === 8),
        Stream.runHead,
      );

      server.disconnect();
      yield* session.changes.pipe(
        Stream.filter((status) => status === "Connecting"),
        Stream.runHead,
      );
      yield* Scope.close(temporary, Exit.void);
      restored.clear();
      channels.clear();
      MutableRef.set(scale, 2);

      yield* TestClock.adjust("1 second");
      yield* session.changes.pipe(
        Stream.filter((status) => status === "Authorized"),
        Stream.runHead,
      );

      const price = Option.getOrThrow(yield* Stream.runHead(quotes.events));
      assert.strictEqual(price.bidPrice, 125);
      assert.sameMembers(
        [...channels],
        [feed.channel, book.channel, quotes.channel],
      );
      assert.sameMembers([...restored], ["AAPL"]);
      assert.strictEqual(
        Option.getOrThrow(yield* feed.settings).aggregationPeriod,
        1,
      );
      assert.strictEqual(Option.getOrThrow(yield* book.settings).depthLimit, 4);
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);

it.effect(
  "the session cancels a replacement channel if its ticker closes before confirmation",
  () => {
    const pending = Deferred.makeUnsafe<() => void>();
    const closing = MutableRef.make(0);
    const openChannels = new Set<number>();
    const restored = new Set<string>();
    const server = dxFeedServer({
      onChannelRequest: (channel, confirm) => {
        openChannels.add(channel);
        Match.value(channel).pipe(
          Match.when(MutableRef.get(closing), () => {
            Deferred.doneUnsafe(pending, Effect.succeed(confirm));
          }),
          Match.orElse(confirm),
        );
      },
      onRequest: (message) => {
        Match.value(message).pipe(
          Match.when({ type: "CHANNEL_CANCEL" }, ({ channel }) => {
            openChannels.delete(channel);
          }),
          Match.orElse(() => undefined),
        );
      },
      onSubscribe: (entries, publish) => {
        Arr.forEach(entries, ({ symbol }) => restored.add(symbol));
        publish({ Quote: ["eventSymbol", "bidPrice"] }, [
          "Quote",
          [entries[0].symbol, 125],
        ]);
      },
    });

    return Effect.gen(function* () {
      const session = yield* connect(server);
      const temporary = yield* Scope.fork(yield* Effect.scope);
      const ticker = yield* session
        .openTicker("Quote", ["MSFT"])
        .pipe(Scope.provide(temporary));

      server.disconnect();
      yield* session.changes.pipe(
        Stream.filter((status) => status === "Connecting"),
        Stream.runHead,
      );

      restored.clear();
      openChannels.clear();
      MutableRef.set(closing, ticker.channel);
      yield* TestClock.adjust("1 second");
      const confirm = yield* Deferred.await(pending);

      yield* Scope.close(temporary, Exit.void);
      confirm();
      yield* session.changes.pipe(
        Stream.filter((status) => status === "Authorized"),
        Stream.runHead,
      );

      const quotes = yield* session.openTicker("Quote", ["AAPL"]);
      const price = Option.getOrThrow(yield* Stream.runHead(quotes.events));

      assert.include(price, { eventSymbol: "AAPL", bidPrice: 125 });
      assert.sameMembers([...restored], ["AAPL"]);
      assert.sameMembers([...openChannels], [quotes.channel]);
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);

it.effect(
  "after login retries with a new token, the trade snapshot returns the latest price for both symbols",
  () => {
    const server = dxFeedServer({
      requiresToken: true,
      onSubscribe: (_, publish) => {
        publish({ Trade: ["eventSymbol", "price", "extendedTradingHours"] }, [
          "Trade",
          ["AAPL", 123.45, false, "AAPL", 123.46, true],
        ]);

        publish({ Trade: ["eventSymbol", "price"] }, ["Trade", ["MSFT", 321]]);
      },
    });

    return Effect.gen(function* () {
      const session = yield* connect({
        url: server.url,
        token: Redacted.make("expired-example"),
      }).pipe(
        Effect.catchTag("AuthorizationRejected", () =>
          connect({ url: server.url, token: Redacted.make("demo") }),
        ),
      );

      const trades = yield* session.snapshot("Trade", ["AAPL", "MSFT"]);

      const apple = HashMap.getUnsafe(trades, "AAPL");

      const microsoft = HashMap.getUnsafe(trades, "MSFT");

      assert.strictEqual(apple.price, 123.46);
      assert.strictEqual(apple.extendedTradingHours, true);
      assert.strictEqual(microsoft.price, 321);
      assert.isUndefined(microsoft.extendedTradingHours);
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);

it.effect(
  "a protected feed asks for credentials when the application has none",
  () => {
    const server = dxFeedServer({ requiresToken: true });

    return Effect.gen(function* () {
      const error = yield* Effect.flip(connect(server));
      assert.strictEqual(error._tag, "AuthorizationRequired");
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);

it.effect(
  "the login error reveals neither token when the server rejects both",
  () => {
    const server = dxFeedServer({ requiresToken: true });

    return Effect.gen(function* () {
      const error = yield* Effect.flip(
        connect({
          url: server.url,
          token: Redacted.make("expired-example"),
        }).pipe(
          Effect.catchTag("AuthorizationRejected", () =>
            connect({
              url: server.url,
              token: Redacted.make("denied-example"),
            }),
          ),
        ),
      );

      assert.strictEqual(error._tag, "AuthorizationRejected");
      assert.notInclude(String(error), "expired-example");
      assert.notInclude(String(error), "denied-example");
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);

it.effect(
  "a disconnect at login reports a socket error and leaves the token unchanged",
  () => {
    const server = dxFeedServer({
      requiresToken: true,
      disconnectOnLogin: () => true,
    });

    return Effect.gen(function* () {
      const error = yield* Effect.flip(
        connect({
          url: server.url,
          token: Redacted.make("demo"),
          maxReconnectAttempts: 0,
          onRevoked: () =>
            Effect.die("The server did not reject the credential"),
        }),
      );

      assert.strictEqual(error._tag, "SocketError");
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);

it.live(
  "a temporary disconnect during login lets the same token authorize the next connection",
  () => {
    const outage = [true].values();

    const server = dxFeedServer({
      requiresToken: true,
      disconnectOnLogin: () => outage.next().value === true,
    });

    return Effect.gen(function* () {
      const session = yield* connect({
        url: server.url,
        token: Redacted.make("demo"),
        onRevoked: () => Effect.die("The token was never rejected"),
      });

      assert.strictEqual(yield* session.status, "Authorized");
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);

it.live(
  "the same ticker resumes after a disconnect and leaves removed symbols inactive",
  () => {
    const restored = new Set<string>();

    const server = dxFeedServer({
      onSubscribe: (entries, publish) => {
        const symbols = entries.map(({ symbol }) => symbol);

        Arr.forEach(symbols, (symbol) => restored.add(symbol));

        publish({ Quote: ["eventSymbol"] }, ["Quote", symbols]);
      },
    });

    return Effect.gen(function* () {
      const session = yield* connect(server);

      const ticker = yield* session.openTicker("Quote", ["AAPL", "MSFT"]);

      yield* Stream.runDrain(Stream.take(ticker.events, 2));

      yield* ticker.remove(["AAPL"]);

      restored.clear();

      server.disconnect();

      const quote = Option.getOrThrow(yield* Stream.runHead(ticker.events));

      assert.strictEqual(quote.eventSymbol, "MSFT");
      assert.sameMembers([...restored], ["MSFT"]);
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);

it.effect(
  "a trade reader receives new prices after dxFeed revokes its token and accepts a replacement",
  () => {
    const tokens = ["original", "renewed"].values();

    const prices = [120, 125].values();

    const server = dxFeedServer({
      requiresToken: true,
      acceptsToken: (token) => token === tokens.next().value,
      onSubscribe: (_, publish) =>
        publish({ Trade: ["eventSymbol", "price"] }, [
          "Trade",
          [
            "AAPL",
            Option.getOrThrow(Option.fromUndefinedOr(prices.next().value)),
          ],
        ]),
    });

    return Effect.gen(function* () {
      const session = yield* connect({
        url: server.url,
        token: Redacted.make("original"),
        onRevoked: () =>
          Effect.succeedSome({
            url: server.url,
            token: Redacted.make("renewed"),
          }),
      });

      const trades = yield* session.subscribe("Trade", ["AAPL"]);

      const first = Option.getOrThrow(yield* Stream.runHead(trades.events));

      assert.strictEqual(first.price, 120);

      server.revoke();

      const next = Option.getOrThrow(yield* Stream.runHead(trades.events));

      assert.strictEqual(next.price, 125);
      assert.strictEqual(yield* session.status, "Authorized");
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);

it.effect(
  "revoked access stops both live readers and marks the session unavailable",
  () => {
    const server = dxFeedServer({ requiresToken: true });

    return Effect.gen(function* () {
      const session = yield* connect({
        url: server.url,
        token: Redacted.make("demo"),
      });

      const prices = yield* session.subscribe("Quote", ["AAPL"]);

      const trades = yield* session.subscribe("Trade", ["MSFT"]);

      server.revoke();

      const priceError = yield* Effect.flip(Stream.runHead(prices.events));

      const tradeError = yield* Effect.flip(Stream.runHead(trades.events));

      assert.strictEqual(priceError._tag, "AuthorizationRejected");
      assert.strictEqual(tradeError._tag, "AuthorizationRejected");
      assert.strictEqual(yield* session.status, "Failed");

      const failure = yield* Effect.flip(session.openFeed());

      assert.strictEqual(failure._tag, "AuthorizationRejected");
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);
