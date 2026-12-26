# dxFeed applications with Effect

The [Nomoss dxFeed SDK](../../src/providers/dxfeed/README.md) implements the [dxLink WebSocket API](https://demo.dxfeed.com/market-data/dxlink-ws/debug/#/protocol) for Effect. These examples use the public [dxFeed](https://dxfeed.com/) demo to show how to compose [dxLink](https://kb.dxfeed.com/en/market-data-api/dxlink.html) subscriptions with application code.

Use Node.js 24 or later for the development server and the command line examples. Run `yarn install` and the commands below from the repository root. The demo requires no credentials.

## Browser watchlist

The [browser watchlist](browser/quotes.ts) supplies the browser's native WebSocket through `Socket.layerWebSocketConstructorGlobal`. The [page](browser/index.html) runs the snapshot with `Effect.runPromise`. Each refresh opens a session and releases it when the request completes or reaches its 20-second deadline.

```sh
yarn exec vite examples/dxfeed/browser
```

Open the local URL that Vite prints. The page requests its first snapshot on load. Select **Refresh quotes** to request another snapshot. Press Ctrl+C in the terminal to stop Vite.

## Transform a live quote stream

The [spread monitor](stream.ts) receives typed quotes from `session.quotes`. It uses `Stream.map` to select the prices and calculate the spread. `Stream.changes` compares those results, so the monitor skips updates that change only the quantity. Press Ctrl+C to release the subscription.

```sh
node --import tsx examples/dxfeed/stream.ts AAPL
```

## Historical candles with live updates

The [terminal chart](candles.ts) requests history and live revisions through one `session.candles` subscription. `Stream.groupedWithin` limits each batch by size and duration. With `Stream.scan`, the chart keeps one close per interval across batches. A revision replaces the close for the same start time without a second request.

```sh
node --import tsx examples/dxfeed/candles.ts AAPL
```

Press Ctrl+C to close the chart and release the connection.

## Request a snapshot through an Effect service

The [watchlist](quotes.ts) uses `DxLink.layer` to share a session with other operations that request `DxLink`. The SDK returns the latest quote for each requested symbol in a `HashMap`. A single `Effect.timeout` covers both connection setup and the snapshot.

```sh
node --import tsx examples/dxfeed/quotes.ts AAPL MSFT
```

## Combine several event types on one feed

The [option report](options.ts) combines quotes, trades, Greeks and data for the underlying stock on one channel. TypeScript narrows each event to its type in the corresponding `Match` branch. The report uses `Stream.runFold` to collect ten seconds of updates into one typed result. You can change that interval independently of the overall request deadline.

```sh
node --import tsx examples/dxfeed/options.ts AAPL .AAPL270115C250
```
