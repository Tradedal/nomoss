import {
  ClientMessage,
  type FeedDataMessage,
  type FeedEventFields,
  type FeedSubscriptionMessage,
  type ServerMessage,
  type Subscription,
} from "@nomoss/dxfeed-sdk";
import { Array as Arr, Effect, Layer, Match, Schema } from "effect";
import { Socket } from "effect/socket";
import { ws } from "msw";
import { setupServer } from "msw/node";

const url = "wss://market.example.test/dxlink";
const link = ws.link(url);
const read = Schema.decodeUnknownSync(Schema.fromJsonString(ClientMessage));
const encode = Schema.encodeSync(Schema.fromJsonString(Schema.Json));

const update = (channel: number, data: FeedDataMessage["data"]) =>
  encode({ type: "FEED_DATA", channel, data });

const batch =
  (send: (frame: string) => void, channel: number) =>
  (eventFields: FeedEventFields, data: FeedDataMessage["data"]) => {
    send(
      encode({
        type: "FEED_CONFIG",
        channel,
        dataFormat: "COMPACT",
        aggregationPeriod: 0,
        eventFields,
      }),
    );

    send(update(channel, data));
  };

/**
 * The dxFeedServer helper lets a test control when the client receives
 * market data or loses access. MSW intercepts the client's WebSocket
 * for the lifetime of the test scope, so the test can deliver a price
 * after a reader leaves or revoke access while readers share a session.
 *
 * @see https://mswjs.io/docs/api/ws (link and broadcast)
 * @see ../../refs/effect/packages/effect/src/socket/Socket.ts (layerWebSocketConstructorGlobal)
 * @see ../../tools/dxfeed/specs/asyncapi.yml (Authentication and Subscribe)
 */
export const dxFeedServer = (
  options: {
    readonly requiresToken?: boolean;
    readonly acceptsToken?: (token: string) => boolean;
    readonly disconnectOnLogin?: () => boolean;
    readonly disconnectOnChannel?: () => boolean;
    readonly onChannelRequest?: (channel: number, confirm: () => void) => void;
    readonly onRequest?: (
      message: ClientMessage,
      send: (reply: ServerMessage) => void,
    ) => void;
    readonly rejectedSymbol?: string;
    readonly onSubscribe?: (
      entries: ReadonlyArray<Subscription>,
      publish: ReturnType<typeof batch>,
    ) => void;
  } = {},
) => {
  const {
    acceptsToken = (token: string) => token === "demo",
    onChannelRequest = (_, confirm) => confirm(),
  } = options;

  const handler = link.addEventListener("connection", ({ client }) => {
    const send = (message: ServerMessage) => client.send(encode(message));

    const handleSubscription = ({ channel, add }: FeedSubscriptionMessage) =>
      Match.value(add).pipe(
        Match.when(undefined, () => undefined),
        Match.when(
          (entries) =>
            entries.some(({ symbol }) => symbol === options.rejectedSymbol),
          () =>
            send({
              type: "ERROR",
              channel,
              error: "BAD_ACTION",
              message: "Subscription rejected",
            }),
        ),
        Match.orElse((entries) =>
          options.onSubscribe?.(
            entries,
            batch((frame) => client.send(frame), channel),
          ),
        ),
      );

    const handleFeed = ({ data }: MessageEvent<unknown>) => {
      const message = read(data);

      options.onRequest?.(message, send);

      Match.value(message).pipe(
        Match.when(
          { type: "CHANNEL_REQUEST" },
          ({ channel, service, parameters }) =>
            Match.value(options.disconnectOnChannel?.()).pipe(
              Match.when(true, () => client.close(1011)),
              Match.orElse(() =>
                onChannelRequest(channel, () =>
                  send({
                    type: "CHANNEL_OPENED",
                    channel,
                    service,
                    parameters,
                  }),
                ),
              ),
            ),
        ),
        Match.when({ type: "FEED_SUBSCRIPTION" }, handleSubscription),
        Match.orElse(() => undefined),
      );
    };

    const authorize = (accepted: boolean) =>
      Match.value(accepted).pipe(
        Match.when(true, () => {
          client.removeEventListener("message", login);
          client.addEventListener("message", handleFeed);

          send({ type: "AUTH_STATE", channel: 0, state: "AUTHORIZED" });
        }),
        Match.orElse(() =>
          send({ type: "AUTH_STATE", channel: 0, state: "UNAUTHORIZED" }),
        ),
      );

    const login = ({ data }: MessageEvent<unknown>) => {
      Match.value(read(data)).pipe(
        Match.when({ type: "SETUP" }, () => {
          send({ type: "SETUP", channel: 0, version: "0.1" });
          authorize(!options.requiresToken);
        }),
        Match.when({ type: "AUTH" }, ({ token }) =>
          Match.value(options.disconnectOnLogin?.()).pipe(
            Match.when(true, () => client.close(1011)),
            Match.orElse(() => authorize(acceptsToken(token))),
          ),
        ),
        Match.orElse(() => undefined),
      );
    };

    client.addEventListener("message", login);
  });

  const server = Layer.effectDiscard(
    Effect.acquireRelease(
      Effect.sync(() => {
        const api = setupServer(handler);
        api.listen({ onUnhandledRequest: "error" });
        return api;
      }),
      (api) => Effect.sync(() => api.close()),
    ),
  );

  const layer = Socket.layerWebSocketConstructorGlobal.pipe(
    Layer.provide(server),
  );

  return {
    url,
    layer,

    /**
     * The disconnect method closes the current sockets while the server
     * remains available. A test can observe which subscriptions return
     * after the client opens a new connection with the same credentials.
     *
     * @see ../../refs/effect/packages/effect/src/socket/Socket.ts (SocketCloseError)
     * @see ../../tools/dxfeed/specs/asyncapi.yml (Connection and Authentication)
     */
    disconnect: () => {
      Arr.forEach(Arr.fromIterable(link.clients), (client) =>
        client.close(1011),
      );
    },

    /**
     * The revoke method withdraws authorization for every connected
     * session so a test can check what active readers receive.
     *
     * @see ../../tools/dxfeed/specs/asyncapi.yml (AuthStateMessage)
     */
    revoke: () =>
      link.broadcast(
        encode({ type: "AUTH_STATE", channel: 0, state: "UNAUTHORIZED" }),
      ),

    /**
     * The publish method lets a test specify the field order for a
     * batch of compact events. Subsequent batches on this channel
     * use that order until the test supplies a new one.
     *
     * @see ../../tools/dxfeed/specs/asyncapi.yml (FeedConfigMessage)
     */
    publish: ({ channel }: { readonly channel: number }) =>
      batch((frame) => link.broadcast(frame), channel),

    /**
     * The update method sends events under the channel's current
     * configuration. A test can use it to check that a change on
     * another channel leaves this channel's field order intact.
     *
     * @see ../../tools/dxfeed/specs/asyncapi.yml (FeedDataMessage)
     */
    update: (
      { channel }: { readonly channel: number },
      data: FeedDataMessage["data"],
    ) => link.broadcast(update(channel, data)),
  };
};
