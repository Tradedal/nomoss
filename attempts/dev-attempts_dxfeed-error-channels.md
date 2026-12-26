# dxFeed subscription delivery and errors

## Tracker maintenance

Record what the caller can observe at each step. Keep validation results with the [SDK handoff](dev-attempts_asyncapi-dxlink.md).

## Scope statement

A watchlist edit updates the symbols the application wants to receive. The [dxLink feed protocol](../tools/dxfeed/specs/asyncapi.yml#L143) defines subscription messages and market events. It has no acknowledgement for an individual symbol. An application that needs a price must read an event for that symbol.

## Direction

Each feed validates an edit before it updates the watchlist. It sends the changes asynchronously and restores the latest selection after a disconnect. The client waits for dxFeed to confirm the channel with [CHANNEL_OPENED](../tools/dxfeed/specs/asyncapi.yml#L118).

The [official client](../refs/dxLink/dxlink-javascript/dxlink-feed/src/feed.ts#L635) combines pending edits to reduce traffic. Nomoss limits each subscription message to 128 entries. The [protocol](../tools/dxfeed/specs/asyncapi.yml#L858) requires a nonempty list for each add or remove operation.

## Completed work

- [x] The [watchlist guide](../src/providers/dxfeed/README.md#change-a-live-watchlist) distinguishes local selection from market data delivery.
- [x] [Subscription edits](../src/providers/dxfeed/subscriptions.ts#L233) update one requested watchlist. The feed reads [SubscriptionRef.changes](../refs/effect/packages/effect/src/SubscriptionRef.ts#L166). When several edits arrive together, [Stream.mapAccumArray](../refs/effect/packages/effect/src/Stream.ts#L7959) lets the feed compare the final selection with the previous one. [Stream.drainFork](../refs/effect/packages/effect/src/Stream.ts#L2576) propagates write failures to the reader and stops the writer when the feed ends.
- [x] The [ticker test](../tests/unit/dxfeed/subscriptions.test.ts#L45) verifies the final 201 symbols across multiple messages. A [failed replacement](../tests/unit/dxfeed/subscriptions.test.ts#L350) ends the event stream. A fresh ticker receives a quote in the same session.
- [x] The [channel reader](../src/providers/dxfeed/channels.ts#L240) reports which channel lost access. The [denied ticker test](../tests/unit/dxfeed/subscriptions.test.ts#L225) covers a refusal on one channel while the session remains authorized. The failed ticker rejects later edits and retains its last selection. The other ticker still receives quotes.
- [x] [Recovery](../src/providers/dxfeed/channels.ts#L579) reads the latest selection after the channel opens. The [recovery tests](../tests/unit/dxfeed/client.test.ts#L97) verify that released symbols stay off the restored watchlist.

## Tasks

- [ ] Decide whether applications need the broker's original failure after a token expires. The [onRevoked callback](../src/providers/dxfeed/session.ts#L50) must supply its own dependencies and handle any typed failure. In the [credentials example](../src/providers/dxfeed/README.md#credentials), `Effect.option` discards the broker error. The [session](../src/providers/dxfeed/channels.ts#L659) then reports `AuthorizationRejected` to readers. Preserve the existing callback until the application contract is settled.
