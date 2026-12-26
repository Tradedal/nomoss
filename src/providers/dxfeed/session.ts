import { Context, Effect, Layer, type Option, type Redacted } from "effect";
import { Channels } from "./channels.js";
import { Feeds } from "./feed.js";
import { FeedSubscriptions } from "./subscriptions.js";

export { AuthorizationRequired } from "./channels.js";

/**
 * The Connection interface permits a URL alone for a public feed. A
 * protected feed asks for a token during the initial handshake.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (Authentication)
 */
interface Connection {
  readonly url: string;
  readonly token?: Redacted.Redacted<string>;
}

/**
 * The Credentials interface pairs a replacement token with the server that
 * accepts it. The broker can supply a different URL when it renews access.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (Authentication)
 */
export interface Credentials extends Connection {
  readonly token: Redacted.Redacted<string>;
}

/**
 * The ConnectionOptions interface controls how the session recovers after
 * login. The application handles initial credential rejection through the
 * result of connect or the failure of DxLink.layer.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (Authentication)
 * @see ../../../refs/effect/packages/effect/src/Layer.ts (effect)
 */
export interface ConnectionOptions extends Connection {
  /**
   * The onRevoked callback receives the token that lost access after login.
   * Return fresh credentials to resume the readers or None to end their
   * streams with AuthorizationRejected.
   *
   * The callback must handle broker errors. If the application needs the
   * reason for a failure, record it before Effect.option converts the error
   * to None.
   *
   * @see ../../../tools/dxfeed/specs/asyncapi.yml (Authentication and AuthStateMessage)
   * @see ../../../refs/effect/packages/effect/src/Effect.ts (option)
   */
  readonly onRevoked?: (
    token: Credentials["token"],
  ) => Effect.Effect<Option.Option<Credentials>>;

  /**
   * The maxReconnectAttempts option limits how often the client retries
   * after each outage. Set it to zero to report the first failure. By
   * default, the client retries until the session scope closes.
   *
   * @see ../../../refs/effect/packages/effect/src/Effect.ts (retry)
   */
  readonly maxReconnectAttempts?: number;
}

/**
 * The DxLink service lets independent readers share one authorized
 * connection. Each reader can release its subscriptions while the
 * other readers continue to receive updates.
 *
 * @see ../../../refs/effect/packages/effect/src/Layer.ts (effect)
 */
export class DxLink extends Context.Service<DxLink>()(
  "@nomoss/dxfeed-sdk/session/DxLink",
  {
    make: Effect.gen(function* () {
      const channels = yield* Channels;

      const feeds = yield* Feeds;

      const { session, stats } = channels;

      return {
        candles: feeds.candles,
        subscribe: feeds.subscribe,
        openTicker: feeds.openTicker,
        ticker: feeds.ticker,
        snapshot: feeds.snapshot,
        quotes: feeds.quotes,
        openFeed: feeds.openFeed,
        openDepthOfMarket: feeds.openDepthOfMarket,
        status: session.status,
        changes: session.changes,
        stats,
        received: stats.pipe(Effect.map((current) => current.messagesReceived)),
      };
    }),
  },
) {
  /**
   * The layer method creates one channel registry and one set of shared
   * feeds for this session. A second session may use different credentials
   * or a different dxLink server in the same runtime.
   *
   * @see ../../../refs/effect/packages/effect/src/Layer.ts (effect and provide)
   */
  static layer(options: ConnectionOptions) {
    return Layer.effect(DxLink, DxLink.make).pipe(
      Layer.provide(Feeds.layer()),
      Layer.provide(FeedSubscriptions.layer()),
      Layer.provide(Channels.layer(options)),
    );
  }
}

/**
 * The connect function returns an authorized session. Its readers keep
 * their subscriptions across temporary outages until the caller closes
 * the scope or the client exhausts the retry limit. New requests fail
 * while the session reconnects.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (Authentication and Channel)
 * @see ../../../refs/effect/packages/effect/src/Layer.ts (build)
 */
export const connect = Effect.fn("dxLink.connect")(function* (
  options: ConnectionOptions,
) {
  const context = yield* Layer.build(DxLink.layer(options));

  return Context.get(context, DxLink);
});
