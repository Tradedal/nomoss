import { NodeRuntime, NodeSocket } from "@effect/platform-node";
import {
  connect,
  type GreeksEvent,
  type JSONDouble,
  type QuoteEvent,
  type TradeEvent,
  type UnderlyingEvent,
} from "@nomoss/dxfeed-sdk";
import { Console, Effect, Match, Schema, Stream } from "effect";

interface OptionReport {
  stock?: QuoteEvent;
  option?: QuoteEvent;
  trade?: TradeEvent;
  greeks?: GreeksEvent;
  underlying?: UnderlyingEvent;
}

const symbols = Schema.Tuple([Schema.NonEmptyString, Schema.NonEmptyString]);
const [, , ...args] = process.argv;

const format = (value: JSONDouble | undefined) =>
  Match.value(value).pipe(
    Match.when(Match.number, (n) => n.toFixed(6)),
    Match.orElse((other) => other ?? "—"),
  );

Effect.gen(function* () {
  const [stock, option] = yield* Schema.decodeUnknownEffect(symbols)(args).pipe(
    Effect.mapError(
      () =>
        "Usage: node --import tsx examples/dxfeed/options.ts AAPL .AAPL270115C250",
    ),
  );

  const session = yield* connect({
    url: "wss://demo.dxfeed.com/market-data/dxlink-ws",
  });
  const feed = yield* session.openFeed();

  yield* feed.add([
    { type: "Quote", symbol: stock },
    { type: "Underlying", symbol: stock },
    { type: "Quote", symbol: option },
    { type: "Trade", symbol: option },
    { type: "Greeks", symbol: option },
  ]);

  yield* Console.log(`Watching ${stock} and ${option} for 10 seconds...`);
  const report = yield* feed.events.pipe(
    Stream.interruptWhen(Effect.sleep("10 seconds")),
    Stream.runFold(
      (): OptionReport => ({}),
      (latest, event) =>
        Match.value(event).pipe(
          Match.when({ eventType: "Quote", eventSymbol: stock }, (stock) => ({
            ...latest,
            stock,
          })),
          Match.when({ eventType: "Quote", eventSymbol: option }, (option) => ({
            ...latest,
            option,
          })),
          Match.when({ eventType: "Trade" }, (trade) => ({ ...latest, trade })),
          Match.when({ eventType: "Greeks" }, (greeks) => ({
            ...latest,
            greeks,
          })),
          Match.when({ eventType: "Underlying" }, (underlying) => ({
            ...latest,
            underlying,
          })),
          Match.orElse(() => latest),
        ),
    ),
  );

  const { trade, greeks, underlying } = report;
  yield* Effect.fail(
    `No data arrived for ${option}. Check the contract symbol and expiration date.`,
  ).pipe(Effect.when(Effect.succeed(!report.option && !trade && !greeks)));

  yield* Console.table([
    {
      symbol: stock,
      bid: report.stock?.bidPrice ?? "—",
      ask: report.stock?.askPrice ?? "—",
      volatility: format(underlying?.volatility),
    },
    {
      symbol: option,
      bid: report.option?.bidPrice ?? "—",
      ask: report.option?.askPrice ?? "—",
      volatility: format(greeks?.volatility),
    },
  ]);

  yield* Console.log(
    `${stock}  Call volume: ${underlying?.callVolume ?? "—"}  Put volume: ${underlying?.putVolume ?? "—"}`,
  );
  yield* Console.log(`${option}  Last trade: ${trade?.price ?? "—"}`);
  yield* Console.table([
    {
      delta: format(greeks?.delta),
      gamma: format(greeks?.gamma),
      theta: format(greeks?.theta),
      vega: format(greeks?.vega),
      rho: format(greeks?.rho),
    },
  ]);
}).pipe(
  Effect.scoped,
  Effect.provide(NodeSocket.layerWebSocketConstructor),
  Effect.timeout("30 seconds"),
  NodeRuntime.runMain,
);
