# dxFeed SDK and dxLink client

## Tracker maintenance

Record each requested change or reported defect with the result the application needs. Move the task to completed work once the evidence shows that result.

## Scope statement

The [dxFeed SDK](../src/providers/dxfeed/README.md) lets TypeScript applications consume market data through Effect streams and request snapshots over a shared dxLink connection. The current checkout on `feat/dxfeed-streaming` contains the recovery changes on top of `023c4a8a` for review against `dev`.

## Direction

The [generator](../tools/compileDxFeedClient.ts) derives message types and operations from the [dxLink specification](../tools/dxfeed/specs/asyncapi.yml). Changes to shared generator code must preserve the existing OpenAPI and Smithy output.

The application supplies the WebSocket constructor. This lets the [Node.js and browser examples](../examples/dxfeed/README.md) use the same session API.

## Completed work

- [x] Both `connect` and `DxLink.layer` use the [same services](../src/providers/dxfeed/session.ts#L105). The [session monitor](../src/providers/dxfeed/channels.ts#L754) releases the failed socket and retries with delays of up to 30 seconds. A failed [reader setup](../src/providers/dxfeed/feed.ts#L86) releases its resources so the application can retry in the same session.
- [x] The [credentials guide](../src/providers/dxfeed/README.md#credentials) explains how applications can handle login rejection and supply replacement credentials after a session loses access.
- [x] [Shared readers](../src/providers/dxfeed/feed.ts#L291) queue only matching events. A paused reader receives `ChannelOverflow` after its queued events while its peer continues to receive prices. A wildcard reader receives every symbol for the requested event type. The [reader tests](../tests/unit/dxfeed/subscriptions.test.ts#L78) cover both cases.
- [x] The [subscription service](../src/providers/dxfeed/subscriptions.ts) validates entries against the channel contract. A replacement resets the selection once and sends up to 128 entries per message.
- [x] [Recovery tests](../tests/unit/dxfeed/client.test.ts#L19) verify that the client sends a heartbeat after 30 seconds and detects a timeout after 60 seconds of silence. They also check what callers receive if a disconnect interrupts channel setup, a user edits a watchlist during an outage or the client exhausts its retries. The client restores the latest settings and omits closed subscriptions. Applications can observe server replies through `settings` and `settingsChanges` on feeds, shared readers, tickers and market depth channels.
- [x] If a reader closes while dxFeed confirms its replacement channel, the [session](../src/providers/dxfeed/channels.ts#L579) cancels that channel. The [recovery test](../tests/unit/dxfeed/client.test.ts#L214) verifies that only the AAPL channel remains open and receives a quote.
- [x] The [snapshot method](../src/providers/dxfeed/feed.ts#L603) retains the latest event for each symbol. It stops when every distinct symbol has reported and rejects a partial result if the stream ends early.
- [x] On `feat/dxfeed-streaming` at `023c4a8a` with local changes for `dev`, all 24 controlled tests passed with `yarn exec vitest run --pool forks tests/unit/dxfeed`. The [subscription review](dev-attempts_dxfeed-error-channels.md) records the guarantees these tests cover. The SDK build, project type check and scoped Biome checks passed.
- [x] All four [public demo workflows](../tests/integration/dxfeed/quotes.integration.test.ts) passed with `DXFEED_OPTION_SYMBOL=.AAPL270115C250 yarn exec vitest run --config vitest.integration.config.ts tests/integration/dxfeed --pool forks`.
- [x] Safari displayed AAPL and MSFT on page load in the [browser watchlist](../examples/dxfeed/README.md#browser-watchlist). The page displayed "Quotes received" when the user clicked **Refresh quotes**.

## Tasks

- [ ] Review the [credential callback contract](dev-attempts_dxfeed-error-channels.md#tasks) before you change how the session renews a token.

- [ ] Once the [Nomoss preview](../docs/operations/releasing.md) is available, verify the published SDK from a clean installation.
