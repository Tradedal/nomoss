import {
  Data,
  Deferred,
  Effect,
  HashMap,
  Match,
  Number as Num,
  Option,
  Queue,
  Ref,
  Stream,
  Struct,
  SubscriptionRef,
} from "effect";
import { Socket } from "effect/socket";
import {
  type ClientMessage,
  type DomChannelRequestMessage,
  type FeedChannelRequestMessage,
  type MessageHeader,
  openProtocol,
  type ServerMessage,
} from "./generated/messages.js";
import type { InvalidMessage } from "./protocol.js";

/**
 * The AuthorizationRejected error tells the caller that the server
 * refused the token or revoked access. A rejection on channel zero ends
 * access for the entire session. A rejection on a service channel ends
 * delivery only for readers on that channel.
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
 * The openChannels function lets the session route messages to independent
 * service channels over one connection. Each channel has its own queue
 * so a slow reader cannot block delivery to the other channels.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (Channel)
 * @see ../../../refs/effect/packages/effect/src/Queue.ts (dropping)
 */
export const openChannels = Effect.fn("dxLink.openChannels")(function* (
  url: string,
) {
  const socket = yield* Socket.makeWebSocket(url);
  const { frames, decode, send: write } = yield* openProtocol(socket);

  const session = yield* statusRef<
    "Connecting" | "Authorized" | "Failed" | "Closed"
  >("Connecting");

  yield* Effect.addFinalizer(() => session.set("Closed"));

  const totals = yield* Ref.make({
    messagesSent: 0,
    messagesReceived: 0,
    channelsOpened: 0,
    feedEvents: 0,
    depthSnapshots: 0,
  });

  const stats = Ref.get(totals);
  const count = (field: keyof Effect.Success<typeof stats>) =>
    Ref.update(totals, (current) =>
      Struct.evolve(current, { [field]: Num.increment }),
    );

  /**
   * The send method counts a message as sent once the socket accepts it.
   * A later rejection from dxFeed reaches the reader on the channel
   * that sent the request.
   *
   * @see ../../../refs/effect/packages/effect/src/socket/Socket.ts (Writer.write)
   * @see ../../../tools/dxfeed/specs/asyncapi.yml (ErrorMessage)
   */
  const send = (message: ClientMessage) =>
    write(message).pipe(Effect.andThen(count("messagesSent")));

  type Failure =
    | Socket.SocketError
    | InvalidMessage
    | ServiceError
    | AuthorizationRejected
    | ChannelOverflow;

  const channels = yield* Ref.make(
    HashMap.empty<number, Queue.Queue<ServerMessage, Failure>>(),
  );

  /**
   * The listen method reserves one queue for replies on a channel.
   * The caller must register the queue before it sends the first request
   * and keep its scope open until it has received the last reply it needs.
   * A second listener on the same channel would divert replies from the
   * first listener.
   *
   * @see ../../../refs/effect/packages/effect/src/Effect.ts (acquireRelease)
   * @see ../../../refs/effect/packages/effect/src/Queue.ts (dropping and shutdown)
   */
  const listen = (channel: number) =>
    Effect.acquireRelease(
      Queue.dropping<ServerMessage, Failure>(256).pipe(
        Effect.tap((queue) =>
          Ref.update(channels, HashMap.set(channel, queue)),
        ),
      ),
      (queue) =>
        Ref.update(channels, HashMap.remove(channel)).pipe(
          Effect.andThen(Queue.shutdown(queue)),
        ),
    );

  const readMessage = (frame: MessageHeader) =>
    decode(frame).pipe(
      Effect.flatMap((message) =>
        Match.value(message).pipe(
          Match.when({ type: "ERROR", error: "UNAUTHORIZED" }, () =>
            Effect.fail(new AuthorizationRejected()),
          ),
          Match.whenOr(
            { type: "ERROR" },
            { type: "CHANNEL_CLOSED" },
            (failure) =>
              Effect.fail(
                new ServiceError({
                  channel: failure.channel,
                  reason: String(failure.error ?? failure.type),
                }),
              ),
          ),
          Match.orElse((value) => Effect.succeed(value)),
        ),
      ),
    );

  const deliver = (
    frame: MessageHeader,
    queue: Queue.Queue<ServerMessage, Failure>,
  ) =>
    readMessage(frame).pipe(
      Effect.flatMap((message) => Queue.offer(queue, message)),
      Effect.filterOrFail(
        (accepted) => accepted,
        () => new ChannelOverflow({ channel: frame.channel }),
      ),
      Effect.catch((error) =>
        Queue.fail(queue, error).pipe(
          Effect.andThen(Ref.update(channels, HashMap.remove(frame.channel))),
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
        (message) =>
          message.type !== "AUTH_STATE" || message.state === "AUTHORIZED",
        () => new AuthorizationRejected(),
      ),
      Effect.when(Effect.succeed(frame.channel === 0)),
      Effect.asVoid,
    );

  const route = Effect.fnUntraced(function* (frame: MessageHeader) {
    const registered = yield* Ref.get(channels);

    yield* Option.match(HashMap.get(registered, frame.channel), {
      onNone: () => checkAccess(frame),
      onSome: (queue) => deliver(frame, queue),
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

    return yield* send({ type: "KEEPALIVE", channel: 0 }).pipe(
      Effect.delay(intervalMillis),
      Effect.forever,
    );
  });

  yield* frames.pipe(
    Stream.timeoutOrElse({
      duration: "60 seconds",
      orElse: () =>
        Stream.fail(
          new ServiceError({ channel: 0, reason: "Server timed out" }),
        ),
    }),
    Stream.tap(() => count("messagesReceived")),
    Stream.mergeEffect(keepAlive()),
    Stream.filter((frame) => frame.type !== "KEEPALIVE"),
    Stream.runForEach(route),
    Effect.onError((cause) =>
      Effect.gen(function* () {
        yield* session.set("Failed");

        const registered = yield* Ref.get(channels);

        yield* Effect.forEach(
          HashMap.values(registered),
          (queue) => Queue.failCause(queue, cause),
          { discard: true },
        );
      }),
    ),
    Effect.forkScoped,
  );

  /**
   * The read method waits up to 15 seconds for the next reply during
   * login or channel setup. If no reply arrives, the caller
   * receives a TimeoutError. This deadline does not apply to market data.
   *
   * @see ../../../refs/effect/packages/effect/src/Queue.ts (take)
   * @see ../../../refs/effect/packages/effect/src/Effect.ts (timeout)
   */
  const read = (queue: Effect.Success<ReturnType<typeof listen>>) =>
    Queue.take(queue).pipe(Effect.timeout("15 seconds"));

  const next = yield* Ref.make(1);

  /**
   * The open method returns a channel only after the server confirms
   * the requested service. When the caller's scope closes, the client
   * cancels the channel if the session still has access.
   *
   * @see ../../../tools/dxfeed/specs/asyncapi.yml (ChannelOpenedMessage and ChannelCancelMessage)
   */
  const open = Effect.fn("dxLink.open")(function* (
    request:
      | Pick<FeedChannelRequestMessage, "service" | "parameters">
      | Pick<DomChannelRequestMessage, "service" | "parameters">,
  ) {
    const channel = yield* Ref.getAndUpdate(next, (n) => n + 2);
    const queue = yield* listen(channel);
    const state = yield* statusRef<"Opened" | "Failed" | "Closed">("Opened");

    yield* send({ type: "CHANNEL_REQUEST", channel, ...request });

    // Channel cancellation can run after the session closes. The server
    // has already released the channel by then, and the socket writer
    // would wait for another connection. See tools/dxfeed/specs/asyncapi.yml
    // (Channel) and refs/effect/packages/effect/src/socket/Socket.ts (Socket.writer).
    yield* Effect.addFinalizer(() =>
      send({ type: "CHANNEL_CANCEL", channel }).pipe(
        Effect.when(
          session.status.pipe(Effect.map((status) => status === "Authorized")),
        ),
        Effect.ignore({ log: true }),
        Effect.ensuring(state.set("Closed")),
      ),
    );

    yield* read(queue).pipe(
      Effect.filterOrFail(
        (m) => m.type === "CHANNEL_OPENED" && m.service === request.service,
        () =>
          new ServiceError({
            channel,
            reason: "Unexpected service confirmation",
          }),
      ),
    );

    yield* count("channelsOpened");

    return { channel, state, messages: Stream.fromQueue(queue) };
  });

  return { listen, read, send, open, heartbeat, session, count, stats };
});
