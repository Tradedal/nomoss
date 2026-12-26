import { NodeSocket } from "@effect/platform-node";
import { assert, it } from "@effect/vitest";
import { DxLink } from "@nomoss/dxfeed-sdk";
import { Array as Arr, Effect, HashMap, Layer, Option, Stream } from "effect";

const demo = DxLink.layer({
  url: "wss://demo.dxfeed.com/market-data/dxlink-ws",
}).pipe(Layer.provide(NodeSocket.layerWebSocketConstructor));

const optionSymbol = process.env.DXFEED_OPTION_SYMBOL ?? "";

it.live(
  "closing and reopening one watchlist leaves the other reader's quotes available",
  () =>
    Effect.gen(function* () {
      const session = yield* DxLink;
      const watchlist = yield* session.subscribe("Quote", ["AAPL"]);

      const readMicrosoft = Effect.fnUntraced(function* () {
        const reader = yield* session.subscribe("Quote", ["MSFT"]);

        return Option.getOrThrow(yield* Stream.runHead(reader.events));
      }, Effect.scoped);

      const first = yield* readMicrosoft();
      assert.strictEqual(first.eventSymbol, "MSFT");

      const apple = Option.getOrThrow(yield* Stream.runHead(watchlist.events));
      assert.strictEqual(apple.eventSymbol, "AAPL");

      const reopened = yield* readMicrosoft();
      assert.strictEqual(reopened.eventSymbol, "MSFT");
    }).pipe(Effect.scoped, Effect.provide(demo), Effect.timeout("20 seconds")),
  25000,
);

it.live(
  "a watchlist snapshot returns one quote for each distinct symbol while a ticker is open",
  () =>
    Effect.gen(function* () {
      const session = yield* DxLink;
      const ticker = yield* session.openTicker("Quote", ["AAPL"]);

      const snapshot = yield* session.snapshot("Quote", [
        "MSFT",
        "AAPL",
        "MSFT",
      ]);

      assert.strictEqual(HashMap.size(snapshot), 2);

      Arr.forEach(["AAPL", "MSFT"], (symbol) => {
        const quote = HashMap.getUnsafe(snapshot, symbol);

        assert.strictEqual(quote.eventSymbol, symbol);
      });

      yield* ticker.setSymbols(["MSFT"]);

      const next = Option.getOrThrow(yield* Stream.runHead(ticker.events));
      assert.strictEqual(next.eventSymbol, "MSFT");
    }).pipe(Effect.scoped, Effect.provide(demo), Effect.timeout("20 seconds")),
  25000,
);

it.live(
  "removing a symbol stops its quotes and adding it back restores delivery",
  () =>
    Effect.gen(function* () {
      const session = yield* DxLink;
      const ticker = yield* session.openTicker("Quote", ["AAPL"]);

      const first = Option.getOrThrow(yield* Stream.runHead(ticker.events));
      assert.strictEqual(first.eventSymbol, "AAPL");

      yield* ticker.add(["MSFT"]);
      yield* ticker.remove(["AAPL"]);

      const replacement = Option.getOrThrow(
        yield* Stream.runHead(ticker.events),
      );
      assert.strictEqual(replacement.eventSymbol, "MSFT");

      yield* ticker.remove(["MSFT"]);
      yield* ticker.add(["AAPL"]);

      const restored = Option.getOrThrow(yield* Stream.runHead(ticker.events));
      assert.strictEqual(restored.eventSymbol, "AAPL");
    }).pipe(Effect.scoped, Effect.provide(demo), Effect.timeout("20 seconds")),
  25000,
);

it.live.skipIf(!optionSymbol)(
  "a watchlist can switch to the option after concurrent price and Greeks snapshots",
  () =>
    Effect.gen(function* () {
      const session = yield* DxLink;
      const ticker = yield* session.openTicker("Quote", ["SPY"]);

      const [prices, risks] = yield* Effect.all(
        [
          session.snapshot("Quote", [optionSymbol]),
          session.snapshot("Greeks", [optionSymbol]),
        ],
        { concurrency: 2 },
      );

      assert.include(HashMap.getUnsafe(prices, optionSymbol), {
        eventSymbol: optionSymbol,
        eventType: "Quote",
      });

      assert.include(HashMap.getUnsafe(risks, optionSymbol), {
        eventSymbol: optionSymbol,
        eventType: "Greeks",
      });

      yield* ticker.setSymbols([optionSymbol]);

      const selected = Option.getOrThrow(yield* Stream.runHead(ticker.events));
      assert.strictEqual(selected.eventSymbol, optionSymbol);

      yield* ticker.setSymbols(["SPY"]);

      const underlying = Option.getOrThrow(
        yield* Stream.runHead(ticker.events),
      );
      assert.strictEqual(underlying.eventSymbol, "SPY");
    }).pipe(Effect.scoped, Effect.provide(demo), Effect.timeout("20 seconds")),
  25000,
);
