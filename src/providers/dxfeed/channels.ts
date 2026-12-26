import {
  Cause,
  Context,
  Data,
  Deferred,
  Effect,
  Fiber,
  HashMap,
  Layer,
  Match,
  Number as Num,
  Option,
  Predicate,
  Queue,
  Redacted,
  Ref,
  Schedule,
  Schema,
  ScopedRef,
  Stream,
  Struct,
  SubscriptionRef,
  SynchronizedRef,
  Tuple,
} from "effect";
import { Socket } from "effect/socket";
import {
  type ChannelCancelMessage,
  type ClientMessage,
  type DomChannelRequestMessage,
  type DomSetupMessage,
  type FeedChannelRequestMessage,
  type FeedSetupMessage,
  type FeedSubscriptionMessage,
  type MessageHeader,
  openProtocol,
  ServerMessage,
} from "./generated/messages.js";
import type { ConnectionOptions } from "./session.js";
import type { Watchlist } from "./subscriptions.js";

/**
 * The AuthorizationRejected error means the session needs new credentials.
 * A refusal on an individual service channel reaches its readers as a
 * ServiceError with the channel number and the reason UNAUTHORIZED.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (AuthStateMessage and ErrorMessage)
 */
export class AuthorizationRejected extends Data.TaggedError(
  "AuthorizationRejected",
) {}

/**
 * The ServiceError class identifies the channel that lost service.
 * A failure on channel zero affects the whole session. A failure on a
 * service channel leaves the other channels available.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (ErrorMessage)
 */
export class ServiceError extends Data.TaggedError("ServiceError")<{
  readonly channel: number;
  readonly reason: string;
}> {}

/**
 * The ChannelOverflow error tells readers that their channel missed at
 * least one message. Readers receive queued messages before the error
 * and need a fresh snapshot before they can apply further updates.
 *
 * @see ../../../refs/effect/packages/effect/src/Queue.ts (dropping and fail)
 */
export class ChannelOverflow extends Data.TaggedError("ChannelOverflow")<{
  readonly channel: number;
}> {}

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

/**
 * The recoverable predicate limits automatic retries to transport failures
 * and timeouts. A rejected credential needs a decision from the application
 * before the session can try again.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (Authentication)
 * @see ../../../refs/effect/packages/effect/src/Effect.ts (retry)
 */
const recoverable = Predicate.or(Cause.isTimeoutError, Socket.isSocketError);

/**
 * The statusRef helper gives late subscribers the current session or channel
 * state before future changes. This lets a caller wait for authorization
 * even if the socket connected before the caller started to listen.
 *
 * @see ../../../refs/effect/packages/effect/src/SubscriptionRef.ts (changes)
 */
const statusRef = Effect.fn("dxLink.status")(function* <S extends string>(
  initial: S,
) {
  const state = yield* SubscriptionRef.make(initial);

  return {
    status: SubscriptionRef.get(state),
    changes: SubscriptionRef.changes(state),
    set: (value: S) => SubscriptionRef.set(state, value),
  };
});

/**
 * The Channels service keeps application readers on the same queues when
 * dxFeed authorizes a replacement socket. Each session needs its own
 * channel numbers because dxFeed assigns them to a single connection.
 *
 * @see ../../../refs/effect/packages/effect/src/Layer.ts (effect)
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (Channel)
 * @see ../../../refs/effect/packages/effect/src/Queue.ts (dropping)
 */
