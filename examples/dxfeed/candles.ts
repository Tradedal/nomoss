import { NodeRuntime, NodeSocket } from "@effect/platform-node";
import { type CandleEvent, connect } from "@nomoss/dxfeed-sdk";
import { Clock, Console, Effect, HashMap, Match, Stream } from "effect";

const symbol = process.argv[2] ?? "AAPL";
const day = 86_400_000;
const levels = "▁▂▃▄▅▆▇█";
const SNAPSHOT_BEGIN = 0x04;
const REMOVE_EVENT = 0x02;

const update = (
  previous: HashMap.HashMap<number, number>,
  { time, close, eventFlags = 0 }: CandleEvent,
) => {
  const prices = Match.value(eventFlags & SNAPSHOT_BEGIN).pipe(
    Match.when(0, () => previous),
    Match.orElse(() => HashMap.empty<number, number>()),
  );

  return Match.value({ time, close, remove: eventFlags & REMOVE_EVENT }).pipe(
    Match.when({ time: Match.number, remove: REMOVE_EVENT }, ({ time }) =>
      HashMap.remove(prices, time),
    ),
    Match.when({ time: Match.number, close: Match.number }, ({ time, close }) =>
      HashMap.set(prices, time, close),
    ),
    Match.orElse(() => prices),
  );
};

const chart = (prices: HashMap.HashMap<number, number>) => {
  const bars = Array.from(prices).sort(([a], [b]) => a - b);
  const closes = bars.map(([, price]) => price);
  const low = Math.min(...closes);
  const high = Math.max(...closes);
  const scale = (levels.length - 1) / (high - low || 1);
  const graph = closes
    .map((price) => levels[Math.round((price - low) * scale)])
    .join("");

  return `${symbol}  ${graph}  low ${low}  high ${high}  latest ${closes.at(-1)}`;
};

Effect.gen(function* () {
  const session = yield* connect({
    url: "wss://demo.dxfeed.com/market-data/dxlink-ws",
  });
  const now = yield* Clock.currentTimeMillis;

  yield* Console.log(
    `${symbol} daily closes over the past 30 days (Ctrl+C to stop)`,
  );
  yield* session.candles(`${symbol}{=d}`, now - 30 * day).pipe(
    Stream.groupedWithin(100, "1 second"),
    Stream.scan(
      () => HashMap.empty<number, number>(),
      (prices, events) => events.reduce(update, prices),
    ),
    Stream.filter((prices) => HashMap.size(prices) > 0),
    Stream.map(chart),
    Stream.changes,
    Stream.runForEach(Console.log),
  );
}).pipe(
  Effect.scoped,
  Effect.provide(NodeSocket.layerWebSocketConstructor),
  NodeRuntime.runMain,
);
