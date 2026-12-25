import {
  Context,
  Data,
  Deferred,
  Effect,
  Exit,
  flow,
  Layer,
  Option,
  Redacted,
  Schema,
  Scope,
} from "effect";
import {
  AuthorizationRejected,
  openChannels,
  ServiceError,
} from "./channels.js";
import { makeFeeds } from "./feed.js";
import { ServerMessage } from "./generated/messages.js";

/**
 * The AuthorizationRequired error tells the application that the server
 * requested credentials before the client submitted a token. The caller
 * must supply a token because only a rejection triggers token replacement.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (Authentication)
 */
export class AuthorizationRequired extends Data.TaggedError(
  "AuthorizationRequired",
) {}

interface Connection {
  readonly url: string;
  readonly token?: Redacted.Redacted<string>;
}

export interface ConnectionOptions<E = never, R = never> extends Connection {
  /**
   * The replaceRejectedToken option lets the application retry login once
   * with a different token and, if necessary, a different server URL.
   * The client closes the first socket before it requests the new token.
   * A disconnect during login ends the attempt immediately.
   *
   * @see ../../../tools/dxfeed/specs/asyncapi.yml (Authentication and AuthStateMessage)
   */
  readonly replaceRejectedToken?: Effect.Effect<Required<Connection>, E, R>;
}

/**
 * The LoginOptions type lets connect infer the services and failures of
 * the application's token issuer from the replacement effect. A caller
 * that omits the effect needs no issuer and cannot receive its errors.
 *
 * @see ../../../refs/effect/packages/effect/src/Effect.ts (Error and Services)
 */
type LoginOptions<Options extends ConnectionOptions<unknown, unknown>> =
  Options &
    ConnectionOptions<
      Effect.Error<Options["replaceRejectedToken"]>,
      Effect.Services<Options["replaceRejectedToken"]>
    >;

const server = ServerMessage.pipe(Schema.toTaggedUnion("type"));

/**
 * The authorize function distinguishes a request for credentials from a
 * rejected token. The server sends UNAUTHORIZED in both cases, but only
 * the reply to AUTH can trigger a retry with a different token.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (Authentication and AuthStateMessage)
 */
const authorize = Effect.fn("dxLink.authorize")(function* (
  {
    listen,
    read,
    send,
    heartbeat,
  }: Effect.Success<ReturnType<typeof openChannels>>,
  token: Connection["token"],
) {
  const control = yield* listen(0);

  const readAuthState = () =>
    read(control).pipe(
      Effect.filterOrFail(
        server.guards.AUTH_STATE,
        () => new ServiceError({ channel: 0, reason: "Expected AUTH_STATE" }),
      ),
    );

  yield* send({
    type: "SETUP",
    channel: 0,
    version: "0.1-nomoss/1.0.0",
    keepaliveTimeout: 60,
    acceptKeepaliveTimeout: 60,
  });

  const setup = yield* read(control).pipe(
    Effect.catchTag("AuthorizationRejected", () =>
      Effect.fail(new AuthorizationRequired()),
    ),
    Effect.filterOrFail(
      server.guards.SETUP,
      () => new ServiceError({ channel: 0, reason: "Expected SETUP" }),
    ),
  );

  yield* Option.match(Option.fromUndefinedOr(setup.keepaliveTimeout), {
    onNone: () => Effect.void,
    onSome: (seconds) => Deferred.succeed(heartbeat, seconds),
  });

  const initial = yield* readAuthState().pipe(
    Effect.catchTag("AuthorizationRejected", () =>
      Effect.fail(new AuthorizationRequired()),
    ),
  );

  yield* Effect.fromNullishOr(token).pipe(
    Effect.mapError(() => new AuthorizationRequired()),
    Effect.flatMap((credential) =>
      send({ type: "AUTH", channel: 0, token: Redacted.value(credential) }),
    ),
    Effect.andThen(readAuthState),
    Effect.filterOrFail(
      (reply) => reply.state === "AUTHORIZED",
      () => new AuthorizationRejected(),
    ),
    Effect.when(Effect.succeed(initial.state === "UNAUTHORIZED")),
  );
}, Effect.scoped);

const openSession = Effect.fn("dxLink.openSession")(function* (
  options: Connection,
) {
  const channels = yield* openChannels(options.url);
  const { session, stats } = channels;

  yield* authorize(channels, options.token);
  yield* session.set("Authorized");

  const feeds = yield* makeFeeds(channels);

  return {
    ...feeds,
    status: session.status,
    changes: session.changes,
    stats,
    received: stats.pipe(Effect.map((current) => current.messagesReceived)),
  };
});

/**
 * The connect function opens a dxLink session that stays available until
 * the caller's scope closes. If the server revokes access after login,
 * the application must open a new session with fresh credentials and
 * request its subscriptions again.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (Authentication)
 * @see ../../../refs/effect/packages/effect/src/Scope.ts (fork, provide and close)
 */
export const connect = Effect.fn("dxLink.connect")(function* <
  Options extends ConnectionOptions<unknown, unknown>,
>(options: LoginOptions<Options>) {
  const parent = yield* Scope.Scope;

  const attempt = Effect.fnUntraced(function* (credentials: Connection) {
    const scope = yield* Scope.fork(parent);

    return yield* openSession(credentials).pipe(
      Scope.provide(scope),
      Effect.onError((cause) => Scope.close(scope, Exit.failCause(cause))),
    );
  });

  return yield* attempt(options).pipe(
    Effect.catchTag("AuthorizationRejected", (error) => {
      const { token, replaceRejectedToken } = options;

      return Effect.fromNullishOr(replaceRejectedToken).pipe(
        Effect.mapError(() => error),
        Effect.flatten,
        Effect.filterOrFail(
          (next) =>
            token !== undefined &&
            Redacted.value(next.token) !== Redacted.value(token),
          () => error,
        ),
        Effect.flatMap(attempt),
      );
    }),
  );
});

/**
 * The DxLink service lets independent readers share one authorized
 * connection. Each reader can release its subscriptions while the
 * other readers continue to receive updates.
 *
 * @see ../../../refs/effect/packages/effect/src/Layer.ts (effect)
 */
export class DxLink extends Context.Service<
  DxLink,
  Effect.Success<ReturnType<typeof connect>>
>()("@nomoss/dxfeed-sdk/session/DxLink") {
  /**
   * The layer function requires a WebSocket constructor and any services
   * the application needs to obtain a replacement token. If login or
   * token renewal fails, the layer reports that failure before any
   * dependent service starts.
   *
   * @see ../../../refs/effect/packages/effect/src/socket/Socket.ts (WebSocketConstructor)
   */
  static readonly layer = flow(connect, Layer.effect(DxLink));
}