export class Channels extends Context.Service<Channels>()(
  "@nomoss/dxfeed-sdk/channels",
  {
    make: (options: ConnectionOptions) =>
      Effect.gen(function* () {
        const session = yield* statusRef<
          "Connecting" | "Authorized" | "Failed" | "Closed"
        >("Connecting");

        yield* Effect.addFinalizer(() => session.set("Closed"));

        const initial = {
          messagesSent: 0,
          messagesReceived: 0,
          channelsOpened: 0,
          feedEvents: 0,
          depthSnapshots: 0,
        };

        const totals = yield* Ref.make(initial);

        const stats = Ref.get(totals);

        const count = (field: keyof typeof initial) =>
          Ref.update(totals, (current) =>
            Struct.evolve(current, { [field]: Num.increment }),
          );

        const server = ServerMessage.pipe(Schema.toTaggedUnion("type"));

        /**
         * The channels registry keeps each reader on the same queue across
         * socket replacements. Queue.end lets a reader drain buffered frames
         * before it reports why delivery stopped.
         *
         * @see ../../../refs/effect/packages/effect/src/Queue.ts (end and shutdown)
         * @see ../../../refs/effect/packages/effect/src/Stream.ts (fromQueue and onEnd)
         */
        const channels = yield* Ref.make(
          HashMap.empty<number, Queue.Queue<MessageHeader, Cause.Done>>(),
        );

        /**
         * The listen method reserves a queue before the first request can
         * trigger a reply. Only one reader may consume the queue because
         * each reply goes to the first reader that takes it.
         *
         * @see ../../../refs/effect/packages/effect/src/Effect.ts (acquireRelease)
         * @see ../../../refs/effect/packages/effect/src/Queue.ts (dropping and shutdown)
         */
        const listen = Effect.fnUntraced(function* (channel: number) {
          return yield* Effect.acquireRelease(
            Queue.dropping<MessageHeader, Cause.Done>(256).pipe(
              Effect.tap((queue) =>
                Ref.update(channels, HashMap.set(channel, queue)),
              ),
            ),
            (queue) =>
              Ref.update(channels, HashMap.remove(channel)).pipe(
                Effect.andThen(Queue.shutdown(queue)),
              ),
          );
        });

        type Request =
          | Pick<FeedChannelRequestMessage, "service" | "parameters">
          | Pick<DomChannelRequestMessage, "service" | "parameters">;

        /**
         * The ActiveChannel interface records the settings to restore after
         * a disconnect. The owner identifies the socket that must receive
         * cancellation if the reader closes during recovery.
         *
         * @see ../../../tools/dxfeed/specs/asyncapi.yml (ChannelCancelMessage and FeedSetupMessage)
         * @see ../../../refs/effect/packages/effect/src/SynchronizedRef.ts (updateEffect and getAndSet)
         */
        interface ActiveChannel {
          readonly request: Request;
          readonly owner: SynchronizedRef.SynchronizedRef<
            Option.Option<Connection["Service"]>
          >;
          readonly setup: FeedSetupMessage | DomSetupMessage;
          readonly watchlist: Option.Option<Watchlist>;
        }

        const active = yield* Ref.make(HashMap.empty<number, ActiveChannel>());

        /**
         * The start function gives each connection its own reader and heartbeat.
         * Application readers keep their queues while dxFeed authorizes the new
         * connection and confirms each channel request.
         *
         * @see ../../../refs/effect/packages/effect/src/socket/Socket.ts (Socket.reader)
         * @see ../../../tools/dxfeed/specs/asyncapi.yml (Channel)
         */
        const start = Effect.fn("dxLink.start")(function* (url: string) {
          const confirmations = yield* Ref.make(
            HashMap.empty<number, Deferred.Deferred<MessageHeader>>(),
          );

          const socket = yield* Socket.makeWebSocket(url);

          const { frames, decode, send: write } = yield* openProtocol(socket);

          const transmit = (message: ClientMessage) =>
            write(message).pipe(Effect.andThen(count("messagesSent")));

          /**
           * The readMessage function distinguishes a refusal on a service
           * channel from a loss of session access. Only channel zero can
           * report an authorization failure that calls for new credentials.
           *
           * @see ../../../tools/dxfeed/specs/asyncapi.yml (Error Handling and Authentication)
           * @see ../../../refs/dxLink/dxlink-javascript/dxlink-websocket-client/src/client.ts (processErrorMessage)
           */
          const readMessage = (frame: MessageHeader) =>
            decode(frame).pipe(
              Effect.flatMap((message) =>
                Match.value(message).pipe(
                  Match.when(
                    { type: "ERROR", channel: 0, error: "UNAUTHORIZED" },
                    () => Effect.fail(new AuthorizationRejected()),
                  ),
                  Match.when({ type: "ERROR" }, ({ channel, error }) =>
                    Effect.fail(new ServiceError({ channel, reason: error })),
                  ),
                  Match.when({ type: "CHANNEL_CLOSED" }, ({ channel, type }) =>
                    Effect.fail(new ServiceError({ channel, reason: type })),
                  ),
                  Match.orElse((value) => Effect.succeed(value)),
                ),
              ),
            );

          /**
           * The deliver function ends a channel when its queue cannot accept
           * another frame. Queue.offer reports the missed frame, and
           * Queue.end preserves earlier frames for the reader. Recovery must
           * omit this channel because later updates cannot fill the gap.
           *
           * @see ../../../refs/effect/packages/effect/src/Queue.ts (dropping, offer and end)
           * @see ../../../refs/effect/packages/effect/src/Stream.ts (onEnd)
           */
          const deliver = (
            frame: MessageHeader,
            queue: Queue.Queue<MessageHeader, Cause.Done>,
          ) =>
            Queue.offer(queue, frame).pipe(
              Effect.flatMap((accepted) =>
                Ref.update(active, HashMap.remove(frame.channel)).pipe(
                  Effect.andThen(
                    Ref.update(channels, HashMap.remove(frame.channel)),
                  ),
                  Effect.andThen(Queue.end(queue)),
                  Effect.when(Effect.succeed(!accepted)),
                ),
              ),
              Effect.asVoid,
            );

          /**
           * The checkAccess helper detects revocation on channel zero after the
           * login reader leaves. A late reply on a closed service channel has
           * no effect on the session.
           *
           * @see ../../../tools/dxfeed/specs/asyncapi.yml (Authentication and Channel)
           */
          const checkAccess = (frame: MessageHeader) =>
            readMessage(frame).pipe(
              Effect.filterOrFail(
                Predicate.or(
                  Predicate.not(server.guards.AUTH_STATE),
                  (message: ServerMessage) => message.state === "AUTHORIZED",
                ),
                () => new AuthorizationRejected(),
              ),
              Effect.when(Effect.succeed(frame.channel === 0)),
              Effect.asVoid,
            );

          /**
           * The route function reserves the first reply on a requested
           * channel for the operation that opens it. During recovery the old
           * reader still owns its queue and must never consume the new
           * confirmation.
           *
           * @see ../../../tools/dxfeed/specs/asyncapi.yml (Channel and ChannelOpenedMessage)
           * @see ../../../refs/effect/packages/effect/src/Deferred.ts (succeed)
           * @see ../../../refs/effect/packages/effect/src/Ref.ts (getAndUpdate)
           */
          const route = Effect.fnUntraced(function* (frame: MessageHeader) {
            const pending = yield* Ref.getAndUpdate(
              confirmations,
              HashMap.remove(frame.channel),
            );

            const registered = yield* Ref.get(channels);

            yield* Option.match(HashMap.get(pending, frame.channel), {
              onSome: (confirmation) =>
                Deferred.succeed(confirmation, frame).pipe(Effect.asVoid),
              onNone: () =>
                Option.match(HashMap.get(registered, frame.channel), {
                  onNone: () => checkAccess(frame),
                  onSome: (queue) => deliver(frame, queue),
                }),
            });
          });

          const heartbeat = yield* Deferred.make<number>();

          /**
           * The keepAlive function keeps an idle session open with a heartbeat
           * halfway through each timeout interval that the server specifies.
           *
           * @see ../../../tools/dxfeed/specs/asyncapi.yml (Connection Maintenance)
           */
          const keepAlive = Effect.fnUntraced(function* () {
            const seconds = yield* Deferred.await(heartbeat);

            const intervalMillis = seconds * 500;

            return yield* transmit({ type: "KEEPALIVE", channel: 0 }).pipe(
              Effect.delay(intervalMillis),
              Effect.forever,
            );
          });

          /**
           * The reader fiber shares one socket across all channels. Any
           * inbound frame counts toward the timeout the client advertised in
           * SETUP. Stream.mergeEffect also ends the reader if a heartbeat
           * fails.
           *
           * @see ../../../tools/dxfeed/specs/asyncapi.yml (Connection Maintenance)
           * @see ../../../refs/effect/packages/effect/src/Stream.ts (timeoutOrElse and mergeEffect)
           * @see ../../../refs/effect/packages/effect/src/Effect.ts (forkScoped)
           */
          const reader = yield* frames.pipe(
            Stream.timeoutOrElse({
              duration: "60 seconds",
              orElse: () =>
                Stream.fail(new Cause.TimeoutError("Server timed out")),
            }),
            Stream.tap(() => count("messagesReceived")),
            Stream.mergeEffect(keepAlive()),
            Stream.filter((frame) => frame.type !== "KEEPALIVE"),
            Stream.runForEach(route),
            Effect.forkScoped,
          );

          /**
           * The stopped effect tells pending requests why the socket closed.
           * A clean end also fails those requests because the server can no
           * longer reply.
           *
           * @see ../../../refs/effect/packages/effect/src/Fiber.ts (join)
           * @see ../../../refs/effect/packages/effect/src/Effect.ts (raceFirst)
           */
          const stopped = Fiber.join(reader).pipe(
            Effect.flatMap(() =>
              Effect.fail(
                new ServiceError({ channel: 0, reason: "Connection closed" }),
              ),
            ),
          );

          /**
           * The connected function fails a pending write if the socket
           * reader ends first. A local write can succeed before the server
           * sends a service error.
           *
           * @see ../../../refs/effect/packages/effect/src/Effect.ts (raceFirst)
           * @see ../../../tools/dxfeed/specs/asyncapi.yml (Error Handling)
           */
          const connected = (message: ClientMessage) =>
            transmit(message).pipe(Effect.raceFirst(stopped));

          /**
           * The requestChannel method reserves the confirmation for the caller
           * that opened the channel. A disconnect ends the wait even when the
           * socket accepted the request before it closed.
           *
           * @see ../../../tools/dxfeed/specs/asyncapi.yml (ChannelOpenedMessage)
           * @see ../../../refs/effect/packages/effect/src/Effect.ts (acquireUseRelease and raceFirst)
           */
          const requestChannel = Effect.fnUntraced(function* (
            channel: number,
            request: Request,
          ) {
            const reply = yield* Deferred.make<MessageHeader>();

            yield* Effect.acquireUseRelease(
              Ref.update(confirmations, HashMap.set(channel, reply)),
              () =>
                transmit(
                  Struct.assign(request, {
                    type: "CHANNEL_REQUEST",
                    channel,
                  } satisfies Pick<ClientMessage, "type" | "channel">),
                ).pipe(
                  Effect.andThen(Deferred.await(reply)),
                  Effect.flatMap(readMessage),
                  Effect.raceFirst(stopped),
                  Effect.timeout("15 seconds"),
                  Effect.filterOrFail(
                    (m) =>
                      server.guards.CHANNEL_OPENED(m) &&
                      m.service === request.service,
                    () =>
                      new ServiceError({
                        channel,
                        reason: "Unexpected service confirmation",
                      }),
                  ),
                ),
              () => Ref.update(confirmations, HashMap.remove(channel)),
            );

            yield* count("channelsOpened");
          });

          return {
            requestChannel,
            send: connected,
            heartbeat,
            stopped,
            readMessage,
          };
        });

        /**
         * The Connection service owns the pending replies for one socket.
         * During recovery, the session supplies the new socket to the login
         * and replay operations before it accepts writes from readers.
         *
         * @see ../../../refs/effect/packages/effect/src/Context.ts (Service)
         * @see ../../../refs/effect/packages/effect/src/Effect.ts (provideService)
         */
        class Connection extends Context.Service<Connection>()(
          "@nomoss/dxfeed-sdk/channels/Connection",
          { make: start },
        ) {}

        /**
         * The authorize function distinguishes a request for credentials from a
         * rejected token. The server sends UNAUTHORIZED in both cases, but only
         * the reply to AUTH can trigger a retry with a different token.
         *
         * @see ../../../tools/dxfeed/specs/asyncapi.yml (Authentication and AuthStateMessage)
         */
        const authorize = Effect.fn("dxLink.authorize")(function* (
          token: Redacted.Redacted<string> | undefined,
        ) {
          const { send, heartbeat, readMessage } = yield* Connection;

          const control = yield* listen(0);

          const readAuthState = () =>
            Queue.take(control).pipe(
              Effect.mapError(() => new ChannelOverflow({ channel: 0 })),
              Effect.flatMap(readMessage),
              Effect.timeout("15 seconds"),
              Effect.filterOrFail(
                server.guards.AUTH_STATE,
                () =>
                  new ServiceError({
                    channel: 0,
                    reason: "Expected AUTH_STATE",
                  }),
              ),
            );

          yield* send({
            type: "SETUP",
            channel: 0,
            version: "0.1-nomoss/1.0.0",
            keepaliveTimeout: 60,
            acceptKeepaliveTimeout: 60,
          });

          const setup = yield* Queue.take(control).pipe(
            Effect.mapError(() => new ChannelOverflow({ channel: 0 })),
            Effect.flatMap(readMessage),
            Effect.timeout("15 seconds"),
            Effect.catchTag("AuthorizationRejected", () =>
              Effect.fail(new AuthorizationRequired()),
            ),
            Effect.filterOrFail(
              server.guards.SETUP,
              () => new ServiceError({ channel: 0, reason: "Expected SETUP" }),
            ),
          );

          /**
           * The keepaliveTimeout setting determines when this client must
           * send traffic. If the server omits it, the official client allows
           * 60 seconds. The client advertises its own receive timeout
           * separately.
           *
           * @see ../../../tools/dxfeed/specs/asyncapi.yml (Connection Maintenance)
           * @see ../../../refs/dxLink/dxlink-javascript/dxlink-websocket-client/src/client.ts (processSetupMessage)
           */
          const { keepaliveTimeout = 60 } = setup;

          yield* Deferred.succeed(heartbeat, keepaliveTimeout);

          const initial = yield* readAuthState().pipe(
            Effect.catchTag("AuthorizationRejected", () =>
              Effect.fail(new AuthorizationRequired()),
            ),
          );

          yield* Effect.fromNullishOr(token).pipe(
            Effect.mapError(() => new AuthorizationRequired()),
            Effect.flatMap((credential) =>
              send({
                type: "AUTH",
                channel: 0,
                token: Redacted.value(credential),
              }),
            ),
            Effect.andThen(readAuthState),
            Effect.filterOrFail(
              (reply) => reply.state === "AUTHORIZED",
              () => new AuthorizationRejected(),
            ),
            Effect.when(Effect.succeed(initial.state === "UNAUTHORIZED")),
          );
        }, Effect.scoped);

        const unavailable = new ServiceError({
          channel: 0,
          reason: "Session is reconnecting",
        });

        const cancel = (channel: number): ChannelCancelMessage => ({
          type: "CHANNEL_CANCEL",
          channel,
        });

        /**
         * The resume method waits for dxFeed to reopen each channel before
         * it restores the settings and watchlist. If the reader closes
         * before confirmation, the client cancels the new channel without a
         * subscription request.
         *
         * If the reader closes after replay starts, SynchronizedRef delays
         * cancellation until the writes finish on the new socket.
         *
         * @see ../../../tools/dxfeed/specs/asyncapi.yml (ChannelOpenedMessage and FeedSubscriptionMessage)
         * @see ../../../refs/effect/packages/effect/src/Effect.ts (transposeOption and forEach)
         * @see ../../../refs/effect/packages/effect/src/SynchronizedRef.ts (updateEffect and getAndSet)
         */
        const resume = Effect.fn("Channels.resume")(function* () {
          const connection = yield* Connection;

          /**
           * The replay function reads the watchlist after the server has
           * reopened the channel. A reader may release its symbols while
           * the new socket waits for confirmation.
           *
           * @see ../../../refs/effect/packages/effect/src/SubscriptionRef.ts (get)
           * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedSubscriptionMessage)
           */
          const replay = ({ active, replacement }: Watchlist) =>
            SubscriptionRef.get(active).pipe(
              Effect.flatMap(({ entries }) =>
                Effect.forEach(replacement(entries), connection.send, {
                  discard: true,
                }),
              ),
            );

          const registered = yield* Ref.get(active);

          yield* Effect.forEach(
            registered,
            ([channel, { request, setup, watchlist, owner }]) =>
              connection.requestChannel(channel, request).pipe(
                Effect.andThen(
                  SynchronizedRef.updateEffect(owner, (current) =>
                    Effect.gen(function* () {
                      const first = Option.match(current, {
                        onNone: () => cancel(channel),
                        onSome: () => setup,
                      });

                      yield* connection.send(first);

                      yield* Option.flatMap(current, () => watchlist).pipe(
                        Option.map(replay),
                        Effect.transposeOption,
                      );

                      return Option.map(current, () => connection);
                    }),
                  ),
                ),
                Effect.when(
                  Ref.get(active).pipe(Effect.map(HashMap.has(channel))),
                ),
              ),
            { discard: true },
          );
        });

        const { maxReconnectAttempts, onRevoked } = options;

        /**
         * The retryPolicy options limit the delay between attempts to 30
         * seconds. Applications that enforce their own deadlines can set
         * maxReconnectAttempts to zero to disable automatic retries.
         *
         * @see ../../../refs/effect/packages/effect/src/Schedule.ts (min, exponential and spaced)
         * @see ../../../refs/effect/packages/effect/src/Effect.ts (retry)
         */
        const retryPolicy = {
          while: recoverable,
          times: maxReconnectAttempts,
          schedule: Schedule.min([
            Schedule.exponential("1 second"),
            Schedule.spaced("30 seconds"),
          ]),
        };

        /**
         * The renew method gives the application one chance to replace a
         * revoked token. If the application returns the same token or
         * declines to supply one, readers receive AuthorizationRejected.
         *
         * @see ../../../tools/dxfeed/specs/asyncapi.yml (Authentication)
         * @see ../../../refs/effect/packages/effect/src/Effect.ts (fromOption and filterOrFail)
         */
        const renew = Effect.fn("DxLink.renew")(function* (
          credentials: ConnectionOptions,
          error: AuthorizationRejected,
        ) {
          const { rejected, issuer } = yield* Effect.all({
            rejected: Effect.fromNullishOr(credentials.token),
            issuer: Effect.fromNullishOr(onRevoked),
          }).pipe(Effect.mapError(() => error));

          return yield* issuer(rejected).pipe(
            Effect.flatMap((replacement) =>
              Effect.fromOption(replacement, () => error),
            ),
            Effect.filterOrFail(
              (next) => Redacted.value(next.token) !== Redacted.value(rejected),
              () => error,
            ),
          );
        });

        /**
         * The acquire function makes the replacement socket available to
         * readers only after authorization and channel recovery succeed.
         * ScopedRef releases a failed attempt before a retry opens the next
         * socket.
         *
         * @see ../../../refs/effect/packages/effect/src/ScopedRef.ts (fromAcquire and set)
         * @see ../../../tools/dxfeed/specs/asyncapi.yml (Authentication and Channel)
         */
        const acquire = ({ url, token }: ConnectionOptions) =>
          Connection.make(url).pipe(
            Effect.tap((connection) =>
              authorize(token).pipe(
                Effect.andThen(resume()),
                Effect.raceFirst(connection.stopped),
                Effect.provideService(Connection, connection),
              ),
            ),
            Effect.asSome,
            Effect.interruptible,
          );

        const current = yield* ScopedRef.fromAcquire(acquire(options)).pipe(
          Effect.retry(retryPolicy),
        );

        /**
         * The connected function announces authorization once the socket has
         * restored the active channels. A reader that waits for this state
         * can submit new requests on the replacement connection.
         *
         * @see ../../../refs/effect/packages/effect/src/ScopedRef.ts (get)
         * @see ../../../tools/dxfeed/specs/asyncapi.yml (Authentication and Channel)
         */
        const connected = Effect.fnUntraced(function* (
          credentials: ConnectionOptions,
        ) {
          const connection = yield* ScopedRef.get(current).pipe(
            Effect.flatMap((value) =>
              Effect.fromOption(value, () => unavailable),
            ),
          );

          yield* session.set("Authorized");

          return { credentials, stopped: connection.stopped };
        });

        const initialLogin = yield* connected(options);

        /**
         * The login function restores the current session after an outage.
         * ScopedRef.set keeps a failed attempt private so a reader cannot
         * send requests on a partially restored connection.
         *
         * @see ../../../refs/effect/packages/effect/src/ScopedRef.ts (set)
         */
        const login = (credentials: ConnectionOptions) =>
          ScopedRef.set(current, acquire(credentials)).pipe(
            Effect.andThen(connected(credentials)),
          );

        /**
         * The monitor fiber waits for the socket to stop before it attempts
         * recovery. Each successful login starts a fresh retry budget.
         * Schedule.CurrentMetadata distinguishes the first disconnect from a
         * failed attempt to reconnect.
         *
         * When the session exhausts its retries, readers drain their queues
         * and join this fiber to receive the failure.
         *
         * @see ../../../refs/effect/packages/effect/src/Schedule.ts (CurrentMetadata)
         * @see ../../../refs/effect/packages/effect/src/Stream.ts (unfold)
         * @see ../../../refs/effect/packages/effect/src/Effect.ts (retry and forkScoped)
         */
        const monitor = yield* Stream.unfold(
          initialLogin,
          ({ credentials, stopped }) =>
            stopped.pipe(
              Effect.tapError(() =>
                ScopedRef.set(current, Effect.succeedNone).pipe(
                  Effect.andThen(session.set("Connecting")),
                ),
              ),
              Effect.when(
                Schedule.CurrentMetadata.pipe(
                  Effect.map(({ attempt }) => attempt === 0),
                ),
              ),
              Effect.andThen(login(credentials)),
              Effect.retry(retryPolicy),
              Effect.catchTag("AuthorizationRejected", (rejected) =>
                renew(credentials, rejected).pipe(
                  Effect.flatMap((next) =>
                    login(next).pipe(Effect.retry(retryPolicy)),
                  ),
                ),
              ),
              Effect.map((next) => Tuple.make(next, next)),
            ),
        ).pipe(
          Stream.runDrain,
          Effect.catchTag("AuthorizationRequired", () =>
            Effect.fail(new AuthorizationRejected()),
          ),
          Effect.tapError(() =>
            session.set("Failed").pipe(
              Effect.andThen(Ref.get(channels)),
              Effect.flatMap((registered) =>
                Effect.forEach(HashMap.values(registered), Queue.end, {
                  discard: true,
                }),
              ),
            ),
          ),
          Effect.forkScoped,
        );

        /**
         * The authorized function rejects new requests during recovery so
         * callers can enforce their own deadlines. If the session has
         * failed, Fiber.join gives the caller the failure that stopped
         * recovery.
         *
         * @see ../../../refs/effect/packages/effect/src/Fiber.ts (join)
         * @see ../../../refs/effect/packages/effect/src/ScopedRef.ts (get)
         */
        const authorized = Effect.fnUntraced(function* () {
          yield* Fiber.join(monitor).pipe(
            Effect.when(session.status.pipe(Effect.map((s) => s === "Failed"))),
          );

          return yield* ScopedRef.get(current).pipe(
            Effect.flatMap((socket) =>
              Effect.fromOption(socket, () => unavailable),
            ),
          );
        });

        /**
         * The sendSubscription method leaves the current watchlist for
         * recovery to replay while the socket is offline. A write failure
         * on a live socket ends the feed stream.
         *
         * @see ../../../refs/effect/packages/effect/src/ScopedRef.ts (get)
         * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedSubscriptionMessage)
         */
        const sendSubscription = (message: FeedSubscriptionMessage) =>
          ScopedRef.get(current).pipe(
            Effect.flatMap(
              Option.match({
                onNone: () => Effect.void,
                onSome: (connection) => connection.send(message),
              }),
            ),
          );

        /**
         * The channelConnection function rejects requests after a feed
         * fails or closes. Other channels can keep the session authorized
         * after this feed has lost its subscription writer.
         *
         * @see ../../../refs/effect/packages/effect/src/Effect.ts (filterOrFail)
         * @see ../../../refs/effect/packages/effect/src/HashMap.ts (has)
         */
        const channelConnection = (channel: number) =>
          authorized().pipe(
            Effect.tap(() =>
              Ref.get(channels).pipe(
                Effect.filterOrFail(
                  HashMap.has(channel),
                  () =>
                    new ServiceError({
                      channel,
                      reason: "Channel is inactive",
                    }),
                ),
              ),
            ),
          );

        const next = yield* Ref.make(1);

        /**
         * The open method returns a channel only after the server confirms
         * the requested service. When the caller's scope closes, the client
         * cancels the channel if the session still has access.
         *
         * @see ../../../tools/dxfeed/specs/asyncapi.yml (ChannelOpenedMessage and ChannelCancelMessage)
         */
        const open = Effect.fn("dxLink.open")(function* (request: Request) {
          const connection = yield* authorized();

          const channel = yield* Ref.getAndUpdate(next, (n) => n + 2);

          const queue = yield* listen(channel);

          const state = yield* statusRef<"Opened" | "Failed" | "Closed">(
            "Opened",
          );

          /**
           * The owner reference identifies the socket that confirmed this
           * channel. A reader may close while the replacement socket still
           * has other channels to restore. SynchronizedRef keeps
           * cancellation and replay in order on the same socket.
           *
           * @see ../../../refs/effect/packages/effect/src/SynchronizedRef.ts (getAndSet and updateEffect)
           * @see ../../../tools/dxfeed/specs/asyncapi.yml (ChannelCancelMessage)
           */
          const owner = yield* Effect.acquireRelease(
            connection
              .requestChannel(channel, request)
              .pipe(
                Effect.andThen(SynchronizedRef.make(Option.some(connection))),
              ),
            (owner) =>
              Ref.update(active, HashMap.remove(channel)).pipe(
                Effect.andThen(SynchronizedRef.getAndSet(owner, Option.none())),
                Effect.flatMap(
                  Option.match({
                    onNone: () => Effect.void,
                    onSome: (socket) =>
                      socket.send(cancel(channel)).pipe(Effect.ignore),
                  }),
                ),
                Effect.ensuring(state.set("Closed")),
              ),
            { interruptible: true },
          );

          /**
           * The configure method saves the last settings the socket
           * accepted. After a disconnect, the client sends those settings to
           * the new socket and reads the current watchlist so it can restore
           * edits made since setup.
           *
           * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedSetupMessage and DomSetupMessage)
           * @see ../../../refs/effect/packages/effect/src/Ref.ts (update)
           */
          const configure = Effect.fn("Channels.configure")(function* (
            setup: FeedSetupMessage | DomSetupMessage,
            watchlist?: Watchlist,
          ) {
            yield* channelConnection(channel).pipe(
              Effect.flatMap((socket) => socket.send(setup)),
            );

            yield* Ref.update(
              active,
              HashMap.set(channel, {
                request,
                setup,
                watchlist: Option.fromUndefinedOr(watchlist),
                owner,
              }),
            );
          });

          /**
           * The messages stream delivers buffered frames before it reports a
           * failure. An overflow removes the queue from the registry. A
           * registered queue ends when the session monitor fails, so the
           * reader can join that fiber to receive the original error.
           *
           * @see ../../../refs/effect/packages/effect/src/Stream.ts (fromQueue and onEnd)
           * @see ../../../refs/effect/packages/effect/src/Fiber.ts (join)
           */
          const messages = Stream.fromQueue(queue).pipe(
            Stream.mapEffect(connection.readMessage),
            Stream.onEnd(
              Ref.get(channels).pipe(
                Effect.filterOrFail(
                  HashMap.has(channel),
                  () => new ChannelOverflow({ channel }),
                ),
                Effect.andThen(Fiber.join(monitor)),
              ),
            ),
          );

          /**
           * The fail effect retires a channel when its reader can no longer
           * deliver events. Later edits must fail and a replacement socket
           * must omit the channel even if its caller keeps the scope open.
           *
           * @see ../../../refs/effect/packages/effect/src/Stream.ts (tapError)
           * @see ../../../refs/effect/packages/effect/src/Ref.ts (update)
           */
          const fail = Ref.update(active, HashMap.remove(channel)).pipe(
            Effect.andThen(Ref.update(channels, HashMap.remove(channel))),
            Effect.andThen(state.set("Failed")),
          );

          return { channel, state, messages, configure, fail };
        });

        return {
          /**
           * The checkChannel method lets a watchlist reject an edit before
           * it changes the local selection. A failed feed needs a new
           * channel even when the session still accepts requests.
           *
           * @see ../../../refs/effect/packages/effect/src/Effect.ts (asVoid)
           */
          checkChannel: (channel: number) =>
            Effect.asVoid(channelConnection(channel)),
          sendSubscription,
          open,
          session,
          count,
          stats,
        };
      }),
  },
) {
  /**
   * The layer method gives each session a separate registry because
   * different sockets can use the same channel number for different feeds.
   *
   * @see ../../../refs/effect/packages/effect/src/Layer.ts (effect)
   */
  static layer(options: ConnectionOptions) {
    return Layer.effect(Channels, Channels.make(options));
  }
}
