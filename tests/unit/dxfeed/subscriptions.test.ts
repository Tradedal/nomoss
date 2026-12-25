import { assert, it } from "@effect/vitest";
import { connect } from "@nomoss/dxfeed-sdk";
import { Effect, Exit, Match, Option, Scope, Stream } from "effect";
import { Socket } from "effect/socket";
import { vi } from "vitest";
import { dxFeedServer } from "../../support/dxFeedServer.js";

it.effect(
  "two readers receive the same quote and the remaining reader gets the next price",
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
  "a ticker resumes the previous watchlist after the socket fails to send a replacement",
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

      const send = vi
        .spyOn(socket, "send")
        .mockThrowOnce(new Error("Socket write failed"));

      const failure = yield* Effect.flip(ticker.setSymbols(["MSFT"])).pipe(
        Effect.ensuring(Effect.sync(send.mockRestore)),
      );

      assert.strictEqual(failure._tag, "SocketError");

      yield* ticker.resubscribe;

      const restored = Option.getOrThrow(yield* Stream.runHead(ticker.events));
      assert.strictEqual(restored.eventSymbol, "AAPL");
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
  "resubscribing after an invalid history selection restores the last requested series",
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
