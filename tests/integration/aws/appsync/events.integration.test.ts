import { assert, it } from "@effect/vitest";
import { makeAppSyncClient } from "@nomoss/aws-sdk/appsync";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Data,
  Effect,
  Layer,
  Option,
  Redacted,
  Schedule,
  Schema,
  Stream,
} from "effect";
import { Base64Url } from "effect/encoding";
import { KeyValueStore } from "effect/persistence";
import { Socket } from "effect/socket";
import { AWSApi } from "../../../../providers/aws/generated/resources/appsync/api.js";
import { AWSApiKey } from "../../../../providers/aws/generated/resources/appsync/apikey.js";
import { AWSChannelNamespace } from "../../../../providers/aws/generated/resources/appsync/channelnamespace.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  awsIntegrationConfigLayer,
  makeAwsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

class ChannelRejected extends Data.TaggedError("ChannelRejected")<{
  readonly operation: string;
}> {}

const updates = Effect.fnUntraced(function* (Name: string, namespace: string) {
  const auth = [{ AuthType: "API_KEY" }] as const;
  const api = yield* AWSApi({
    logicalId: "Notifications",
    props: {
      Name,
      EventConfig: {
        AuthProviders: auth,
        ConnectionAuthModes: auth,
        DefaultPublishAuthModes: auth,
        DefaultSubscribeAuthModes: auth,
      },
    },
  });
  const key = yield* AWSApiKey({ logicalId: "Client", props: { ApiId: api } });
  const channels = yield* AWSChannelNamespace({
    logicalId: "Channels",
    props: {
      ApiId: api,
      Name: namespace,
      PublishAuthModes: auth,
      SubscribeAuthModes: auth,
    },
  });

  return () => ({
    apiId: api.ApiId,
    dns: api.Dns,
    arn: channels.ChannelNamespaceArn,
    secret: Redacted.make(key.ApiKey),
  });
});

const frame = Schema.fromJsonString(
  Schema.Struct({
    type: Schema.String,
    event: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Array(Schema.String)]),
    ),
  }),
);
const encode = Schema.encodeEffect(Schema.fromJsonString(Schema.Json));

// The publish must wait for the subscribe acknowledgment on the same
// connection. Keep-alive frames can arrive between the two replies.
// See https://docs.aws.amazon.com/appsync/latest/eventapi/event-api-websocket-protocol.html
// and refs/effect/packages/effect/src/socket/Socket.ts (readerString and writer).
const receive = Effect.fnUntraced(
  function* (
    host: string,
    realtime: string,
    key: Redacted.Redacted<string>,
    channel: string,
  ) {
    const authorization = { host, "x-api-key": Redacted.value(key) };
    const header = yield* encode(authorization);
    const socket = yield* Socket.makeWebSocket(
      `wss://${realtime}/event/realtime`,
      {
        protocols: [
          "aws-appsync-event-ws",
          `header-${Base64Url.encode(header)}`,
        ],
      },
    );
    const read = yield* Socket.readerString(socket);
    const send = yield* socket.writer;
    const write = (message: Schema.Json) =>
      encode(message).pipe(Effect.flatMap((body) => send.write(body)));

    const next = (type: string) =>
      Stream.fromPull(Effect.succeed(read)).pipe(
        Stream.mapEffect((text) => Schema.decodeEffect(frame)(text)),
        Stream.filter(
          (message) => message.type === type || message.type.endsWith("_error"),
        ),
        Stream.runHead,
        Effect.flatMap(Effect.fromOption),
        Effect.filterOrFail(
          (message) => message.type === type,
          () => new ChannelRejected({ operation: type }),
        ),
      );

    yield* write({ type: "connection_init" });
    yield* next("connection_ack");
    yield* write({ type: "subscribe", id: "watch", channel, authorization });
    yield* next("subscribe_success");
    yield* write({
      type: "publish",
      id: "update",
      channel,
      authorization,
      events: ['{"status":"ready"}'],
    });
    const message = yield* next("data");

    return yield* Effect.fromOption(Option.fromUndefinedOr(message.event));
  },
  Effect.scoped,
  Effect.timeout("12 seconds"),
);

const runtime = Layer.merge(
  makeAwsIntegrationStackLayer(
    awsIntegrationConfigLayer,
    KeyValueStore.layerMemory,
  ),
  Socket.layerWebSocketConstructorGlobal,
);

it.live(
  "Moving notifications to a new namespace keeps the Event API and delivers a message to the new channel",
  () =>
    Effect.gen(function* () {
      const { name, stacks } = yield* openAwsIntegrationStack("evt");
      const client = yield* makeAppSyncClient;
      const state = yield* ResourceStateStore;
      const apply = (namespace: string) =>
        stacks
          .Stack(name, updates(name, namespace))
          .pipe(Effect.flatMap(stacks.apply));

      const { outputs: original } = yield* apply("orders");
      const { outputs: current } = yield* apply("reports");
      const { apiId, dns, secret } = current;

      assert.strictEqual(apiId, original.apiId);
      assert.notStrictEqual(current.arn, original.arn);
      assert.isTrue(
        AwsServiceError.hasCode("NotFoundException")(
          yield* client
            .getChannelNamespace({ apiId, name: "orders" })
            .pipe(Effect.flip),
        ),
      );

      const host = yield* Effect.fromNullishOr(dns.Http);
      const realtime = yield* Effect.fromNullishOr(dns.Realtime);
      const event = yield* receive(
        host,
        realtime,
        secret,
        "/reports/daily",
      ).pipe(
        Effect.retry({ times: 2, schedule: Schedule.spaced("2 seconds") }),
      );

      assert.include(event, '{"status":"ready"}');

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );

      yield* stacks.destroy(empty);

      assert.isTrue(
        AwsServiceError.hasCode("NotFoundException")(
          yield* client.getApi({ apiId }).pipe(Effect.flip),
        ),
      );
      assert.isEmpty(yield* state.loadResources(name));
    }).pipe(Effect.scoped, Effect.provide(runtime)),
  300_000,
);
