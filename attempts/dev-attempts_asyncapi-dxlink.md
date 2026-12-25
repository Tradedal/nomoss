# dxFeed SDK and dxLink client

## Tracker maintenance

Consolidate completed tasks into delivered outcomes. Record validation and handoff beside each outcome. Keep future work open until tests establish the required application behavior.

## Scope statement

The SDK connects to dxFeed over dxLink and exposes market data through Effect. Applications supply the server URL and obtain credentials. The SDK manages authentication, subscriptions, event decoding and resource lifetimes. Preserve the public API and the output of the existing OpenAPI and Smithy generators.

The implementation is ready for local review on `feat/dxfeed-streaming` (base `d9fa7858`, target `dev`). Browser bundling and the global WebSocket transport are verified. The browser interaction check remains open.

## Direction

Generate each named schema once and derive message types and operations from the [dxLink specification](../tools/dxfeed/specs/asyncapi.yml) according to [AsyncAPI 2.4.0](https://github.com/asyncapi/spec/blob/v2.4.0/spec/asyncapi.md).

Every session shares one WebSocket reader and writer. The client routes messages by channel and each feed interprets its own field order. The application's choice of WebSocket constructor determines whether the same SDK runs on a server or in a browser.

## Completed work

- [x] The [AsyncAPI generator](../tools/compileDxFeedClient.ts) emits protocol schemas and operations. The [schema corrections](../tools/dxfeed/normalizeDxLinkSchema.ts) run during import. Two generation runs previously produced identical files.
- [x] The [session](../src/providers/dxfeed/session.ts) authenticates with dxFeed and can retry login with a replacement token. The [client tests](../tests/unit/dxfeed/client.test.ts) verify credential failures, trade snapshots and revocation.
- [x] The [feed API](../src/providers/dxfeed/feed.ts) provides independent tickers, shared subscriptions, historical candles, snapshots and market depth. The [subscription tests](../tests/unit/dxfeed/subscriptions.test.ts) verify reader isolation, date ranges, field order, rejected requests, symbol changes and resubscription.
- [x] The SDK is a standalone workspace package. The [package guide](../src/providers/dxfeed/README.md) explains Effect composition and the [examples](../examples/dxfeed/README.md) cover server and browser applications. The browser build requires only Effect and the SDK at runtime.

### Validation

- [x] Project type check (`yarn exec effect-tsgo tsc --build . --checkers 1`), scoped Biome checks and SDK build passed.
- [x] The two controlled test files passed all 11 tests (`yarn exec vitest run tests/unit/dxfeed --pool forks`). All four public demo workflows passed (`DXFEED_OPTION_SYMBOL=.AAPL270115C250 yarn test:integration tests/integration/dxfeed/quotes.integration.test.ts`).
- [x] The [browser watchlist](../examples/dxfeed/browser) builds with Vite. The same snapshot operation returned quotes for both symbols with the global WebSocket constructor under Node.js.

## Tasks

### Browser support

- [ ] Run the watchlist in a browser against the public demo. Verify that the first snapshot starts on page load, both symbols appear, refresh obtains a new snapshot and the connection closes after completion or timeout. Check protected access with a browser-authorized token and a server that accepts the page's origin.

### Generator compatibility

- [ ] Verify that each request matches exactly one [subscription variant](../tools/dxfeed/normalizeDxLinkSchema.ts) even if the specification lists the regular, order book and time series variants in a different order. Check document locations for unresolved references and compare OpenAPI and Smithy output with the existing generated files.

### Session setup and reader isolation

- [ ] Verify that quotes continue when a candle consumer stops reading until its queue fills. Check that the candle reader receives the overflow error.
- [ ] Verify that [session setup](../src/providers/dxfeed/session.ts) honors the negotiated keepalive interval and releases the socket after failed setup.

### Authentication

- [ ] Verify that a replacement token can direct the client to a different server and that the client refuses a repeated token. Confirm that logs omit both credentials.
- [ ] After the server revokes access, let callers resume active subscriptions with fresh credentials. Wait for authorization before restoring delivery.

### Watchlist updates and connection recovery

- [ ] Combine pending subscription changes into batches and split large requests. Remove and restore a watchlist, then verify that every symbol receives updates again.
- [ ] Retry transport failures before and after authorization with configurable limits and capped backoff. Verify that credential rejection stops retries with that token and that readers receive the final error when attempts run out.
- [ ] After authorization, reopen active channels and restore their configuration and subscriptions. Verify that existing streams resume and that removed symbols and closed channels stay inactive. A subscription pending at the first disconnect must start exactly once.

### Tickers, history and snapshots

- [ ] Use generated event types to restrict ticker calls to compatible events. Check the [feed contracts](../tools/dxfeed/specs/asyncapi.yml) and document uncertain mappings. Verify that callers can request quotes through a ticker and candles through history, and that incompatible requests fail before a write.
- [ ] Let callers request a fixed period of history alongside the continuous candle stream. Verify which event flags mark the start and end of a snapshot. Check the requested time range, record order and completion across batches. Report an interrupted snapshot as incomplete.
- [ ] Let snapshot callers retry missing symbols within a time limit. Keep results already received and report which symbols remain missing.

### Session statistics

- [ ] Assess standard Effect metrics and tracing for event counts by security symbol and event type, and average time from subscription to first event. Compare processing cost and memory use when collection is enabled and disabled as symbol counts grow. Recommend a per-session option and explain how it affects existing totals.
- [ ] Propose a stable typed result for disabled collection, an empty session and a session with data. Specify units, averaging windows and how callers distinguish zero from an unavailable measurement.
