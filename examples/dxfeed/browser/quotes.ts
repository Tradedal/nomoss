import { DxLink } from "@nomoss/dxfeed-sdk";
import { Effect, Layer } from "effect";
import { Socket } from "effect/socket";

const demo = DxLink.layer({
  url: "wss://demo.dxfeed.com/market-data/dxlink-ws",
}).pipe(Layer.provide(Socket.layerWebSocketConstructorGlobal));

export const quotes = Effect.gen(function* () {
  const session = yield* DxLink;

  return yield* session.snapshot("Quote", ["AAPL", "MSFT"]);
}).pipe(Effect.provide(demo), Effect.timeout("20 seconds"));
