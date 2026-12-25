import { Context, Effect, flow, Layer, Schema, Stream } from "effect";
import { Socket } from "effect/socket";
import { invalidMessage } from "./protocol.js";

/**
 * The Transport class gives every channel in a dxLink session access to
 * the same WebSocket. A channel number has meaning only on the connection
 * where the client opened that channel.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (Channel and Message)
 */
class Transport extends Context.Service<Transport>()(
  "@nomoss/dxfeed-sdk/transport",
  {
    make: Effect.gen(function* () {
      const socket = yield* Socket.Socket;

      // Socket.makeWebSocket opens a connection for each reader. A reader
      // per channel would therefore require a separate dxLink handshake
      // for each channel. See refs/effect/packages/effect/src/socket/Socket.ts
      // (makeWebSocket and readerString).
      const pull = yield* Socket.readerString(socket);
      const writer = yield* socket.writer;

      return {
        frames: Stream.fromPull(Effect.succeed(pull)),

        /**
         * The write method succeeds when the local WebSocket accepts the frame.
         * The server can still reject the request in a later reply.
         *
         * @see ../../../refs/effect/packages/effect/src/socket/Socket.ts (fromWebSocket and Writer.write)
         */
        write: writer.write,
      };
    }),
  },
) {
  /**
   * The layer method keeps the WebSocket open until the scope that built
   * the layer closes. Build it in the session scope so that closing one
   * channel leaves the others connected.
   *
   * @see ../../../refs/effect/packages/effect/src/Layer.ts (effect and build)
   * @see ../../../refs/effect/packages/effect/src/socket/Socket.ts (Socket.reader)
   */
  static layer(socket: Socket.Socket) {
    return Layer.effect(Transport, Transport.make).pipe(
      Layer.provide(Layer.succeed(Socket.Socket, socket)),
    );
  }
}

/**
 * The bindProtocol function lets the session route messages by channel
 * before it validates each payload. The header schema must preserve the
 * other fields because the channel needs them to decode the message.
 *
 * An invalid header stops the session's reader. Once the session knows
 * the destination, it can report an invalid payload to that channel alone.
 *
 * @see ../../../refs/effect/packages/effect/src/Schema.ts (fromJsonString and decodeUnknownEffect)
 * @see ../../../refs/effect/packages/effect/src/Layer.ts (build)
 */
export const bindProtocol = <
  Client extends Schema.Constraint,
  Header extends Schema.Constraint,
  Server extends Schema.Constraint,
>(
  client: Client,
  header: Header,
  server: Server,
) => {
  const encode = flow(
    Schema.encodeEffect(Schema.fromJsonString(client)),
    Effect.mapError(invalidMessage("send")),
  );

  const decodeHeader = flow(
    Schema.decodeEffect(Schema.fromJsonString(header)),
    Effect.mapError(invalidMessage("receive")),
  );

  const decode = flow(
    Schema.decodeUnknownEffect(server),
    Effect.mapError(invalidMessage("receive")),
  );

  return Effect.fn("dxLink.openProtocol")(function* (socket: Socket.Socket) {
    const context = yield* Layer.build(Transport.layer(socket));
    const transport = Context.get(context, Transport);

    const frames = Stream.mapEffect(transport.frames, (frame) =>
      decodeHeader(frame),
    );

    return {
      send: flow(encode, Effect.flatMap(transport.write)),
      frames,
      decode,
      receive: Stream.mapEffect(frames, (frame) => decode(frame)),
    };
  });
};
