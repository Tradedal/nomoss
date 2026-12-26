import { NodeRuntime, NodeSocket } from "@effect/platform-node";
import { DxLink } from "@nomoss/dxfeed-sdk";
import { Array as Arr, Console, Effect, HashMap, Layer } from "effect";

const demo = DxLink.layer({
  url: "wss://demo.dxfeed.com/market-data/dxlink-ws",
}).pipe(Layer.provide(NodeSocket.layerWebSocketConstructor));

const [, , ...requested] = process.argv;
const watchlist = Arr.match(Arr.dedupe(requested), {
  onEmpty: () => ["AAPL", "MSFT"] as const,
  onNonEmpty: (symbols) => symbols,
});

Effect.gen(function* () {
  const session = yield* DxLink;
  const quotes = yield* session.snapshot("Quote", watchlist);

  const rows = watchlist.map((symbol) => {
    const quote = HashMap.getUnsafe(quotes, symbol);

    return {
      symbol,
      bidSize: quote.bidSize ?? "—",
      bid: quote.bidPrice ?? "—",
      ask: quote.askPrice ?? "—",
      askSize: quote.askSize ?? "—",
    };
  });

  yield* Console.table(rows);
}).pipe(
  Effect.provide(demo),
  Effect.timeout("20 seconds"),
  NodeRuntime.runMain,
);
