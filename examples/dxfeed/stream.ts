import { NodeRuntime, NodeSocket } from "@effect/platform-node";
import { connect } from "@nomoss/dxfeed-sdk";
import { Console, Effect, Match, Stream } from "effect";

const symbol = process.argv[2] ?? "AAPL";

Effect.gen(function* () {
  const session = yield* connect({
    url: "wss://demo.dxfeed.com/market-data/dxlink-ws",
  });

  yield* Console.log(`${symbol} quotes (Ctrl+C to stop)`);
  yield* session.quotes([symbol]).pipe(
    Stream.map(({ bidPrice, askPrice }) => {
      const spread = Match.value({ bidPrice, askPrice }).pipe(
        Match.when(
          { bidPrice: Match.number, askPrice: Match.number },
          ({ bidPrice, askPrice }) => (askPrice - bidPrice).toFixed(4),
        ),
        Match.orElse(() => "—"),
      );

      return `${symbol}  bid ${bidPrice ?? "—"}  ask ${askPrice ?? "—"}  spread ${spread}`;
    }),
    Stream.changes,
    Stream.runForEach(Console.log),
  );
}).pipe(
  Effect.scoped,
  Effect.provide(NodeSocket.layerWebSocketConstructor),
  NodeRuntime.runMain,
);
