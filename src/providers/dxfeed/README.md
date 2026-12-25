# @nomoss/dxfeed-sdk

<p align="center"><strong>Rolling infra gathers</strong> <img src="https://raw.githubusercontent.com/Tradedal/nomoss/v0.0.7/media/nomoss-logo.png" alt="Nomoss" width="168" align="middle"></p>

Use `@nomoss/dxfeed-sdk` to compose [dxFeed](https://dxfeed.com/) market data subscriptions with the rest of your Effect application. The SDK implements the [dxLink WebSocket API](https://demo.dxfeed.com/market-data/dxlink-ws/debug/#/protocol) for TypeScript. It supports the Feed and Depth of Market services described in the [dxLink overview](https://kb.dxfeed.com/en/market-data-api/dxlink.html).

## Why use Nomoss with Effect?

The [official JavaScript SDK](https://www.npmjs.com/package/@dxfeed/dxlink-api) delivers batches of events to listeners on `DXLinkFeed`. Your application starts a subscription with `addSubscriptions`, handles each batch in an `addEventListener` callback and stops the subscription with `removeSubscriptions`.

With Nomoss, a continuous subscription returns a typed `Stream` and a snapshot returns an `Effect` that completes once. You can set a deadline for the snapshot alone or for the entire program. If Effect interrupts an operation, it releases the subscriptions in that scope.

A dashboard can keep a quote monitor active while it requests a watchlist snapshot. Both operations use the `DxLink` service. Provide `DxLink.layer` once to share one authenticated WebSocket across their separate subscriptions.

## Browser and Node.js support

The same `DxLink` service works in a browser and on a Node.js server. The application supplies the WebSocket constructor. In a browser project, install the SDK and Effect:

```sh
npm install @nomoss/dxfeed-sdk effect@4.2.1
```

The [browser watchlist](https://github.com/Tradedal/nomoss/tree/dev/examples/dxfeed#browser-watchlist) uses `Socket.layerWebSocketConstructorGlobal` from `effect/socket` to open the browser's native WebSocket. It runs a snapshot with `Effect.runPromise` when the user requests a refresh. The scope closes the connection when the request ends.

For a direct connection, your dxLink server must accept the page's origin. If the feed requires a token, use one your provider permits the browser to receive. Keep credentials that authorize your server to issue tokens on the server.

## Share a session

This server example uses Node.js 24 or later. Install the SDK, Effect and the Node.js WebSocket support in a new project directory. The public demo requires no token. For a protected feed, use your [provider credentials](#credentials).

```sh
npm install @nomoss/dxfeed-sdk effect@4.2.1 @effect/platform-node@4.2.1
```

Save this program as `dashboard.mts` and run `node dashboard.mts`. Each operation obtains the session independently through `yield* DxLink`.

```ts
import { NodeRuntime, NodeSocket } from "@effect/platform-node";
import { DxLink } from "@nomoss/dxfeed-sdk";
import { Console, Effect, Layer, Stream } from "effect";

const marketData = DxLink.layer({
  url: "wss://demo.dxfeed.com/market-data/dxlink-ws",
}).pipe(Layer.provide(NodeSocket.layerWebSocketConstructor));

const monitor = Effect.gen(function* () {
  const session = yield* DxLink;
  yield* session.quotes(["AAPL"]).pipe(
    Stream.runForEach((quote) =>
      Console.log("AAPL", quote.bidPrice, quote.askPrice),
    ),
  );
});

const watchlist = Effect.gen(function* () {
  const session = yield* DxLink;
  const quotes = yield* session.snapshot("Quote", ["MSFT", "IBM"]);

  for (const [symbol, quote] of quotes) {
    yield* Console.log("Watchlist", symbol, quote.bidPrice, quote.askPrice);
  }
});

Effect.all([monitor, watchlist], { concurrency: 2 }).pipe(
  Effect.provide(marketData),
  NodeRuntime.runMain,
);
```

When the snapshot completes, the SDK releases its subscription while the monitor keeps its channel open. Press Ctrl+C to stop both operations. If either operation fails, `Effect.all` interrupts the other and the layer releases the socket.

For a standalone operation, `yield* connect({ url })` gives you the same session API directly. Run the operation inside `Effect.scoped` and supply `NodeSocket.layerWebSocketConstructor`. The [spread monitor](https://github.com/Tradedal/nomoss/blob/dev/examples/dxfeed/stream.ts) uses this pattern.

## Choose a subscription lifetime

### Request a watchlist snapshot

`session.snapshot("Quote", symbols)` completes when every distinct symbol has reported. It returns an Effect `HashMap` with the latest event for each symbol. You can set a deadline on the request without imposing that deadline on the whole session.

```ts
const quotes = yield* session.snapshot("Quote", ["MSFT", "IBM"]).pipe(
  Effect.timeout("20 seconds"),
);
```

If the deadline expires, the request fails with `TimeoutError`. For a report that accepts partial data, [collect events for a fixed period](#option-quotes-and-greeks).

### Stream quotes

`session.quotes(symbols)` returns a stream of typed quotes. Use `Stream.take(1)` for the first event across all symbols or keep the stream open and apply `Stream.changes` after you select the fields your application uses.

### Change a live watchlist

Use `const ticker = yield* session.openTicker("Quote", ["AAPL"])` inside an Effect scope when the user can edit the list while prices arrive. Keep the display subscribed to `ticker.events` and let the controls change the symbols on that ticker.

For example, `yield* ticker.add(["MSFT"])` keeps Apple and adds Microsoft. To show only Microsoft, call `yield* ticker.setSymbols(["MSFT"])`. The ticker skips any Apple quotes still in its queue after the switch.

### Give two readers the same updates

If a display and a recorder need every new quote, give each reader its own scope and call `yield* session.subscribe("Quote", ["AAPL"])` in both scopes. Each reader receives new quotes on its own `events` stream from the moment it subscribes. The recorder continues after the display closes. The SDK cancels the subscription when the last reader leaves.

For candles, use `yield* session.subscribe("Candle", ["AAPL{=d}"], { fromTime })`. Readers with the same configuration and start time share a channel. Different start times require separate channels because dxFeed replaces the previous start time for a series on the same channel.

## Request candles

`session.candles(symbol, fromTime)` returns a typed stream of historical candles and subsequent updates. Supply the interval in the dxFeed symbol and the start time in milliseconds since the Unix epoch.

```ts
const now = yield* Clock.currentTimeMillis;
const daily = session.candles("AAPL{=d}", now - 30 * 86_400_000);
const batches = daily.pipe(Stream.groupedWithin(100, "1 second"));
```

The [terminal chart](https://github.com/Tradedal/nomoss/blob/dev/examples/dxfeed/candles.ts) uses `Stream.scan` to keep one close per interval across batches. The chart builds the series from historical candles and updates the same entries as revisions arrive.

## Option quotes and Greeks

Use `session.openFeed()` to combine several event types on one stream. When you check `eventType`, TypeScript narrows the event to the corresponding type.

```ts
const feed = yield* session.openFeed();
yield* feed.add([
  { type: "Quote", symbol },
  { type: "Greeks", symbol },
]);

const updates = feed.events.pipe(
  Stream.interruptWhen(Effect.sleep("10 seconds")),
);
```

The [option report](https://github.com/Tradedal/nomoss/blob/dev/examples/dxfeed/options.ts) uses `Stream.runFold` to combine updates into a single result. Keep one consumer on `feed.events` because concurrent readers divide the queue between them. For independent copies of each update, use [scoped subscriptions](#give-two-readers-the-same-updates).

## Market depth

`session.openDepthOfMarket` exposes order book snapshots as a stream. Open a channel for each symbol and supply the source names available to your account. You can change the requested depth with `book.configure` while the stream remains active.

```ts
const book = yield* session.openDepthOfMarket(
  { symbol, sources },
  { acceptDepthLimit: 10 },
);

yield* book.snapshots.pipe(Stream.runForEach((snapshot) => Console.log(snapshot)));
```

## Credentials

For a protected feed, obtain the dxLink WebSocket URL and token from your market data provider. Import `Redacted` from `effect` and pass `{ url, token: Redacted.make(token) }` to `connect` or `DxLink.layer`. The client sends the token when the server requests it.

If your application can request a fresh token, supply that operation as `replaceRejectedToken`. Here `refresh` is an Effect that returns the provider's URL and token as strings.

```ts
const session = yield* connect({
  url,
  token: Redacted.make(token),
  replaceRejectedToken: refresh.pipe(
    Effect.map((next) => ({ url: next.url, token: Redacted.make(next.token) })),
  ),
});
```

After a rejection during login, the client closes the socket and runs `refresh` once. It retries with the returned URL only if the token changed. If `refresh` fails, the caller receives its error. A socket failure during login ends the attempt immediately.

If a locally linked SDK cannot read a redacted token, check that both packages resolve to the same instance of Effect. Each copy of Effect stores its redacted values separately.

## Errors and recovery

Handle errors on the stream as well as the initial call. For example, `feed.add` can succeed as soon as the WebSocket accepts the request. If dxFeed rejects it later, the error arrives through `feed.events`. Use the error's `_tag` to decide what to do next.

| Error | Recovery |
| --- | --- |
| `AuthorizationRequired` | Supply a token for the requested feed. The server asked for credentials before the client sent a token. |
| `AuthorizationRejected` | Check access to the requested service. If the server revoked the session, obtain fresh credentials, reconnect and subscribe again. |
| `ServiceError` | Check `channel` and `reason`. On a service channel, correct a rejected request such as `BAD_ACTION` or `INVALID_MESSAGE` and reopen that channel. Channel zero affects the entire session. The reason `Server timed out` means no message arrived for 60 seconds. |
| `ChannelOverflow` | The reader receives the queued messages before this error. Reopen the channel and request a fresh snapshot because at least one message was lost. |
| `InvalidMessage` | Inspect `direction` and the field paths in `issues` to locate an invalid request or reply. |
| `InvalidFeedData` | Check the channel and reason before requesting fresh data. The client discarded the entire batch. |
| `SocketError` | Reconnect and restore the subscriptions after the connection becomes available. |

The client allows 15 seconds for each reply during login and channel setup. A `TimeoutError` can also come from a deadline you set with `Effect.timeout`. A quiet symbol can exceed that deadline while the server continues to send other messages.

## Session statistics

Use `yield* session.stats` to track connection traffic and market data activity across all subscriptions on a session. Your application can compare readings over time to measure how many feed events and order book snapshots it processes per second.

If a quote stream goes quiet, check whether other market data still arrives on the same connection. A rise in incoming messages alone can reflect routine connection checks. If the feed event count also rises, you can focus your investigation on the affected subscription.

## License

[MIT](LICENSE)
