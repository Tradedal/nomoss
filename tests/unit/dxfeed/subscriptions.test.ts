import { assert, it } from "@effect/vitest";
import { connect } from "@nomoss/dxfeed-sdk";
import { Effect, Exit, Match, Option, Scope, Stream } from "effect";
import { Socket } from "effect/socket";
import { vi } from "vitest";
import { dxFeedServer } from "../../support/dxFeedServer.js";

it.effect(
  "a rejected ticker selection keeps its previous quotes and history requires a start time or source",
  () => {
    const server = dxFeedServer();

    return Effect.gen(function* () {
      const session = yield* connect(server);
      const ticker = yield* session.openFeed({ contract: "TICKER" });
      const history = yield* session.openFeed({ contract: "HISTORY" });
      const apple = { type: "Quote", symbol: "AAPL" };

      yield* ticker.add([apple]);

      const wildcard = yield* Effect.flip(
        ticker.setSubscriptions([{ ...apple, symbol: "*" }]),
      );
      const dated = yield* Effect.flip(
        ticker.add([{ ...apple, fromTime: 1000 }]),
      );
      const regular = yield* Effect.flip(history.add([apple]));

      assert.strictEqual(wildcard._tag, "InvalidMessage");
      assert.strictEqual(dated._tag, "InvalidMessage");
      assert.strictEqual(regular._tag, "InvalidMessage");
      assert.deepStrictEqual(yield* ticker.subscriptions, [apple]);

      server.publish(ticker)({ Quote: ["eventSymbol", "bidPrice"] }, [
        "Quote",
        ["AAPL", 102],
      ]);

      const next = Option.getOrThrow(yield* Stream.runHead(ticker.events));
      assert.include(next, { eventSymbol: "AAPL", bidPrice: 102 });
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);

it.effect(
  "a ticker delivers quotes for the final selection after a large replacement and concurrent edits",
  () => {
    const server = dxFeedServer({
      onSubscribe: (entries, publish) =>
        publish({ Quote: ["eventSymbol"] }, [
          "Quote",
          entries.map(({ symbol }) => symbol),
        ]),
    });

    return Effect.gen(function* () {
      const session = yield* connect(server);
      const ticker = yield* session.openTicker("Quote", ["MSFT"]);
      const symbols = Array.from({ length: 200 }, (_, i) => `S${i}`);

      yield* ticker.setSymbols(symbols);
      yield* Effect.all([ticker.remove(["S0"]), ticker.add(["QQQ"])], {
        concurrency: 2,
      });
      yield* ticker.add(["AAPL"]);

      const quotes = yield* Stream.runCollect(Stream.take(ticker.events, 201));

      assert.sameMembers(
        quotes.map((quote) => quote.eventSymbol),
        [...symbols.filter((symbol) => symbol !== "S0"), "QQQ", "AAPL"],
      );
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);

it.effect(
  "a paused reader reports missed quotes while another reader receives every new bid",
  () => {
    const server = dxFeedServer();

    return Effect.gen(function* () {
      const session = yield* connect(server);
      const paused = yield* session.subscribe("Quote", ["AAPL"]);
      const active = yield* session.subscribe("Quote", ["AAPL"]);

      server.publish(active)({ Quote: ["eventSymbol", "bidPrice"] }, [
        "Quote",
        ["AAPL", 100],
      ]);

      yield* Stream.runHead(active.events);

      const last = yield* Effect.forEach(
        Array.from({ length: 300 }, (_, index) => 101 + index),
        (bid) => {
          server.update(active, ["Quote", ["AAPL", bid]]);
          return Stream.runHead(active.events);
        },
      );

      assert.strictEqual(Option.getOrThrow(last[299]).bidPrice, 400);

      const error = yield* Effect.flip(Stream.runDrain(paused.events));

      assert.strictEqual(error._tag, "ChannelOverflow");
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);

it.effect(
  "a wildcard trade reader gets both symbols and a named reader gets only its own trades",
  () => {
    const server = dxFeedServer();

    return Effect.gen(function* () {
      const session = yield* connect(server);
      const all = yield* session.subscribe("Trade", ["*"]);
      const apple = yield* session.subscribe("Trade", ["AAPL"]);

      server.publish(all)(
        { Trade: ["eventSymbol", "price"], Quote: ["eventSymbol", "bidPrice"] },
        ["Quote", ["MSFT", 99], "Trade", ["MSFT", 100, "AAPL", 120]],
      );

      const trades = yield* Stream.runCollect(Stream.take(all.events, 2));
      const named = Option.getOrThrow(yield* Stream.runHead(apple.events));

      assert.deepStrictEqual(
        trades.map((trade) => trade.eventSymbol),
        ["MSFT", "AAPL"],
      );
      assert.strictEqual(named.price, 120);
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);

it.effect(
  "two readers receive the same quote and one continues after the other closes",
  () => {
    const server = dxFeedServer();

    return Effect.gen(function* () {
      const session = yield* connect(server);
      const watchlist = yield* session.subscribe("Quote", ["AAPL"]);

      const detail = yield* Scope.fork(yield* Scope.Scope);
      const selected = yield* session
        .subscribe("Quote", ["AAPL"])
        .pipe(Scope.provide(detail));

      server.publish(watchlist)(
        { Quote: ["eventSymbol", "bidPrice", "askPrice"] },
        ["Quote", ["AAPL", 123.45, 123.46]],
      );

      const first = Option.getOrThrow(yield* Stream.runHead(watchlist.events));
      const same = Option.getOrThrow(yield* Stream.runHead(selected.events));

      assert.deepStrictEqual(same, first);
      assert.strictEqual(first.bidPrice, 123.45);

      yield* Scope.close(detail, Exit.void);

      server.publish(watchlist)(
        { Quote: ["eventSymbol", "askPrice", "bidPrice"] },
        ["Quote", ["AAPL", 124.46, 124.45]],
      );

      const next = Option.getOrThrow(yield* Stream.runHead(watchlist.events));
      assert.strictEqual(next.bidPrice, 124.45);
      assert.strictEqual(next.askPrice, 124.46);
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);

it.effect(
  "a watchlist keeps its bid and ask when a second ticker uses a different layout and its next selection fails",
  () => {
    const server = dxFeedServer({ rejectedSymbol: "SPY" });

    return Effect.gen(function* () {
      const session = yield* connect(server);
      const watchlist = yield* session.openTicker("Quote", ["AAPL"]);
      const detail = yield* session.openTicker("Quote", ["MSFT"]);

      server.publish(watchlist)(
        { Quote: ["eventSymbol", "bidPrice", "askPrice"] },
        ["Quote", ["AAPL", 100, 101]],
      );

      const first = Option.getOrThrow(yield* Stream.runHead(watchlist.events));
      assert.include(first, { bidPrice: 100, askPrice: 101 });

      server.publish(detail)(
        { Quote: ["eventSymbol", "askPrice", "bidPrice"] },
        ["Quote", ["MSFT", 205, 204]],
      );

      const selected = Option.getOrThrow(yield* Stream.runHead(detail.events));
      assert.include(selected, { bidPrice: 204, askPrice: 205 });

      server.update(watchlist, ["Quote", ["AAPL", 102, 103]]);

      const next = Option.getOrThrow(yield* Stream.runHead(watchlist.events));
      assert.include(next, { bidPrice: 102, askPrice: 103 });

      yield* detail.setSymbols(["SPY"]);
      const failure = yield* Effect.flip(Stream.runHead(detail.events));
      assert.include(failure, { _tag: "ServiceError", reason: "BAD_ACTION" });

      server.update(watchlist, ["Quote", ["AAPL", 104, 105]]);

      const latest = Option.getOrThrow(yield* Stream.runHead(watchlist.events));
      assert.include(latest, {
        eventSymbol: "AAPL",
        bidPrice: 104,
        askPrice: 105,
      });
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);

it.effect(
  "a denied quote channel rejects later edits while a second ticker receives new prices",
  () => {
    const server = dxFeedServer({
      onRequest: (message, send) => {
        Match.value(message).pipe(
          Match.when({ type: "FEED_SUBSCRIPTION" }, ({ channel, add }) => {
            Match.value(add?.some(({ symbol }) => symbol === "SPY")).pipe(
              Match.when(true, () =>
                send({
                  type: "ERROR",
                  channel,
                  error: "UNAUTHORIZED",
                  message: "Quote access denied",
                }),
              ),
              Match.orElse(() => undefined),
            );
          }),
          Match.orElse(() => undefined),
        );
      },
    });

    return Effect.gen(function* () {
      const session = yield* connect(server);
      const quotes = yield* session.openTicker("Quote", ["AAPL"]);
      const denied = yield* session.openTicker("Quote", ["SPY"]);

      const refusal = yield* Effect.flip(Stream.runHead(denied.events));

      assert.include(refusal, {
        _tag: "ServiceError",
        channel: denied.channel,
        reason: "UNAUTHORIZED",
      });

      const edit = yield* Effect.flip(denied.setSymbols(["MSFT"]));

      assert.include(edit, { _tag: "ServiceError", channel: denied.channel });
      assert.deepStrictEqual(yield* denied.subscriptions, [
        { type: "Quote", symbol: "SPY" },
      ]);

      server.publish(quotes)({ Quote: ["eventSymbol", "bidPrice"] }, [
        "Quote",
        ["AAPL", 105],
      ]);

      const price = Option.getOrThrow(yield* Stream.runHead(quotes.events));

      assert.include(price, { eventSymbol: "AAPL", bidPrice: 105 });
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);

it.effect(
  "a late price for the previous selection cannot replace the new ticker price",
  () => {
    const server = dxFeedServer();

    return Effect.gen(function* () {
      const session = yield* connect(server);
      const ticker = yield* session.openTicker("Quote", ["AAPL"]);
      const publish = server.publish(ticker);
      const fields = { Quote: ["eventSymbol", "bidPrice"] };

      publish(fields, ["Quote", ["AAPL", 100]]);
      const original = Option.getOrThrow(yield* Stream.runHead(ticker.events));
      assert.strictEqual(original.eventSymbol, "AAPL");

      yield* ticker.setSymbols(["MSFT"]);
      publish(fields, ["Quote", ["AAPL", 101, "MSFT", 220]]);

      const selected = Option.getOrThrow(yield* Stream.runHead(ticker.events));
      assert.include(selected, { eventSymbol: "MSFT", bidPrice: 220 });

      yield* ticker.setSymbols(["AAPL"]);
      publish(fields, ["Quote", ["MSFT", 221, "AAPL", 102]]);

      const restored = Option.getOrThrow(yield* Stream.runHead(ticker.events));
      assert.include(restored, { eventSymbol: "AAPL", bidPrice: 102 });
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);

it.effect(
  "a reader can retry a failed subscription and receive quotes in the same session",
  () => {
    const server = dxFeedServer({
      onSubscribe: ([entry], publish) =>
        publish({ Quote: ["eventSymbol", "bidPrice"] }, [
          "Quote",
          [entry.symbol, 101],
        ]),
    });

    return Effect.gen(function* () {
      const create = yield* Socket.WebSocketConstructor;

      const socket = create(server.url);

      const session = yield* connect(server).pipe(
        Effect.provideService(Socket.WebSocketConstructor, () => socket),
      );

      const send = vi
        .spyOn(socket, "send")
        .mockThrowOnce(new Error("Socket write failed"));

      const failure = yield* Effect.flip(
        session.subscribe("Quote", ["AAPL"]),
      ).pipe(Effect.ensuring(Effect.sync(send.mockRestore)));

      assert.strictEqual(failure._tag, "SocketError");

      const retry = yield* session.subscribe("Quote", ["AAPL"]);

      const quote = Option.getOrThrow(yield* Stream.runHead(retry.events));

      assert.include(quote, { eventSymbol: "AAPL", bidPrice: 101 });
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);

it.effect(
  "a write failure during a large replacement reaches the ticker stream and a fresh ticker receives quotes",
  () => {
    const server = dxFeedServer({
      onSubscribe: ([entry], publish) =>
        publish({ Quote: ["eventSymbol", "bidPrice"] }, [
          "Quote",
          [entry.symbol, 100],
        ]),
    });

    return Effect.gen(function* () {
      const create = yield* Socket.WebSocketConstructor;
      const socket = create(server.url);
      const session = yield* connect(server).pipe(
        Effect.provideService(Socket.WebSocketConstructor, () => socket),
      );

      const ticker = yield* session.openTicker("Quote", ["AAPL"]);
      yield* Stream.runHead(ticker.events);

      const write = socket.send.bind(socket);
      const send = vi
        .spyOn(socket, "send")
        .mockImplementationOnce(write)
        .mockThrowOnce(new Error("Socket write failed"));

      const symbols = Array.from({ length: 129 }, (_, i) => `S${i}`);
      yield* ticker.setSymbols(symbols);
      const failure = yield* Effect.flip(Stream.runDrain(ticker.events)).pipe(
        Effect.ensuring(Effect.sync(send.mockRestore)),
      );
      assert.strictEqual(failure._tag, "SocketError");

      const fresh = yield* session.openTicker("Quote", ["MSFT"]);
      const retry = Option.getOrThrow(yield* Stream.runHead(fresh.events));
      assert.strictEqual(retry.eventSymbol, "MSFT");
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);

const historyServer = () =>
  dxFeedServer({
    onSubscribe: ([request], publish) => {
      const fields = { Candle: ["eventSymbol", "time", "close"] };

      Match.value(request).pipe(
        Match.when(
          {
            type: "Candle",
            symbol: "AAPL{=d,tho=true}",
            fromTime: 1666600000000,
          },
          () =>
            publish(fields, [
              "Candle",
              [
                "AAPL{=d}",
                1666618200000,
                123.45,
                "AAPL{=d}",
                1667223000000,
                124.46,
              ],
            ]),
        ),
        Match.when(
          {
            type: "Candle",
            symbol: "AAPL{=d,tho=true}",
            fromTime: 1667204800000,
          },
          () =>
            publish(fields, ["Candle", ["AAPL{=d}", 1667223000000, 124.46]]),
        ),
        Match.orElse(() => undefined),
      );
    },
  });

it.effect(
  "daily history stays available when a second reader asks for a shorter range",
  () => {
    const server = historyServer();

    return Effect.gen(function* () {
      const session = yield* connect(server);
      const early = yield* session.subscribe("Candle", ["AAPL{=d,tho=true}"], {
        eventSymbolAliases: ["AAPL{=d}"],
        fromTime: 1666600000000,
      });

      const recent = yield* session.subscribe("Candle", ["AAPL{=d,tho=true}"], {
        eventSymbolAliases: ["AAPL{=d}"],
        fromTime: 1667204800000,
      });

      const recentBar = Option.getOrThrow(yield* Stream.runHead(recent.events));
      const history = yield* early.events.pipe(
        Stream.take(2),
        Stream.map((bar) => bar.close),
        Stream.runCollect,
      );

      assert.deepStrictEqual(history, [123.45, 124.46]);
      assert.strictEqual(recentBar.eventSymbol, "AAPL{=d}");
      assert.strictEqual(recentBar.close, 124.46);
      assert.strictEqual(recentBar.time, 1667223000000);
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);

it.effect(
  "a reader can request the original series again after an invalid history edit",
  () => {
    const server = historyServer();

    return Effect.gen(function* () {
      const session = yield* connect(server);
      const history = yield* session.openFeed({ contract: "HISTORY" });

      yield* history.add([
        {
          type: "Candle",
          symbol: "AAPL{=d,tho=true}",
          fromTime: 1667204800000,
        },
      ]);

      const first = Option.getOrThrow(yield* Stream.runHead(history.events));

      const failure = yield* Effect.flip(
        history.setSubscriptions([
          { type: "Candle", symbol: "MSFT{=d}", fromTime: Number.NaN },
        ]),
      );

      assert.strictEqual(failure._tag, "InvalidMessage");

      yield* history.resubscribe;

      const restored = Option.getOrThrow(yield* Stream.runHead(history.events));
      assert.deepStrictEqual(restored, first);
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);
